{
if(!(Array.isArray(window.GOLD)&&window.GOLD.length>220)){document.querySelector('main').innerHTML='<div class="w" style="padding-block:60px"><h1>الأسعار ما وصلتش</h1><p>اتأكد من النت وحدّث الصفحة.</p></div>';throw new Error('gold data missing')}
const $=i=>document.getElementById(i),$$=s=>[...document.querySelectorAll(s)],OZ=31.1035,LC=window.LOCAL?.f>=.97&&window.LOCAL.f<=1.15&&window.LOCAL.spr>=.95&&window.LOCAL.spr<=1?window.LOCAL:null,SELL=LC?LC.f:1.0465,SPR=LC?LC.spr:.9911,M=window.MODEL?.h?.[63]&&window.MODEL.d?.length?window.MODEL:null,N=Array.isArray(window.NEWS?.items)?window.NEWS:null,T=window.TRACK?.h?window.TRACK:null,P=Array.isArray(window.CALLS?.items)?window.CALLS:null;
const n=x=>Math.round(x).toLocaleString('en-US'),pc=x=>Math.round(x*100)+'%',p1=x=>(Math.abs(x)*100).toFixed(1)+'%',L='ar-EG-u-nu-latn',HS=[5,21,63],HN={5:'بعد أسبوع',21:'بعد شهر',63:'بعد 3 شهور'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const dt=(s,o={day:'numeric',month:'long',year:'numeric'})=>new Date(s+'T12:00').toLocaleDateString(L,o);
// 1,000 ألف، لكن 10,5 عشرة ونص
const num=v=>{let s=String(v).trim().replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٬/g,',').replace('٫','.').replace(/\s/g,'');if(s==='')return null;if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s))s=s.replace(/,/g,'');else if(/^\d+,\d+$/.test(s))s=s.replace(',','.');return /^-?\d*\.?\d+$|^\d+\.$/.test(s)?Number(s):NaN};
const PR=new Intl.PluralRules('ar'),pl=(k,[a,b,few,many])=>{const x=PR.select(k);return x==='one'?a:x==='two'?b:`${k} ${x==='few'?few:many}`},prob=v=>v<.01?'أقل من 1%':v>.985?'أكتر من 98%':pc(v);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// النوع المختار: المضاعف بالنسبة لجرام عيار 21، والشكل
const IT={g21:['جرام 21',1,'ring','21'],g24:['جرام 24',24/21,'bar','24'],g22:['جرام 22',22/21,'ring','22'],g18:['جرام 18',18/21,'ring','18'],g14:['جرام 14',14/21,'ring','14'],pound:['جنيه دهب',8,'coin','21'],bar:['سبيكة 10 جرام',240/21,'bar','24']};
let raw=Array.isArray(window.GOLD)&&window.GOLD.length>220?window.GOLD:null,S,it=store.get('item','g21'),span=260,hz=63,tool='buy',nf='all',goal='buy',ch=1,shop=null,live=null,own=store.get('mygold',[]),shown=0;
if(!Object.hasOwn(IT,it))it='g21';const clean=a=>Array.isArray(a)?a.filter(o=>o&&Number.isFinite(o.g)&&o.g>0&&o.g<=1e5&&Number.isFinite(o.c)&&o.c>0&&o.c<=1e12&&[14,18,21,22,24].includes(o.k)).map(o=>({n:String(o.n??'قطعة').slice(0,40),g:o.g,k:o.k,c:o.c})):[];own=clean(own);let fxd=raw?.[raw.length-1][0];
const base=()=>raw[raw.length-1][2]/OZ*.875,okShop=v=>Number.isFinite(v)&&v>=base()*SELL*.85&&v<=base()*SELL*1.25,U=()=>IT[it][1];
function calc(){
  const wk=raw.filter(r=>{const d=new Date(r[0]+'T12:00').getDay();return d>0&&d<6}),z=raw[raw.length-1],A=wk[wk.length-1]===z?wk:[...wk,z],f=shop?shop/base():SELL;let sum=0;
  const pts=A.map((r,i)=>{sum+=r[1];if(i>=210)sum-=A[i-210][1];return{d:r[0],p:r[2]/OZ*.875*f,a:i>=209?sum/210*r[2]/r[1]/OZ*.875*f:null}});
  S={A,pts,c:pts[pts.length-1],prev:pts[pts.length-2],f};
}
// حجم الحركة المعتاد بعد h يوم، زي scale() في model.py
const sc=h=>h<=M.d.length?M.d[h-1].s:M.sig*Math.sqrt(h);
const q=(h,i)=>S.c.p*Math.exp(M.h[h].z[i-1]*sc(h));
const reach=(h,r)=>{const t=Math.log(r)/sc(h);return M.h[h].z.filter(x=>x>=t).length/99};
const pb=(a,v)=>`<div class="pb"><span>${a}</span><i style="--p:${v*100}%"></i><b>${prob(v)}</b></div>`;
const odds=x=>M?`<b>احتمال ترجع فلوسك</b>${pb(HN[21],reach(21,x))}${pb(HN[63],reach(63,x))}`:'<p class="m">الاحتمالات مش متاحة دلوقتي.</p>';
const seg=(id,o,get,set)=>{const e=$(id),d=()=>{e.innerHTML=o().map(([k,t])=>`<button type="button" data-k="${k}" aria-pressed="${String(get())===String(k)}">${t}</button>`).join('')};
  e.addEventListener('click',x=>{const b=x.target.closest('button');if(!b)return;const k=b.dataset.k;set(k);d();e.querySelector(`[data-k="${k}"]`)?.focus()});d();return d};
