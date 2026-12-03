export type Datum = { label: string; value: number };
export type Dot = { x: number; y: number; active: boolean };
/** Discrete bar marks. Exact values remain in the data table. */
export function barMatrix(data: readonly Datum[], rows=12): {dots:Dot[]; maximum:number} {
  if (!Number.isInteger(rows) || rows<1 || rows>100) throw new RangeError('Invalid row count');
  if (data.some(d=>!Number.isFinite(d.value)||d.value<0)) throw new RangeError('Expected finite non-negative values');
  const maximum=Math.max(0,...data.map(d=>d.value));
  return {maximum,dots:data.flatMap((d,i)=>Array.from({length:rows},(_,j)=>({
    x:24+i*40,y:132-j*9,active:maximum>0 && j<Math.round(d.value/maximum*rows)
  })))};
}
export function ringMatrix(value:number, count=60):Dot[] {
  if (!Number.isFinite(value)||value<0||value>100||!Number.isInteger(count)||count<1||count>360) throw new RangeError('Invalid progress');
  return Array.from({length:count},(_,i)=>({x:80+58*Math.cos(i*2*Math.PI/count-Math.PI/2),y:80+58*Math.sin(i*2*Math.PI/count-Math.PI/2),active:i<Math.round(value/100*count)}));
}
