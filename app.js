const START=100000;
const assets=[
 {id:'btc',name:'Bitcoin',symbol:'BTC',icon:'₿',class:'btc',price:42500,change:2.4},
 {id:'eth',name:'Ethereum',symbol:'ETH',icon:'◆',class:'eth',price:2250,change:1.3},
 {id:'nft',name:'Cosmic Ape #042',symbol:'NFT',icon:'🪐',class:'nft',price:7800,change:5.8},
 {id:'pixel',name:'Pixel Crown #118',symbol:'NFT',icon:'👑',class:'nft',price:3400,change:-1.2}
];
const properties=[
 {id:'studio',name:'Městský ateliér',icon:'🏢',price:45000,rent:35,desc:'Malý startovací byt'},
 {id:'cabin',name:'Horská chata',icon:'🏡',price:90000,rent:85,desc:'Útulná chata v horách'},
 {id:'tower',name:'Luxusní věž',icon:'🏙️',price:250000,rent:260,desc:'Prémiová adresa ve městě'}
];
let state=load();
function load(){try{const s=JSON.parse(localStorage.getItem('neonCapitalSave'));if(s&&typeof s.cash==='number')return s}catch(e){}return{cash:START,holdings:{},owned:[],history:[{text:'Startovní bonus',amount:START,kind:'in',time:Date.now()}],earned:0}}
function save(){localStorage.setItem('neonCapitalSave',JSON.stringify(state))}
function money(n){return Math.floor(n).toLocaleString('cs-CZ')+' $'}
function totalAssets(){return Object.entries(state.holdings).reduce((sum,[id,q])=>sum+q*assetPrice(id),0)+state.owned.reduce((sum,id)=>sum+properties.find(p=>p.id===id).price,0)}
function assetPrice(id){const a=assets.find(x=>x.id===id);return a.price}
function total(){return state.cash+totalAssets()}
function toast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2100)}
function record(text,amount,kind){state.history.unshift({text,amount,kind,time:Date.now()});state.history=state.history.slice(0,40);save()}
function assetHTML(a){return `<div class="asset" onclick="openAsset('${a.id}')"><div class="coin ${a.class}">${a.icon}</div><div class="asset-info"><b>${a.name}</b><small>${a.symbol} · simulovaná cena</small></div><div class="price">${money(a.price)}<small style="color:${a.change>=0?'var(--green)':'var(--red)'}">${a.change>=0?'↗ +':'↘ '}${a.change.toFixed(1)} %</small></div></div>`}
function renderHistory(target,limit){const el=document.getElementById(target);const items=state.history.slice(0,limit||40);el.innerHTML=items.length?items.map(x=>`<div class="history-item"><span>${x.text}<br><small style="color:var(--muted)">${new Date(x.time).toLocaleString('cs-CZ')}</small></span><b style="color:${x.kind==='in'?'var(--green)':'var(--red)'}">${x.kind==='in'?'+':'−'}${money(x.amount)}</b></div>`).join(''):'<p class="muted">Zatím tu nic není.</p>'}
function render(){document.getElementById('totalBalance').innerHTML=money(total()).replace(' $',' <small>$</small>');document.getElementById('cashValue').textContent=money(state.cash);document.getElementById('assetValue').textContent=money(totalAssets());document.getElementById('homeMarket').innerHTML=assets.slice(0,4).map(assetHTML).join('');document.getElementById('marketList').innerHTML=assets.map(assetHTML).join('');
const h=Object.entries(state.holdings).filter(x=>x[1]>0);document.getElementById('holdings').innerHTML=h.length?h.map(([id,q])=>{const a=assets.find(x=>x.id===id);return `<div class="listing"><div><b>${a.icon} ${a.name}</b><small>${q.toFixed(4)} ${a.symbol} · ${money(q*a.price)}</small></div><button class="buy sell" onclick="sellAsset('${id}')">Prodat</button></div>`}).join(''):'<p class="muted">Zatím nic nevlastníš. Zkus koupit první aktivum na trhu.</p>';
document.getElementById('propertyList').innerHTML=properties.map(p=>`<div class="listing"><div><b>${p.icon} ${p.name}</b><small>${p.desc} · bonus ${money(p.rent)}/min</small><small style="color:var(--text)">${money(p.price)}</small></div>${state.owned.includes(p.id)?'<span style="color:var(--green);font-size:12px">Vlastníš ✓</span>':`<button class="buy" onclick="buyProperty('${p.id}')">Koupit</button>`}</div>`).join('');
renderHistory('homeHistory',3);renderHistory('allHistory',40)}
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));const navButtons=document.querySelectorAll('.nav button');navButtons.forEach(b=>b.classList.toggle('active',b.dataset.page===id));const navIndex=Array.from(navButtons).findIndex(b=>b.dataset.page===id);document.querySelector('.nav-inner').style.setProperty('--nav-x',`${Math.max(navIndex,0)*100}%`);render();window.scrollTo({top:0,behavior:'smooth'})}
function openModal(type,id){const bg=document.getElementById('modalBg'),content=document.getElementById('modalContent');bg.classList.add('show');if(type==='earn'){document.getElementById('modalTitle').textContent='Vydělat kredity';content.innerHTML=`<p class="muted">Splň rychlý úkol a získej herní odměnu.</p><div class="panel"><h3>⚡ Denní zakázka</h3><p class="muted">Dokonči simulovanou analýzu trhu.</p><button class="primary" onclick="earn(1200)">Vybrat odměnu +1 200 $</button></div><div class="panel"><h3>🎮 Mini práce</h3><p class="muted">Klikni a získej menší odměnu.</p><button class="primary" onclick="earn(250)">Pracovat +250 $</button></div>`}
if(type==='buy'){document.getElementById('modalTitle').textContent='Rychlý nákup';content.innerHTML=`<p class="muted">Vyber aktivum na tržišti a zadej částku.</p><button class="primary" onclick="closeModal();showPage('market')">Otevřít tržiště</button>`}
if(type==='asset'){const a=assets.find(x=>x.id===id);document.getElementById('modalTitle').textContent=a.name;content.innerHTML=`<div class="stat"><small>Aktuální simulovaná cena</small><b>${money(a.price)}</b></div><label>Kolik $ chceš investovat?</label><input id="buyAmount" type="number" min="1" max="${state.cash}" placeholder="Např. 5000"><button class="primary" onclick="buyAsset('${id}')">Koupit ${a.symbol}</button><p class="muted" style="margin-top:12px">Nákupy jsou pouze herní simulace. Ceny se mohou měnit.</p>`}}
function closeModal(){document.getElementById('modalBg').classList.remove('show')}
function earn(n){state.cash+=n;state.earned+=n;record('Herní odměna',n,'in');closeModal();render();toast('+'+money(n)+' připsáno!')}
function openAsset(id){openModal('asset',id)}
function buyAsset(id){const n=Number(document.getElementById('buyAmount').value),a=assets.find(x=>x.id===id);if(!Number.isFinite(n)||n<=0||n>state.cash){toast('Zadej platnou částku.');return}const qty=n/a.price;state.cash-=n;state.holdings[id]=(state.holdings[id]||0)+qty;record('Nákup '+a.name,n,'out');closeModal();render();toast('Nákup dokončen ✨')}
function sellAsset(id){const q=state.holdings[id]||0;if(q<=0)return;const value=q*assetPrice(id);state.cash+=value;state.holdings[id]=0;record('Prodej '+assets.find(x=>x.id===id).name,value,'in');render();toast('Aktivum prodáno')}
function buyProperty(id){const p=properties.find(x=>x.id===id);if(state.owned.includes(id))return;if(state.cash<p.price){toast('Nemáš dostatek prostředků.');return}state.cash-=p.price;state.owned.push(id);record('Nákup: '+p.name,p.price,'out');render();toast('Nemovitost je tvoje! 🏡')}
function resetGame(){if(!confirm('Opravdu chceš smazat postup a začít znovu?'))return;localStorage.removeItem('neonCapitalSave');state=load();render();toast('Nová hra zahájena')}
setInterval(()=>{let rent=state.owned.reduce((s,id)=>s+properties.find(p=>p.id===id).rent,0);if(rent){state.cash+=rent;record('Výnos z nemovitostí',rent,'in');render()}},60000);
setInterval(()=>{assets.forEach(a=>{const drift=(Math.random()-.47)*.018;a.price=Math.max(100,a.price*(1+drift));a.change=Math.max(-9,Math.min(9,a.change+(Math.random()-.5)*.5))});render()},9000);
render();
if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('./service-worker.js').catch(error=>console.error('Service worker registration failed:',error))})}
