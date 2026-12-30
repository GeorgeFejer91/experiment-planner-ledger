//! Read-only Synaptics contact packets. The native service remains the only
//! owner of input admission, observation order, and testing in the focused Planner grid.
use super::*;
#[cfg(windows)]
use std::sync::mpsc;

fn unavailable() -> CommandError {
    CommandError::new(
        "trackpad_unavailable",
        "Absolute contact requires a working Synaptics trackpad. Check the driver and test again.",
    )
}

#[cfg(any(windows, test))]
#[derive(Clone, Copy)]
struct Surface {
    center: [f64; 2],
    half: [f64; 2],
}

#[cfg(any(windows, test))]
impl Surface {
    fn new([dx, dy, left, bottom, right, top]: [i32; 6]) -> ResearchResult<Self> {
        if dx <= 0 || dy <= 0 || left >= right || bottom >= top {
            return Err(unavailable());
        }
        let [dx, dy, left, bottom, right, top] = [dx, dy, left, bottom, right, top].map(f64::from);
        let side = (top - bottom) / dy;
        // Only landscape or square sensors have the agreed left/right margins.
        if (right - left) / dx < side {
            return Err(unavailable());
        }
        Ok(Self {
            center: [(left + right) * 0.5, (bottom + top) * 0.5],
            half: [side * dx * 0.5, (top - bottom) * 0.5],
        })
    }

    fn point(self, x: i32, y: i32) -> (f64, f64, &'static str) {
        let u = (f64::from(x) - self.center[0]) / self.half[0];
        let v = (f64::from(y) - self.center[1]) / self.half[1];
        let region = if u < -1. {
            "trackpad:leftMargin"
        } else if u > 1. {
            "trackpad:rightMargin"
        } else {
            "trackpad:insideSquare"
        };
        (u.clamp(-1., 1.), v.clamp(-1., 1.), region)
    }
}

pub(super) struct Listener {
    #[cfg(windows)]
    child: std::process::Child,
}

#[cfg(not(windows))]
impl Listener {
    pub(super) fn open(
        _: &Arc<Mutex<InputServiceState>>,
        _: &Arc<Mutex<()>>,
    ) -> ResearchResult<Self> {
        Err(unavailable())
    }
}

