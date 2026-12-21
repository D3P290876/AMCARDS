/* Card art is loaded from src/; rarity weights are configured in RARITY. */
const RARITY = {
  Common:    {weight:62, color:"#b5b5b5", label:"COMMON"},
  Uncommon:  {weight:25, color:"#1eda4a", label:"UNCOMMON"},
  Rare:      {weight:10, color:"#2c85fa", label:"RARE"},
  Epic:      {weight:2.5, color:"#c18aff", label:"EPIC"},
  Legendary: {weight:.5, color:"#ffb300", label:"LEGENDARY"} 
};
const CARD_POOL = [
 ...["Boomite","Coal","Silver","Stone","Copper","Sapphire","Diamond","Dragonstone","Ruby","Emerald","Gold","Iron","Opal",].map(name=>({name,rarity:"Common"})),
 ...["Painite","Topaz","Baryte","Sinistyte M","Amethyst","Platinum","Dragonglass","Uranium","Frostarium","Orichalcum","Newtonium","Mightstone","Frightstone","Sulfur",].map(name=>({name,rarity:"Uncommon"})),
 ...["Alexandrite","Tungsten","Azure","Antimatter","Soulstone","Corium","Firecrystal","Garnet","Nullstone","Frawstbyte","Giftium","Moonstone","Gingerbreadium","Darkmatter","Plutonium","Stellarite","Redmatter","Rainbonite","Serendibite","Sinistyte L",].map(name=>({name,rarity:"Rare"})),
 ...["Solarium","Sinistyte E","Symmetrium","Titanium","Sinistyte S","Peppermintium","Promethium","Havium","Illuminunium","Mithril","Noobite",].map(name=>({name,rarity:"Epic"})),
 ...["Valhalum","Yunium","Unobtainium","Ambrosia","Shadow Metal","Sinistyte K","Pumpkinite","Constellatium","Coin","Twitchite","Element V","Kappa","Nightmarium","Nihilium",].map(name=>({name,rarity:"Legendary"}))
].map(({name,rarity})=>({
 id:name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),
 name,rarity,image:`src/${encodeURIComponent(name)}.png`,series:"Minerals"
}));
const PACKS = [
 {id:"starter",name:"Starter Pack",price:100,desc:"A little bit of everything. Great for new collectors.",icon:"✦",glow:"#6b8cff",cards:5},
 {id:"premium",name:"Premium Pack",price:250,desc:"Better odds at rare and higher-tier cards.",icon:"✧",glow:"#bd83ff",cards:5},
 {id:"legend",name:"Mythic Pack",price:500,desc:"A high-stakes pack with boosted top-tier odds.",icon:"♛",glow:"#ffd36a",cards:5}
];
const PACK_ODDS = {
 starter:{Common:62,Uncommon:25,Rare:10,Epic:2.5,Legendary:.5},
 premium:{Common:40,Uncommon:32,Rare:20,Epic:6,Legendary:2},
 legend:{Common:20,Uncommon:25,Rare:30,Epic:18,Legendary:7}
};
const SAVE_KEY="cardVaultSave_v1";
let save=loadSave(),lastPack=null,lastPulls=[];
let miniGameTimer=null,miniGameTime=15,miniGameScore=0;
function loadSave(){try{return JSON.parse(localStorage.getItem(SAVE_KEY))||{coins:1000,owned:{}}}catch{return {coins:1000,owned:{}}}}
function persist(){localStorage.setItem(SAVE_KEY,JSON.stringify(save));renderWallet();renderCollectionCount()}
function renderWallet(){document.getElementById("coins").textContent=save.coins.toLocaleString()}
function renderCollectionCount(){let n=Object.values(save.owned).reduce((a,b)=>a+b,0);document.getElementById("ownedCount").textContent=`(${n})`;document.getElementById("collectionStats").textContent=`${Object.keys(save.owned).length} unique cards • ${n} total pulls`}
function renderPacks(){document.getElementById("packGrid").innerHTML=PACKS.map(p=>`<article class="pack" style="--glow:${p.glow}"><div class="pack-art"><div class="pack-icon">${p.icon}</div></div><h3>${p.name}</h3><p>${p.desc}</p><div class="price"><img class="coin-icon" src="src/Coin.png" alt=""> ${p.price} coins</div><button class="open-btn" data-pack="${p.id}" ${save.coins<p.price?"disabled":""}>Open pack</button></article>`).join("");document.querySelectorAll("[data-pack]").forEach(b=>b.addEventListener("click",()=>openPack(b.dataset.pack)))}
function chooseWeighted(weights){let total=Object.values(weights).reduce((a,b)=>a+b,0),r=Math.random()*total;for(const [key,w] of Object.entries(weights)){r-=w;if(r<=0)return key}return Object.keys(weights)[0]}
function pullCard(packId){let rarity=chooseWeighted(PACK_ODDS[packId]);let pool=CARD_POOL.filter(c=>c.rarity===rarity);if(!pool.length)pool=CARD_POOL;return {...pool[Math.floor(Math.random()*pool.length)]}}
function openPack(packId){const pack=PACKS.find(p=>p.id===packId);if(!pack||save.coins<pack.price){toast("Not enough coins!");return}save.coins-=pack.price;lastPack=pack;lastPulls=Array.from({length:pack.cards},()=>pullCard(packId));lastPulls.forEach(c=>save.owned[c.id]=(save.owned[c.id]||0)+1);persist();renderPacks();showReveal()}
function cardMarkup(c,qty=0){const color=RARITY[c.rarity]?.color||"#aab6c9";let art=c.image?`<img src="${escapeAttr(c.image)}" alt="${escapeAttr(c.name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><span class="placeholder" style="display:none">${c.symbol||"✦"}</span>`:`<span class="placeholder">${c.symbol||"✦"}</span>`;return `<article class="card" style="--rarity-color:${color}" title="${escapeAttr(c.name)}"><div class="card-art">${art}</div><div class="card-name">${escapeHtml(c.name)}</div><div class="card-meta"><span class="rarity">${c.rarity.toUpperCase()}</span><span>${qty?`×${qty}`:c.series||""}</span></div></article>`}
function showReveal(){document.getElementById("revealTitle").textContent=`${lastPack.name} pulls`;let best=lastPulls.reduce((a,c)=>Object.keys(RARITY).indexOf(c.rarity)>Object.keys(RARITY).indexOf(a.rarity)?c:a,lastPulls[0]);document.getElementById("revealSubtitle").textContent=`${lastPulls.length} cards added to your collection • Best pull: ${best.rarity}!`;document.getElementById("revealGrid").innerHTML=lastPulls.map(c=>cardMarkup(c)).join("");document.getElementById("revealOverlay").classList.add("show")}
function renderCollection(){let grid=document.getElementById("collectionGrid"),cards=CARD_POOL.filter(c=>save.owned[c.id]);grid.innerHTML=cards.length?cards.map(c=>cardMarkup(c,save.owned[c.id])).join(""):`<div class="empty">Your collection is waiting to be discovered.<br>Open a pack to find your first card!</div>`}
function toast(msg){let el=document.getElementById("toast");el.textContent=msg;el.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>el.style.display="none",2200)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function escapeAttr(s){return escapeHtml(s)}
function moveGameTarget(){const board=document.getElementById("gameBoard"),target=document.getElementById("crystalTarget");target.style.left=`${Math.random()*Math.max(0,board.clientWidth-target.offsetWidth)}px`;target.style.top=`${Math.random()*Math.max(0,board.clientHeight-target.offsetHeight)}px`}
function finishMiniGame(){if(miniGameTimer===null)return;clearInterval(miniGameTimer);miniGameTimer=null;const reward=miniGameScore*2;save.coins+=reward;persist();renderPacks();document.getElementById("crystalTarget").disabled=true;document.getElementById("startMiniGame").disabled=false;document.getElementById("gameResult").textContent=`Time's up! You earned ${reward} coins.`}
function startMiniGame(){if(miniGameTimer!==null)return;miniGameTime=15;miniGameScore=0;document.getElementById("gameTime").textContent=miniGameTime;document.getElementById("gameScore").textContent=miniGameScore;document.getElementById("gameReward").textContent=0;document.getElementById("gameResult").textContent="Go! Catch the crystal!";const target=document.getElementById("crystalTarget");target.hidden=false;target.disabled=false;document.getElementById("startMiniGame").disabled=true;moveGameTarget();miniGameTimer=setInterval(()=>{miniGameTime--;document.getElementById("gameTime").textContent=miniGameTime;if(miniGameTime<=0)finishMiniGame()},1000)}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===t));["shopView","collectionView","minigameView"].forEach(id=>document.getElementById(id).style.display=id===`${t.dataset.tab}View`?"block":"none");if(t.dataset.tab==="collection")renderCollection()}));
document.getElementById("startMiniGame").addEventListener("click",startMiniGame);
document.getElementById("crystalTarget").addEventListener("click",()=>{if(miniGameTimer===null)return;miniGameScore=Math.min(miniGameScore+1,30);document.getElementById("gameScore").textContent=miniGameScore;document.getElementById("gameReward").textContent=miniGameScore*2;if(miniGameScore===30)finishMiniGame();else moveGameTarget()});
document.getElementById("closeReveal").onclick=()=>document.getElementById("revealOverlay").classList.remove("show");
document.getElementById("openAnother").onclick=()=>{document.getElementById("revealOverlay").classList.remove("show");openPack(lastPack.id)};
renderWallet();renderPacks();renderCollectionCount();
