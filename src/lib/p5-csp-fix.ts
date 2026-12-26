// p5.js (v1.x) bundles an older regenerator-runtime whose initialization runs:
//   try { regeneratorRuntime = t } catch (e) { Function("r", "regeneratorRuntime = r")(t) }
// In ES modules (strict mode), assigning to an undeclared global throws ReferenceError,
// falling into the catch block and calling Function(), which is blocked by CSP without
// 'unsafe-eval'. Pre-declaring the property on globalThis lets the try-block assignment
// succeed without invoking Function().
if (!('regeneratorRuntime' in globalThis)) {
  (globalThis as Record<string, unknown>).regeneratorRuntime = undefined;
}
