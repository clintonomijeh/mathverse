Shared-system extraction roadmap:
- The supplied application currently keeps shared game API/state/navigation helpers in js/core.js and js/main.js.
- Future refactors can move storage, audio, progression, navigation, physics, particles and controls into dedicated modules.
- Move code in small tested steps; do not duplicate the existing global state or game API.
