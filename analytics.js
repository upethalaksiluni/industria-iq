// All values are generated specifically for this demonstrator. No real records.
export const departments = ["Cutting","Assembly","Finishing"];
export const months = ["Jan","Feb","Mar","Apr","May","Jun"];
const rnd = (() => { let s=91327; return () => ((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296); })();
const round = (n,p=2)=> Number(n.toFixed(p));
export const production = Array.from({length:120},(_,i)=>{
  const utilization=round(63+rnd()*33), defect=round(1.2+rnd()*4.2);
  return {id:`P-${String(i+1).padStart(3,"0")}`,month:months[Math.floor(i/20)],department:departments[i%3],utilization,defect,output:Math.round(520+utilization*12-defect*31+rnd()*260),availability:round(89+rnd()*10)};
});
export const operations=Array.from({length:90},(_,i)=>{
  const units=500+Math.floor(rnd()*1700);
  const revenue=round(units*(8+rnd()*7)), cost=round(revenue*(.64+rnd()*.19));
  return {id:`O-${String(i+1).padStart(3,"0")}`,month:months[Math.floor(i/15)],units,revenue,profit:round(revenue-cost),delivery:round(85+rnd()*14)};
});
export const nodes=Array.from({length:12},(_,i)=>({id:`S${String(i+1).padStart(2,"0")}`,group:["Supplier","Plant","Logistics"][i%3]}));
export const edges=[[0,1],[0,3],[0,6],[0,9],[1,2],[1,4],[1,7],[2,5],[2,8],[2,11],[3,4],[4,5],[4,7],[5,8],[6,7],[7,8],[8,11],[9,10],[10,11]].map(([a,b])=>[nodes[a].id,nodes[b].id]);
export const parcels=[
  {id:"Site A",x:11,y:15,w:24,h:23,access:84,level:72,capacity:65,constraint: false},
  {id:"Site B",x:47,y:13,w:28,h:29,access:61,level:88,capacity:90,constraint:false},
  {id:"Site C",x:15,y:59,w:31,h:25,access:90,level:60,capacity:75,constraint:false},
  {id:"Site D",x:60,y:63,w:28,h:24,access:73,level:81,capacity:83,constraint:true},
];
export const sum=(rows,k)=>rows.reduce((a,r)=>a+r[k],0);
export const mean=(rows,k)=>rows.length?sum(rows,k)/rows.length:null;
export function metrics(p=production,o=operations){
 return {productionRows:p.length,operationRows:o.length,output:mean(p,"output"),utilization:mean(p,"utilization"),defect:mean(p,"defect"),availability:mean(p,"availability"),units:sum(o,"units"),revenue:sum(o,"revenue"),profit:sum(o,"profit"),delivery:mean(o,"delivery")};
}
export function centrality(){
 const adj=new Map(nodes.map(n=>[n.id,new Set()]));
 for(const [a,b] of edges){adj.get(a).add(b);adj.get(b).add(a);}
 return nodes.map(n=>{ const dist=new Map([[n.id,0]]), queue=[n.id]; for(let i=0;i<queue.length;i++){for(const v of adj.get(queue[i])){if(!dist.has(v)){dist.set(v,dist.get(queue[i])+1);queue.push(v);}}}
 return {...n,degree:adj.get(n.id).size,harmonic:[...dist.values()].filter(v=>v>0).reduce((s,v)=>s+1/v,0)/(nodes.length-1)};}).sort((a,b)=>b.degree-a.degree||a.id.localeCompare(b.id));
}
export function describe(rows,k){
 const values=rows.map(r=>r[k]).sort((a,b)=>a-b);
 if(!values.length)return {count:0,mean:null,sd:null,min:null,median:null,max:null};
 const m=mean(rows,k), mid=Math.floor(values.length/2);
 return {count:values.length,mean:m,sd:values.length>1?Math.sqrt(values.reduce((s,x)=>s+(x-m)**2,0)/(values.length-1)):null,min:values[0],median:values.length%2?values[mid]:(values[mid-1]+values[mid])/2,max:values.at(-1)};
}
export function correlation(rows,a,b){
 const x=mean(rows,a),y=mean(rows,b);
 const cov=rows.reduce((s,r)=>s+(r[a]-x)*(r[b]-y),0);
 const xx=rows.reduce((s,r)=>s+(r[a]-x)**2,0), yy=rows.reduce((s,r)=>s+(r[b]-y)**2,0);
 return xx>0&&yy>0?cov/Math.sqrt(xx*yy):null;
}
export function scoreSites(weights=[1,1,1]){
 if(weights.length!==3||weights.some(v=>!Number.isFinite(v)||v<0)||weights.every(v=>v===0))throw new Error("Use three nonnegative weights, at least one positive.");
 const total=weights.reduce((a,b)=>a+b,0);
 return parcels.map(p=>({...p,score:p.constraint?null:(p.access*weights[0]+p.level*weights[1]+p.capacity*weights[2])/total})).sort((a,b)=>(b.score??-1)-(a.score??-1));
}
export function sensitivity(){
 return [[1,1,1],[3,1,1],[1,3,1],[1,1,3]].map((w,i)=>({scenario:["Equal","Access priority","Level priority","Capacity priority"][i],winner:scoreSites(w)[0].id,score:scoreSites(w)[0].score}));
}
