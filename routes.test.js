import test from "node:test";
import assert from "node:assert/strict";
// Deliberately a DOM-stub smoke test, not a real browser or accessibility test.
test("eight route render functions produce named, finite HTML",async()=>{
 const elements=new Map();
 const element=(key)=>{if(!elements.has(key))elements.set(key,{innerHTML:"",textContent:"",dataset:{},value:"",focus(){},querySelectorAll(){return[]}});return elements.get(key);};
 globalThis.document={querySelector:element,getElementById:element,documentElement:{dataset:{theme:"dark"}},title:""};
 globalThis.location={hash:"#executive"};const listeners={};
 globalThis.window={addEventListener:(name,fn)=>{listeners[name]=fn}};
 try {
 await import("./app.js");
 const routes={executive:"Executive Overview",manufacturing:"Manufacturing Intelligence",geospatial:"Geospatial Intelligence",network:"Network Intelligence",statistics:"Statistical Analytics",strategy:"Strategic Insights",data:"Data Explorer",reports:"Reports &amp; Documentation"};
 for(const [route,title] of Object.entries(routes)){
  location.hash="#"+route;listeners.hashchange();
  assert.ok(element("#main").innerHTML.includes("<h1>"+title.replace("&amp;","&")+"</h1>"),route+" title");
  assert.ok(!element("#main").innerHTML.includes("undefined"),route+" undefined");
  assert.ok(!element("#main").innerHTML.includes("NaN"),route+" NaN");
  assert.ok(element("#nav").innerHTML.includes('href="#'+route+'" aria-current="page"'));
 }
 element("#theme").onclick();assert.equal(document.documentElement.dataset.theme,"light");
 element("#theme").onclick();assert.equal(document.documentElement.dataset.theme,"dark");
 }finally{delete globalThis.document;delete globalThis.location;delete globalThis.window;}
});