/* الأشكال */
const G=`<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#f0bf4e"/><stop offset="1" stop-color="#c78a1c"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d79b2a"/><stop offset="1" stop-color="#9c6510"/></linearGradient><linearGradient id="c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5509"/><stop offset="1" stop-color="#b87a18"/></linearGradient><linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".65"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
const DR={bar:(k,p)=>`<ellipse cx="215" cy="286" rx="185" ry="20" fill="#032219" opacity=".55"/><path d="M40 110 330 60 400 215 90 280Z" fill="url(#a)"/><path d="M40 110 90 280 78 292 22 122Z" fill="url(#c)"/><path d="M90 280 400 215 392 230 78 292Z" fill="url(#b)"/><path d="M62 122 319 78 376 205 103 262Z" fill="none" stroke="#a87213" stroke-width="3"/><path d="M64 125 320 81" stroke="#fff6d2" stroke-width="2"/><g transform="translate(218 172) rotate(-11) skewX(13)" text-anchor="middle" fill="#7a4c04"><text y="-32" font-size="26">عيار ${k}</text><text y="18" font-size="46" direction="ltr">${p}</text><text y="50" font-size="21">جنيه</text></g><path id="shine" d="M40 110 330 60 400 215 90 280Z" fill="url(#sh)" opacity=".6"/>`,
coin:(k,p)=>`<ellipse cx="215" cy="306" rx="130" ry="16" fill="#032219" opacity=".55"/><circle cx="223" cy="166" r="136" fill="url(#c)"/><circle cx="212" cy="160" r="136" fill="url(#a)"/><circle cx="212" cy="160" r="129" fill="none" stroke="#a87213" stroke-width="7" stroke-dasharray="2 5"/><circle cx="212" cy="160" r="112" fill="none" stroke="#a87213" stroke-width="2.500"/><g text-anchor="middle" fill="#7a4c04"><path d="M212 62l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/><text x="212" y="136" font-size="26">جنيه دهب</text><text x="212" y="190" font-size="50" direction="ltr">${p}</text><text x="212" y="226" font-size="20">عيار ${k}</text></g><circle cx="212" cy="160" r="136" fill="url(#sh)" opacity=".6"/>`,
ring:(k,p)=>`<ellipse cx="215" cy="302" rx="150" ry="17" fill="#032219" opacity=".55"/><path fill-rule="evenodd" d="M215 28a138 132 0 1 0 .1 0zM215 62a104 98 0 1 1-.1 0z" fill="url(#c)" transform="translate(9 7)"/><path fill-rule="evenodd" d="M215 28a138 132 0 1 0 .1 0zM215 62a104 98 0 1 1-.1 0z" fill="url(#a)"/><ellipse cx="215" cy="160" rx="121" ry="115" fill="none" stroke="#a87213" stroke-width="13" stroke-dasharray="1 17" stroke-linecap="round"/><ellipse cx="215" cy="160" rx="121" ry="115" fill="none" stroke="#fff3c4" stroke-width="4" stroke-dasharray="1 17" stroke-linecap="round"/><g text-anchor="middle" fill="#f8d582"><text x="215" y="132" font-size="24">عيار ${k}</text><text x="215" y="182" font-size="48" direction="ltr">${p}</text><text x="215" y="212" font-size="20">جنيه للجرام</text></g><path fill-rule="evenodd" d="M215 28a138 132 0 1 0 .1 0zM215 62a104 98 0 1 1-.1 0z" fill="url(#sh)" opacity=".6"/>`};
const obj=()=>{$('obj').innerHTML=`<svg viewBox="0 0 430 325" aria-hidden="true">${G}${DR[IT[it][2]](IT[it][3],n(S.c.p*U()))}</svg>`};
const hero=$('home').querySelector('.hero');
if(!calm){hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;$('obj').style.transform=`rotateY(${x*34}deg) rotateX(${-y*24}deg)`;const g=$('obj').querySelector('#sh');g?.setAttribute('gradientTransform',`translate(${x*1.4} 0)`)});hero.addEventListener('pointerleave',()=>$('obj').style.transform='')}
function price(){
  const to=S.c.p*U(),from=shown||to*.9,t0=performance.now(),me=price.id=(price.id||0)+1,put=v=>$('price').innerHTML=n(v)+' <small>ج</small>';shown=to;
  if(calm||document.hidden){put(to);return}
  const f=t=>{if(me!==price.id)return;const k=Math.min(1,(t-t0)/600);put(from+(to-from)*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);setTimeout(()=>me===price.id&&put(to),900);
}
/* الرسم */
const zq=k=>{const D=M.d,L=D.length;if(k<=L)return[D[k-1].lo,D[k-1].hi];const z=M.h[63].z,x=(k-L)/(63-L);return[D[L-1].lo+(z[9]-D[L-1].lo)*x,D[L-1].hi+(z[89]-D[L-1].hi)*x]};
let hv=null;
function draw(hov,anim){
  const el=$('chart'),W=el.clientWidth,H=el.clientHeight;if(!W)return;
  const u=U(),A=S.pts.slice(-span),fanOn=!!M&&$('l1').checked,avgOn=$('l2').checked,T0=A.length-1,FF=fanOn?63*Math.max(.35,Math.min(1.5,span/260)):0,NN=T0+FF,mb=26,mr=u>5?62:52;
  const fan=[[0,S.c.p,S.c.p]];if(fanOn)for(let j=1;j<=63;j++){const s=sc(j),[a,b]=zq(j);fan.push([j/63*FF,S.c.p*Math.exp(a*s),S.c.p*Math.exp(b*s)])}
  const e=fan[fan.length-1],av=A.flatMap(q=>avgOn&&q.a?[q.p,q.a]:[q.p]).concat(e.slice(1)),lo=Math.min(...av)*.98,hi=Math.max(...av)*1.02,X=i=>i/NN*(W-mr),Y=v=>12+(hi-v)/(hi-lo)*(H-mb-12);
  const path=k=>{let s='';A.forEach((q,i)=>{if(q[k]!=null)s+=(s?'L':'M')+X(i).toFixed(1)+' '+Y(q[k]).toFixed(1)});return s},P=path('p');
  let o='<defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a52c" stop-opacity=".42"/><stop offset="1" stop-color="#e0a52c" stop-opacity="0"/></linearGradient></defs>';
  const sp=(hi-lo)*u,step=[50,100,250,500,1000,2000,5000,10000,20000].find(s=>sp/s<=4.5)||50000;
  for(let v=Math.ceil(lo*u/step)*step;v<hi*u;v+=step)o+=`<line x1="0" x2="${W-mr}" y1="${Y(v/u)}" y2="${Y(v/u)}" stroke="var(--line)"/><text x="${W-mr+8}" y="${Y(v/u)+4}" fill="var(--mute)">${n(v)}</text>`;
  let last=-99;A.forEach((q,i)=>{const m=q.d.slice(0,7);if(i&&m!==A[i-1].d.slice(0,7)&&X(i)-last>86&&X(i)>40&&X(i)<X(T0)-(fanOn?50:20)){last=X(i);o+=`<text x="${X(i)}" y="${H-6}" fill="var(--mute)" text-anchor="middle">${dt(q.d,span>300?{month:'numeric',year:'numeric'}:{month:'long'})}</text>`}});
  o+=`<path d="${P}L${X(T0)} ${H-mb}L0 ${H-mb}Z" fill="url(#ar)"/>`;
  if(fanOn)o+=`<path d="M${fan.map(f=>X(T0+f[0]).toFixed(1)+' '+Y(f[2]).toFixed(1)).join('L')}L${[...fan].reverse().map(f=>X(T0+f[0]).toFixed(1)+' '+Y(f[1]).toFixed(1)).join('L')}Z" fill="var(--pri)" opacity=".2"/><text x="${X(NN)-4}" y="${Y(e[2])+18}" text-anchor="end" fill="var(--ink)">${n(e[2]*u)}</text><text x="${X(NN)-4}" y="${Y(e[1])-8}" text-anchor="end" fill="var(--ink)">${n(e[1]*u)}</text><text x="${(X(T0)+X(NN))/2}" y="${H-6}" direction="rtl" text-anchor="middle" fill="var(--ink)">3 شهور جاية</text>`;
  if(avgOn)o+=`<path d="${path('a')}" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  o+=`<path d="${P}" ${anim?'class="ln" pathLength="1"':''} fill="none" stroke="var(--gold)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${X(T0)}" cy="${Y(S.c.p)}" r="5.5" fill="var(--gold)"/>`;
  const c=hov==null?null:Math.max(0,Math.min(T0,Math.round(hov/(W-mr)*NN))),t=$('tip');
  if(c!=null){o+=`<line x1="${X(c)}" x2="${X(c)}" y1="12" y2="${H-mb}" stroke="var(--ink)" opacity=".5"/><circle cx="${X(c)}" cy="${Y(A[c].p)}" r="6" fill="var(--card)" stroke="var(--gold)" stroke-width="3"/>`;t.textContent=`${dt(A[c].d)}: ${n(A[c].p*u)} ج`;t.style.left=Math.max(100,Math.min(W-100,X(c)))+'px'}
  t.style.opacity=c!=null?1:0;el.innerHTML=o;
}
/* أعمل إيه */
const W2={buy:['هتحتاج الفلوس دي إمتى؟',[[0,'خلال شهرين'],[1,'مش قبل 3 شهور'],[2,'بعد سنة أو أكتر']]],sell:['محتاج الفلوس؟',[[0,'أيوه، قريب'],[1,'لأ']]],wear:['الأهم عندك',[[0,'الشكل'],[1,'أحافظ على فلوسي']]]};
function ans(){
  if(!W2[goal][1].some(x=>x[0]==ch))ch=0;$('w2t').textContent=W2[goal][0];
  const P=(h,x)=>M?prob(reach(h,x)):'غير متاح',k24=S.c.p*24/21,r=(k24+95-28)/(k24*SPR),j=(S.c.p+150*1.14)/(S.c.p*SPR);
  const a={buy0:['ما تشتريش بالفلوس دي',`لو اشتريت سبيكة، احتمال ترجع فلوسك بعد شهر ${P(21,r)} بس، بسبب المصنعية وفرق البيع.`],buy1:['ممكن، وعلى دفعات',`احتمال ترجع فلوسك من سبيكة بعد 3 شهور حوالي ${P(63,r)}. قسّم المبلغ على كذا شهر.`],buy2:['حوّش على دفعات شهرية','اختار سبايك أو جنيهات لأن مصنعيتها أقل. ومفيش طريقة مثبتة تعرف بيها أحسن يوم للشراء.'],sell0:['بيع على قد احتياجك','ما تبيعش كله لو مش لازم. واسأل أكتر من صايغ، لأن الخصم بيختلف.'],sell1:['مفيش داعي تستعجل','مفيش دليل إن البيع دلوقتي أحسن من بعدين. ومحدش يضمن إن السعر مش هينزل.'],wear0:['اشتري اللي يعجبك، بس اعتبره مصروف',`المشغولات محتاجة السعر يزيد حوالي ${p1(j-1)} قبل ما ترجع فلوسك.`],wear1:['السبيكة أو الجنيه أحسن من المشغولات',`السبيكة محتاجة السعر يزيد ${p1(r-1)} بس عشان ترجع فلوسك، والمشغولات ${p1(j-1)}.`]}[goal+ch];
  $('ans').innerHTML=`<strong>${a[0]}</strong><p>${a[1]}</p>`;
}
const w2=seg('w2',()=>W2[goal][1],()=>ch,k=>{ch=+k;ans()});
seg('w1',()=>[['buy','أشتري وأستثمر'],['sell','أبيع دهبي'],['wear','أشتري للزينة']],()=>goal,k=>{goal=k;ch=k==='buy'?1:0;ans();w2()});
/* التوقع */
function fore(){
  if(!M)return;
  const r=M.h[hz],b=r.base,w=b.ci[0]<=.53?'قريبة من التخمين':b.hit<.7?'متوسطة':'كويسة',u=U();
  $('gval').style.strokeDashoffset=100-b.hit*100;$('gt').textContent=pc(b.hit);$('gd').textContent=b.p>.5?'↑ الأقرب يزيد':'↓ الأقرب يقل';$('gauge').setAttribute('aria-label',`${HN[hz]}: ${b.p>.5?'يزيد':'يقل'}، نسبة إنه يكون صح ${pc(b.hit)}`);
  $('gl').innerHTML=[['قوة التوقع',w],['النسبة الحقيقية غالبًا بين',`${pc(b.ci[0])} و${pc(b.ci[1])}`],[`نطاق ${IT[it][0]}`,`${n(q(hz,10)*u)} إلى ${n(q(hz,90)*u)} ج`],['مع كل العوامل والحروب',`${r.all.p>.5?'يزيد':'يقل'}، وصحته ${pc(r.all.hit)}`]].map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('');targ();
}
/* يوم بيوم */
let di=0,cf=90;
const EV=[['2027-01-08','تقرير الوظائف الأمريكي'],['2027-01-13','التضخم الأمريكي'],['2027-01-27','قرار الفايدة الأمريكية'],['2027-01-28','اجتماع المركزي المصري (ممكن يتقدم يوم)'],['2027-02-05','تقرير الوظائف الأمريكي'],['2027-02-11','التضخم الأمريكي'],['2027-03-25','اجتماع المركزي المصري']];
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function days(){
  if(!M)return[];
  const d=new Date(S.c.d+'T12:00'),R=[];let last=+d,wk=0;
  while(R.length<M.d.length){d.setDate(d.getDate()+1);const w=d.getDay(),k=iso(d);if(w===0||w===6||/-(01-01|12-25)$/.test(k))continue;if((d-last)/864e5>2.5)wk++;last=+d;const x=M.d[R.length],h=R.length+1,s=x.s*Math.sqrt((h+.3*wk)/(1.06*h)),f=z=>S.c.p*Math.exp(z*s);R.push({s,d:k,p:f(x.m),lo:f(cf===90?x.lo90:x.lo),hi:f(cf===90?x.hi90:x.hi),x,ev:EV.find(e=>e[0]===k)?.[1]})}
  return R;
}
// أيام الإجازة بين آخر سعر وأول يوم متوقع
function shut(){
  const R=[],q=S.days[0];if(!q)return'';
  for(const d=new Date(S.c.d+'T12:00');;){d.setDate(d.getDate()+1);const k=iso(d);if(k>=q.d)break;R.push(dt(k,{weekday:'long',day:'numeric',month:'long'})+(/-01-01$/.test(k)?' (راس السنة)':/-12-25$/.test(k)?' (الكريسماس)':''))}
  return R.length?`<b>${R.join(' و')}:</b> بورصة الدهب العالمية مقفولة، فالسعر غالبًا هيفضل قريب من آخر سعر، <b>${n(S.c.p*U())} ج</b>. محلات الصاغة ممكن تغيّر سعرها شوية.`:'';
}
const chip=(q,i,on)=>`<button type="button" data-i="${i}" aria-pressed="${on}"><span>${dt(q.d,{weekday:'long'})}</span><span class="m">${dt(q.d,{day:'numeric',month:'long'})}</span><b>${n(q.p*U())}</b>${q.ev?'<i title="يوم فيه حدث مهم"></i>':''}</button>`;
function daily(scroll){
  if(!M)return;
  const R=S.days,q=R[di],u=U(),x=q.x,ch=(q.p-S.c.p)*u,er=q.p*u*x.err;
  $('dd').innerHTML=`<span>${dt(q.d,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</span><br><span class="m">${IT[it][0]} غالبًا هيبقى من</span><span class="num rg">${n(q.lo*u)} إلى ${n(q.hi*u)} ج</span><p>النطاق ده طلع صح <b>${pc(cf===90?x.cover90:x.cover)}</b> من المرات في الاختبار، و${pc(cf===90?x.last90:x.last)} في آخر سنتين.</p><dl><div><dt>السعر المتوقع</dt><dd>${n(q.p*u)} ج</dd></div><div><dt>عن آخر سعر</dt><dd class="${ch>=0?'up':'down'}">${ch>=0?'↑ أعلى':'↓ أقل'} بـ ${n(Math.abs(ch))} ج</dd></div><div><dt>احتمال يبقى أعلى من آخر سعر</dt><dd>${pc(x.up)}</dd></div><div><dt>الخطأ المعتاد</dt><dd>حوالي ${n(er)} ج</dd></div><div><dt>نسبة صحة الاتجاه</dt><dd>${pc(x.hit)}</dd></div><div><dt>النسبة الحقيقية غالبًا بين</dt><dd>${pc(x.ci[0])} و${pc(x.ci[1])}</dd></div></dl>${q.ev?`<p style="margin:10px 0 0"><b>في اليوم ده:</b> ${q.ev}. ممكن السعر يتحرك أكتر من المعتاد.</p>`:''}`;
  $('ds').innerHTML=R.map((q,i)=>chip(q,i,i===di)).join('');$('d5').innerHTML=R.slice(0,5).map((q,i)=>chip(q,i,false)).join('');
  $('d5n').textContent=`السعر المتوقع لأول يوم قريب من آخر سعر لأن حركة اليوم الواحد صعب تتوقع. الخطأ المعتاد لأول يوم حوالي ${n(R[0].p*u*R[0].x.err)} ج، وبيكبر كل ما نبعد.`;
  const a=M.d[0],b=M.d[M.d.length-1];$('dnote').textContent=`في الاختبار، السعر المتوقع ما كانش أدق من إننا نقول «السعر هيفضل زي النهارده» بفرق يُذكر. الخطأ المعتاد ${p1(a.err)} لأول يوم و${p1(b.err)} لليوم الـ30. اعتمد على النطاق أكتر من الرقم.`;
  for(const k of['sh5','shd']){$(k).innerHTML=shut();$(k).hidden=!shut()}
  $('dp').disabled=di===0;$('dx').disabled=di===R.length-1;dchart();
  if(scroll){const e=$('ds'),b=e.children[di];e.scrollTo({left:b.offsetLeft-e.clientWidth/2+b.offsetWidth/2,behavior:calm?'auto':'smooth'})}
}
function dchart(){
  if(!M)return;
  const el=$('dc'),W=el.clientWidth,H=el.clientHeight;if(!W)return;const u=U(),A=S.pts.slice(-22),R=S.days,T0=A.length-1,NN=T0+R.length,mr=u>5?62:52,mb=26,av=A.map(q=>q.p).concat(R.flatMap(q=>[q.lo,q.hi])),lo=Math.min(...av)*.995,hi=Math.max(...av)*1.005,X=i=>i/NN*(W-mr-8)+4,Y=v=>10+(hi-v)/(hi-lo)*(H-mb-10),P=(k,L)=>L.map((q,i)=>X(T0+1+i).toFixed(1)+' '+Y(q[k]).toFixed(1));
  const sp=(hi-lo)*u,st=[50,100,200,250,500,1000,2000,5000,10000,20000].find(s=>sp/s<=5)||50000,c0=X(T0)+' '+Y(S.c.p);let o='';
  for(let v=Math.ceil(lo*u/st)*st;v<hi*u;v+=st)o+=`<line x1="0" x2="${W-mr}" y1="${Y(v/u)}" y2="${Y(v/u)}" stroke="var(--line)"/><text x="${W-mr+8}" y="${Y(v/u)+4}" fill="var(--mute)">${n(v)}</text>`;
  o+=`<path d="M${c0}L${P('hi',R).join('L')}L${P('lo',R).reverse().join('L')}Z" fill="var(--pri)" opacity=".18"/><path d="M${A.map((q,i)=>X(i)+' '+Y(q.p)).join('L')}" fill="none" stroke="var(--gold)" stroke-width="2.5"/><path d="M${c0}L${P('p',R).join('L')}" fill="none" stroke="var(--pri)" stroke-width="2.5" stroke-dasharray="6 4"/>`;
  const q=R[di],x=X(T0+1+di);o+=`<line x1="${x}" x2="${x}" y1="${Y(q.hi)}" y2="${Y(q.lo)}" stroke="var(--pri)" stroke-width="2"/><circle cx="${x}" cy="${Y(q.p)}" r="7" fill="var(--pri)" stroke="var(--card)" stroke-width="2"/><text x="${X(T0/2)}" y="${H-6}" text-anchor="middle" fill="var(--mute)">آخر شهر</text><text x="${X(T0+R.length/2)}" y="${H-6}" text-anchor="middle" fill="var(--ink)">المتوقع</text>`;el.innerHTML=o;
}
seg('cf',()=>[[90,'90% (أضمن)'],[80,'80% (أضيق)']],()=>cf,k=>{cf=+k;S.days=days();daily();trk()});
const pickDay=(i,s)=>{di=Math.max(0,Math.min(S.days.length-1,i));daily(s)};
$('ds').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){const i=+b.dataset.i,l=$('ds').scrollLeft;pickDay(i);$('ds').scrollLeft=l;$('ds').children[i].focus({preventScroll:true})}});
$('d5').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){di=+b.dataset.i;location.hash='forecast-days'}});
$('dp').addEventListener('click',()=>pickDay(di-1,true));$('dx').addEventListener('click',()=>pickDay(di+1,true));
{const f=e=>{const r=$('dc').getBoundingClientRect(),W=r.width-(U()>5?62:52)-8;const i=Math.round((e.clientX-r.left-4)/W*(21+S.days.length))-22;if(i>=0&&i<S.days.length&&i!==di)pickDay(i,true)};$('dc').addEventListener('pointerdown',f);$('dc').addEventListener('pointermove',e=>{if(e.pointerType==='mouse')f(e)})}
function targ(typed){
  if(!M)return;const now=S.c.p*U(),v=typed??now*$('target').value/100,k=v/now,up=k>=1,same=Math.abs(k-1)<.0005;
  if(typed==null)$('tin').value=n(v);err('tin','');
  $('tv').textContent=same?'ده آخر سعر':`${up?'أعلى':'أقل'} من آخر سعر بـ ${p1(k-1)}`;
  $('tq').textContent=`احتمال ${IT[it][0]} يبقى بـ ${n(v)} ج أو ${up?'أكتر':'أقل'}`;
  const L=Math.log(k),R=HS.map(h=>{const e=reach(h,k),f=M.h[h].raw.filter(x=>up?x>=L:x<=L).length/99;return[h,up?e:1-e,f]});
  $('tp').innerHTML=R.map(([h,e,f])=>`<div class="est"><div class="h"><span>${HN[h]}</span><span>تقديرنا ${prob(e)}</span></div><i style="--p:${e*100}%"><u style="inset-inline-start:${f*100}%"></u></i><span class="m">حصل قبل كده: ${prob(f)} من الفترات</span></div>`).join('');
  const [,e,f]=R[2];$('tw').textContent=`العلامة الرفيعة هي اللي حصل فعلًا في ${n(M.h[63].all_n)} فترة من 2001، وفترات كتير منها متداخلة. ${Math.abs(e-f)>.03?`تقديرنا ${e>f?'أعلى':'أقل'} من التاريخ لأن السعر دلوقتي بيتحرك أكتر من المعتاد.${up&&e>f?' في أوقات زي دي التقدير كان بيطلع أعلى من اللي حصل في الزيادات الكبيرة، فخد الرقم الأقل لو عاوز تبقى حريص.':''}`:'التقدير والتاريخ قريبين من بعض هنا.'}`;
}
$('tin').addEventListener('input',()=>{const v=num($('tin').value),b=S.c.p*U();if(!(v>=b*.5&&v<=b*2)){err('tin',`اكتب سعر بين ${n(b*.5)} و${n(b*2)}`);$('tq').textContent=$('tv').textContent=$('tp').innerHTML=$('tw').textContent='';return}$('target').value=v/b*100;targ(v)});
$('tb').addEventListener('click',e=>{const b=e.target.closest('button');if(b){$('target').value=b.dataset.k;targ()}});
/* النطاق الضيق، ولعبة التخمين. كله على جرام 21 */
let gset=false,nwd=100,bets=store.get('bets',[]);bets=Array.isArray(bets)?bets.filter(b=>b&&/^\d{4}-\d\d-\d\d$/.test(b.d)&&[b.lo,b.p,b.sl,b.sp].every(Number.isFinite)&&b.p>0&&b.sp>0).slice(-60):[];
const QP=[.005,...Array.from({length:39},(_,i)=>(i+1)/40),.995];
// احتمال السعر يبقى تحت v في يوم معين، من توزيع الحركات السابقة
const cdf=(q,v)=>{const z=Math.log(v/S.c.p)/q.s,Q=q.x.q;if(z<=Q[0])return 0;if(z>=Q[40])return 1;const i=Q.findIndex(x=>x>z);return QP[i-1]+(z-Q[i-1])/(Q[i]-Q[i-1]||1)*(QP[i]-QP[i-1])};
const win=(q,lo,w)=>Math.max(.001,cdf(q,lo+w)-cdf(q,lo)),mid=(q,w)=>Math.round((q.p-w/2)/5)*5,pts=p=>Math.round(10/p),rg=(a,w)=>`${n(a)} إلى ${n(a+w)} ج`;
function narrow(){
  if(!M||!M.d[0].q)return $('nar').hidden=true;
  const c=shut().replace(n(S.c.p*U())+' ج',n(S.c.p)+' ج');$('shn').innerHTML=c;$('shn').hidden=!c;
  const D=S.days,q=D[0],lo=mid(q,nwd),p=win(q,lo,nwd),dn=(q,o={weekday:'long',day:'numeric',month:'long'})=>dt(q.d,o),t=M.d[0].n100,h=T?.hit?.in100;
  $('n1').innerHTML=`<span>${dn(q)}</span><span class="num rg">${rg(lo,nwd)}</span><p>احتمال يصيب <b>${pc(p)}</b>، يعني من كل 100 مرة هيصيب حوالي ${Math.round(p*100)} ويغلط ${100-Math.round(p*100)}.</p>`;
  $('nt').innerHTML=[1,2,3,4,9,20].map(i=>{const q=D[i],a=mid(q,nwd);return `<tr><td>${dn(q)}</td><td>${rg(a,nwd)}</td><td><b>${pc(win(q,a,nwd))}</b></td></tr>`}).join('');
  $('nn').innerHTML=(t?`اختبار نطاق الـ100 جنيه لليوم اللي بعده، في ${n(t[2])} يوم كانت حركة السوق فيهم زي دلوقتي: قلنا هيصيب ${pc(t[0])}، وصاب فعلًا <b>${pc(t[1])}</b>.`:'')+(h?.[1]?` ومن يوم ما بدأنا نسجل صاب ${h[0]} من ${h[1]}.`:'');
  if(!gset){gset=true;const b=bets.find(b=>b.d===q.d);if(b)$('gs').value=b.lo-mid(q,100)}
  guess();
}
const gday=()=>S.days[0],glo=()=>mid(gday(),100)+ +$('gs').value;
/* الفجوة السعرية ودولار الصاغة، على عيار 21 */
function gap(){
  const w=base(),c=S.c.p,g=c-w,z=raw[raw.length-1],fx=z[2]/z[1],x=g/w,H=(LC?.hist||[]).filter(h=>Array.isArray(h)&&h[1]>0),hi=g>=0;
  $('gp1').innerHTML=`<span>الفجوة السعرية</span><span class="num">${n(Math.abs(g))} ج</span><p>في الجرام. السوق المصري ${Math.abs(x)<.002?'زي العالمي تقريبًا':`${hi?'أغلى':'أرخص'} من العالمي بـ <b>${p1(x)}</b>`}.</p>`;
  $('gpd').innerHTML=[['سعر الجرام العالمي',n(w)+' ج'],[shop?'سعر الصايغ بتاعك':'سعر الجرام في مصر',n(c)+' ج'],['دولار البنك',fx.toFixed(2)+' ج'],['دولار الصاغة',(fx*c/w).toFixed(2)+' ج']].map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
  $('gpw').innerHTML=g>0?`<b>قبل ما تشتري:</b> الفجوة ممكن تصغر من غير ما الدهب العالمي ينزل. لو اختفت خالص، سعر الجرام ينزل ${n(g)} ج.`:'السعر في مصر مش أعلى من العالمي دلوقتي.';
  const v=H.map(h=>h[1]-1);$('gph').textContent=shop||!H.length?'':H.length<10?`بنسجل الفجوة كل يوم من ${dt(H[0][0],{day:'numeric',month:'long'})}. لما نجمع 10 أيام هنقولك هي عالية ولا قليلة عن المعتاد.`:`في آخر ${H.length} يوم مسجلين كانت بين ${p1(Math.min(...v))} و${p1(Math.max(...v))}. دلوقتي أعلى من ${Math.round(v.filter(a=>a<x).length/v.length*100)}% منهم.`;
}
function guess(){
  const q=gday(),lo=glo(),p=win(q,lo,100),b=bets.find(b=>b.d===q.d),D=window.GOLD,sp=mid(q,100);
  $('gq').textContent=`حرّك المؤشر واختار 100 جنيه تتوقع سعر جرام 21 يقع جواهم يوم ${dt(q.d,{weekday:'long',day:'numeric',month:'long'})}. التوقع الأصعب نقطه أكتر.`;
  $('gr').innerHTML=`<span>توقعك</span><span class="num rg">${rg(lo,100)}</span><p>احتمال يصيب ${prob(p)}، ولو صاب تكسب <b>${pl(pts(p),['نقطة','نقطتين','نقط','نقطة'])}</b>. توقع الموقع ${rg(sp,100)}.</p>`;
  $('gb').textContent=b?'غيّر توقعي':'ثبّت توقعي';
  const R=bets.map(b=>{const r=D.find(r=>r[0]===b.d)||raw.find(r=>r[0]===b.d&&!live);if(!r)return{...b,v:null};const v=r[2]/OZ*.875*(b.f||1.0352);return{...b,v,me:v>=b.lo&&v<=b.lo+100,st:v>=b.sl&&v<=b.sl+100}}),F=R.filter(r=>r.v!=null),sum=(k,p)=>F.reduce((a,r)=>a+(r[k]?pts(r[p]):0),0);
  $('gh').innerHTML=(F.length?`<p style="margin:16px 0 0"><b>إنت ${sum('me','p')} نقطة</b> (صبت ${F.filter(r=>r.me).length} من ${F.length})، والموقع ${sum('st','sp')} نقطة (صاب ${F.filter(r=>r.st).length} من ${F.length}).</p>`:'')+(R.length?`<ul>${R.slice(-6).reverse().map(r=>`<li><div class="h"><span>${dt(r.d,{weekday:'long',day:'numeric',month:'long'})}</span><span class="${r.v==null?'m':r.me?'up':'down'}">${r.v==null?'مستنيين السعر':r.me?`صبت، +${pts(r.p)}`:'ما صابش'}</span></div><span class="m">توقعك ${rg(r.lo,100)}${r.v==null?'':`، والسعر كان ${n(r.v)} ج`}</span></li>`).join('')}</ul>`:'');
}
$('gs').addEventListener('input',guess);
$('gb').addEventListener('click',()=>{const q=gday(),lo=glo(),sl=mid(q,100);bets=[...bets.filter(b=>b.d!==q.d),{d:q.d,f:SELL,lo,p:+win(q,lo,100).toFixed(3),sl,sp:+win(q,sl,100).toFixed(3)}].sort((a,b)=>a.d<b.d?-1:1).slice(-60);store.set('bets',bets);guess()});
seg('nw',()=>[[50,'50 ج'],[100,'100 ج'],[200,'200 ج']],()=>nwd,k=>{nwd=+k;narrow()});
/* الأدوات */
const RULE={bg:[.01,1e5,'اكتب وزن بين 0.01 و100,000'],sg:[.01,1e5,'اكتب وزن بين 0.01 و100,000'],mk:[0,5000,'اكتب رقم بين 0 و5,000'],stp:[0,500,'اكتب رقم بين 0 و500'],cb:[0,5000,'اكتب رقم بين 0 و5,000'],paid:[1,1e12,'اكتب المبلغ اللي دفعته']};
function err(i,t){const e=$(i),b=e.parentNode;let m=b.querySelector('em');if(!t){m?.remove();e.removeAttribute('aria-invalid');e.removeAttribute('aria-describedby');return}if(!m){m=document.createElement('em');m.id=i+'-e';b.append(m)}m.textContent=t;e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby',m.id)}
function val(i){const[a,b,t]=RULE[i],v=num($(i).value),ok=v!=null&&v>=a&&v<=b;err(i,ok?'':t);return ok?v:null}
function buy(){
  const J=$('kind').value.startsWith('jew');$('stl').hidden=!J;const g=val('bg'),mk=val('mk'),cb=val('cb'),st=J?val('stp'):0,R=$('rbuy');if([g,mk,cb,st].includes(null)){R.textContent='صلّح الخانة اللي عليها علامة عشان نحسب.';return}
  const K=$('kind').value,p=S.c.p*(K==='bar'?24:J?+K.slice(3):21)/21,vat=J?mk*.14:0,t=p+mk+st+vat,cost=t*g,back=(p*SPR+cb)*g,r=(t-cb)/(p*SPR);
  R.innerHTML=`<span>هتدفع حوالي</span><span class="num">${n(cost)} ج</span><dl><div><dt>الدهب نفسه</dt><dd>${n(p*g)} ج</dd></div><div><dt>المصنعية</dt><dd>${n(mk*g)} ج</dd></div>${J?`<div><dt>ضريبة 14% على المصنعية</dt><dd>${n(vat*g)} ج</dd></div><div><dt>الدمغة</dt><dd>${n(st*g)} ج</dd></div>`:''}</dl><p style="margin-top:10px">لو بعته في نفس اليوم هترجع ${n(back)} ج${cost>back?`، يعني هتخسر <b class="down">${n(cost-back)} ج (${p1(back/cost-1)})</b>`:''}.</p>`+(r>1?`<p>عشان ترجع فلوسك، السعر لازم يزيد <b>${p1(r-1)}</b>، يعني عيار 21 يوصل ${n(S.c.p*r)} ج.</p>${odds(r)}`:'<p>الاسترداد اللي كتبته أكبر من المصنعية وفرق السعر، راجعه.</p>');
}
function mine(){
  const V=own.map(o=>S.c.p*o.k/21*SPR*o.g),v=V.reduce((a,b)=>a+b,0),c=own.reduce((a,o)=>a+o.c,0),d=v-c;
  $('own').innerHTML=own.length?`<span>دهبك يساوي دلوقتي</span><span class="num">${n(v)} ج</span><p><b class="${d>=0?'up':'down'}">${d>=0?'↑ مكسب':'↓ خسارة'} ${n(Math.abs(d))} ج (${p1(d/c)})</b> من ${n(c)} ج دفعتهم. ده بسعر شراء الصايغ وقبل أي خصم.</p>${d<0?odds(c/v):''}`:'<h3>دفترك لسه فاضي</h3><p>ضيف أول قطعة وهتشوف قيمتها ومكسبها أو خسارتها كل ما تفتح الموقع.</p>';
  $('pl').innerHTML=own.map((o,i)=>`<li><div class="h"><span>${esc(o.n)}</span><span class="${V[i]>=o.c?'up':'down'}">${n(V[i])} ج</span></div><div class="h"><span class="m">${esc(o.g)} جرام، عيار ${esc(o.k)}، بـ ${n(o.c)} ج</span><button class="gh btn" data-i="${i}" aria-label="امسح ${esc(o.n)}">امسح</button></div></li>`).join('');
}
$('add').addEventListener('submit',e=>{e.preventDefault();const g=val('sg'),c=val('paid');if(g==null||c==null)return;own.push({n:$('nm').value.trim()||'قطعة '+(own.length+1),g,k:+$('sk').value,c});store.set('mygold',own);['nm','sg','paid'].forEach(i=>$(i).value='');mine()});
$('pl').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){own.splice(+b.dataset.i,1);store.set('mygold',own);mine()}});
/* نسخة من الدفتر */
$('bks').addEventListener('click',()=>{if(!own.length){$('bkm').textContent='دفترك فاضي، ضيف قطعة الأول.';return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'bawsala-gold',v:1,at:iso(new Date()),own},null,1)],{type:'application/json'}));a.download=`daftar-dahab-${iso(new Date())}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3e4);$('bkm').textContent='النسخة نزلت في ملفات التنزيل. فيها أوزان وأسعار دهبك، فاحفظها في مكان أمين.'});
$('bkr').addEventListener('click',()=>$('bkf').click());
$('bkf').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let R=[];try{if(f.size<1e6)R=clean(JSON.parse(await f.text())?.own).slice(0,500)}catch{}
  if(!R.length){$('bkm').textContent='الملف ده مش نسخة من دفتر بوصلة الدهب. ما غيّرناش حاجة.';return}
  const K=o=>[o.n,o.g,o.k,o.c].join('|'),have=own.map(K),add=R.filter(o=>{const i=have.indexOf(K(o));if(i<0)return true;have.splice(i,1)});own.push(...add);store.set('mygold',own);mine();$('bkm').textContent=add.length?`رجّعنا ${pl(add.length,['قطعة واحدة','قطعتين','قطع','قطعة'])}.`:'كل القطع دي موجودة عندك فعلًا.'});
