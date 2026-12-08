// Custom function for api-lifecycle-strict.yaml. Not a built-in: runs under
// Spectral and OpenLint custom-function loading. Input: the OpenAPI info object.
//   functionOptions.check = "order" -> x-sunset must not precede x-deprecated
//   functionOptions.check = "past"  -> x-sunset date is already in the past
// Dates that are not YYYY-MM-DD strings are skipped (the format rules report them).
const DATE = /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/;

export default function lifecycleDates(info, opts) {
  if (!info || typeof info !== 'object') return [];
  const dep = info['x-deprecated'];
  const sun = info['x-sunset'];
  const ok = (d) => typeof d === 'string' && DATE.test(d);
  if (opts && opts.check === 'order') {
    if (ok(dep) && ok(sun) && sun < dep) {
      return [{ message: `info.x-sunset (${sun}) precedes info.x-deprecated (${dep})`, path: ['info', 'x-sunset'] }];
    }
  } else if (opts && opts.check === 'past') {
    const today = new Date().toISOString().slice(0, 10);
    if (ok(sun) && sun < today) {
      return [{ message: `info.x-sunset (${sun}) is in the past; the register shows this API as retired`, path: ['info', 'x-sunset'] }];
    }
  }
  return [];
}
