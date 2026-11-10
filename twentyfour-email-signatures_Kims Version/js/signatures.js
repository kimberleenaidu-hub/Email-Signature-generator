/* TwentyFour email signature studio
   Three email-safe table layouts. Animated artwork is a GIF (the only animated format mail clients accept);
   all contact details stay as live, tappable text. */
const DESIGNS = [
  {id:1, file:"sig1-surge.gif", name:"Surge",
   note:"A zig-zag pattern from the brand kit charges across the banner with a yellow scan edge, the headline cuts in, and the 24 roundel lands with a burst."},
  {id:2, file:"sig2-cap.gif", name:"Cap blueprint",
   note:"Innovation meets product: a cap is drawn like a blueprint, fills with brand yellow, and the 24 roundel is stamped onto the front panel."},
  {id:3, file:"sig3-orbit.gif", name:"Orbit",
   note:"A dark brand card with a rotating ring of ‘Innovation • Branding • Made in Africa’ around the roundel. 24 ticks, one lit and travelling. Loops smoothly."}
];

const $ = id => document.getElementById(id);
const v = id => ($(id) ? $(id).value.trim() : "");
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const digits = s => s.replace(/[^\d+]/g,"");

/* Email-safe font stack: recipients without Modelica fall back to Arial */
const FONT = "font-family:'BwModelica','BW Modelica',Modelica,Arial,Helvetica,sans-serif;";
const TBL  = "border-collapse:collapse;" + FONT;
const BLACK="#231f20", YELLOW="#ffe800", GREY="#5b5657", LINE="#c9c9c9";

function data(){
  const o={}; ["name","title","co","tel","mob","wa","email","addr","hours","loc","li","fb","ig","reg"].forEach(k=>o[k]=v("f_"+k));
  return o;
}
const sep = c => `&nbsp;<span style="color:${c};">|</span>&nbsp;`;

function contacts(d, ink, lab, inline){
  const a=`color:${ink};text-decoration:none;`, r=[];
  if(d.tel)   r.push(`<b style="color:${lab};">T</b>&nbsp; <a href="tel:${digits(d.tel)}" style="${a}">${esc(d.tel)}</a>`);
  if(d.mob)   r.push(`<b style="color:${lab};">M</b>&nbsp; <a href="tel:${digits(d.mob)}" style="${a}">${esc(d.mob)}</a>`);
  if(d.wa)    r.push(`<b style="color:${lab};">WA</b>&nbsp; <a href="https://wa.me/${digits(d.wa).replace("+","")}" style="${a}">${esc(d.wa)}</a>`);
  if(d.email) r.push(`<b style="color:${lab};">E</b>&nbsp; <a href="mailto:${esc(d.email)}" style="${a}">${esc(d.email)}</a>`);
  r.push(`<b style="color:${lab};">W</b>&nbsp; <a href="https://www.twentyfour.store" style="${a}font-weight:bold;">twentyfour.store</a>`);
  return r.join(inline ? sep(LINE) : "<br>");
}
function locations(d, upper){
  let parts = d.loc.split("|").map(s=>s.trim()).filter(Boolean);
  if(upper) parts = parts.map(s=>s.toUpperCase());
  return parts.map(esc).join(sep(upper ? "#000000" : LINE));
}
function extras(d){ return [d.addr,d.hours].filter(Boolean).map(esc).join(sep(LINE)); }
function socials(d, c, s){
  const st=`color:${c};font-weight:bold;text-decoration:none;`, o=[];
  if(d.fb) o.push(`<a href="${esc(d.fb)}" style="${st}">Facebook</a>`);
  if(d.ig) o.push(`<a href="${esc(d.ig)}" style="${st}">Instagram</a>`);
  if(d.li) o.push(`<a href="${esc(d.li)}" style="${st}">LinkedIn</a>`);
  return o.join(sep(s||LINE));
}
function legal(d, cols){
  return `<tr><td colspan="${cols||1}" style="padding-top:12px;font-size:9px;line-height:13px;color:#8a8a8a;">${d.reg?esc(d.reg)+"<br>":""}This email and any attachments are confidential and intended only for the addressee. If you received it in error, please notify the sender and delete it.</td></tr>`;
}
function img(src,w,h,alt,bg){
  return `<a href="https://www.twentyfour.store" style="text-decoration:none;"><img src="${src}" width="${w}" height="${h}" alt="${alt}" style="display:block;border:0;width:${w}px;max-width:100%;height:auto;${bg?`background:${bg};`:""}"></a>`;
}
function nameBlock(d, c1, c2, size){
  size = size||20;
  const co = d.co ? `, <b style="color:${c1};">${esc(d.co)}</b>` : "";
  return `<div style="font-size:${size}px;font-weight:bold;color:${c1};line-height:${size+4}px;">${esc(d.name)}</div>`+
         `<div style="font-size:12px;color:${c2};line-height:18px;">${esc(d.title)}${co}</div>`;
}
function footer(d){
  const rows=[locations(d), extras(d), socials(d,"#000000")].filter(Boolean);
  return rows.join("<br>");
}