#[cfg(windows)]
impl Drop for Listener {
    fn drop(&mut self) {
        // Close only our private helper. No handles to other apps or devices.
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

#[cfg(windows)]
fn read_words<const N: usize>(stream: &mut impl std::io::Read) -> std::io::Result<[i32; N]> {
    let mut words = [0; N];
    for word in &mut words {
        let mut bytes = [0; 4];
        stream.read_exact(&mut bytes)?;
        *word = i32::from_le_bytes(bytes);
    }
    Ok(words)
}

#[cfg(windows)]
impl Listener {
    pub(super) fn open(
        shared: &Arc<Mutex<InputServiceState>>,
        gate: &Arc<Mutex<()>>,
    ) -> ResearchResult<Self> {
        use std::{
            os::windows::process::CommandExt,
            process::{Command, Stdio},
        };
        let executable = std::env::current_exe().map_err(CommandError::io)?;
        let dir = executable.parent().ok_or_else(unavailable)?;
        #[cfg(test)]
        let dir = if dir.ends_with("deps") {
            dir.parent().ok_or_else(unavailable)?
        } else {
            dir
        };
        let child = Command::new(dir.join("SynContact.exe"))
            .creation_flags(0x08000000) // CREATE_NO_WINDOW
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()
            .map_err(|_| unavailable())?;
        let mut listener = Self { child };
        let pid = listener.child.id();
        let mut output =
            std::io::BufReader::new(listener.child.stdout.take().ok_or_else(unavailable)?);
        let shared = Arc::downgrade(shared);
        let gate = Arc::clone(gate);
        let (ready, result) = mpsc::sync_channel(1);
        std::thread::Builder::new()
            .name("synaptics-contact".into())
            .spawn(move || {
                let Some(surface) = read_words(&mut output)
                    .ok()
                    .and_then(|v| Surface::new(v).ok())
                else {
                    return;
                };
                if ready.send(()).is_err() {
                    return;
                }
                loop {
                    let packet = read_words::<3>(&mut output);
                    let observed_at = Instant::now();
                    let Some(shared) = shared.upgrade() else {
                        return;
                    };
                    let _dispatch = lock(&gate);
                    let mut state = lock(&shared);
                    if state.trackpad.as_ref().map(|l| l.child.id()) != Some(pid) {
                        if packet.is_err() {
                            return;
                        }
                        continue;
                    }
                    match packet {
                        Ok([present @ (0 | 1), x, y]) => {
                            contact(&mut state, surface, present != 0, x, y, observed_at);
                        }
                        _ => {
                            state.trackpad = None;
                            invalidate_test(&mut state);
                            state.phase = NativeInputPhase::Idle;
                            state.last_input = None;
                            state.capture_error = Some(unavailable().message);
                            return;
                        }
                    }
                }
            })
            .map_err(CommandError::io)?;
        result
            .recv_timeout(Duration::from_secs(4))
            .map_err(|_| unavailable())?;
        Ok(listener)
    }
}

#[cfg(any(windows, test))]
fn contact(
    state: &mut InputServiceState,
    surface: Surface,
    present: bool,
    x: i32,
    y: i32,
    time: Instant,
) {
    if state.pointer_device != Some(PointerDevice::Trackpad)
        || !state.window_focused
        || !matches!(
            state.phase,
            NativeInputPhase::Testing | NativeInputPhase::Tested
        )
        || active_region(state).is_none()
    {
        return;
    }
    let (x, y, detail) = if present {
        surface.point(x, y)
    } else {
        if !state.last_input.as_ref().is_some_and(|p| p.input_active) {
            return;
        }
        (0., 0., "trackpad:lift")
    };
    let observed_at = ordered_observed_at(state, time);
    record_continuous(state, x, y, detail, present, observed_at);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn square_is_in_physical_units_and_margins_only_clamp_valence() {
        let pad = Surface::new([1000, 500, 100, 100, 1300, 500]).unwrap();
        assert_eq!(pad.point(700, 300), (0., 0., "trackpad:insideSquare"));
        assert_eq!(pad.point(900, 400), (0.5, 0.5, "trackpad:insideSquare"));
        assert_eq!(pad.point(300, 100), (-1., -1., "trackpad:insideSquare"));
        assert_eq!(pad.point(1100, 500), (1., 1., "trackpad:insideSquare"));
        assert_eq!(pad.point(100, 400), (-1., 0.5, "trackpad:leftMargin"));
        assert_eq!(pad.point(1300, 200), (1., -0.5, "trackpad:rightMargin"));
        assert!(Surface::new([0, 500, 100, 100, 1300, 500]).is_err());
    }
    #[test]
    fn contact_ignores_cursor_motion_and_lift_clears_the_response() {
        let service = ResearchInputService::for_tests();
        service
            .set_region(
                super::super::tests::region(InputRegionPurpose::SetupTest),
                0.,
                0.,
                500.,
                500.,
            )
            .unwrap();
        service
            .begin_test(super::super::tests::pointer_binding())
            .unwrap();
        let surface = Surface::new([1000, 500, 100, 100, 1300, 500]).unwrap();
        let send = |present, x, y| {
            contact(
                &mut lock(&service.state),
                surface,
                present,
                x,
                y,
                Instant::now(),
            )
        };
        lock(&service.state).pointer_device = Some(PointerDevice::Trackpad);
        send(true, 700, 300);
        process_event(
            &service.state,
            &service.dispatch_gate,
            &Event::mouse_moved(10., 10.),
        );
        let p = service.status().last_input.unwrap();
        assert_eq!((p.x, p.y, p.input_active), (Some(0.), Some(0.), true));
        send(false, 0, 0);
        assert!(!service.status().last_input.unwrap().input_active);
        for (x, y) in [(100, 300), (1300, 300), (700, 100), (700, 500)] {
            send(true, x, y);
        }
        assert_eq!(
            service.status().pointer_device,
            Some(PointerDevice::Trackpad)
        );
        assert!(service.status().receipt.is_some());
        service.set_window_focused(false);
        assert!(service.status().receipt.is_none());
    }
}
