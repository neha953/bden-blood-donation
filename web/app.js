const LOGO='<svg viewBox="0 0 24 24"><path d="M12 2C12 2 5 10 5 15a7 7 0 0 0 14 0C19 10 12 2 12 2z" fill="#d62839"/><path d="M12 9v6M9 12h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
(function(){const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t;
const s=document.createElement('style');s.textContent=`
body{animation:fi .35s ease}@keyframes fi{from{opacity:0;transform:translateY(6px)}}
.tg{border:1.5px solid var(--line);background:transparent;color:var(--ink);width:36px;height:36px;border-radius:10px;cursor:pointer;font-size:16px}
.nb{background:var(--red);color:#fff;border-radius:99px;font-size:11px;padding:1px 7px;margin-left:6px}
html[data-theme=dark]{--bg:#0e1120;--card:#171b2e;--ink:#e9ebf5;--mut:#9aa1b8;--line:#2a2f48}
html[data-theme=dark] nav{background:rgba(23,27,46,.88)}
html[data-theme=dark] nav a.l{color:#c9cde0}
html[data-theme=dark] input,html[data-theme=dark] select,html[data-theme=dark] textarea,html[data-theme=dark] table,html[data-theme=dark] .bar,html[data-theme=dark] .btn.ghost{background:#171b2e;color:var(--ink)}
html[data-theme=dark] th{background:#1d2238}
html[data-theme=dark] .tabs button,html[data-theme=dark] .br div{background:#242a44;color:var(--ink)}
html[data-theme=dark] .tabs button.on{background:var(--red);color:#fff}
html[data-theme=dark] .badge{background:#2a2f48;color:#dfe2f0}
html[data-theme=dark] nav a.on,html[data-theme=dark] nav a.l:hover{background:#2a1f2c}
html[data-theme=dark] .av{background:#3a2330}
`;document.head.appendChild(s)})();
function toggleTheme(){const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';localStorage.setItem('theme',d.dataset.theme)}
async function api(path,data,method){
  const o={method:method||(data?'POST':'GET')};
  if(data)o.body=new URLSearchParams(data);
  const r=await fetch('/api/'+path,o);const j=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(j.error||'Something went wrong');
  return j;
}
function esc(s){return String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function toast(msg,ok=true){
  const t=document.createElement('div');t.className='toast'+(ok?'':' bad');t.textContent=msg;
  document.body.appendChild(t);setTimeout(()=>t.remove(),3500);
}
const USER_LINKS=[['dashboard.html','Dashboard'],['search.html','Find Donors'],['request.html','Request Blood'],['history.html','My Donations'],['profile.html','Profile']];
const ADMIN_LINKS=[['admin.html','Donors'],['hospitals.html','Hospitals'],['approvals.html','Approvals'],['stock.html','Stock & Reports'],['logs.html','Logs']];
function nav(u){
  const cur=location.pathname.split('/').pop()||'index.html';
  let h='<a class="logo" href="index.html">'+LOGO+'BDEN</a><a class="l" href="index.html">Home</a>';
  if(u)(u.role==='ADMIN'?ADMIN_LINKS:USER_LINKS).forEach(([f,t])=>h+=`<a class="l ${cur===f?'on':''}" href="${f}">${t}</a>`);
  h+='<button class="tg" onclick="toggleTheme()" title="Light / dark mode">&#9680;</button>';
  h+=u?'<a class="btn sm" href="#" onclick="logout();return false">Logout</a>':'<a class="btn sm" href="auth.html">Login / Register</a>';
  document.getElementById('nav').innerHTML=h;
  if(u&&u.role==='ADMIN')api('admin/requests?status=PENDING').then(d=>{const a=document.querySelector('a[href="approvals.html"]');if(a&&d.length)a.insertAdjacentHTML('beforeend','<span class="nb">'+d.length+'</span>')}).catch(()=>{});
}
async function logout(){await api('logout',{});location.href='index.html'}
async function boot(need){
  const {user}=await api('me');
  if(need&&!user){location.href='auth.html';return null}
  if(need==='ADMIN'&&user.role!=='ADMIN'){location.href='dashboard.html';return null}
  if(need==='USER'&&user.role==='ADMIN'){location.href='admin.html';return null}
  nav(user);return user;
}
