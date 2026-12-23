const score=require('./engine.js'), assert=require('node:assert/strict')
const s={},normal=[100,91,7],stress=[100,63,5]
assert.ok(score(normal,s)[2]<=10)
const result=score(stress)[2]
assert.ok(Math.abs(result-32)<0.02,String(result))
assert.throws(()=>score([]))
assert.throws(()=>score(normal.map(()=>NaN)))
for(let i=0;i<4;i++)assert.ok(score(stress,s).every(x=>x===null||Number.isFinite(x)))
