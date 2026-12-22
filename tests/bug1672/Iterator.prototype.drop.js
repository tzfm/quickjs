/*---
flags: [qjs:set-interrupt-handler]
negative:
  phase: runtime
  type: InternalError
---*/
Array.prototype.keys.call({length: 2**53-1}).drop(Infinity).next()