/* السعر جاي منين */
function srcs(){
  const age=(Date.now()-new Date(S.c.d+'T12:00'))/864e5,la=LC?(Date.now()-new Date(LC.at.replace('Z',':00Z')))/36e5:1e9,hm=d=>d.toLocaleString(L,{day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}),[c,t]=age>3.5?['down','قديم. اسأل الصايغ قبل أي قرار.']:live&&la<30?['up','حديث.']:['','آخر سعر متاح عندنا.'];
  $('srb').innerHTML=`<b class="${c}">${t}</b>${shop?' الأرقام ماشية دلوقتي على سعر الصايغ اللي كتبته.':''}`;
  $('srd').innerHTML=[['الأوقية العالمية',live?`لحظي، ${hm(live)}`:dt(S.c.d)],['الدولار بالجنيه','سعر يوم '+dt(fxd,{day:'numeric',month:'long'})],['فرق السوق المصري',LC?hm(new Date(LC.at.replace('Z',':00Z'))):'تقديري ثابت'],['المصنعية والضريبة والدمغة','مش داخلين']].map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('');
}
/* ليه السعر اتحرك: السعر = الأوقية × الدولار × فرق السوق، فالتغيير بيتقسم بينهم بالجنيه ومجموعهم هو التغيير بالظبط */
let wh=1;
const split=(a,b)=>{const p0=a[2],p1=b[2],t=Math.log(p1/p0),m=Math.abs(t)<1e-9?p0:(p1-p0)/t;return[m*Math.log(b[1]/a[1]),m*Math.log((b[2]/b[1])/(a[2]/a[1]))]};
function why(){
  const A=S.A,b=A[A.length-1],a=A[A.length-1-wh],k=S.f*.875/OZ*U(),[go,gf]=split(a,b).map(x=>x*k),d=go+gf,r=b[2]/a[2]-1,ro=b[1]/a[1]-1,rf=(b[2]/b[1])/(a[2]/a[1])-1,flat=Math.abs(r)<.0005,w=(x,m='زاد',f='نزل')=>x>=0?m:f,D=x=>dt(x,{day:'numeric',month:'long'}),late=b[0]>fxd;
  const P=A.slice(-260-wh),Q=P.slice(wh).map((x,i)=>Math.abs(x[2]/P[i][2]-1)),z=Q.filter(x=>x<Math.abs(r)).length/Q.length,same=go*gf>=0,top=Math.abs(go)>=Math.abs(gf);
  const fo=`الأوقية العالمية ${w(ro,'زادت','نزلت')} ${p1(ro)}`,ff=`الدولار قدام الجنيه ${w(rf)} ${p1(rf)}`,tiny=x=>Math.abs(x)<.0005;
  const txt=tiny(ro)&&tiny(rf)?'الأوقية والدولار شبه ثابتين.':late&&wh===1?`السبب: ${fo}. سعر الدولار لسه بتاع يوم ${D(fxd)}.`:tiny(rf)?`السبب: ${fo}، والدولار شبه ثابت.`:tiny(ro)?`السبب: ${ff}، والأوقية شبه ثابتة.`:same?`السبب الأكبر: ${top?fo:ff}. وكمان ${top?ff:fo}.`:flat?`${fo}، و${ff}، فلغوا بعض تقريبًا.`:`السبب: ${top?fo:ff}. بس ${top?ff:fo}، فقلل ${d>=0?'الزيادة':'النزول'}.`;
  const H=Object.fromEntries((LC?.hist||[]).filter(h=>Array.isArray(h)&&h[1]>0)),la=H[a[0]],lb=H[b[0]],gl=!shop&&la&&lb?b[2]*.875/OZ*U()*(lb-la):null,mx=Math.max(Math.abs(go),Math.abs(gf),Math.abs(gl||0),1e-9);
  const bar=(t,v,s)=>`<div class="wb"><span>${t}${s?`<small>${s}</small>`:''}</span><i><u class="${v>=0?'p':'m'}" style="--p:${Math.abs(v)/mx*50}%"></u></i><b class="${Math.round(v)===0?'':v>0?'up':'down'}">${Math.round(v)===0?'0':(v>0?'+':'−')+n(Math.abs(v))} ج</b></div>`;
  $('why').innerHTML=`<p class="whd">${IT[it][0]} ${Math.round(d)===0?'<b>ثابت تقريبًا</b>':`<b class="${d>=0?'up':'down'}">${d>=0?'↑ زاد':'↓ نزل'} ${n(Math.abs(d))} ج</b>`} من يوم ${D(a[0])} ليوم ${D(b[0])}.</p><p>${txt} ${z>=.95?'<b>ودي حركة كبيرة جدًا عن المعتاد.</b>':z>=.8?'<b>ودي حركة أكبر من المعتاد.</b>':'ودي حركة عادية.'}</p>`+bar('من الأوقية',go)+bar('من الدولار',gf,late?`سعر يوم ${D(fxd)}`:'')+(gl==null?'':bar('من فرق السوق المصري',gl,'مش داخل في الرقم اللي فوق'))+(gl==null&&!shop?`<p class="m" style="margin:10px 0 0">الحسبة دي من غير تغيّر فرق السوق المصري${LC?.hist?.length?`، لأننا بدأنا نسجله من ${D(LC.hist[0][0])}. هيظهر هنا لما يبقى متسجل في اليومين`:''}.</p>`:'');
}
seg('wr',()=>[[1,'آخر يوم'],[5,'أسبوع'],[21,'شهر']],()=>wh,k=>{wh=+k;why()});
/* سجل التوقعات */
let rhz=1;const RN={1:'تاني يوم عمل',5:'بعد أسبوع',21:'بعد شهر'};
function rec(){
  const r=T?.rec?.[rhz],k=.875*SELL/OZ;if(!r){$('rk').textContent='السجل مش متاح دلوقتي.';$('rt').innerHTML=$('rn').innerHTML=$('rx').innerHTML='';$('rw').textContent='';return}
  const x=M?.d?.[rhz-1],few=r.n<20,[w,o]=r.in90,D=d=>dt(d,{day:'numeric',month:'long'}),st=M?.settle?.[rhz],row=(t,[a,b],e,s)=>b||e?`<div><dt>${t}</dt><dd>${b?`${a} من ${b}${b>=20?` (${pc(a/b)})`:''}`:'لسه'}${e?`<br><span class="m">في الاختبار ${e}</span>`:''}${s?`<br><span class="m">على مصدر الحسم ${s}</span>`:''}</dd></div>`:'';
  $('rk').innerHTML=r.n?(o?`<span>السعر وقع جوه نطاق الـ90%</span><span class="num">${w} من ${o}</span>`:`<span>السعر وقع جوه نطاق الـ80%</span><span class="num">${r.in[0]} من ${r.in[1]}</span>`)+(few?'<p><b>العدد لسه قليل ومش بيثبت حاجة.</b> محتاجين 20 توقع على الأقل قبل ما نكتب نسبة.</p>':''):`<h3>لسه مفيش نتيجة</h3><p>أول توقع ${RN[rhz]} هيتحسم ${r.next?'يوم '+D(r.next.d):'قريب'}.</p>`;
  $('rx').innerHTML=row('نطاق الـ90%',r.in90,x&&pc(x.cover90),st&&pc(st.in90)+'، وآخر سنة '+pc(st.last90))+row('نطاق الـ80%',r.in,x&&pc(x.cover),st&&pc(st.in))+(rhz===1?row('نطاق الـ100 جنيه',r.in100,x?.n100&&pc(x.n100[0])):'')+(r.n?`<div><dt>متوسط الخطأ</dt><dd>${(r.err*100).toFixed(2)}%</dd></div><div><dt>لو قلنا «زي النهارده»</dt><dd>${(r.err0*100).toFixed(2)}%</dd></div>`:'');
  $('rw').textContent=r.n>=60?(r.err<r.err0*.9?'توقعنا لحد دلوقتي أدق من اللي يقول السعر هيفضل زي ما هو.':r.err>r.err0*1.1?'توقعنا لحد دلوقتي أقل دقة من اللي يقول السعر هيفضل زي ما هو. اعتمد على النطاق، مش الرقم.':'توقعنا لحد دلوقتي زي اللي يقول السعر هيفضل زي ما هو. الفايدة في النطاق، مش الرقم.'):'بنقارن نفسنا بأبسط توقع ممكن: السعر هيفضل زي النهارده.';
  const q=r.next;$('rn').innerHTML=q?`<p>اتسجل على سعر يوم ${D(q.m)}، وهيتحسم يوم <b>${dt(q.d,{weekday:'long',day:'numeric',month:'long'})}</b>.</p><dl><div><dt>النطاق</dt><dd>${n(q.lo*k)} إلى ${n(q.hi*k)} ج</dd></div><div><dt>السعر المتوقع</dt><dd>${n(q.p*k)} ج</dd></div></dl>`:'<p class="m">مفيش توقع مستني دلوقتي.</p>';
  $('rt').innerHTML=r.rows.length?`<div class="scroll"><table><thead><tr><th>اليوم</th><th>النطاق</th><th>توقعنا</th><th>الفعلي</th><th>صح؟</th></tr></thead><tbody>${[...r.rows].reverse().map(a=>{const h=a.in90??a.in;return`<tr><td>${D(a.d)}</td><td><span>${n(a.lo*k)} إلى ${n(a.hi*k)}${a.in90==null?' <span class="m">(80%)</span>':''}</span></td><td>${n(a.p*k)}</td><td><b>${n(a.a*k)}</b></td><td><b class="${h?'up':'down'}">${h?'جوه النطاق':'بره النطاق'}</b></td></tr>`}).join('')}</tbody></table></div>`:'<p class="m">الجدول هيتملي أول ما التوقعات تتحسم.</p>';
}
seg('rh',()=>[[1,'تاني يوم'],[5,'أسبوع'],[21,'شهر']],()=>rhz,k=>{rhz=+k;rec()});
/* مقارنة عروض المحلات */
let cm=store.get('offers',null);cm=Array.isArray(cm)?cm.slice(0,4).map(o=>({n:String(o?.n??'').slice(0,30),k:[24,22,21,18,14].includes(+o?.k)?+o.k:21,g:String(o?.g??'').slice(0,12),t:String(o?.t??'').slice(0,14),b:String(o?.b??'').slice(0,8)})):[];while(cm.length<2)cm.push({n:'',k:21,g:'',t:'',b:''});
function cmform(){
  $('cmf').innerHTML=cm.map((o,i)=>`<fieldset class="cmo"><legend>محل ${i+1}</legend>${cm.length>2?`<button type="button" class="cmx" data-x="${i}" aria-label="امسح محل ${i+1}">امسح</button>`:''}<label class="f">الاسم<input data-c="n" data-i="${i}" id="cn${i}" maxlength="30" value="${esc(o.n)}" placeholder="اختياري"></label><label class="f">العيار<select data-c="k" data-i="${i}" id="ck${i}">${[24,22,21,18,14].map(k=>`<option${k===o.k?' selected':''}>${k}</option>`).join('')}</select></label><label class="f">الوزن بالجرام<input data-c="g" data-i="${i}" id="cg${i}" inputmode="decimal" value="${esc(o.g)}"></label><label class="f">السعر النهائي كله<input data-c="t" data-i="${i}" id="ct${i}" inputmode="decimal" value="${esc(o.t)}"></label><label class="f cmw">بيرجعلك كام للجرام لو بعتله<input data-c="b" data-i="${i}" id="cb${i}" inputmode="decimal" value="${esc(o.b)}" placeholder="صفر لو مش عارف"></label></fieldset>`).join('');$('cma').hidden=cm.length>3;
}
function cmpr(){
  let bad=0;const R=cm.map((o,i)=>{const g=num(o.g),t=num(o.t),b=num(o.b),ck=(id,raw,v,lo,hi,m)=>{const ok=raw.trim()===''||(v!=null&&v>=lo&&v<=hi);if($(id))err(id,ok?'':m);if(!ok)bad++;return ok&&raw.trim()!==''};
    const a=ck('cg'+i,o.g,g,.01,1e5,'اكتب وزن صحيح'),c=ck('ct'+i,o.t,t,1,1e9,'اكتب السعر بالجنيه'),d=ck('cb'+i,o.b,b,0,5000,'اكتب رقم بين 0 و5,000');if(!a||!c)return null;
    const p=S.c.p*o.k/21,cb=d?b:0,loss=t-(p*SPR+cb)*g;return{nm:o.n.trim()||'محل '+(i+1),g,t,k:o.k,mk:t/g-p,loss,r:loss/t,odd:t<p*g*.985||loss<0}}).filter(Boolean);
  if(R.length<2){$('cmr').innerHTML=`<h3>${bad?'صلّح الخانة اللي عليها علامة':'اكتب عرضين على الأقل'}</h3><p>الوزن والسعر النهائي لكل محل، وهنرتبهم من الأوفر.</p>`;return}
  const G=R.filter(r=>!r.odd).sort((a,b)=>a.r-b.r),O=R.filter(r=>r.odd),[x,y]=G,same=x&&y&&x.g===y.g&&x.k===y.k,tie=x&&y&&y.r-x.r<.001;
  $('cmr').innerHTML=(x&&y?tie?'<span>النتيجة</span><span class="num">متقاربين</span><p>الفرق بينهم بسيط جدًا. اختار اللي فاتورته وسمعته أحسن.</p>':`<span>الأوفر</span><span class="num">${esc(x.nm)}</span><p>${same?`بيوفرلك <b class="up">${n(y.loss-x.loss)} ج</b> عن ${esc(y.nm)}.`:`هتخسر فيه ${p1(x.r)} لو بعت فورًا، مقابل ${p1(y.r)} في ${esc(y.nm)}.`}</p>`:'')+[...G,...O].map(r=>`<dl><div><dt><b>${esc(r.nm)}</b></dt><dd>${n(r.t)} ج</dd></div>${r.odd?`<div><dt class="down" style="color:var(--down)">السعر ده أقل من قيمة الدهب نفسه، أو الاسترداد كبير زيادة. راجع الأرقام، ولو صح اتأكد من العيار والوزن والفاتورة.</dt></div>`:`<div><dt>المصنعية والضريبة للجرام</dt><dd>${n(Math.max(0,r.mk))} ج</dd></div><div><dt>هتخسر لو بعت فورًا</dt><dd>${n(r.loss)} ج (${p1(r.r)})</dd></div>`}</dl>`).join('')+'<p class="m" style="margin-top:10px">محسوبة بسعر الدهب التقديري دلوقتي. العروض محفوظة على جهازك بس.</p>';
}
$('cmf').addEventListener('input',e=>{const{c,i}=e.target.dataset;if(!c)return;cm[i][c]=c==='k'?+e.target.value:e.target.value;store.set('offers',cm);cmpr()});
$('cmf').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(b){cm.splice(+b.dataset.x,1);store.set('offers',cm);cmform();cmpr();$('cma').focus()}});
$('cma').addEventListener('click',()=>{if(cm.length<4)cm.push({n:'',k:cm[cm.length-1].k,g:'',t:'',b:''});cmform();cmpr();$('cn'+(cm.length-1)).focus()});cmform();
const now=()=>{const z=S.A[S.A.length-1];return[z[1],z[2]/z[1]]};
let ifd=false;
function iff(){const[o,f]=now(),a=+$('oz').value,b=+$('fx').value,p=a*b/OZ*.875*S.f,d=p/S.c.p-1;$('ov').textContent=n(a)+' دولار';$('fv').textContent=b.toFixed(2)+' ج';$('rif').innerHTML=`<span>${IT[it][0]} يبقى حوالي</span><span class="num">${n(p*U())} ج</span><p>${Math.abs(d)<.0005?'<b>زي آخر سعر</b>':`<b class="${d>=0?'up':'down'}">${d>=0?'↑ أعلى':'↓ أقل'} من آخر سعر بـ ${p1(d)}</b>`}</p><dl><div><dt>من تغيّر الأوقية</dt><dd dir="ltr">${((a/o-1)*100||0).toFixed(1).replace('-0.0','0.0')}%</dd></div><div><dt>من تغيّر الدولار</dt><dd dir="ltr">${((b/f-1)*100||0).toFixed(1).replace('-0.0','0.0')}%</dd></div></dl><p class="m" style="margin-top:10px">مع ثبات فرق السوق المحلي. دي حسبة، مش توقع.</p>`}
function ifset(a=1,b=1){const[o,f]=now();$('oz').min=Math.round(o*.6);$('oz').max=Math.round(o*1.6);$('fx').min=(f*.7).toFixed(1);$('fx').max=(f*1.7).toFixed(1);$('oz').value=o*a;$('fx').value=f*b;iff()}
$('sc').innerHTML=[['آخر سعر',1,1],['الأوقية تزيد 10%',1.1,1],['الأوقية تنزل 10%',.9,1],['الدولار يزيد 15%',1,1.15]].map(x=>`<button type="button" data-a="${x[1]}" data-b="${x[2]}">${x[0]}</button>`).join('');
$('sc').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ifset(+b.dataset.a,+b.dataset.b)});
function save(){
  const a=+$('amt').value,m=+$('mon').value,F=S.pts.filter((p,i)=>i===0||p.d.slice(0,7)!==S.pts[i-1].d.slice(0,7)).slice(-m);let g=0;F.forEach(p=>g+=a/(p.p*24/21+95));
  const c=a*F.length,v=g*(S.c.p*24/21*SPR+28),d=v-c;$('av').textContent=n(a)+' ج';$('mv').textContent=F.length;
  $('rsave').innerHTML=`<span>كان هيبقى معاك</span><span class="num">${n(v)} ج</span><p>دفعت ${n(c)} ج، وجمعت ${g.toFixed(1)} جرام عيار 24.</p><p><b class="${d>=0?'up':'down'}">${d>=0?'↑ مكسب':'↓ خسارة'} ${n(Math.abs(d))} ج (${p1(d/c)})</b></p><p class="m">تقريبي، بمصنعية سبايك 95 ج واسترداد 28 ج للجرام. اللي حصل قبل كده مش ضمان للي جاي.</p>`;
}
/* السبايك حسب الشركة */
const BR=Array.isArray(window.BARS?.w)&&window.BARS.w.length?window.BARS:null;let bwt=BR&&BR.w.some(x=>x[0]===10)?10:BR?.w[0][0];
const bwn=x=>x[1]===21?'جنيه دهب':x[0]===1?'1 جرام':x[0]>31&&x[0]<32?'أونصة':x[0]+(x[0]<11?' جرام':' جرام');
function bars(){
  if(!BR)return;const [w,k,R]=BR.w.find(x=>x[0]===bwt),p=S.c.p*k/21,a=Math.floor((Date.now()-new Date(BR.at.slice(0,10)+'T12:00'))/864e5);
  $('bt').innerHTML=R.map(([b,mk,i],j)=>`<tr><td><a href="https://market.isagha.com/products/${+i}" rel="noopener nofollow">${esc(b)}</a>${j?'':' <b class="up">الأقل</b>'}</td><td>${n(mk)} ج</td><td><b>${n((p+mk)*w)}</b></td><td>${n((p+mk-p*SPR)*w)} ج</td></tr>`).join('');
  $('bn').innerHTML=`${a>4?'<b class="down">المصنعية دي بقت قديمة.</b> ':''}المصنعية مقروءة يوم ${dt(BR.at.slice(0,10),{day:'numeric',month:'long'})}، والإجمالي بسعر الدهب دلوقتي. الخسارة من غير الكاش باك، وكل شركة بترجع جزء مختلف من المصنعية لو الغلاف سليم والفاتورة معاك، فاسأل قبل ما تشتري.`;
}
if(BR)seg('bw',()=>BR.w.map(x=>[x[0],bwn(x)]),()=>bwt,k=>{bwt=+k;bars()});
/* تنبيه السعر، على جرام 21 بسعر السوق */
let als=store.get('alerts',[]);als=Array.isArray(als)?als.filter(a=>a&&Number.isFinite(a.v)&&a.v>0&&(a.up===true||a.up===false)).slice(0,10):[];
const mkt=()=>base()*SELL;
function ring(a){const b=`جرام 21 بقى حوالي ${n(mkt())} ج. كنت مستني ${n(a.v)} ج.`;try{if(window.Notification?.permission==='granted')navigator.serviceWorker?.getRegistration().then(r=>r?.showNotification('السعر وصل',{body:b,icon:'icon-192.png',lang:'ar',dir:'rtl',tag:'gold-'+a.v})).catch(()=>{})}catch{}}
function alarm(){
  const p=mkt(),old=(Date.now()-new Date(S.c.d+'T12:00'))/864e5>3.5;
  if(!old)for(const a of als)if(!a.hit&&(a.up?p>=a.v:p<=a.v)){a.hit=Date.now();a.at=Math.round(p);ring(a)}
  store.set('alerts',als);const H=als.filter(a=>a.hit);
  $('alb').hidden=!H.length;$('alb').innerHTML=H.map(a=>`<p><b>السعر وصل:</b> كنت مستني ${n(a.v)} ج لجرام 21، ووصل ${n(a.at)} ج.</p>`).join('')+'<a href="#tools-alert">شوف تنبيهاتك</a>';
  $('as1').innerHTML=`<span>جرام 21 دلوقتي</span><span class="num">${n(p)} ج</span>${als.length?'':'<p>لسه ما ضفتش تنبيه.</p>'}`;
  $('al1').innerHTML=als.map((a,i)=>`<li><div class="h"><span>لو ${a.up?'وصل أو زاد عن':'نزل لـ'} ${n(a.v)} ج</span><button type="button" data-x="${i}" aria-label="امسح تنبيه ${n(a.v)}">امسح</button></div><span class="${a.hit?'up':'m'}">${a.hit?`وصل ${n(a.at)} ج يوم ${dt(iso(new Date(a.hit)),{day:'numeric',month:'long'})}`:`فاضل ${n(Math.abs(a.v-p))} ج`}</span></li>`).join('');
}
$('ab1').addEventListener('click',()=>{const v=num($('av1').value),p=mkt();
  if(!(v>p*.3&&v<p*3)||Math.round(v)===Math.round(p)||als.length>9){err('av1',als.length>9?'وصلت لـ10 تنبيهات. امسح واحد الأول.':`اكتب سعر لجرام 21 غير السعر دلوقتي (${n(p)} ج).`);return}
  err('av1','');als=[...als.filter(a=>a.v!==v),{v,up:v>p}];$('av1').value='';alarm();try{if(window.Notification?.permission==='default')Notification.requestPermission()}catch{}});
