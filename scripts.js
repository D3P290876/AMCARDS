/* Card art is loaded from src/; rarity weights are configured in RARITY. */
const RARITY = {
  Common:    {weight:62, color:"#b5b5b5", label:"COMMON"},
  Uncommon:  {weight:25, color:"#1eda4a", label:"UNCOMMON"},
  Rare:      {weight:10, color:"#2c85fa", label:"RARE"},
  Epic:      {weight:2.5, color:"#c18aff", label:"EPIC"},
  Legendary: {weight:.5, color:"#ffb300", label:"LEGENDARY"},
  Secret:    {weight:.05, color:"#ff4fd8", label:"SECRET"}
};
const CARD_POOL = [
 ...["Boomite","Coal","Silver","Stone","Copper","Sapphire","Diamond","Dragonstone","Ruby","Emerald","Gold","Iron","Opal",].map(name=>({name,rarity:"Common"})),
 ...["Painite","Topaz","Baryte","Sinistyte M","Amethyst","Platinum","Dragonglass","Uranium","Frostarium","Orichalcum","Newtonium","Mightstone","Frightstone","Sulfur",].map(name=>({name,rarity:"Uncommon"})),
 ...["Alexandrite","Tungsten","Azure","Antimatter","Soulstone","Corium","Firecrystal","Garnet","Nullstone","Frawstbyte","Giftium","Moonstone","Gingerbreadium","Darkmatter","Plutonium","Stellarite","Redmatter","Rainbonite","Serendibite","Sinistyte L",].map(name=>({name,rarity:"Rare"})),
 ...["Solarium","Sinistyte E","Symmetrium","Titanium","Sinistyte S","Peppermintium","Promethium","Havium","Illuminunium","Mithril","Noobite",].map(name=>({name,rarity:"Epic"})),
 ...["Valhalum","Yunium","Unobtainium","Ambrosia","Shadow Metal","Pumpkinite","Constellatium","Coin","Twitchite","Element V","Kappa","Nightmarium","Nihilium",].map(name=>({name,rarity:"Legendary"})),
 ...["Sinistyte K","Samburned","ÆIUM","danfanPFP","Bluetonium",].map(name=>({name,rarity:"Secret"}))
].map(({name,rarity})=>({
 id:name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),
 name,rarity,image:`src/${encodeURIComponent(name)}.png`,series:"Minerals"
}));
const PACKS = [
 {id:"starter",name:"Miner Pack",price:100,desc:"A reliable mix of common and uncommon minerals.",icon:"Ambrosia",glow:"#6b8cff",cards:5},
 {id:"premium",name:"Overlord Pack",price:200,desc:"A stronger pack with improved rare odds.",icon:"Ambrosia",glow:"#bd83ff",cards:5},
 {id:"legend",name:"Soup Diet Pack",price:500,desc:"The vault's highest-value mineral assortment.",icon:"Ambrosia",glow:"#ffd36a",cards:5}
];
const PACK_ODDS = {
 starter:{Common:80,Uncommon:10,Rare:8,Epic:2,},
 premium:{Common:50,Uncommon:30,Rare:14,Epic:5,Legendary:0.8,Secret:0.05},
 legend:{Common:1,Uncommon:25,Rare:54,Epic:15,Legendary:4.5,Secret:0.5}
};
const SAVE_KEY="cardVaultSave_v1";
let save=loadSave(),lastPack=null,lastPulls=[];
let miniGameTimer=null,miniGameTime=15,miniGameScore=0;
function loadSave(){try{return JSON.parse(localStorage.getItem(SAVE_KEY))||{coins:1000,owned:{}}}catch{return {coins:1000,owned:{}}}}
function persist(){localStorage.setItem(SAVE_KEY,JSON.stringify(save));renderWallet();renderCollectionCount()}
function renderWallet(){document.getElementById("coins").textContent=save.coins.toLocaleString()}
function renderCollectionCount(){let n=Object.values(save.owned).reduce((a,b)=>a+b,0);document.getElementById("ownedCount").textContent=`(${n})`;document.getElementById("collectionStats").textContent=`${Object.keys(save.owned).length} unique cards • ${n} total pulls`}
function renderPacks(){document.getElementById("packGrid").innerHTML=PACKS.map(p=>`<article class="pack" style="--glow:${p.glow}"><div class="pack-art"><img class="pack-icon" src="src/${encodeURIComponent(p.icon)}.png" alt="${escapeAttr(p.name)}"></div><h3>${p.name}</h3><p>${p.desc}</p><div class="price"><img class="coin-icon" src="src/Coin.png" alt=""> ${p.price} coins</div><button class="open-btn" data-pack="${p.id}" ${save.coins<p.price?"disabled":""}>Open pack</button></article>`).join("");document.querySelectorAll("[data-pack]").forEach(b=>b.addEventListener("click",()=>openPack(b.dataset.pack)))}
function chooseWeighted(weights){let total=Object.values(weights).reduce((a,b)=>a+b,0),r=Math.random()*total;for(const [key,w] of Object.entries(weights)){r-=w;if(r<=0)return key}return Object.keys(weights)[0]}
function pullCard(packId){let rarity=chooseWeighted(PACK_ODDS[packId]);let pool=CARD_POOL.filter(c=>c.rarity===rarity);if(!pool.length)pool=CARD_POOL;return {...pool[Math.floor(Math.random()*pool.length)]}}
function openPack(packId){const pack=PACKS.find(p=>p.id===packId);if(!pack||save.coins<pack.price){toast("Not enough coins!");return}save.coins-=pack.price;lastPack=pack;lastPulls=Array.from({length:pack.cards},()=>pullCard(packId));lastPulls.forEach(c=>save.owned[c.id]=(save.owned[c.id]||0)+1);persist();renderPacks();showReveal()}
function cardMarkup(c,qty=0,{locked=false,index=false,concealed=false}={}){const color=concealed?"#9aa8c2":RARITY[c.rarity]?.color||"#aab6c9",name=concealed?"Unknown Ore":c.name,image=concealed?"src/UnknownOre.png":c.image,rarity=concealed?"???":c.rarity.toUpperCase();let art=image?`<img src="${escapeAttr(image)}" alt="${escapeAttr(name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><span class="placeholder" style="display:none">${c.symbol||"✦"}</span>`:`<span class="placeholder">${c.symbol||"✦"}</span>`;return `<article class="card${locked?" index-card locked":""}" style="--rarity-color:${color}" title="${concealed?"Undiscovered secret card":escapeAttr(c.name)}"><div class="card-art">${art}</div><div class="card-name">${escapeHtml(name)}</div><div class="card-meta"><span class="rarity">${rarity}</span><span>${qty?`×${qty}`:index?"Not found":c.series||""}</span></div></article>`}
function showReveal(){document.getElementById("revealTitle").textContent=`${lastPack.name} pulls`;let best=lastPulls.reduce((a,c)=>Object.keys(RARITY).indexOf(c.rarity)>Object.keys(RARITY).indexOf(a.rarity)?c:a,lastPulls[0]);document.getElementById("revealSubtitle").textContent=`${lastPulls.length} cards added to your collection • Best pull: ${best.rarity}!`;document.getElementById("revealGrid").innerHTML=lastPulls.map(c=>cardMarkup(c)).join("");document.getElementById("revealOverlay").classList.add("show")}
function renderCollection(){let grid=document.getElementById("collectionGrid"),cards=CARD_POOL.filter(c=>save.owned[c.id]);grid.innerHTML=cards.length?cards.map(c=>cardMarkup(c,save.owned[c.id])).join(""):`<div class="empty">Your collection is waiting to be discovered.<br>Open a pack to find your first card!</div>`}
function renderIndex(){const discovered=CARD_POOL.filter(c=>save.owned[c.id]).length;document.getElementById("indexStats").textContent=`${discovered} / ${CARD_POOL.length} discovered`;document.getElementById("indexGrid").innerHTML=CARD_POOL.map(c=>{const qty=save.owned[c.id]||0,concealed=c.rarity==="Secret"&&!qty;return cardMarkup(c,qty,{locked:!qty,index:true,concealed})}).join("")}
function toast(msg){let el=document.getElementById("toast");el.textContent=msg;el.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>el.style.display="none",2200)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function escapeAttr(s){return escapeHtml(s)}
function moveGameTarget(){const board=document.getElementById("gameBoard"),target=document.getElementById("crystalTarget");target.style.left=`${Math.random()*Math.max(0,board.clientWidth-target.offsetWidth)}px`;target.style.top=`${Math.random()*Math.max(0,board.clientHeight-target.offsetHeight)}px`}
function finishMiniGame(){if(miniGameTimer===null)return;clearInterval(miniGameTimer);miniGameTimer=null;const reward=miniGameScore*10;save.coins+=reward;persist();renderPacks();document.getElementById("crystalTarget").disabled=true;document.getElementById("startMiniGame").disabled=false;document.getElementById("gameResult").textContent=`Time's up! You earned ${reward} coins.`}
function startMiniGame(){if(miniGameTimer!==null)return;miniGameTime=15;miniGameScore=0;document.getElementById("gameTime").textContent=miniGameTime;document.getElementById("gameScore").textContent=miniGameScore;document.getElementById("gameReward").textContent=0;document.getElementById("gameResult").textContent="Catch the coin!";const target=document.getElementById("crystalTarget");target.hidden=false;target.disabled=false;document.getElementById("startMiniGame").disabled=true;moveGameTarget();miniGameTimer=setInterval(()=>{miniGameTime--;document.getElementById("gameTime").textContent=miniGameTime;if(miniGameTime<=0)finishMiniGame()},1000)}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===t));["shop","collection","index","minigame"].forEach(tab=>document.getElementById(`${tab}View`).style.display=tab===t.dataset.tab?"block":"none");if(t.dataset.tab==="collection")renderCollection();if(t.dataset.tab==="index")renderIndex()}));
document.getElementById("startMiniGame").addEventListener("click",startMiniGame);
document.getElementById("crystalTarget").addEventListener("click",()=>{if(miniGameTimer===null)return;miniGameScore=Math.min(miniGameScore+1,30);document.getElementById("gameScore").textContent=miniGameScore;document.getElementById("gameReward").textContent=miniGameScore*10;if(miniGameScore===30)finishMiniGame();else moveGameTarget()});
document.getElementById("closeReveal").onclick=()=>document.getElementById("revealOverlay").classList.remove("show");
document.getElementById("openAnother").onclick=()=>{document.getElementById("revealOverlay").classList.remove("show");openPack(lastPack.id)};
renderWallet();renderPacks();renderCollectionCount();
