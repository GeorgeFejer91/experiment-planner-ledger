import { UI_PRESET_IDS } from "./ui-contracts.js";

const devices = [
  {
    id: "keyboard", label: "Keyboard",
    controls: { arrowKeys: "Arrow keys", wasd: "WASD", ijkl: "IJKL" },
    art: `<rect x="3" y="12" width="90" height="40" rx="6"/>
      <g stroke-width="5" stroke-dasharray="5 3" stroke-linecap="butt">
        <path d="M10 21h77M10 29h45M10 37h45M10 45h13"/>
        <path d="M26 45h28" stroke-dasharray="none"/>
      </g>
      <g class="device-action" data-highlight="arrow-keys" stroke="none">
        <rect x="70" y="27" width="9" height="9" rx="2"/>
        <rect x="59" y="38" width="9" height="9" rx="2"/>
        <rect x="70" y="38" width="9" height="9" rx="2"/>
        <rect x="81" y="38" width="9" height="9" rx="2"/>
      </g>
      <path class="device-action" data-highlight="wasd" stroke-width="5" stroke-linecap="butt" d="M18 29h5M10 37h5m3 0h5m3 0h5"/>
      <path class="device-action" data-highlight="ijkl" stroke-width="5" stroke-linecap="butt" d="M42 29h5M34 37h5m3 0h5m3 0h5"/>
      <path d="m72 33 2.5-3 2.5 3m-11 7-3 2.5 3 2.5m6-4 2.5 3 2.5-3m7-1 3 2.5-3 2.5" stroke="var(--accent-ink)" stroke-width="1.5"/>`,
  },
  {
    id: "mouse", label: "Mouse",
    controls: { pointerGrid: "Movement", mouseButtonsWheel: "Buttons and wheel" },
    art: `<rect x="29" y="3" width="38" height="58" rx="19"/>
      <path data-highlight="mouse-wheel" fill="none" d="M30 27v-5a18 18 0 0 1 36 0v5Z"/>
      <path d="M48 4v23M30 27h36"/>
      <rect data-highlight="mouse-wheel" x="44" y="10" width="8" height="14" rx="4"/>
      <path class="device-action" data-highlight="pointer-grid" fill="none" d="M20 20v24m-5-19 5-5 5 5M15 39l5 5 5-5M71 32h20m-15-5-5 5 5 5m10-10 5 5-5 5"/>`,
  },
  {
    id: "trackpad", label: "Trackpad",
    controls: { pointerGrid: "Slide one finger on a Synaptics trackpad. Lifting clears the rating. Select Trackpad again in the player." },
    art: `<rect x="11" y="6" width="74" height="52" rx="6"/>
      <path d="M12 47h72M48 47v10"/>
      <path class="device-action" fill="none" d="M48 12v28M32 26h32m-21-9 5-5 5 5M43 35l5 5 5-5M37 21l-5 5 5 5m22-10 5 5-5 5"/>
      <circle class="device-action" cx="48" cy="26" r="5" stroke="var(--surface-quiet)"/>`,
  },
  {
    id: "gamepad", label: "Gamepad",
    controls: { gamepadDpad: "D-pad", gamepadLeftStick: "Left stick", gamepadRightStick: "Right stick" },
    art: `<path d="M33 10h30c12-5 21 3 24 15l5 21c2 11-7 15-14 8L67 43H29L18 54C11 61 2 57 4 46l5-21C12 13 21 5 33 10Z"/>
      <path d="M40 21h4m8 0h4"/>
      <path class="device-action" data-highlight="gamepad-dpad" d="M21 17h6v5h5v6h-5v5h-6v-5h-5v-6h5Z" stroke="none"/>
      <g fill="currentColor" stroke="none">
        <circle cx="72" cy="18" r="3"/><circle cx="79" cy="25" r="3"/>
        <circle cx="65" cy="25" r="3"/><circle cx="72" cy="32" r="3"/>
      </g>
      <circle class="device-action" data-highlight="gamepad-left-stick" cx="39" cy="35" r="5.5"/>
      <circle class="device-action" data-highlight="gamepad-right-stick" cx="57" cy="35" r="5.5"/>`,
  },
];