$('al1').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(b){als.splice(+b.dataset.x,1);alarm();$('av1').focus()}});
const tshow=()=>$$('[data-t]').forEach(x=>x.hidden=x.dataset.t!==tool),TS=[['buy','هشتري'],...(BR?[['bars','السبايك']]:[]),['cmp','قارن المحلات'],['own','دهبي'],['zakat','الزكاة'],['alert','تنبيه السعر'],['if','ماذا لو؟'],['save','خطة تحويش']],tdraw=seg('ts',()=>TS,()=>tool,k=>nav('tools-'+k));
/* الزكاة: كل العيارات بتتحول لقيمة، والنصاب قيمة 85 جرام */
function zakat(){
  const E=$$('[data-z],#zc'),V=E.map(e=>{const v=num(e.value),ok=v==null||(v>=0&&v<=1e9);err(e.id,ok?'':'اكتب رقم من صفر وطالع');return ok?v||0:NaN}),R=$('rz');if(V.some(Number.isNaN)){R.textContent='صلّح الخانة اللي عليها علامة عشان نحسب.';return}
  const p=S.c.p/21,cash=V[E.findIndex(e=>e.id==='zc')],gold=E.reduce((a,e,i)=>a+(e.dataset.z?V[i]*e.dataset.z*p:0),0),t=gold+cash,N0=85*$('zn').value*p,due=t>=N0&&t>0;
  R.innerHTML=t?`<span>${due?'الزكاة':'لسه ما وصلتش النصاب'}</span><span class="num">${due?n(t*.025)+' ج':'مفيش زكاة'}</span><dl><div><dt>قيمة الدهب</dt><dd>${n(gold)} ج</dd></div>${cash?`<div><dt>الفلوس</dt><dd>${n(cash)} ج</dd></div>`:''}<div><dt>النصاب</dt><dd>${n(N0)} ج</dd></div>${due?`<div><dt>أو دهب عيار 21</dt><dd>${(t*.025/(p*21)).toFixed(2)} جرام</dd></div>`:`<div><dt>باقي على النصاب</dt><dd>${n(N0-t)} ج</dd></div>`}</dl><p class="m" style="margin-top:10px">النسبة 2.5%، لو المبلغ فضل فوق النصاب سنة هجرية كاملة. محسوبة بسعر النهارده من غير مصنعية. دهب الزينة ليه تفاصيل، اسأل دار الإفتاء.</p>`:'<h3>اكتب وزن الدهب</h3><p>وهنقولك عليك زكاة ولا لأ، وكام.</p>';
}
$$('[data-z],#zc').forEach(e=>e.addEventListener('input',zakat));$('zn').addEventListener('change',zakat);
$('zo').addEventListener('click',()=>{$$('[data-z]').forEach(e=>{const s=own.filter(o=>o.k===+e.dataset.z).reduce((a,o)=>a+o.g,0);e.value=s?+s.toFixed(2):''});zakat();if(!own.length)$('rz').innerHTML='<h3>دفترك فاضي</h3><p>ضيف القطع في «دهبي» الأول، أو اكتب الأوزان هنا.</p>'});
/* توقعات الناس: للعرض، مش داخلة في النسبة */
let pfl='all',pmore=false;const PN={press:'الصحف والمواقع',yt:'يوتيوب',fb:'فيسبوك',x:'إكس (تويتر)'};
function people(){
  if(!P)return;$('ppl').hidden=false;const oz=S.A[S.A.length-1][1],X=P.items.filter(i=>pfl==='all'||i.p===pfl),w=P.track?.[21],at=new Date(P.at.replace('Z',':00Z'));
  $('ppn').innerHTML=`آخر 7 أيام: <b class="up">${P.up} توقع إنه هيزيد</b>، و<b class="down">${P.down} إنه هيقل</b>. آخر تحديث ${at.toLocaleString(L,{day:'numeric',month:'long',hour:'numeric',minute:'2-digit'})}.${Date.now()-at>3*864e5?' <b class="down">الأرقام دي قديمة.</b>':''}`;
  $('ppm').innerHTML=`<i style="flex:${P.up};background:var(--up)"></i><i style="flex:${P.down};background:var(--down)"></i>`;
  $('ppb').innerHTML=Object.entries(PN).map(([k,t])=>`<div><dt>${t}</dt><dd><span class="up">${P.by[k][0]} هيزيد</span>، <span class="down">${P.by[k][2]} هيقل</span></dd></div>`).join('');
  $('ppt').innerHTML=P.med?`${P.nt} توقع فيهم سعر محدد، والرقم اللي في النص بينهم <b>${n(P.med)} دولار</b> للأوقية، يعني ${P.med>oz?'أعلى':'أقل'} من دلوقتي بـ ${p1(P.med/oz-1)}. ده غالبًا كلام عن سنة كاملة، مش عن بكرة.`:'';
  $('ppk').textContent=w?.[1]?`من يوم ما بدأنا نسجل: رأي الأغلبية عن الشهر اللي بعده صاب ${w[0]} من ${w[1]}.`:`بنسجل رأي الأغلبية كل يوم من ${dt(P.from)}، وأول نتيجة هتظهر بعد 21 يوم عمل.`;
  $('ppl2').innerHTML=X.slice(0,pmore?99:6).map(i=>{const ok=/^https:\/\//.test(i.u);return `<a class="card" ${ok?`href="${esc(i.u)}"`:''} target="_blank" rel="noopener nofollow"><b class="t" dir="auto">${esc(i.t)}</b><span class="h"><span class="m">${esc(i.p==='press'?i.s:PN[i.p])}، ${dt(i.d,{day:'numeric',month:'long'})}</span><b class="${i.v>0?'up':'down'}">${i.v>0?'↑ هيزيد':'↓ هيقل'}${i.g?`، ${n(i.g)} $`:''}</b></span></a>`}).join('')||'<p>مفيش توقعات واضحة من المصدر ده الأسبوع ده.</p>';
  $('ppa').hidden=pmore||X.length<=6;
}
if(P){seg('pf',()=>[['all','الكل'],...Object.entries(PN)],()=>pfl,k=>{pfl=k;pmore=false;people()});$('ppa').addEventListener('click',()=>{pmore=true;people();$('ppl2').children[6]?.focus()})}
/* الأخبار */
const sg=i=>i.g+i.e;
function news(){
  if(!N){$('nl').innerHTML='<p>الأخبار مش متاحة دلوقتي.</p>';return}
  const s=$('find').value.trim().toLowerCase(),X=N.items.filter(i=>(nf==='all'||(nf==='up'?sg(i)>0:nf==='down'?sg(i)<0:nf==='war'?/حرب|تهدئة|ممرات/.test(i.c):!/حرب|تهدئة|ممرات/.test(i.c)))&&(!s||i.t.toLowerCase().includes(s)));
  $('nl').innerHTML=X.map(i=>{const v=sg(i),ok=/^https:\/\//.test(i.u);return `<a class="card" ${ok?`href="${esc(i.u)}"`:''} target="_blank" rel="noopener"><b class="t" dir="auto">${esc(i.t)}</b><span class="h"><span class="m">${esc(i.s)}، ${esc(i.c)}</span><b class="${v>0?'up':v<0?'down':'m'}">${v>0?'↑ ممكن يرفع':v<0?'↓ ممكن ينزّل':'مش واضح'}</b></span></a>`}).join('')||'<p>مفيش أخبار بالاختيار ده. جرّب «الكل».</p>';
}
const NC=[['all','الكل'],['up','بيرفع'],['down','بينزّل'],['war','حروب وتهدئة'],['eco','اقتصاد ودهب']];const nd=seg('nf',()=>NC,()=>nf,k=>nav('news-'+k));$('find').addEventListener('input',news);
/* أجزاء ثابتة تتحدث مع السعر */
const FN={dxy:['مؤشر الدولار العالمي',1,''],tnx:['الفايدة الأمريكية (10 سنين)',2,'%'],oil:['البترول الأمريكي',1,' $'],vix:['مؤشر الخوف في البورصة',1,''],gpr:['مؤشر أخبار الحروب',0,'']};
function show(anim){
  calc();S.days=days();const u=U(),c=S.c.p,d=(c-S.prev.p)*u,z=S.A[S.A.length-1],o=S.A[S.A.length-22],gu=z[1]/o[1]-1,fu=(z[2]/z[1])/(o[2]/o[1])-1,tot=z[2]/o[2]-1,w=x=>x>=0?'زاد':'نزل',m3=M?.h[63].base;
  $('headn').textContent=m3?`للمعلومة: من 2006 السعر زاد في ${Math.round(m3.hit*100)} فترة من كل 100 فترة مدتها 3 شهور، ونزل أو ثبت في ${100-Math.round(m3.hit*100)}. ده تاريخ، مش وعد.`:'';$('plab').textContent=`تشتري ${IT[it][0]} بـ`;
  price();obj();$('sellp').textContent=`وتبيعه للصايغ بحوالي ${n(c*u*SPR)} ج`;$('chg').innerHTML=`${Math.round(d)===0?'<b>ثابت</b>':`<b class="${d>=0?'up':'down'}">${d>=0?'↑ زاد':'↓ نزل'} ${n(Math.abs(d))} ج</b>`} عن آخر يوم عمل. <a href="#home-why">ليه؟</a>`;
  const age=(Date.now()-new Date(S.c.d+'T12:00'))/864e5;const old=age>3.5;$('when').textContent='أسعار '+dt(S.c.d);$('age').textContent=old?`السعر ده من ${dt(S.c.d)} وبقى قديم. اسأل الصايغ قبل أي قرار.`:live?`سعر لحظي الساعة ${live.toLocaleTimeString('ar-EG-u-nu-latn',{hour:'numeric',minute:'2-digit'})}، بدولار آخر تحديث`:'أسعار '+dt(S.c.d);$('age').classList.toggle('old',old);$('ph').textContent=old?'آخر أسعار عندنا':'أسعار '+dt(S.c.d,{day:'numeric',month:'long'});const ma=M?(new Date(S.c.d)-new Date(M.asof))/864e5:0;$('mage').hidden=!(ma>5);$('mage').textContent=ma>5?`التوقع محسوب من ${dt(M.asof)} ولسه ما اتحدثش.`:'';$('ct').textContent='حركة '+IT[it][0]+' بالجنيه';
  $('sum').textContent=`أسعار ${dt(S.c.d)}. السعر ${c>S.c.a?'أعلى':'أقل'} من متوسط آخر 10 شهور بـ ${p1(c/S.c.a-1)}، وده وصف مش إشارة شراء أو بيع.`;
  const tk=(a,v,x)=>`<span>${a}<b>${v}</b>${x==null?'':` <b class="${x>=0?'up':'down'}">${x>=0?'↑':'↓'} ${p1(x)}</b>`}</span>`,pv=S.A[S.A.length-2],line=tk('عيار 21',n(c)+' ج',c/S.prev.p-1)+tk('عيار 24',n(c*24/21)+' ج')+tk('عيار 18',n(c*18/21)+' ج')+tk('جنيه دهب',n(c*8)+' ج')+tk('الأوقية',n(z[1])+' $',z[1]/pv[1]-1)+tk('دولار الصاغة',(z[2]/z[1]*S.c.p/base()).toFixed(2)+' ج')+tk('الدولار',(z[2]/z[1]).toFixed(2)+' ج',(z[2]/z[1])/(pv[2]/pv[1])-1)+Object.entries(M?FN:{}).map(([k,f])=>tk(f[0],M.factors[k].v.toFixed(f[1])+f[2])).join('');$('tick').innerHTML=line+line;
  $('dec').innerHTML=`في آخر شهر سعر الجرام <b class="${tot>=0?'up':'down'}">${w(tot)} ${p1(tot)}</b>: الأوقية ${w(gu)} ${p1(gu)}، والدولار قدام الجنيه ${w(fu)} ${p1(fu)}.`;
  const E=s=>s>0?'<span class="up">↑ بيرفع</span>':'<span class="down">↓ بينزّل</span>',row=(a,b,t)=>`<li><div class="h"><span>${a}</span><span>${t}</span></div><span class="m">${b}</span></li>`;
  $('fac').innerHTML=row('الدولار قدام الجنيه',`من ${(o[2]/o[1]).toFixed(2)} إلى ${(z[2]/z[1]).toFixed(2)} ج في شهر`,Math.abs(fu)<.003?'<span class="m">ثابت تقريبًا</span>':E(fu))+Object.entries(M?FN:{}).map(([k,[a,D,s]])=>{const f=M.factors[k],g=f.v-f.prev;return row(a,`من ${f.prev.toFixed(D)}${s} إلى ${f.v.toFixed(D)}${s} في شهر`+(k==='gpr'?`، آخر قراءة ${dt(M.gpr_date,{day:'numeric',month:'long'})}`:''),Math.abs(f.corr)<.15?`<span class="m">${g>=0?'طالع':'نازل'}، علاقته ضعيفة</span>`:E(g*f.corr))}).join('');
  $('tab').innerHTML=[['جرام عيار 24',24/21],['جرام عيار 22',22/21],['جرام عيار 21',1],['جرام عيار 18',18/21],['جرام عيار 14',14/21],['ربع جنيه (2 جرام)',2],['نص جنيه (4 جرام)',4],['جنيه دهب (8 جرام)',8],['سبيكة 5 جرام',120/21],['سبيكة 10 جرام',240/21],['سبيكة 50 جرام',1200/21]].map(r=>`<tr><td>${r[0]}</td><td><b>${n(c*r[1])}</b></td><td>${n(c*r[1]*SPR)}</td></tr>`).join('');
  $('ozl').textContent=`الأوقية ${n(z[1])} دولار، والدولار ${(z[2]/z[1]).toFixed(2)} ج.`;$('shopn').textContent=shop?`الموقع كله ماشي على ${n(shop)} ج اللي كتبته. بيتلغي لوحده بكرة.`:`السعر التقديري دلوقتي ${n(c)} ج.`;$('rs').hidden=!shop;
  draw(null,anim);daily();ans();fore();buy();mine();ifd?iff():ifset();ifd=true;save();zakat();people();narrow();gap();bars();alarm();srcs();rec();cmpr();why();
}
/* محتوى ثابت */
if(M){$('at').innerHTML=HS.map(h=>`<tr><td>${HN[h]}</td><td><b>${pc(M.h[h].base.hit)}</b></td><td>${pc(M.h[h].all.hit)}</td><td>${pc(M.h[h].usd_up)}</td></tr>`).join('');
$('cmp').textContent=HS.every(h=>M.h[h].all.brier>=M.h[h].base.brier)?'والنتيجة: العوامل ما خلتش التوقع أدق.':'والنتيجة مختلطة حسب المدة.';
$('cov').textContent=HS.map(h=>`${HN[h]} ${pc(M.h[h].cover)}`).join('، ')}
if(T){const t=HS.filter(h=>T.h[h]?.n);$('trk').innerHTML='<strong>المحاسبة على الواقع:</strong> '+(t.length?t.map(h=>`${HN[h]} صاب ${T.h[h].base} من ${T.h[h].n}`).join('، ')+'.':`بنسجل التوقعات من ${dt(T.from)}. أول نتيجة بعد 5 أيام عمل.`)}
function trk(){if(!T)return;const K=cf===90?'in90':'in',[w,o]=T.hit?.[K]||[0,0],D=T.days||[],k=1/OZ*.875*SELL;$('dt2').innerHTML='<h3 style="margin-top:18px">توقع كل يوم قصاد اللي حصل</h3>'+(o?`<p>عدد الأيام اللي السعر وقع فيها جوه نطاق الـ${cf}%: <b>${w} من ${o}</b></p>`:'')+(D.length?`<div class="scroll"><table><thead><tr><th>اليوم</th><th>توقعنا</th><th>حصل</th><th>جوه النطاق؟</th></tr></thead><tbody>${[...D].reverse().slice(0,10).map(r=>`<tr><td>${dt(r.d,{day:'numeric',month:'long'})}</td><td>${n(r.p*k)}</td><td><b>${n(r.a*k)}</b></td><td>${r[K]==null?'ما اتسجلش':r[K]?'أيوه':'لأ'}</td></tr>`).join('')}</tbody></table></div>`:`<p class="m">بدأنا نسجل من ${dt(T.from)}. أول مقارنة هتظهر بعد يوم العمل الجاي.</p>`)}
trk();
{const td=new Date(new Date().toDateString());$('cal').innerHTML=EV.filter(e=>new Date(e[0]+'T12:00')>=td).slice(0,4).map(e=>{const k=Math.round((new Date(e[0]+'T00:00')-td)/864e5);return `<li><div class="h"><span>${e[1]}</span><span class="m">${dt(e[0],{day:'numeric',month:'long'})}${k?`، باقي ${pl(k,['يوم','يومين','أيام','يوم'])}`:'، النهارده'}</span></div></li>`}).join('')||'<li class="m">المواعيد محتاجة تحديث.</li>'}
if(N){const z=N.items.length-N.up-N.down;$('nets').innerHTML=`<b class="up">ممكن يرفع: ${N.up}</b>، <b class="down">ممكن ينزّل: ${N.down}</b>، مش واضح: ${Math.max(0,z)}. آخر تحديث ${new Date(N.at.replace('Z',':00Z')).toLocaleString(L,{day:'numeric',month:'long',hour:'numeric',minute:'2-digit'})}.${N.failed?.length?` مصادر ما وصلتش: ${esc(N.failed.join('، '))}.`:''}${Date.now()-new Date(N.at.replace('Z',':00Z'))>2*864e5?' <b class="down">الأخبار دي قديمة.</b>':''}`;$('meter').innerHTML=`<i style="flex:${N.up};background:var(--up)"></i><i style="flex:${Math.max(0,z)};background:var(--line)"></i><i style="flex:${N.down};background:var(--down)"></i>`}
/* القوايم والتنقل */
const IC={own:'<circle cx="12" cy="15" r="6"/><path d="M9 9 7 5l3-2h4l3 2-2 4M10 3l2 6 2-6"/>',home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',forecast:'<path d="M4 17a8 8 0 1 1 16 0M12 17l4-6"/>',tools:'<path d="M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',news:'<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-3 2M7 9h7M7 13h7"/>',prices:'<path d="M12 3 21 12l-9 9-9-9zM12 8v8M9.500 10h4a1.500 1.500 0 0 1 0 3h-3"/>'},ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const VN={home:'الرئيسية',forecast:'التوقع',tools:'الأدوات',news:'الأخبار',prices:'الأسعار',record:'سجل التوقعات',about:'عن الموقع'},TAB=['home','forecast','tools','news','prices'];
const MENU=[['forecast','التوقع',[['يوم بيوم','سعر متوقع لكل يوم جاي','days'],['توقع الـ100 جنيه','نطاق ضيق، وخمّن قصاد الموقع','100'],['أسبوع','قريب من التخمين','h5'],['شهر','نسبة الصحة ونطاق السعر','h21'],['3 شهور','أطول مدة','h63'],['هل توقعاتنا بتصيب؟','كل توقع قصاد اللي حصل','#record'],...(P?[['الناس بتقول إيه؟','توقعات من الصحف والسوشيال','people']]:[])]],['tools','الأدوات',[['هشتري','التكلفة ونقطة التعادل','buy'],...(BR?[['السبايك','مصنعية كل شركة','bars']]:[]),['تنبيه السعر','نقولك لما يوصل لرقمك','alert'],['قارن المحلات','أنهي عرض أوفر','cmp'],['دهبي','دفتر بمكسبك وخسارتك','own'],['الزكاة','عليك زكاة ولا لأ، وكام','zakat'],['ماذا لو؟','غيّر الدولار والأوقية','if'],['خطة تحويش','مبلغ ثابت كل شهر','save']]],['news','الأخبار',[['كل الأخبار','','all'],['أخبار الحروب','','war'],['أخبار الاقتصاد','','eco']]]];
const dr=(v,L)=>`<div class="drop">${L.map(x=>`<a href="#${x[2]?.[0]==='#'?x[2].slice(1):v+(x[2]?'-'+x[2]:'')}">${x[0]}${x[1]?`<small>${x[1]}</small>`:''}</a>`).join('')}</div>`,lk=k=>`<a href="#${k}" data-v="${k}">${VN[k]}</a>`;
$('nav').innerHTML=`<div class="mi">${lk('home')}</div>`+MENU.map(m=>`<div class="mi"><button type="button" data-v="${m[0]}" aria-expanded="false">${m[1]}</button>${dr(m[0],m[2])}</div>`).join('')+`<div class="mi">${lk('prices')}</div>`;
$('drawer').innerHTML=MENU.map(m=>`<h3 style="margin:8px 6px">${m[1]}</h3>${dr(m[0],m[2])}`).join('')+`<h3 style="margin:8px 6px">الأسعار</h3>${dr('prices',[['أسعار كل العيارات','',''],['الفجوة ودولار الصاغة','','gap'],['السعر ده جاي منين؟','','src'],['ظبط سعر الصايغ','','shop']])}<h3 style="margin:8px 6px">الموقع</h3>${dr('about',[['عن الموقع','بنحسب إزاي، والخصوصية','']])}`;
$('tabs5').innerHTML=TAB.map(k=>`<a href="#${k}" data-v="${k}">${ic(k)}${VN[k]}</a>`).join('');
$('links').innerHTML=[['forecast','شوف التوقع','نسبة الصحة لكل مدة','h63'],['tools','احسب قبل ما تشتري','هترجع فلوسك إمتى؟','buy'],['tools','سجّل دهبك','وتابع مكسبه وخسارته','own','own'],['news','أخبار النهارده',N?pl(N.items.length,['خبر واحد','خبرين','أخبار','خبر']):'مش متاحة دلوقتي','all']].map(x=>`<a class="card" href="#${x[0]}-${x[3]}">${ic(x[4]||x[0])}<h3>${x[1]}</h3><span class="m">${x[2]}</span></a>`).join('');
const closeM=x=>$$('.mi>button').forEach(b=>b!==x&&b.setAttribute('aria-expanded','false'));
const drawer=o=>{const D=$('drawer');if(o===!D.hidden)return;D.hidden=!o;D.style.top=document.querySelector('.bar').getBoundingClientRect().bottom+'px';$('burger').setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';[document.querySelector('main'),document.querySelector('footer'),$('tabs5')].forEach(e=>e.inert=o)};
$$('.mi>button').forEach(b=>b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';closeM();b.setAttribute('aria-expanded',o)}));
$$('.mi').forEach(m=>m.addEventListener('focusout',e=>{if(e.relatedTarget&&!m.contains(e.relatedTarget))closeM()}));
$('burger').addEventListener('click',()=>drawer($('drawer').hidden));matchMedia('(min-width:941px)').addEventListener('change',()=>drawer(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const b=$$('.mi>button').find(x=>x.getAttribute('aria-expanded')==='true');closeM();b?.focus();if(!$('drawer').hidden){drawer(false);$('burger').focus()}}});
const hd=seg('hs',()=>HS.map(h=>[h,HN[h].replace('بعد ','')]),()=>hz,k=>nav('forecast-h'+k));
// العنوان = القسم-الجزء، مثل #tools-own. quiet: اختيار من جوه الصفحة فما نحركهاش
let quiet=false,cur='';
const ST=document.body.dataset.start||'home',T0=document.title;
function nav(x){quiet=true;if(location.hash==='#'+x)go();else location.hash=x}
function go(){
  const hs=location.hash.slice(1)||ST,[a,s='']=hs.split('-'),v=Object.hasOwn(VN,a)?a:'home',first=cur==='',moved=cur!==v,q=quiet;quiet=false;cur=v;
  if(v==='forecast'&&/^h(5|21|63)$/.test(s))hz=+s.slice(1);if(v==='tools')tool=TS.some(t=>t[0]===s)?s:moved?'buy':tool;if(v==='news'&&NC.some(x=>x[0]===s))nf=s;
  Object.keys(VN).forEach(k=>$(k).hidden=k!==v);$$('[data-v]').forEach(e=>{const on=e.dataset.v===v;e.classList.toggle('on',on);if(e.tagName==='A')on?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current')});
  hd();fore();tdraw();tshow();nd();news();if(v==='home')draw(null,moved);if(v==='forecast')daily(true);
  $$('.pg').forEach(e=>e.hidden=hs!==ST);document.title=hs===ST?T0:(v==='home'?'':VN[v]+' - ')+'بوصلة الدهب';if(q)return;
  const H=s==='shop'?$('shop'):/^h\d/.test(s)?$('hh'):s==='people'&&P?$('pph'):s==='100'&&M?$('nah'):s==='gap'?$('gah'):s==='src'?$('srh'):s==='why'?$('whh'):$(v).querySelector('h1,h2');
  if(!first&&H){if(H!==$('shop'))H.tabIndex=-1;H.focus({preventScroll:true})}
  if(H&&(s==='shop'||s==='people'||s==='100'||s==='gap'||s==='src'||s==='why'||/^h\d/.test(s)))H.scrollIntoView({block:s==='shop'?'center':'start'});else if(!first)scrollTo(0,0);
}
document.addEventListener('click',e=>{if(!e.target.closest('.mi'))closeM();const a=e.target.closest('a[href^="#"]');if(!a)return;closeM();drawer(false);if(a.getAttribute('href')===location.hash){e.preventDefault();go()}});
addEventListener('hashchange',go);
seg('pick',()=>Object.entries(IT).map(([k,v])=>[k,v[0]]),()=>it,k=>{it=k;store.set('item',k);show(true)});
seg('spans',()=>[[22,'شهر'],[63,'3 شهور'],[260,'سنة'],[800,'الكل']],()=>span,k=>{span=+k;draw(null,true)});
['l1','l2'].forEach(i=>$(i).addEventListener('change',()=>draw()));$('target').addEventListener('input',()=>targ());['oz','fx'].forEach(i=>$(i).addEventListener('input',iff));['amt','mon'].forEach(i=>$(i).addEventListener('input',save));
$('kind').addEventListener('change',()=>{const[a,b]={bar:[95,28],pound:[82,0],jew22:[150,0],jew14:[180,0],jew21:[150,0],jew18:[180,0]}[$('kind').value];$('mk').value=a;$('cb').value=b;buy()});['bg','mk','cb','stp'].forEach(i=>$(i).addEventListener('input',buy));
$$('form').forEach(f=>f.addEventListener('submit',e=>e.preventDefault()));
const setShop=v=>{shop=v;err('shop','');store.set('gold2',v?{v,d:new Date().toDateString()}:null);show()};
const apply=()=>{const v=num($('shop').value),b=base()*SELL;if(!okShop(v)){err('shop',`اكتب سعر بين ${n(b*.85)} و${n(b*1.25)}`);return}setShop(v)};
$('ap').addEventListener('click',apply);$('shop').addEventListener('keydown',e=>e.key==='Enter'&&apply());$('rs').addEventListener('click',()=>{$('shop').value='';setShop(null)});
const C=$('chart');C.addEventListener('pointermove',e=>draw(e.clientX-C.getBoundingClientRect().left));C.addEventListener('pointerleave',()=>draw());
C.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const L=Math.min(span,S.pts.length),F=M&&$('l1').checked?63*Math.max(.35,Math.min(1.5,span/260)):0,i=hv=Math.max(0,Math.min(L-1,(hv??L-1)+k*Math.max(1,Math.round(L/60))));draw(i/(L-1+F)*(C.clientWidth-(U()>5?62:52)));$('say').textContent=$('tip').textContent});C.addEventListener('blur',()=>{hv=null;draw()});
$('tp0').addEventListener('click',()=>{const p=$('tk').classList.toggle('stop');$('tp0').textContent=p?'شغّل الشريط':'وقّف الشريط'});
{const o=store.get('gold2');if(o&&o.d===new Date().toDateString()&&okShop(o.v))shop=o.v}
if(!M)$$('[data-m]').forEach(e=>e.hidden=true);if(shop)$('shop').value=shop;show();go();
let cw=0;const ro=new ResizeObserver(()=>{if(C.clientWidth!==cw){cw=C.clientWidth;draw()}dchart()});ro.observe(C);ro.observe($('dc'));
/* أحدث سعر: ملف اليوم من المصدرين (ناخد الأحدث)، وبعده سعر الأوقية اللحظي بدولار آخر يوم */
const J=async u=>(await fetch(u,{signal:AbortSignal.timeout(8e3)})).json(),CU='/v1/currencies/xau.min.json';
async function fresh(){
  const [x,y,g]=await Promise.allSettled([J('https://latest.currency-api.pages.dev'+CU),J('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest'+CU),J('https://api.gold-api.com/price/XAU')]);let ok=0;
  for(const r of[x,y]){const j=r.value,l=raw[raw.length-1],a=j?.xau?.usd,b=j?.xau?.egp;if(/^\d{4}-\d\d-\d\d$/.test(j?.date)&&j.date>l[0]&&Math.abs(a/l[1]-1)<.25&&Math.abs(b/l[2]-1)<.6){raw=[...raw,[j.date,a,b]];fxd=j.date;ok=1}}
  const p=g.value?.price,t=new Date(g.value?.updatedAt),l=raw[raw.length-1],fx=l[2]/l[1];
  if(g.value?.currency==='USD'&&Math.abs(p/l[1]-1)<.1&&Date.now()-t<36e5&&t.getUTCDay()%6){const d=t.toISOString().slice(0,10);if(d>=l[0]){raw=[...(d===l[0]?raw.slice(0,-1):raw),[d,p,p*fx]];live=t;ok=1}}
  if(ok)show();
}
/* تثبيت كتطبيق */
if('serviceWorker'in navigator&&location.protocol==='https:'&&location.hostname.endsWith('github.io'))navigator.serviceWorker.register('sw.js').catch(()=>{});
{let ev=null;const U=navigator.userAgent,app=matchMedia('(display-mode:standalone)').matches||navigator.standalone,ios=/iPhone|iPad|iPod/.test(U)||(/Macintosh/.test(U)&&navigator.maxTouchPoints>1),inapp=/FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|Messenger/i.test(U),pc=!ios&&!/Android|Mobile/.test(U);
const gone=()=>{$('inst').hidden=true;if($('dlg').open)$('dlg').close()};
$('inst').hidden=!!app;if(app)$('dl').textContent='شارك التطبيق';$('instb').hidden=false;$('insth').textContent='أيقونة على الشاشة ويفتح على طول، من غير متجر.';
const get=async()=>{
  if(app){const url=new URL('./',location.href).href;try{if(navigator.share){await navigator.share({title:'بوصلة الدهب',text:'سعر الدهب النهارده في مصر',url});return}}catch(e){if(e.name==='AbortError')return}
    $('dlt').textContent='التطبيق متثبت عندك';$('dls').innerHTML='<li>عشان تبعته لحد، انسخ اللينك ده:<br><b dir="ltr" style="user-select:all;overflow-wrap:anywhere">'+esc(url)+'</b></li>';$('dlg').showModal();return}
  if(ev){const e=ev;ev=null;e.prompt();await e.userChoice;return}
  const L=inapp?[ios?'إنت فاتح من جوه تطبيق تاني. من القايمة اختار «فتح في Safari».':'إنت فاتح من جوه تطبيق تاني. من القايمة اختار «فتح في Chrome».','دوس «حمّل التطبيق» هناك تاني.']:ios?['دوس زرار المشاركة (مربع وفيه سهم لفوق).','اختار «إضافة إلى الشاشة الرئيسية».','دوس «إضافة».']:pc?['دوس علامة التثبيت اللي في آخر خانة العنوان، أو افتح قايمة المتصفح.','اختار «تثبيت».','لو مش موجودة، جرب من Chrome أو Edge.']:['افتح قايمة المتصفح (⋮).','اختار «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».','دوس «تثبيت». لو التطبيق متثبت عندك، هتلاقيه وسط تطبيقاتك.'];
  $('dls').innerHTML=L.map(x=>`<li>${x}</li>`).join('');$('dlg').showModal();
};
$('dl').addEventListener('click',get);$('instb').addEventListener('click',get);$('dlx').addEventListener('click',()=>$('dlg').close());$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});addEventListener('appinstalled',gone)}
fresh();setInterval(()=>{if((!document.hidden||als.some(a=>!a.hit))&&(document.activeElement===document.body||!document.activeElement))fresh()},3e5);
}
