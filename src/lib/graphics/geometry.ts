/** Framework-neutral geometry. No DOM or runtime dependencies. */
export type Point={x:number;y:number};
export type Sample={x:number;y:number|null;label?:string};
export type Domain=readonly [number,number];
export type HeatCell={row:number;column:number;value:number|null};
export type Pixel={x:number;y:number;intensity:number};
export function scale(value:number,domain:Domain,range:Domain):number{
 if(![value,...domain,...range].every(Number.isFinite)||domain[0]>=domain[1])throw new RangeError('Invalid scale');
 const span=domain[1]-domain[0];if(!Number.isFinite(span))throw new RangeError('Domain overflow');
 const result=range[0]+(value-domain[0])/span*(range[1]-range[0]);
 if(!Number.isFinite(result))throw new RangeError('Scale overflow');return result;
}
export function lineSegments(samples:readonly Sample[],xDomain:Domain,yDomain:Domain,width=280,height=120):Point[][]{
 if(!Number.isFinite(width)||!Number.isFinite(height)||width<=0||height<=0)throw new RangeError('Invalid dimensions');
 scale(xDomain[0],xDomain,[0,width]);scale(yDomain[0],yDomain,[height,0]);
 const segments:Point[][]=[];let current:Point[]=[];let previous=-Infinity;
 for(const s of samples){
  if(!Number.isFinite(s.x)||s.x<=previous||s.x<xDomain[0]||s.x>xDomain[1])throw new RangeError('Expected ordered samples inside domain');
  previous=s.x;
  if(s.y===null){if(current.length)segments.push(current);current=[];continue;}
  if(!Number.isFinite(s.y)||s.y<yDomain[0]||s.y>yDomain[1])throw new RangeError('Invalid sample');
  current.push({x:scale(s.x,xDomain,[0,width]),y:scale(s.y,yDomain,[height,0])});
 }
 if(current.length)segments.push(current);return segments;
}
export function scatterPoints(samples:readonly {x:number;y:number}[],xd:Domain,yd:Domain,width=280,height=120):Point[]{
 if(!Number.isFinite(width)||!Number.isFinite(height)||width<=0||height<=0)throw new RangeError('Invalid dimensions');
 scale(xd[0],xd,[0,width]);scale(yd[0],yd,[height,0]);
 return samples.map(s=>{if(s.x<xd[0]||s.x>xd[1]||s.y<yd[0]||s.y>yd[1])throw new RangeError('Point outside domain');return {x:scale(s.x,xd,[0,width]),y:scale(s.y,yd,[height,0])}});
}
export function heatMatrix(cells:readonly HeatCell[],rows:number,columns:number,max:number){
 if(!Number.isInteger(rows)||!Number.isInteger(columns)||rows<1||columns<1||rows*columns>4096||!Number.isFinite(max)||max<=0)throw new RangeError('Invalid heatmap');
 const values=new Map<string,number|null>();
 for(const c of cells){const k=c.row+':'+c.column;if(!Number.isInteger(c.row)||!Number.isInteger(c.column)||c.row<0||c.row>=rows||c.column<0||c.column>=columns||values.has(k)||c.value!==null&&(!Number.isFinite(c.value)||c.value<0||c.value>max))throw new RangeError('Invalid cell');values.set(k,c.value);}
 return Array.from({length:rows*columns},(_,i)=>{const row=Math.floor(i/columns),column=i%columns,value=values.get(row+':'+column)??null;return {row,column,value,intensity:value===null?null:value/max}});
}
export function radarPoints(values:readonly number[],radius=50,center=60):Point[]{
 if(values.length<3||values.length>32||!Number.isFinite(radius)||radius<=0||!Number.isFinite(center)||values.some(v=>!Number.isFinite(v)||v<0||v>1))throw new RangeError('Invalid radar');
 return values.map((v,i)=>{const a=i*2*Math.PI/values.length-Math.PI/2;return {x:center+radius*v*Math.cos(a),y:center+radius*v*Math.sin(a)}});
}
export function distribution(values:readonly number[],count=100):number[]{
 if(!Number.isInteger(count)||count<1||count>4096||!values.length||values.some(v=>!Number.isFinite(v)||v<0))throw new RangeError('Invalid distribution');
 const total=values.reduce((a,b)=>a+b,0);if(!Number.isFinite(total)||total<=0)throw new RangeError('Invalid total');
 const exact=values.map(v=>v/total*count),result=exact.map(Math.floor);
 const order=exact.map((v,i)=>({i,rest:v-result[i]})).sort((a,b)=>b.rest-a.rest||a.i-b.i);
 let remaining=count-result.reduce((a,b)=>a+b,0);
 for(const item of order){if(remaining<=0)break;result[item.i]++;remaining--;}
 return result;
}
export function histogram(values:readonly number[],edges:readonly number[]):number[]{
 if(edges.length<2||edges.some((v,i)=>!Number.isFinite(v)||i>0&&v<=edges[i-1]))throw new RangeError('Invalid bin boundaries');
 const result=Array(edges.length-1).fill(0) as number[];
 for(const v of values){if(!Number.isFinite(v)||v<edges[0]||v>edges[edges.length-1])throw new RangeError('Value outside bins');const i=v===edges[edges.length-1]?result.length-1:edges.findIndex((e,j)=>j>0&&v<e)-1;result[i]++;}
 return result;
}
export function daySeries(days:readonly {date:string;value:number|null}[]){
 const seen=new Set<string>();
 return days.map(d=>{
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d.date))throw new RangeError('Invalid date');
 const time=Date.parse(d.date+'T00:00:00Z');
 if(!Number.isFinite(time)||new Date(time).toISOString().slice(0,10)!==d.date||seen.has(d.date)||d.value!==null&&(!Number.isFinite(d.value)||d.value<0))throw new RangeError('Invalid day');
 seen.add(d.date);return {...d,time};
 }).sort((a,b)=>a.time-b.time);
}
export function rasterPixels(values:readonly number[],columns:number,rows:number):Pixel[]{
 if(!Number.isInteger(columns)||!Number.isInteger(rows)||columns<1||rows<1||columns*rows>16384||values.length!==columns*rows||values.some(v=>!Number.isFinite(v)||v<0||v>1))throw new RangeError('Invalid raster');
 return values.map((intensity,i)=>({x:i%columns,y:Math.floor(i/columns),intensity}));
}
export function asciiRaster(values:readonly number[],columns:number,rows:number,palette=' .:-=+*#%@'):string{
 if(palette.length<2)throw new RangeError('Invalid palette');
 const pixels=rasterPixels(values,columns,rows);
 return Array.from({length:rows},(_,y)=>pixels.slice(y*columns,(y+1)*columns).map(p=>palette[Math.round(p.intensity*(palette.length-1))]).join('')).join('\n');
}
export function spherePixels(columns=28,rows=28):Pixel[]{
 if(!Number.isInteger(columns)||!Number.isInteger(rows)||columns<1||rows<1||columns*rows>16384)throw new RangeError('Invalid sphere dimensions');
 const values=Array.from({length:columns*rows},(_,i)=>{const x=((i%columns)+.5)/columns*2-1,y=(Math.floor(i/columns)+.5)/rows*2-1;const r=x*x+y*y;return r>1?0:Math.min(1,.15+.85*Math.max(0,(-x-y+Math.sqrt(1-r))/Math.sqrt(3)));});
 return rasterPixels(values,columns,rows);
}