function button(preset, label, active, device) {
  const icon = device ? `<span class="device-icon"><svg viewBox="0 0 96 64" preserveAspectRatio="xMidYMid meet"
    aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.5"
    stroke-linejoin="round" stroke-linecap="round">${device.art}</svg></span>` : "";
  return `<button type="button" data-input-preset="${UI_PRESET_IDS[preset]}" aria-pressed="${active}"
    ${device ? `data-input-device="${device.id}"` : ""}>${icon}
    <span data-fit-text data-fit-text-preferred="inherit" data-fit-text-lines="2">${label}</span></button>`;
}

function deviceFor(preset, pointerDevice = "mouse") {
  if (preset === "pointerGrid") return pointerDevice;
  if (preset === "numpad") return "keyboard";
  return devices.find(device => Object.hasOwn(device.controls, preset))?.id ?? "custom";
}

export function inputDeviceMarkup(initial) {
  const selected = deviceFor(initial);
  const choices = devices.map(device => button(Object.keys(device.controls)[0], device.label,
    device.id === selected, device)).join("");
  const details = devices.map(({ id, label, controls }) => {
    const entries = Object.entries(controls);
    const hidden = id === selected ? "" : " hidden";
    const content = entries.length === 1 ? `<p class="field-help">${entries[0][1]}</p>`
      : `<div class="device-choices" role="group" aria-label="${label} controls">
        ${entries.map(([key, text]) => button(key, text, id === selected && key === initial)).join("")}</div>`;
    return `<div data-device-controls="${id}"${hidden}>${content}</div>`;
  }).join("");
  return `<input id="input-preset" type="hidden" value="${UI_PRESET_IDS[initial]}">
    <div class="device-picker">
      <span class="field-label" id="input-device-label">Input device</span>
      <div class="device-choices" role="group" aria-labelledby="input-device-label">${choices}</div>
      ${details}
      <p class="field-help" data-device-help="numpad" hidden>Saved keypad bindings are active. Edit them in Custom bindings.</p>
      <p class="field-help" data-device-help="mouseButtonsWheel" hidden>Scroll for up and down. Right-click for left and left-click for right.</p>
      <div class="mouse-motion" data-device-help="pointerGrid" hidden>
        <label><span data-fit-text data-fit-text-lines="2">Mouse control</span>
          <select id="mouse-mode"><option value="relative">Relative (locked)</option><option value="absolute">Absolute (grid)</option></select>
        </label>
        <label id="mouse-travel-label"><span data-fit-text data-fit-text-lines="2">Travel (% of screen height)</span>
          <input id="mouse-travel" type="number" min="10" max="200" step="1" value="60" aria-describedby="mouse-motion-help">
        </label>
        <p id="mouse-motion-help" class="field-help"></p>
      </div>
      <p class="field-help" data-device-controls="custom" hidden>Custom bindings are active. Choosing a device replaces them.</p>
    </div>`;
}

export function syncInputDevices(root, preset, pointerDevice) {
  const selected = deviceFor(preset, pointerDevice);
  for (const choice of root.querySelectorAll("[data-input-preset]")) {
    const active = choice.dataset.inputDevice ? choice.dataset.inputDevice === selected
      : choice.dataset.inputPreset === UI_PRESET_IDS[preset] && choice.closest("[data-device-controls]").dataset.deviceControls === selected;
    choice.setAttribute("aria-pressed", String(active));
    for (const part of choice.querySelectorAll("[data-highlight]")) {
      part.classList.toggle("device-action", part.dataset.highlight === (active ? UI_PRESET_IDS[preset] : choice.dataset.inputPreset));
    }
  }
  for (const group of root.querySelectorAll("[data-device-controls], [data-device-help]")) {
    const hidden = group.dataset.deviceHelp
      ? group.dataset.deviceHelp !== preset || selected === "trackpad"
      : group.dataset.deviceControls !== selected;
    if (group.hidden !== hidden) group.hidden = hidden;
  }
}
