{

const ico={
lift:'<path d="M12 2v6M8 8h8l-1 3H9z M12 11v3a3 3 0 1 1-3 3"/><path d="M4 22h16"/>',
haul:'<path d="M2 17V7h11v10M13 10h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
crate:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10M7.5 5l9 4"/>',
load:'<path d="M4 20V6M4 9h6v11M10 14h5a3 3 0 0 1 3 3v3"/><circle cx="7" cy="20" r="1.6"/><circle cx="16" cy="20" r="1.6"/><path d="M14 3h6v6h-6z"/>',
rig:'<path d="M12 2v5"/><path d="M8 7h8v4a4 4 0 0 1-8 0z"/><path d="M6 21l6-6 6 6M12 15v6"/>',
truck:'<path d="M1 16V6h13v10M14 9h4.5L22 13v3h-8"/><circle cx="5.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/><path d="M4 9h6"/>',
move:'<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M10 3l2-2 2 2M10 21l2 2 2-2M3 10l-2 2 2 2M21 10l2 2-2 2"/>',
dig:'<path d="M2 20h12v-4H2zM4 16v-3h6l2 3"/><path d="M12 13l4-8 5 4-3 4"/><path d="M18 13l3 3h-4"/>'};
const svcs=[
['lift','Crane lifting','Crane-assisted lifting for heavy, oversized or hard-to-reach loads, with professional equipment and experienced operators for construction materials, machinery and containers.'],
['haul','Hauling','Prompt, professional hauling for homes, businesses and worksites, from bulky items and junk clearing to green waste removal.'],
['crate','Crating and barrier packing','Custom wooden crates plus sealed barrier packing with industrial plastic wraps, foil barriers and desiccants, protecting machinery and electronics from moisture, dust and damage.'],
['load','Machine loading and unloading','Safe loading and unloading of heavy machinery onto and off trucks at your plant, warehouse or port, using forklifts, cranes and proper rigging gear.'],
['rig','Rigging','Lifting, moving and positioning industrial machinery, structural steel and oversized loads with specialised tools, trained riggers and careful precision.'],
['truck','Transport','Reliable delivery of goods of all sizes, from single items to full truckloads, locally, regionally or long distance, with the right vehicle and experienced drivers.'],
['move','Machine relocation','End-to-end moves of heavy, delicate or high-value machinery within a site or across the country, from disassembly and lifting to transport and reinstallation.'],
['dig','Heavy equipment rental','Well-maintained, high-performance machinery for construction, landscaping, demolition and industrial work, on short-term or long-term hire.']];
const $=s=>document.querySelector(s);const IMG=document.documentElement.dataset.img||'img/';
const sv=$('#svcs');if(sv)sv.innerHTML=svcs.slice(0,+(sv.dataset.limit||8)).map(s=>`<article class="card rv"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ico[s[0]]}</svg></div><h3>${s[1]}</h3><p>${s[2]}</p></article>`).join('');
const clients=[['amkor','Amkor Technology'],['nippon-sanso','Nippon Sanso'],['db-schenker','DB Schenker'],['schneider','Schneider Electric'],['ptgi','Pilipinas Trade Gas Inc.']];
const logos=clients.map(c=>`<img src="${IMG}client-${c[0]}.png" alt="${c[1]}" loading="lazy">`).join('');
if($('#track'))$('#track').innerHTML=logos+logos+logos+logos;
const gal=[
['tank-transport.webp','Loading a tank onto a flatbed trailer','big'],
['apollo-rigging.webp','Crane and forklift rigging at a commercial building',''],
['tank-lift.webp','Tandem lift of a storage tank',''],
['forklift-loading.webp','Moving equipment into a cleanroom facility','wide'],
['truck-loading.webp','Forklift loading of crated cargo',''],
['warehouse-crating.webp','Crating and packing inside a warehouse',''],
['hero-forklift.webp','Forklift handling of a crated load','wide']];
const gl=$('#gal');if(gl)gl.innerHTML=gal.slice(0,+(gl.dataset.limit||99)).map((g,i)=>`<button class="${g[2]}" data-i="${i}" aria-label="Enlarge: ${g[1]}"><img src="${IMG}${g[0]}" alt="${g[1]}" loading="lazy"><span class="cap">${g[1]}</span></button>`).join('');
const faqs=[["Where is MUCV Hauling Services based?", "Our head office is in Dasmariñas City, Cavite. We serve industrial clients across Luzon, including Metro Manila, and take on projects in Visayas and Mindanao."], ["What services do you offer?", "Crane lifting, rigging, hauling, crating and barrier packing, machine loading and unloading, machine relocation, transport, and heavy equipment rental."], ["How do I get a quote?", "Send the quote form on our contact page with your scope of work and start date, call +63 956 165 0877 or (046) 840 1690, or email mel.mucv@gmail.com."], ["What are your office hours?", "Monday to Friday, 8:00 AM to 5:30 PM, and Saturday, 8:00 AM to 12:00 PM."], ["Do you rent heavy equipment short-term and long-term?", "Yes. We rent well-maintained heavy equipment for construction, landscaping, demolition and industrial projects, on short-term or long-term hire."], ["Do you take projects outside Luzon?", "Yes. Our crews have completed projects across Luzon, Visayas and Mindanao for industrial clients."], ["Can you build crates for export shipping?", "Yes. We build durable, custom wooden crates for transport, storage and international shipping, and can add barrier packing to protect against moisture and dust."], ["Can you move machinery within the same site?", "Yes. Our machine relocation service covers moves within a site or across the country, from disassembly and lifting to transport and reinstallation."]];
if($('#faqs'))$('#faqs').innerHTML=faqs.map((f,i)=>`<details${i?'':' open'}><summary>${f[0]}<i aria-hidden="true"></i></summary><p>${f[1]}</p></details>`).join('');

/* header, menu */
const hd=$('#hd'),menu=$('#menu');
const onScroll=()=>hd.classList.toggle('sc',scrollY>10);addEventListener('scroll',onScroll,{passive:true});onScroll();
menu.addEventListener('click',()=>{const o=hd.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>{hd.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const navs=[...document.querySelectorAll('#nav a')];

/* mobile quick-contact bar: shows after the hero, hides while the quote form is on screen */
const mb=$('#mbar');
if(mb){
  const q=$('#quote');if(q)mb.querySelector('.quote').setAttribute('href','#quote');
  let qv=false;
  const upd=()=>mb.classList.toggle('show',scrollY>240&&!qv);
  if(q&&'IntersectionObserver' in window){const qo=new IntersectionObserver(es=>{qv=es[0].isIntersecting;upd()},{threshold:.1});qo.observe(q)}
  addEventListener('scroll',upd,{passive:true});upd();
}

/* reveal and counters */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const count=el=>{const n=+el.dataset.n,s=el.dataset.s||'';if(reduce){el.textContent=n+s;return}const t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1400),e=1-(1-p)**3;el.textContent=Math.round(n*e)+s;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const rvo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(count);rvo.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(el.parentElement.children.length>2?(i%4)*80:0)+'ms';rvo.observe(el)});
}

/* lightbox */
if($('#gal')&&$('#lb')){
const lb=$('#lb'),lbi=$('#lbi');let cur=0;
const show=i=>{cur=(i+gal.length)%gal.length;lbi.src=IMG+gal[cur][0];lbi.alt=gal[cur][1];$('#lbc').textContent=gal[cur][1]};
$('#gal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;show(+b.dataset.i);if(lb.showModal)lb.showModal()});
$('#lbp').onclick=()=>show(cur-1);$('#lbn').onclick=()=>show(cur+1);$('#lbx').onclick=()=>lb.close();
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});

}
/* quote form */
if($('#qf')){
/* Where requests go: FormSubmit forwards each request by email. Change TO to another inbox if needed.
   The first request triggers a one-time activation email to that inbox. */
const TO='lhawrence.t@gmail.com';
const ENDPOINT='https://formsubmit.co/ajax/'+TO;
const LIVE=/(^|\.)mucv-haulingservices\.com$|\.pages\.dev$|\.github\.io$/.test(location.hostname);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('#svpick').innerHTML=svcs.map((s,i)=>`<label class="pick"><input type="checkbox" name="services" value="${s[1]}" id="sv${i}"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ico[s[0]]}</svg></span>${s[1]}</label>`).join('');
$('#extras').innerHTML=['Crating','Barrier packing','Disassembly','Reinstallation','Storage','Forklift on site'].map((x,i)=>`<label class="chk"><input type="checkbox" name="extras" value="${x}" id="ex${i}"><span>${x}</span></label>`).join('');
$('#via').innerHTML=['Phone call','SMS or Viber','Email'].map((x,i)=>`<label class="chk"><input type="radio" name="contact_via" value="${x}" id="via${i}"${i?'':' checked'}><span>${x}</span></label>`).join('');
const qf=$('#qf'),sts=[...qf.querySelectorAll('.st')],lis=[...document.querySelectorAll('#steps li')];
let step=0;
const vals=n=>[...qf.querySelectorAll(`[name="${n}"]:checked`)].map(i=>i.value);
const checkStep=i=>{
  let good=true;const st=sts[i];
  if(i===0){const ok=vals('services').length>0;st.classList.toggle('bad',!ok);if(!ok){good=false;st.querySelector('input').focus()}}
  st.querySelectorAll('[required]').forEach(el=>{
    const v=el.type==='checkbox'?el.checked:el.type==='email'?/^\S+@\S+\.\S+$/.test(el.value.trim()):el.type==='tel'?el.value.replace(/\D/g,'').length>=7:el.value.trim();
    const f=el.closest('.f');if(f)f.classList.toggle('bad',!v);el.setAttribute('aria-invalid',!v);
    if(!v&&good){el.focus();good=false}});
  return good};
const summary=()=>{const rows=[['Services',vals('services').join(', ')],['Load',$('#items').value],['Heaviest',$('#wt').value],['Size',$('#dim').value],['Extras',vals('extras').join(', ')],['From',$('#from').value],['To',$('#to').value],['Date',$('#dt').value],['Timing',$('#st').value]].filter(r=>String(r[1]).trim());
  $('#sum').innerHTML='<h4>Your request so far</h4><dl>'+rows.map(r=>`<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')+'</dl>'};
const go=i=>{step=i;sts.forEach((s,k)=>s.classList.toggle('on',k===i));lis.forEach((l,k)=>{l.classList.toggle('on',k===i);l.classList.toggle('dn',k<i)});
  $('#bar').style.width=(i+1)*25+'%';$('#back').hidden=i===0;$('#next').hidden=i===3;$('#send').hidden=i!==3;
  if(i===3)summary();
  const top=qf.getBoundingClientRect().top;if(top<0)qf.scrollIntoView({behavior:reduce?'auto':'smooth'});
  const first=sts[i].querySelector('input,textarea,select');if(first&&i)setTimeout(()=>first.focus({preventScroll:true}),50)};
$('#next').addEventListener('click',()=>{if(checkStep(step))go(step+1)});
$('#back').addEventListener('click',()=>go(step-1));
qf.addEventListener('change',e=>{if(e.target.name==='services')sts[0].classList.remove('bad');const f=e.target.closest('.f');if(f&&f.classList.contains('bad'))checkStep(step)});
qf.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'&&step<3){e.preventDefault();$('#next').click()}});
qf.addEventListener('submit',async e=>{
  e.preventDefault();if(!checkStep(3))return;
  if($('#hp').value)return;
  const ok=$('#ok'),btn=$('#send');ok.className='ok';ok.style.display='none';
  const data={_subject:'New quote request: '+vals('services').join(', '),_template:'table',_captcha:'false',
    Name:$('#fn').value.trim(),Company:$('#co').value.trim(),Email:$('#em').value.trim(),Phone:$('#ph').value.trim(),'Contact via':vals('contact_via').join(''),
    Services:vals('services').join(', '),Load:$('#items').value.trim(),'Heaviest item':$('#wt').value||'Not sure',Dimensions:$('#dim').value.trim(),'Extra handling':vals('extras').join(', '),
    Pickup:$('#from').value.trim(),'Drop-off':$('#to').value.trim(),'Preferred date':$('#dt').value,Timing:$('#st').value,'Site notes':$('#site').value.trim(),_replyto:$('#em').value.trim()};
  const name=esc(data.Name.split(' ')[0]);
  const done=msg=>{qf.querySelectorAll('.st,.nav2,.steps,.prog').forEach(n=>n.style.display='none');ok.className='ok done';ok.innerHTML=msg;ok.focus()};
  if(!LIVE){done(`<h3>Thanks, ${name}!</h3><p>This is the design preview, so nothing was sent. On the live site this request goes straight to the MUCV team by email.</p>`);return}
  btn.disabled=true;btn.firstChild.textContent='Sending… ';
  try{
    const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||j.success==='false'||j.success===false)throw new Error(j.message||'send failed');
    done(`<h3>Request sent. Thank you, ${name}!</h3><p>Our team will get back to you within office hours, Monday to Friday 8:00 AM to 5:30 PM and Saturday 8:00 AM to 12:00 PM. For urgent jobs call <a href="tel:+639561650877">+63 956 165 0877</a>.</p>`);
    if(window.gtag)gtag('event','generate_lead',{form:'quote',services:data.Services});
  }catch(err){
    ok.classList.add('bad');ok.style.display='block';
    ok.innerHTML='Sorry, your request could not be sent. Please try again, or call <a href="tel:+639561650877">+63 956 165 0877</a> or email <a href="mailto:mel.mucv@gmail.com">mel.mucv@gmail.com</a>.';
    btn.disabled=false;btn.firstChild.textContent='Send quote request ';
  }
});
}
}
