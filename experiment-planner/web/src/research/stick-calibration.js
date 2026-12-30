// Both the desktop setup status and the browser pass paired, unprojected
// stick coordinates. Only the resulting threshold is part of the recipe.
const directions = ["right", "up", "left", "down"];
const margin = 0.01;
const unstable = "The stick did not settle. Release it fully and retry.";

export function createStickCalibration() {
  let phase = "start", direction = 0, started, previous, released, deadzone;
  const samples = [], sectors = new Set();
  return (x, y, now) => {
    const radius = Math.hypot(x, y);
    if (!Number.isFinite(radius) || !Number.isFinite(now) || now - previous > 750) {
      return { error: "Stick readings were interrupted. Retry calibration." };
    }
    started ??= now;
    previous = now;
    if (now - started > 90000) return { error: "Calibration timed out. Try again." };
    if (phase === "start") {
      if (radius < .75) return { prompt: "Push the selected stick to the edge to begin." };
      phase = "rest";
    }
    if (phase === "move") {
      if ([x, y, -x, -y][direction] < .75) return { prompt: "Push " + directions[direction] + " to the edge." };
      phase = "recenter";
    }
    if (phase === "sweep") {
      if (radius >= .75) sectors.add((Math.round(Math.atan2(y, x) * 4 / Math.PI) + 8) % 8);
      if (sectors.size < 8) return { prompt: "Rotate slowly around the rim. " + sectors.size + " of 8 directions reached." };
      samples.sort((a, b) => a - b);
      const drift = samples[Math.ceil(samples.length * .999) - 1];
      // Round up to 0.1 percentage points. An unusually large offset needs review.
      deadzone = Math.ceil((drift + margin) * 1000 - 1e-10) / 1000;
      if (samples.length < 30 || deadzone > .2) return { error: unstable };
      phase = "validate";
    }

    // Ignore spring-back transients, then require an uninterrupted release.
    if (radius > .35) {
      released = undefined;
      return { prompt: "Release the stick completely." };
    }
    released ??= now;
    const elapsed = now - released - 500;
    if (elapsed < 0) return { prompt: "Release the stick completely." };
    if (radius > .2 || (phase === "validate" && radius > deadzone)) return { error: unstable };
    if (phase === "validate") {
      return elapsed < 1500 ? { prompt: "Checking neutral. Keep the stick released." } : { deadzone };
    }
    samples.push(radius);
    const remaining = (phase === "rest" ? 5000 : 500) - elapsed;
    if (remaining > 0) return { prompt: "Leave the stick untouched for " + Math.ceil(remaining / 1000) + " s." };
    released = undefined;
    if (phase === "recenter") direction++;
    if (direction === directions.length) {
      phase = "sweep";
      return { prompt: "Rotate slowly around the rim." };
    }
    phase = "move";
    return { prompt: "Push " + directions[direction] + " to the edge." };
  };
}

