/*---
flags: [qjs:set-interrupt-handler]
negative:
  phase: runtime
  type: InternalError
---*/
new Set([-1]).isDisjointFrom({size: 0, has() {}, keys: () => Array.prototype.keys.call({length: 2**53-1})})
