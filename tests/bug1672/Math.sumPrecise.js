/*---
flags: [qjs:set-interrupt-handler]
negative:
  phase: runtime
  type: InternalError
---*/
Math.sumPrecise(Array.prototype.keys.call({length: 2**53-1}))
