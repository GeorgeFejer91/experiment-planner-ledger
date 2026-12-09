use crate::research_error::{CommandError, ResearchResult};
use crate::research_input::ResearchInputService;
use serde::Serialize;
use std::sync::Arc;
use tauri::ipc::Channel;
use tauri::{Manager, State, WebviewWindow};

#[cfg(target_os = "windows")]
pub(crate) fn keep_preview_square(
    window: &WebviewWindow,
) -> Result<(), Box<dyn std::error::Error>> {
    use windows::Win32::Foundation::{HWND, LPARAM, LRESULT, RECT, WPARAM};
    use windows::Win32::UI::Shell::{DefSubclassProc, RemoveWindowSubclass, SetWindowSubclass};
    use windows::Win32::UI::WindowsAndMessaging::{
        WMSZ_BOTTOM, WMSZ_BOTTOMLEFT, WMSZ_LEFT, WMSZ_RIGHT, WMSZ_TOP, WMSZ_TOPLEFT, WMSZ_TOPRIGHT,
        WM_NCDESTROY, WM_SIZING,
    };

    unsafe extern "system" fn resize_square(
        hwnd: HWND,
        message: u32,
        wparam: WPARAM,
        lparam: LPARAM,
        id: usize,
        _: usize,
    ) -> LRESULT {
        if message == WM_SIZING {
            // SAFETY: For WM_SIZING, Windows lends a writable RECT for this call.
            let rect = unsafe { &mut *(lparam.0 as *mut RECT) };
            let edge = wparam.0 as u32;
            let width = rect.right - rect.left;
            let height = rect.bottom - rect.top;
            let side = match edge {
                WMSZ_LEFT | WMSZ_RIGHT => width,
                WMSZ_TOP | WMSZ_BOTTOM => height,
                _ => width.midpoint(height),
            };
            // Keep the side opposite the drag anchored on each axis.
            if matches!(edge, WMSZ_LEFT | WMSZ_TOPLEFT | WMSZ_BOTTOMLEFT) {
                rect.left = rect.right - side;
            } else {
                rect.right = rect.left + side;
            }
            if matches!(edge, WMSZ_TOP | WMSZ_TOPLEFT | WMSZ_TOPRIGHT) {
                rect.top = rect.bottom - side;
            } else {
                rect.bottom = rect.top + side;
            }
            return LRESULT(1);
        }
        // SAFETY: This callback runs on the window thread with live message parameters.
        unsafe {
            if message == WM_NCDESTROY {
                let _ = RemoveWindowSubclass(hwnd, Some(resize_square), id);
            }
            DefSubclassProc(hwnd, message, wparam, lparam)
        }
    }

    let hwnd = window.hwnd()?;
    // SAFETY: The caller is Tauri setup on the thread that owns the preview HWND.
    unsafe { SetWindowSubclass(hwnd, Some(resize_square), 0, 0) }.ok()?;
    Ok(())
}

/// Chosen by the executable, never by an IPC request or a mutable UI mode.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum DesktopRole {
    Planner,
    Runner,
}

/// Presentation plus a scoped native escape notification. Existing protocol
/// commands still own abort/finalization; no input data crosses this channel.
#[tauri::command]
pub fn research_runner_fullscreen(
    window: WebviewWindow,
    role: State<'_, DesktopRole>,
    input: State<'_, Arc<ResearchInputService>>,
    fullscreen: bool,
    on_abort: Channel<()>,
) -> ResearchResult<()> {
    if window.label() != "research" || *role != DesktopRole::Runner {
        return Err(CommandError::forbidden("Runner window required."));
    }
    if fullscreen {
        input.set_runner_abort_sink(Some(Arc::new(move || {
            let _ = on_abort.send(());
        })))?;
    }
    let result = window.set_fullscreen(fullscreen).map_err(|_| {
        CommandError::new(
            "runner_fullscreen_failed",
            "Could not change the experiment window's fullscreen state.",
        )
    });
    if (!fullscreen && result.is_ok()) || (fullscreen && result.is_err()) {
        input.set_runner_abort_sink(None)?;
    }
    result
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DesktopIdentity {
    schema: &'static str,
    version: u8,
    program: DesktopRole,
    build_commit: &'static str,
}

#[tauri::command]
pub fn research_desktop_identity(
    window: WebviewWindow,
    role: State<'_, DesktopRole>,
) -> ResearchResult<DesktopIdentity> {
    if window.label() != "research" {
        return Err(CommandError::forbidden("Unknown companion window."));
    }
    Ok(DesktopIdentity {
        schema: "affect-research-desktop-identity",
        version: 1,
        program: *role,
        build_commit: env!("AFFECT_TRACKER_BUILD_COMMIT"),
    })
}

#[tauri::command]
pub fn research_show_flubber(
    window: WebviewWindow,
    role: State<'_, DesktopRole>,
) -> ResearchResult<()> {
    if window.label() != "research" || *role != DesktopRole::Planner {
        return Err(CommandError::forbidden("Planner window required."));
    }
    let preview = window
        .app_handle()
        .get_webview_window("flubber")
        .ok_or_else(|| {
            CommandError::new(
                "flubber_unavailable",
                "The Visual Feedback Preview window is unavailable.",
            )
        })?;
    preview.show().map_err(|_| {
        CommandError::new(
            "flubber_unavailable",
            "Could not show Visual Feedback Preview.",
        )
    })?;
    preview.set_focus().map_err(|_| {
        CommandError::new(
            "flubber_unavailable",
            "Could not focus Visual Feedback Preview.",
        )
    })
}
