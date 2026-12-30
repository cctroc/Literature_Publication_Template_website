"use strict";
const byId = id => document.getElementById(id);
const menu = byId("menu-toggle"), nav = byId("nav");
menu.addEventListener("click", () => {const open = nav.classList.toggle("open"); menu.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));
const tabs = [...document.querySelectorAll('[role="tab"]')];
function activateTab(tab, focus=false){
 for(const item of tabs){const active=item===tab;item.setAttribute("aria-selected",String(active));item.tabIndex=active?0:-1;byId(item.getAttribute("aria-controls")).hidden=!active;}
 if(focus)tab.focus();
}
tabs.forEach((tab,i)=>{
 tab.addEventListener("click",()=>activateTab(tab));
 tab.addEventListener("keydown",event=>{
  const index=event.key==="ArrowRight"?(i+1)%tabs.length:event.key==="ArrowLeft"?(i+tabs.length-1)%tabs.length:event.key==="Home"?0:event.key==="End"?tabs.length-1:null;
  if(index!==null){event.preventDefault();activateTab(tabs[index],true);}
 });
});
const fieldIds=["p","e","c","o"], defaults=["Maintenance hemodialysis patients","Elevated serum iPTH","Reference iPTH category","All-cause mortality"];
function question(){
 const values=fieldIds.map(id=>byId(id).value.trim()), mode=byId("mode").value;
 byId("e-label").textContent=mode==="pico"?"Intervention / 介入":"Exposure / 暴露";
 byId("question-result").textContent=values.every(Boolean)?
 (mode==="pico"?`Among ${values[0]}, what is the effect of ${values[1]}, compared with ${values[2]}, on ${values[3]}?`:`Among ${values[0]}, how does ${values[1]}, compared with ${values[2]}, relate to ${values[3]}?`):"Complete all four fields to generate a question. / 請填寫所有欄位。";
 byId("copy-question").disabled=!values.every(Boolean);
 byId("copy-status").textContent="";
}
[...fieldIds,"mode"].forEach(id=>byId(id).addEventListener("input",question));
byId("reset-question").addEventListener("click",()=>{byId("mode").value="peco";fieldIds.forEach((id,i)=>byId(id).value=defaults[i]);question();});
async function copyText(text,status){
 try{if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(text);}else{const temp=document.createElement("textarea");temp.value=text;temp.style.position="fixed";temp.style.left="-10000px";document.body.append(temp);temp.select();const ok=document.execCommand("copy");temp.remove();if(!ok)throw Error("Copy unavailable");}status.textContent="Copied / 已複製";}
 catch{status.textContent="Copy unavailable. Select the displayed text manually. / 複製失敗，請手動選取文字。";}
}
byId("copy-question").addEventListener("click",()=>copyText(byId("question-result").textContent,byId("copy-status")));
question();
const categories={reporting:"Reporting / 報告",ai:"AI & prediction / AI 與預測",ethics:"Ethics & clinical evidence / 倫理與實證"};
function renderGuidelines(){
 const query=byId("guideline-search").value.trim().toLowerCase(), category=byId("guideline-filter").value;
 const rows=window.SPH_GUIDELINES.filter(g=>(category==="all"||g[1]===category)&&g.join(" ").toLowerCase().includes(query));
 const tbody=byId("guideline-body");tbody.replaceChildren();
 byId("guideline-count").textContent=`${rows.length} of ${window.SPH_GUIDELINES.length} references / 筆指引`;
 for(const [name,type,purpose,example,source,url] of rows){
 const tr=document.createElement("tr"),td=document.createElement("td"),strong=document.createElement("span"),tag=document.createElement("span");
 strong.className="guideline-name";strong.textContent=name;tag.className="guideline-tag";tag.textContent=categories[type];td.append(strong,tag);tr.append(td);
 for(const content of [purpose,example]){const cell=document.createElement("td");cell.textContent=content;tr.append(cell);}
 const cell=document.createElement("td"),a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=source+" ↗";cell.append(a);tr.append(cell);tbody.append(tr);
 }
 if(!rows.length){const row=document.createElement("tr"),cell=document.createElement("td");cell.colSpan=4;cell.textContent="No matching references. / 無符合的指引。";row.append(cell);tbody.append(row);}
}
byId("guideline-search").addEventListener("input",renderGuidelines);byId("guideline-filter").addEventListener("change",renderGuidelines);
document.querySelectorAll("[data-filter]").forEach(a=>a.addEventListener("click",()=>{byId("guideline-filter").value="all";byId("guideline-search").value=a.dataset.filter;renderGuidelines();}));
renderGuidelines();
const items=[
["Research question and objectives clearly defined","研究問題及目的明確"],
["Study design and methodology justified","研究設計與方法有合理依據"],
["IRB determination and consent requirements documented","倫理審查與同意需求已記錄"],
["Data quality and missing data evaluated","資料品質與缺失值已評估"],
["Statistical methods and code independently verified","統計與程式已獨立驗證"],
["Results consistent with tables and figures","結果與圖表一致"],
["Limitations and potential biases disclosed","限制及潛在偏差已揭露"],
["References verified against original publications","引文皆經原始文獻核對"],
["Relevant reporting guideline checklist completed","適用報告指引已完成"],
["AI usage, funding and conflicts disclosed as applicable","適當揭露 AI、資助與利益衝突"],
["Conclusions supported by actual study findings","結論由實際研究結果支持"],
["Target journal submission requirements reviewed","目標期刊投稿需求已確認"]
];
const checkboxes=[];
for(const [index,[en,zh]] of items.entries()){
 const label=document.createElement("label"),input=document.createElement("input"),span=document.createElement("span"),small=document.createElement("small");
 label.className="check-item";input.type="checkbox";input.id="check-"+index;span.textContent=en;small.textContent=zh;small.lang="zh-Hant";span.append(small);label.append(input,span);byId("check-items").append(label);checkboxes.push(input);input.addEventListener("change",updateChecks);
}
function updateChecks(){const n=checkboxes.filter(x=>x.checked).length,percent=Math.round(n/items.length*100);byId("check-count").textContent=`${n} of ${items.length} completed / 已完成`;byId("percent").textContent=percent+"%";byId("progress-fill").style.width=percent+"%";document.querySelector(".progress").setAttribute("aria-valuenow",String(percent));byId("check-status").textContent="";}
byId("reset-checklist").addEventListener("click",()=>{checkboxes.forEach(x=>x.checked=false);updateChecks();});
byId("copy-checklist").addEventListener("click",()=>copyText("SPH Manuscript readiness (self-assessed)\n"+items.map(([en,zh],i)=>`${checkboxes[i].checked?"[x]":"[ ]"} ${en} / ${zh}`).join("\n")+"\n"+byId("check-count").textContent,byId("check-status")));
updateChecks();