const LAYOUT = {
/* 1. SURGE: full-width animated banner, details beneath */
1:(d,s)=>`<table cellpadding="0" cellspacing="0" border="0" width="560" style="${TBL}max-width:560px;">
<tr><td colspan="2" bgcolor="${BLACK}" style="background:${BLACK};">${img(s,560,120,"TwentyFour | Innovation is our brand",BLACK)}</td></tr>
<tr><td valign="top" style="padding:14px 16px 0 0;">${nameBlock(d,"#000000",GREY)}</td>
<td valign="top" style="padding:14px 0 0;font-size:12px;color:#353535;line-height:19px;white-space:nowrap;">${contacts(d,"#353535","#000000")}</td></tr>
<tr><td colspan="2" style="padding-top:12px;"><table cellpadding="0" cellspacing="0" border="0" width="100%" style="${TBL}"><tr><td style="border-top:3px solid ${YELLOW};padding-top:8px;font-size:11px;color:${GREY};line-height:16px;">${footer(d)}</td></tr></table></td></tr>
${legal(d,2)}</table>`,

/* 2. CAP BLUEPRINT: square animated tile left, details right */
2:(d,s)=>`<table cellpadding="0" cellspacing="0" border="0" style="${TBL}">
<tr><td valign="top" width="200" bgcolor="${BLACK}" style="width:200px;background:${BLACK};">${img(s,200,160,"TwentyFour | Your brand on every head",BLACK)}</td>
<td valign="top" style="padding:6px 0 0 20px;">${nameBlock(d,"#000000",GREY,21)}
<div style="width:48px;height:4px;background:${YELLOW};margin:10px 0;font-size:1px;line-height:4px;">&nbsp;</div>
<div style="font-size:12px;color:#353535;line-height:19px;">${contacts(d,"#353535","#000000")}</div></td></tr>
<tr><td colspan="2" style="padding-top:10px;border-bottom:0;font-size:11px;color:${GREY};line-height:16px;">${footer(d)}</td></tr>
${legal(d,2)}</table>`,

/* 3. ORBIT: dark brand card with spinning ring */
3:(d,s)=>`<table cellpadding="0" cellspacing="0" border="0" width="560" style="${TBL}max-width:560px;">
<tr><td valign="middle" width="160" bgcolor="${BLACK}" style="width:160px;background:${BLACK};">${img(s,160,160,"TwentyFour | Innovation, branding, made in Africa",BLACK)}</td>
<td valign="middle" bgcolor="${BLACK}" style="background:${BLACK};padding:14px 18px 14px 6px;">${nameBlock(d,"#ffffff","#e0e0e0",21)}
<div style="width:48px;height:4px;background:${YELLOW};margin:10px 0 8px;font-size:1px;line-height:4px;">&nbsp;</div>
<div style="font-size:12px;color:#e0e0e0;line-height:19px;">${contacts(d,"#ffffff",YELLOW)}</div></td></tr>
<tr><td colspan="2" bgcolor="${YELLOW}" style="background:${YELLOW};padding:8px 18px;font-size:11px;font-weight:bold;color:#000000;line-height:15px;">${locations(d,true)}</td></tr>
${(extras(d)||socials(d,"#000000"))?`<tr><td colspan="2" style="padding-top:8px;font-size:11px;color:${GREY};line-height:16px;">${[extras(d),socials(d,"#000000")].filter(Boolean).join("<br>")}</td></tr>`:""}
${legal(d,2)}</table>`
};

/* ---------- page wiring ---------- */
const list=$("list");
DESIGNS.forEach(x=>{
  list.insertAdjacentHTML("beforeend",
  `<section class="panel"><h2><span class="n">${x.id}</span>${x.name}</h2><p>${x.note}</p>
   <div class="stage" id="st${x.id}"></div>
   <div class="actions"><button data-copy="${x.id}">Copy signature</button><button class="alt" data-code="${x.id}">Show HTML</button><button class="alt" data-dl="${x.id}">Download .html</button><span class="toast" role="status"></span></div>
   <textarea readonly aria-label="Signature HTML ${x.id}"></textarea></section>`);
});
function html(id){ const x=DESIGNS[id-1]; return LAYOUT[id](data(), GIFS[x.file]); }
function render(){
  DESIGNS.forEach(x=>{
    $("st"+x.id).innerHTML=html(x.id);
    const ta=document.querySelector(`[data-code="${x.id}"]`).closest(".panel").querySelector("textarea");
    if(ta.classList.contains("show")) ta.value=html(x.id);
  });
}
document.querySelectorAll("input").forEach(i=>i.addEventListener("input",render));
function flash(b,m){ const t=b.parentElement.querySelector(".toast"); t.textContent=m; setTimeout(()=>t.textContent="",3500); }
document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{
  const h=html(+b.dataset.copy), tmp=document.createElement("div"); tmp.innerHTML=h;
  const ok="Copied, with the animation embedded.";
  try{
    await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([h],{type:"text/html"}),"text/plain":new Blob([tmp.innerText],{type:"text/plain"})})]);
    flash(b,ok);
  }catch(e){
    tmp.style.position="fixed"; tmp.style.left="-9999px"; document.body.appendChild(tmp);
    const r=document.createRange(); r.selectNodeContents(tmp); const s=getSelection(); s.removeAllRanges(); s.addRange(r);
    try{ document.execCommand("copy"); flash(b,ok); }catch(e2){ flash(b,"Copy was blocked here. Use Show HTML instead."); }
    s.removeAllRanges(); tmp.remove();
  }
}));
document.querySelectorAll("[data-code]").forEach(b=>b.addEventListener("click",()=>{
  const ta=b.closest(".panel").querySelector("textarea"); ta.classList.toggle("show"); ta.value=html(+b.dataset.code);
  b.textContent=ta.classList.contains("show")?"Hide HTML":"Show HTML";
}));
document.querySelectorAll("[data-dl]").forEach(b=>b.addEventListener("click",()=>{
  const id=+b.dataset.dl, x=DESIGNS[id-1];
  const doc=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(v("f_name"))} signature</title></head><body>${html(id)}</body></html>`;
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([doc],{type:"text/html"}));
  a.download=`signature-${x.name.toLowerCase().replace(/\s+/g,"-")}.html`; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}));
render();
