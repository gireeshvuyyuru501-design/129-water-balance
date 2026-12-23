// Water Balance — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  let d=a-b-c;
  return [b+c,d,a?100*d/a:0]
}
if(typeof module!=='undefined')module.exports=score
