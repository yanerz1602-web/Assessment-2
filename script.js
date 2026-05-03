const accessibilityControls = [
  {
    buttonId: 'toggle-text-size',
    target: document.body,
    attribute: 'data-large-text',
    storageKey: 'bigPlanetariumLargeText',
  },
  {
    buttonId: 'toggle-contrast',
    target: document.body,
    attribute: 'data-high-contrast',
    storageKey: 'bigPlanetariumHighContrast',
  },
  {
    buttonId: 'toggle-motion',
    target: document.documentElement,
    attribute: 'data-reduce-motion',
    storageKey: 'bigPlanetariumReduceMotion',
  },
];

function setControlState(button, target, attribute, enabled) {
  button.setAttribute('aria-pressed', enabled.toString());
  if (enabled) {
    target.setAttribute(attribute, 'true');
  } else {
    target.removeAttribute(attribute);
  }
}

function loadAccessibilitySettings() {
  accessibilityControls.forEach((control) => {
    const button = document.getElementById(control.buttonId);
    if (!button) return;

    const storedValue = localStorage.getItem(control.storageKey) === 'true';
    setControlState(button, control.target, control.attribute, storedValue);

    button.addEventListener('click', () => {
      const isActive = button.getAttribute('aria-pressed') === 'true';
      const nextState = !isActive;
      setControlState(button, control.target, control.attribute, nextState);
      localStorage.setItem(control.storageKey, nextState.toString());
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadAccessibilitySettings);
} else {
  loadAccessibilitySettings();
}
