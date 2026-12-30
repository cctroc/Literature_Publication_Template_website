/* Lightweight DOM contract test, independent of a browser. */
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const root=path.resolve(__dirname,".."),html=fs.readFileSync(path.join(root,"index.html"),"utf8");
class Element{constructor(){this.attrs={};this.children=[];this.handlers={};this.style={};this.value="";this.textContent="";this.classList={toggle:()=>true,remove:()=>{}};}
addEventListener(type,fn){this.handlers[type]=fn}
setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]}
append(...kids){this.children.push(...kids)}replaceChildren(){this.children=[]}querySelectorAll(){return []}focus(){}remove(){}select(){}
emit(type,event={}){return this.handlers[type](event)}}
const ids=new Map();for(const m of html.matchAll(/\bid="([^"]+)"/g)){assert(!ids.has(m[1]),"duplicate id "+m[1]);ids.set(m[1],new Element());}
for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.has(m[1]),"broken anchor "+m[1]);
for(const m of html.matchAll(/(?:src|href)="([^"#]+\.(?:js|css))"/g))assert(fs.existsSync(path.join(root,m[1])),"missing asset "+m[1]);
assert(fs.existsSync(path.join(root,"assets","images","sph-hero.jpg")));
const byId=id=>{assert(ids.has(id),"unknown id "+id);return ids.get(id)};
for(const [id,v] of Object.entries({p:"Patients",e:"High iPTH",c:"Reference",o:"Mortality",mode:"peco","guideline-filter":"all"}))byId(id).value=v;
const tabs=["intro","method","results","discuss","conclude"].map(id=>{const el=byId("tab-"+id);el.setAttribute("aria-controls","panel-"+id);return el});
const progress=new Element();
const document={getElementById:byId,querySelectorAll:q=>q==='[role="tab"]'?tabs:[],querySelector:q=>progress,createElement:()=>new Element(),body:new Element()};
const window={};const sandbox=vm.createContext({window,document,navigator:{},console});vm.runInContext(fs.readFileSync(path.join(root,"data/guidelines.js"),"utf8"),sandbox);vm.runInContext(fs.readFileSync(path.join(root,"assets/js/main.js"),"utf8"),sandbox);
assert.equal(window.SPH_GUIDELINES.length,16);
assert.match(byId("question-result").textContent,/Patients.*High iPTH.*Reference.*Mortality/);
byId("mode").value="pico";byId("mode").emit("input");assert.match(byId("question-result").textContent,/effect of/);
byId("p").value="";byId("p").emit("input");assert.equal(byId("copy-question").disabled,true);
byId("reset-question").emit("click");assert.match(byId("question-result").textContent,/Maintenance hemodialysis/);
tabs[2].emit("click");assert.equal(tabs[2].attrs["aria-selected"],"true");assert.equal(byId("panel-intro").hidden,true);assert.equal(byId("panel-results").hidden,false);
assert.equal(byId("guideline-body").children.length,16);
byId("guideline-search").value="STROBE";byId("guideline-search").emit("input");assert.match(byId("guideline-count").textContent,/^1 of 16/);
byId("guideline-search").value="";byId("guideline-filter").value="ai";byId("guideline-filter").emit("change");assert.match(byId("guideline-count").textContent,/^4 of 16/);
byId("guideline-search").value="missing";byId("guideline-search").emit("input");assert.match(byId("guideline-count").textContent,/^0 of 16/);
const checks=byId("check-items").children.map(x=>x.children[0]);assert.equal(checks.length,12);checks.forEach(c=>{c.checked=true;c.emit("change")});assert.equal(byId("percent").textContent,"100%");byId("reset-checklist").emit("click");assert.equal(byId("percent").textContent,"0%");
console.log("PASS: HTML IDs/anchors/assets; 16 guideline entries; question modes and reset; manuscript tab; search/category/no matches; 12-item checklist and reset.");
