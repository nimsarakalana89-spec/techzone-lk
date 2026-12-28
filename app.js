const catalog = window.TECHZONE_DEVICES || [];
const grid = document.getElementById("deviceGrid");
const search = document.getElementById("searchInput");
const count = document.getElementById("resultCount");
let activeFilter = "All";
const $ = id => document.getElementById(id);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderDevices(){
  const term = search.value.trim().toLowerCase();
  const matches = catalog.filter(d => (activeFilter === "All" || d.type === activeFilter) &&
    [d.name,d.brand,d.type,d.chip,d.ram,d.storage,d.display].join(" ").toLowerCase().includes(term));
  count.textContent = `${matches.length} device${matches.length===1?"":"s"}`;
  grid.innerHTML = matches.length ? matches.map(d => `<article class="device-card">
    <div class="device-icon">${esc(d.icon)}</div><div class="device-tag">${esc(d.type.toUpperCase())} · ${esc(d.brand.toUpperCase())}</div>
    <h3>${esc(d.name)}</h3><div class="device-spec">${esc(d.chip)}<br>${esc(d.ram)}</div>
    <a class="text-link" href="#${esc(d.id)}" data-device="${esc(d.id)}">View specifications →</a></article>`).join("") :
    `<div class="empty">No matching devices found. Try another model or category.</div>`;
}
function fillSelects(){
  const opts = catalog.map(d=>`<option value="${esc(d.id)}">${esc(d.name)}</option>`).join("");
  $("deviceOne").innerHTML=opts; $("deviceTwo").innerHTML=opts;
  if(catalog.length>1) $("deviceTwo").selectedIndex=1;
  renderCompare();
}
function renderCompare(){
  const a=catalog.find(d=>d.id===$("deviceOne").value)||catalog[0];
  const b=catalog.find(d=>d.id===$("deviceTwo").value)||catalog[1]||catalog[0];
  $("compareNameOne").textContent=a?.name||"Device one";
  $("compareNameTwo").textContent=b?.name||"Device two";
  const rows=[["Category","type"],["Brand","brand"],["Processor / Chip","chip"],["RAM","ram"],["Storage","storage"],["Display / Graphics","display"]];
  $("compareBody").innerHTML=rows.map(([label,key])=>`<tr><td>${label}</td><td>${esc(a?.[key]||"Not listed")}</td><td>${esc(b?.[key]||"Not listed")}</td></tr>`).join("");
}
function openDetails(id){
  const d=catalog.find(x=>x.id===id); if(!d)return;
  $("dialogContent").innerHTML=`<h2>${esc(d.name)}</h2><p>${esc(d.notes)}</p><dl>
    <dt>Category</dt><dd>${esc(d.type)}</dd><dt>Brand</dt><dd>${esc(d.brand)}</dd>
    <dt>Processor</dt><dd>${esc(d.chip)}</dd><dt>RAM</dt><dd>${esc(d.ram)}</dd>
    <dt>Storage</dt><dd>${esc(d.storage)}</dd><dt>Display</dt><dd>${esc(d.display)}</dd></dl>`;
  $("deviceDialog").showModal();
}
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderDevices()});
search.addEventListener("input",renderDevices);
$("clearSearch").addEventListener("click",()=>{search.value="";activeFilter="All";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));renderDevices()});
grid.addEventListener("click",e=>{const a=e.target.closest("[data-device]");if(!a)return;e.preventDefault();openDetails(a.dataset.device)});
$("deviceOne").addEventListener("change",renderCompare);$("deviceTwo").addEventListener("change",renderCompare);
$("dialogClose").addEventListener("click",()=>$("deviceDialog").close());
$("deviceDialog").addEventListener("click",e=>{if(e.target===$("deviceDialog"))$("deviceDialog").close()});
$("year").textContent=new Date().getFullYear();
renderDevices();fillSelects();