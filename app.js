import {production,operations,departments,months,nodes,edges,parcels,metrics,mean,centrality,describe,correlation,scoreSites,sensitivity} from "./analytics.js";
const routes=[
 ["executive","Executive Overview","▥","Synthetic operational snapshot"],
 ["manufacturing","Manufacturing Intelligence","▤","Illustrative output, quality and utilization"],
 ["geospatial","Geospatial Intelligence","◇","Abstract planning schematic and transparent suitability method"],
 ["network","Network Intelligence","⌘","Fictional stakeholder associations"],
 ["statistics","Statistical Analytics","∿","Exploratory summaries and relationships"],
 ["strategy","Strategic Insights","↗","Evidence-based interpretation of the simulated results"],
 ["data","Data Explorer","▦","Inspect the generated source records"],
 ["reports","Reports & Documentation","▧","Download synthetic analytical reports"]
];
const main=document.querySelector("#main"), nav=document.querySelector("#nav"), theme=document.querySelector("#theme");
const nf=(n,d=0)=>n===null?"—":n.toLocaleString("en",{maximumFractionDigits:d,minimumFractionDigits:d});
const esc=v=>String(v??"—").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const metric=(label,value,note="")=>`<article class="kpi"><small>${label}</small><strong>${value}</strong><small>${note}</small></article>`;
const panel=(title,content)=>`<section class="panel"><h2>${title}</h2>${content}</section>`;
const grid=items=>`<div class="grid">${items.join("")}</div>`;
const table=(cols,rows,caption="")=>`<div class="table-wrap"><table>${caption?`<caption>${esc(caption)}</caption>`:""}<thead><tr>${cols.map(c=>`<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((v,i)=>i===0?`<th scope="row">${esc(v)}</th>`:`<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const bars=(items,max)=>`<div class="chart">${items.map(([label,value,display])=>`<div class="barrow"><span>${esc(label)}</span><div class="track" aria-hidden="true"><div class="bar" style="width:${Math.min(100,Math.max(0,value/max*100))}%"></div></div><b>${esc(display)}</b></div>`).join("")}</div>`;
const select=(id,label,values)=>`<label class="field" for="${id}">${label}<select id="${id}"><option value="">All</option>${values.map(v=>`<option>${esc(v)}</option>`).join("")}</select></label>`;
let filters={month:"",department:""}, dataDomain="production", query="", weights=[1,1,1];
const current=()=>routes.find(r=>r[0]===location.hash.slice(1))||routes[0];
const all=metrics();
function executive(){
 return grid([metric("Production observations",nf(all.productionRows),"Generated observations"),metric("Operational records",nf(all.operationRows),"Separate generated source"),metric("Mean utilization",nf(all.utilization,1)+"%","Production observations"),metric("Delivery performance",nf(all.delivery,1)+"%","Operational mean")])+ `<div class="cols">${panel("Mean output by synthetic month",bars(months.map(m=>[m,mean(production.filter(p=>p.month===m),"output"),nf(mean(production.filter(p=>p.month===m),"output"))]),2000))}${panel("Operational snapshot",table(["Measure","Result"],[["Units",nf(all.units)],["Revenue (USD)",nf(all.revenue)],["Gross profit (USD)",nf(all.profit)],["Observed demo nodes",nodes.length],["Demo associations",edges.length]]))}</div>`+panel("Data boundaries","<p>Production and operational datasets are independent. The example map uses abstract diagram coordinates, and the network is generated specifically for this demo.</p>");
}
function manufacturing(){
 const p=production.filter(r=>(!filters.month||r.month===filters.month)&&(!filters.department||r.department===filters.department));
 const m=metrics(p,operations);
 return `<div class="controls">${select("month","Synthetic month",months)}${select("department","Department",departments)}</div>`+grid([metric("Observations",nf(m.productionRows)),metric("Mean output",nf(m.output),"Units / observation"),metric("Mean defect rate",nf(m.defect,2)+"%"),metric("Mean availability",nf(m.availability,1)+"%")])+panel("Utilization by department",bars(departments.map(d=>[d,mean(p.filter(r=>r.department===d),"utilization")??0,p.some(r=>r.department===d)?nf(mean(p.filter(r=>r.department===d),"utilization"),1)+"%":"Not selected"]),100))+panel("Separate operational data",table(["Measure","Result"],[["Total units",nf(all.units)],["Revenue (USD)",nf(all.revenue)],["Gross profit (USD)",nf(all.profit)],["Mean delivery",nf(all.delivery,2)+"%"]]));
}
function map(){
 return `<svg class="diagram" viewBox="0 0 100 100" role="img" aria-label="Abstract fictional site plan. Sites A, B and C are eligible; Site D intersects a fictional exclusion zone. Not a geographic map."><rect x="6" y="6" width="88" height="88" rx="3" fill="none" stroke="var(--border)" stroke-width="1"/><path d="M 6 48 H 94 M 41 6 V 94" stroke="var(--muted)" stroke-width="5" fill="none"/><rect x="55" y="58" width="38" height="34" fill="var(--pink)" opacity=".16"/>${parcels.map(p=>`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="2" fill="${p.constraint?"var(--pink)":"var(--green)"}" opacity=".25" stroke="${p.constraint?"var(--pink)":"var(--green)"}" stroke-width=".7"/><text x="${p.x+3}" y="${p.y+8}">${p.id}</text><text x="${p.x+3}" y="${p.y+14}">${p.constraint?"Excluded":"Eligible"}</text>`).join("")}</svg>`;
}
function geospatial(){
 const scored=scoreSites(weights);
 return '<div class="callout">Fictional plan units, not GPS coordinates. Criteria are simulated normalized benefit scores; equal weights are illustrative, not an approved site-selection policy.</div>'+ `<div class="cols">${panel("Abstract site plan",map())}${panel("Suitability model",`<p class="muted">Weighted mean of access, levelness and capacity. Exclusion overrides score.</p><div class="weights">${["Access","Levelness","Capacity"].map((l,i)=>`<label class="field" for="weight${i}">${l}<input id="weight${i}" type="number" min="0" max="100" step="1" value="${weights[i]}"></label>`).join("")}<button id="apply">Apply weights</button></div><div id="weight-status" role="status" class="status"></div><div id="score-table">${siteTable(scored)}</div>`)}</div>`+panel("Sensitivity · fixed comparison scenarios",table(["Scenario","Leading eligible site","Score"],sensitivity().map(s=>[s.scenario,s.winner,nf(s.score,2)]),"All scenarios use the same fictional inputs and exclusion rule."));
}
function siteTable(scored){return table(["Candidate","Access","Level","Capacity","Score"],scored.map(p=>[p.id,p.access,p.level,p.capacity,p.constraint?"Excluded":nf(p.score,2)]));}
function network(){
 const pos=Object.fromEntries(nodes.map((n,i)=>[n.id,[50+39*Math.cos(i*Math.PI/6),50+39*Math.sin(i*Math.PI/6)]]));
 const svg=`<svg class="diagram" viewBox="0 0 100 100" role="img" aria-label="Fictional undirected network of 12 nodes and 19 edges">${edges.map(([a,b])=>`<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}"/>`).join("")}${nodes.map(n=>`<circle cx="${pos[n.id][0]}" cy="${pos[n.id][1]}" r="4.4" fill="var(--accent)"/><text x="${pos[n.id][0]}" y="${pos[n.id][1]+8}" text-anchor="middle">${n.id}</text>`).join("")}</svg>`;
 return grid([metric("Observed nodes",nodes.length),metric("Associations",edges.length),metric("Graph type","Simple","Undirected / unweighted"),metric("Density",nf(edges.length/(nodes.length*(nodes.length-1)/2)*100,1)+"%")])+`<div class="cols">${panel("Synthetic association map",svg)}${panel("Centrality",table(["Node","Group","Degree","Harmonic"],centrality().map(n=>[n.id,n.group,n.degree,nf(n.harmonic,3)])))}</div>`;
}
function statistics(){
 const fields=["utilization","defect","output","availability"];
 return panel("Production descriptive statistics",table(["Field","Count","Mean","SD","Min","Median","Max"],fields.map(k=>{const d=describe(production,k);return [k,d.count,...["mean","sd","min","median","max"].map(x=>nf(d[x],2))]})))+panel("Pearson correlation matrix",table(["Field",...fields],fields.map(a=>[a,...fields.map(b=>nf(correlation(production,a,b),3))])))+'<div class="callout">Correlation describes the generated sample. This is not a causal claim, real forecast or validated production model.</div>';
}
function strategy(){
 const s=scoreSites()[0];
 return `<div class="cols">${panel("Manufacturing",`<p>Mean simulated utilization is <strong>${nf(all.utilization,1)}%</strong>, and mean defect rate is <strong>${nf(all.defect,2)}%</strong>. Compare both indicators within the same production grain.</p>`)}${panel("Operations",`<p>Separate generated operations record ${nf(all.units)} units and a mean delivery rate of ${nf(all.delivery,1)}%. This does not establish a time-series trend in any real factory.</p>`)}</div><div class="cols">${panel("Network",`<p>${centrality()[0].id} has the highest observed degree (${centrality()[0].degree}) in this fictional graph; degree is not commercial influence.</p>`)}${panel("Spatial",`<p>${s.id} leads under illustrative equal weights (${nf(s.score,2)}). A real decision requires actual reviewed criteria, exclusions, data and stakeholder approval.</p>`)}</div>`;
}
function dataRows(){
 const rows=dataDomain==="production"?production:operations, keys=Object.keys(rows[0]);
 const found=rows.filter(r=>Object.values(r).some(v=>String(v).toLowerCase().includes(query.toLowerCase())));
 return table(keys,found.slice(0,40).map(r=>keys.map(k=>r[k])),`Showing ${Math.min(40,found.length)} of ${found.length} matches (maximum 40 in preview).`);
}
function data(){
 return `<div class="controls"><label class="field" for="domain">Dataset<select id="domain"><option value="production" ${dataDomain==="production"?"selected":""}>Production</option><option value="operations" ${dataDomain==="operations"?"selected":""}>Operations</option></select></label><label class="field" for="search">Filter records<input type="search" id="search" value="${esc(query)}" placeholder="ID, month, value"></label></div>`+panel("Generated records",`<div id="records">${dataRows()}</div>`);
}
const reportsData={
 "production":()=>metrics().productionRows&&{records:production,summary:metrics()},
 "operations":()=>({records:operations,summary:metrics()}),
 "statistics":()=>Object.fromEntries(["utilization","defect","output","availability"].map(k=>[k,describe(production,k)])),
 "network":()=>({nodes:centrality(),edges}),
 "spatial":()=>({coordinateSystem:"abstract plan units",sites:scoreSites(),sensitivity:sensitivity()}),
 "strategy":()=>({simulatedSummary:all,exampleEqualWeights:scoreSites()[0].id}),
 "quality":()=>({productionCount:production.length,operationsCount:operations.length,allSynthetic:true,distinctProductionIDs:new Set(production.map(p=>p.id)).size,distinctOperationIDs:new Set(operations.map(p=>p.id)).size})
};
function reports(){return panel("Synthetic report catalogue",`<div class="report-grid">${Object.keys(reportsData).map(k=>`<article><h3>${k[0].toUpperCase()+k.slice(1)} report</h3><span class="badge">Generated demo data</span><br><button data-report="${k}">Download ${k} JSON</button></article>`).join("")}</div><p id="download-status" class="status" role="status"></p>`)+panel("Method and governance","<p>No real coursework, coordinates, users, or backend services are included. This is a standalone static demonstration of the module concepts, not the production system.</p>");}
const views={executive,manufacturing,geospatial,network,statistics,strategy,data,reports};
function render(){
 const r=current();
 document.title=`${r[1]} | INDUSTRIA IQ Synthetic Demo`;
 nav.innerHTML=routes.map(([id,label,icon])=>`<a href="#${id}" ${id===r[0]?'aria-current="page"':""}><span aria-hidden="true">${icon}</span>${label}</a>`).join("");
 document.querySelector("#breadcrumb").textContent="Workspace / "+r[1];
 main.innerHTML=`<div class="hero"><p class="eyebrow">INDUSTRIA IQ · Synthetic demonstration</p><h1>${r[1]}</h1><p class="muted">${r[3]}</p></div>`+views[r[0]]();
 if(r[0]==="manufacturing"){for(const id of ["month","department"]){const el=document.getElementById(id);el.value=filters[id];el.onchange=()=>{filters[id]=el.value;render();document.getElementById(id).focus()}}}
 if(r[0]==="geospatial")document.getElementById("apply").onclick=()=>{const status=document.getElementById("weight-status");try{const w=weights.map((_,i)=>document.getElementById("weight"+i).valueAsNumber);if(w.some(v=>v>100))throw Error("Each weight must be at most 100.");const s=scoreSites(w);weights=w;document.getElementById("score-table").innerHTML=siteTable(s);status.textContent="Updated ranking for fictional inputs.";}catch(e){status.textContent=e.message;}};
 if(r[0]==="data"){document.getElementById("domain").onchange=e=>{dataDomain=e.target.value;document.getElementById("records").innerHTML=dataRows()};document.getElementById("search").oninput=e=>{query=e.target.value;document.getElementById("records").innerHTML=dataRows()};}
 if(r[0]==="reports")main.querySelectorAll("[data-report]").forEach(b=>b.onclick=()=>{const k=b.dataset.report;const a=document.createElement("a");const url=URL.createObjectURL(new Blob([JSON.stringify({synthetic:true,report:k,data:reportsData[k]()},null,2)],{type:"application/json"}));a.href=url;a.download=`synthetic-${k}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);document.getElementById("download-status").textContent=`Prepared ${k} report download.`;});
}
theme.onclick=()=>{const light=document.documentElement.dataset.theme==="dark";document.documentElement.dataset.theme=light?"light":"dark";theme.textContent=light?"Dark theme":"Light theme";};
window.addEventListener("hashchange",()=>{render();main.focus()});render();