export function connectStickCalibration({ root, grid, getBinding, commit, signal, refresh, desktop = false }) {
  const element = id => root.querySelector("#stick-" + id);
  const fields = element("settings"), threshold = element("deadzone"), square = element("square");
  const start = element("start"), cancel = element("cancel"), apply = element("apply");
  const status = element("status");
  const listen = (target, event, fn) => target.addEventListener(event, fn, { signal });
  let sample, identity, recommendation, timer, lastReading;
  let source, firstPush, nativePoint = false;
  const percent = value => String(Number((value * 100).toFixed(8)));

  function message(text) {
    if (status.textContent === text) return;
    status.textContent = text;
    refresh();
  }

  function reset(note) {
    clearInterval(timer);
    sample = identity = recommendation = source = firstPush = null;
    nativePoint = false;
    const binding = getBinding();
    const settings = binding.stickCalibration;
    fields.hidden = binding.kind !== "analog";
    threshold.disabled = square.disabled = fields.hidden;
    threshold.value = settings ? percent(settings.deadzone) : "";
    square.checked = settings?.square ?? true;
    start.hidden = false;
    apply.hidden = cancel.hidden = true;
    if (fields.hidden) return;
    element("title").textContent = binding.preset === "gamepadLeftStick" ? "Left stick" : "Right stick";
    message(note ?? (!settings ? "Legacy response active. Calibrate or enter a percentage to replace it."
      : settings.method === "restP999" ? "Calibrated from resting drift."
      : settings.deadzone === 0 ? "No deadzone. Calibrate or enter a percentage." : "Manual deadzone applied."));
  }

  function save(deadzone, method) {
    if (getBinding().kind !== "analog") return;
    commit({ version: 1, method, deadzone, square: square.checked });
  }

  function receive(feed, point, device) {
    if (!sample || (source && source !== feed)) return;
    const now = performance.now();
    if (!source && desktop) {
      // The WebView can see HID pads that XInput never reports. Allow two
      // native polls to catch the first push, then keep one feed for the test.
      if (feed === "browser" && firstPush) {
        if (!point || device !== firstPush.device) {
          reset("Controller changed or disconnected. Retry calibration.");
          return;
        }
        if (now - firstPush.time < 200) return;
        sample(...firstPush.point, firstPush.time);
      } else {
        if (!point || Math.hypot(...point) < .75) return;
        if (feed === "browser") {
          firstPush = { point, time: now, device };
          return;
        }
      }
      firstPush = null;
    }
    if (identity !== null && (!point || device !== identity)) {
      reset("Controller changed or disconnected. Retry calibration.");
      return;
    }
    if (!point) return;
    source = feed;
    identity = device;
    lastReading = now;
    const result = sample(point[0], point[1], now);
    if (result.error) reset(result.error);
    else if (result.deadzone !== undefined) {
      clearInterval(timer);
      sample = null;
      recommendation = result.deadzone;
      apply.hidden = false;
      message("Recommended deadzone " + percent(recommendation) + "%. Apply to save it for this stick.");
      apply.focus({ preventScroll: true });
    } else message(result.prompt);
  }

  listen(start, "click", () => {
    reset();
    sample = createStickCalibration();
    start.hidden = threshold.disabled = square.disabled = true;
    cancel.hidden = false;
    lastReading = performance.now();
    message("Push the selected stick to the edge to begin.");
    grid.focus({ preventScroll: true });
    timer = setInterval(() => {
      if (performance.now() - lastReading > (identity === null ? 10000 : 1500)) {
        reset(identity === null ? "No movement detected. Press a gamepad button and retry with the selected stick."
          : "Stick readings stopped. Check the controller and retry.");
      }
    }, 250);
  });
  listen(cancel, "click", () => { reset(); start.focus(); });
  listen(apply, "click", () => {
    if (recommendation === null) return;
    save(recommendation, "restP999");
    start.focus();
  });
  listen(threshold, "change", () => {
    if (!Number.isFinite(threshold.valueAsNumber) || !threshold.validity.valid) {
      reset("Enter a percentage from 0 to 50. The previous setting is unchanged.");
      return;
    }
    save(threshold.valueAsNumber / 100, "manual");
  });
  listen(square, "change", () => {
    const current = getBinding().stickCalibration;
    if (!current) {
      reset("Set the radial deadzone first to replace the legacy response.");
      return;
    }
    save(current.deadzone, current.method);
  });
  listen(grid, "keydown", event => {
    if (event.key === "Escape" && sample) {
      event.preventDefault();
      event.stopPropagation();
      reset();
      start.focus();
    }
  });
  listen(grid, "blur", event => {
    if (sample && event.relatedTarget !== cancel) reset("Calibration interrupted. Try again.");
  });
  listen(window, "blur", () => { if (sample) reset("Calibration interrupted. Try again."); });
  listen(fields.closest("details"), "toggle", event => {
    if (!event.target.open && (sample || recommendation !== null)) reset();
  });
  signal.addEventListener("abort", () => clearInterval(timer), { once: true });
  return {
    reset,
    get measuring() { return Boolean(sample); },
    get webViewOnly() { return desktop && source === "browser"; },
    get nativeActive() { return source ? source === "native" : nativePoint; },
    native(status) {
      nativePoint = Boolean(status.rawStick);
      receive("native", status.rawStick, status.deviceEpoch);
    },
    browser(pad) {
      if (!sample) return;
      const { axes } = getBinding();
      const value = token => pad.axes[token.index] * (token.invert ? -1 : 1);
      receive("browser", pad ? [value(axes.x), value(axes.y)] : null, pad && [pad.index, pad.id].join(":"));
    },
  };
}
