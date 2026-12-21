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
 ...["Stone","Coal","Boomite","Silver","Iron","Copper","Sapphire","Ruby","Sulfur","Emerald","Dragonstone","Gold","Dragonglass","Topaz","Nullstone","Diamond","Frightstone","Uranium","Serendibite","Opal",].map(name=>({name,rarity:"Common"})),
 ...["Mightstone","Baryte","Newtonium","Painite","Frostarium","Plutonium","Platinum","Amethyst","Stellarite","Darkmatter",].map(name=>({name,rarity:"Uncommon"})),
 ...["Frawstbyte","Antimatter","Sinistyte M","Firecrystal","Azure","Gingerbreadium","Sinistyte L","Peppermintium","Giftium","Promethium","Constellatium","Rainbonite","Corium","Alexandrite",].map(name=>({name,rarity:"Rare"})),
 ...["Sinistyte E","Sinistyte S","Noobite","Redmatter","Orichalcum","Moonstone","Garnet","Soulstone","Yunium","Mithril","Titanium","Shadow Metal","Tungsten",].map(name=>({name,rarity:"Epic"})),
 ...["Nightmarium","Solarium","Illuminunium","Symmetrium","Pumpkinite","Kappa","Nihilium","Valhalum","Element V","Havium","Twitchite","Ambrosia","Coin","Unobtainium",].map(name=>({name,rarity:"Legendary"})),
 ...["Sinistyte K","Samburned","ÆIUM","danfanPFP","AntiKappa","Bluetonium",].map(name=>({name,rarity:"Secret"}))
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
const COLLECTION_REWARDS = {
 Common:{completion:500,duplicate:10},
 Uncommon:{completion:1250,duplicate:25},
 Rare:{completion:2500,duplicate:50},
 Epic:{completion:3000,duplicate:100},
 Legendary:{completion:5000,duplicate:200},
 Secret:{completion:10000,duplicate:1000,discovery:2500}
};
const CARD_QUOTES = {
 Stone:"The mountain remembers every hand that shaped it.",
 Coal:"A quiet ember waits beneath the dark.",
 Boomite:"Small sparks can shake the whole cavern.",
 Silver:"Moonlight learns to shine underground.",
 Iron:"Strength is forged long before the hammer falls.",
 Copper:"Even old wires carry bright possibilities.",
 Sapphire:"Blue depths hide a steady kind of fire.",
 Ruby:"A red gleam cuts through the dust.",
 Sulfur:"The cave smells strange; the colors are worth it.",
 Emerald:"Green light grows where the sun cannot reach.",
 Dragonstone:"A fossil flame sleeps inside this shard.",
 Gold:"Every glint has a story; this one has many.",
 Dragonglass:"The sharpest shadows still catch light.",
 Topaz:"A warm spark trapped in golden crystal.",
 Nullstone:"Some absences leave a heavier trace than things.",
 Diamond:"Pressure turned patience into brilliance.",
 Frightstone:"Its shadow arrives before the lantern flickers.",
 Uranium:"Handle gently; even silence has a charge.",
 Serendibite:"Good fortune sometimes comes with a mineral name.",
 Opal:"A little color changes with every turn.",
 Mightstone:"Its weight is a promise, not a burden.",
 Baryte:"Pale bands mark the passage of deep time.",
 Newtonium:"Every small force leaves its mark.",
 Painite:"A dark glimmer with a stubborn heart.",
 Frostarium:"Cold crystals keep their own calendar.",
 Plutonium:"A brilliant core demands careful distance.",
 Platinum:"Rarely loud, always hard to overlook.",
 Amethyst:"Violet quiet settles between the layers.",
 Stellarite:"A fallen star left this bright fragment.",
 Darkmatter:"It catches no light, yet bends every gaze.",
 Frawstbyte:"Winter's code crackles beneath its icy face.",
 Antimatter:"One bright fleck balances a hidden opposite.",
 "Sinistyte M":"Its strange pattern refuses a straight reading.",
 Firecrystal:"An ember holds steady inside clear stone.",
 Azure:"A slice of sky, sealed underground.",
 Gingerbreadium:"Sweet colors, hard edges, no crumbs.",
 "Sinistyte L":"The lines drift as if maps are breathing.",
 Peppermintium:"Cool stripes carry a festive glint.",
 Giftium:"A playful shimmer changes with every glance.",
 Promethium:"A stolen flame gave this ore its legend.",
 Constellatium:"Tiny lights gather like a night map.",
 Rainbonite:"Every angle opens a new band of color.",
 Corium:"Its inner rings hint at a restless core.",
 Alexandrite:"The stone changes mood with every beam.",
 "Sinistyte E":"A hidden alphabet runs through every seam.",
 "Sinistyte S":"Its quiet symmetry feels almost deliberate.",
 Noobite:"Beginner's luck has a crystal form.",
 Redmatter:"A red horizon seems trapped in the center.",
 Orichalcum:"Old tales gave this metal a golden name.",
 Moonstone:"Night's pale glow rests on its surface.",
 Garnet:"Deep red facets keep their own counsel.",
 Soulstone:"A still glow lingers after the lantern leaves.",
 Yunium:"Its clean shine feels borrowed from tomorrow.",
 Mithril:"Lightweight legends can still bear great weight.",
 Titanium:"The hardest path can leave the strongest trace.",
 "Shadow Metal":"Dark edges frame a thread of silver.",
 Tungsten:"A dense little answer to a heavy question.",
 Nightmarium:"It brightens only when the cave goes quiet.",
 Solarium:"A pocket of daylight, mined from deep below.",
 Illuminunium:"Its glow makes darkness look unfinished.",
 Symmetrium:"Two mirrored halves meet without a seam.",
 Pumpkinite:"Autumn color survives every season underground.",
 Kappa:"A tiny mark carries an outsized legend.",
 Nihilium:"The final note in the mineral register.",
 Valhalum:"A warrior's last spark became this stone.",
 "Element V":"Five marks circle a core with no name.",
 Havium:"Its slow pulse outlasts the oldest tunnels.",
 Twitchite:"A quicksilver flicker escapes the stillest hands.",
 Ambrosia:"A golden sweetness hides in mineral form.",
 Coin:"Heads or tails, it always finds a pocket.",
 Unobtainium:"The impossible prize has finally held still.",
 "Sinistyte K":"The clearest clue is the one left unsaid.",
 Samburned:"A scorched edge keeps the fire's last secret.",
 "ÆIUM":"Three quiet letters conceal a longer tale.",
 danfanPFP:"A familiar face appears where no portraits belong.",
 AntiKappa:"A reversed sign points deeper into the vault.",
 Bluetonium:"Blue static dances beneath a sealed surface."
};
const SAVE_KEY="cardVaultSave_v1";
const PACK_OPEN_CLICKS=5;
let save=loadSave(),lastPack=null,lastPulls=[],selectedCardId=null;
let miniGameTimer=null,miniGameTime=15,miniGameScore=0;
let revealTimer=null;
let packOpenClicks=0;
function loadSave(){try{const stored=JSON.parse(localStorage.getItem(SAVE_KEY));if(!stored)return {coins:1000,owned:{},discovered:{},completionRewards:{}};const owned=stored.owned||{};const discovered=stored.discovered||Object.fromEntries(Object.entries(owned).filter(([,copies])=>copies>0).map(([id])=>[id,true]));return {...stored,owned,discovered,completionRewards:stored.completionRewards||{}}}catch{return {coins:1000,owned:{},discovered:{},completionRewards:{}}}}
function persist(){localStorage.setItem(SAVE_KEY,JSON.stringify(save));renderWallet();renderCollectionCount()}
function renderWallet(){document.getElementById("coins").textContent=save.coins.toLocaleString()}
function renderCollectionCount(){let n=Object.values(save.owned).reduce((a,b)=>a+b,0);document.getElementById("ownedCount").textContent=`(${n})`;document.getElementById("collectionStats").textContent=`${Object.keys(save.owned).length} unique cards • ${n} cards owned`}
function renderPacks(){document.getElementById("packGrid").innerHTML=PACKS.map(p=>`<article class="pack" style="--glow:${p.glow}"><div class="pack-art"><img class="pack-icon" src="src/${encodeURIComponent(p.icon)}.png" alt="${escapeAttr(p.name)}"></div><h3>${p.name}</h3><p>${p.desc}</p><div class="price"><img class="coin-icon" src="src/Coin.png" alt=""> ${p.price} coins</div><button class="open-btn" data-pack="${p.id}" ${save.coins<p.price?"disabled":""}>Open pack</button></article>`).join("");document.querySelectorAll("[data-pack]").forEach(b=>b.addEventListener("click",()=>openPack(b.dataset.pack)))}
function chooseWeighted(weights){let total=Object.values(weights).reduce((a,b)=>a+b,0),r=Math.random()*total;for(const [key,w] of Object.entries(weights)){r-=w;if(r<=0)return key}return Object.keys(weights)[0]}
function pullCard(packId){let rarity=chooseWeighted(PACK_ODDS[packId]);let pool=CARD_POOL.filter(c=>c.rarity===rarity);if(!pool.length)pool=CARD_POOL;return {...pool[Math.floor(Math.random()*pool.length)]}}
function applyCollectionRewards(pulls){let earned=0;for(const card of pulls){const copies=save.owned[card.id]||0;if(!save.discovered[card.id]&&card.rarity==="Secret")earned+=COLLECTION_REWARDS.Secret.discovery;save.discovered[card.id]=true;save.owned[card.id]=copies+1}for(const [rarity,reward] of Object.entries(COLLECTION_REWARDS)){const cards=CARD_POOL.filter(card=>card.rarity===rarity);if(cards.length&&!save.completionRewards[rarity]&&cards.every(card=>save.discovered[card.id])){earned+=reward.completion;save.completionRewards[rarity]=true}}save.coins+=earned;return earned}
function openPack(packId){const pack=PACKS.find(p=>p.id===packId);if(!pack||save.coins<pack.price){toast("Not enough coins!");return}save.coins-=pack.price;lastPack=pack;lastPulls=Array.from({length:pack.cards},()=>pullCard(packId));const rewards=applyCollectionRewards(lastPulls);persist();renderPacks();showReveal();if(rewards)toast(`Collection rewards: +${rewards.toLocaleString()} coins!`)}
function cardMarkup(c,qty=0,{locked=false,index=false,concealed=false,interactive=false}={}){const color=concealed?"#9aa8c2":RARITY[c.rarity]?.color||"#aab6c9",name=concealed?"Unknown Ore":c.name,image=concealed?"src/UnknownOre.png":c.image,rarity=concealed?"???":c.rarity.toUpperCase(),interactiveAttrs=interactive?`data-card-id="${escapeAttr(c.id)}" role="button" tabindex="0" aria-label="View ${escapeAttr(c.name)}"`:"";let art=image?`<img src="${escapeAttr(image)}" alt="${escapeAttr(name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><span class="placeholder" style="display:none">${c.symbol||"✦"}</span>`:`<span class="placeholder">${c.symbol||"✦"}</span>`;return `<article class="card${locked?" index-card locked":""}${interactive?" collection-card":""}" ${interactiveAttrs} style="--rarity-color:${color}" title="${concealed?"Undiscovered secret card":escapeAttr(c.name)}"><div class="card-art">${art}</div><div class="card-name">${escapeHtml(name)}</div><div class="card-meta"><span class="rarity">${rarity}</span><span>${qty?`×${qty}`:index?(locked?"Not found":"Found"):c.series||""}</span></div></article>`}
function showReveal(){
 clearTimeout(revealTimer);
 packOpenClicks=0;
 document.getElementById("packOpeningStage").hidden=false;
 document.getElementById("cardsRevealStage").hidden=true;
 const packButton=document.getElementById("clickToOpenPack"),packVisual=document.getElementById("packOpeningPack");
 packButton.disabled=false;packButton.setAttribute("aria-label",`Click the ${lastPack.name} ${PACK_OPEN_CLICKS} times to open it`);
 packVisual.classList.remove("bump","opening");packVisual.style.setProperty("--pack-glow",lastPack.glow);
 document.getElementById("packOpeningIcon").src=`src/${encodeURIComponent(lastPack.icon)}.png`;
 document.getElementById("packOpeningName").textContent=lastPack.name;
 document.getElementById("revealOverlay").classList.add("show");
}
function clickPackToOpen(){
 if(packOpenClicks>=PACK_OPEN_CLICKS)return;
 packOpenClicks++;
 const packVisual=document.getElementById("packOpeningPack");
 packVisual.classList.remove("bump","opening");
 void packVisual.offsetWidth;
 if(packOpenClicks===PACK_OPEN_CLICKS){
  document.getElementById("clickToOpenPack").disabled=true;
  packVisual.classList.add("opening");
  packVisual.addEventListener("animationend",showPackCards,{once:true});
 }else packVisual.classList.add("bump");
}
function showPackCards(){
 document.getElementById("packOpeningStage").hidden=true;
 document.getElementById("cardsRevealStage").hidden=false;
 const rarityOrder=Object.keys(RARITY);
 const orderedPulls=lastPulls.slice().sort((a,b)=>rarityOrder.indexOf(a.rarity)-rarityOrder.indexOf(b.rarity));
 const revealGrid=document.getElementById("revealGrid");
 document.getElementById("revealTitle").textContent=`${lastPack.name} pulls`;
 document.getElementById("revealSubtitle").textContent="";
 revealGrid.innerHTML=orderedPulls.map(c=>cardMarkup(c)).join("");
 const revealCards=revealGrid.querySelectorAll(".card");
 document.getElementById("openAnother").disabled=true;
 revealNextCard(orderedPulls,revealCards,0);
}
function revealNextCard(pulls,cards,index){
 const subtitle=document.getElementById("revealSubtitle");
 if(index>=cards.length){
  subtitle.textContent=`${pulls.length} cards added to your collection • Best pull: ${pulls[pulls.length-1].rarity}!`;
  document.getElementById("openAnother").disabled=false;
  return;
 }
 subtitle.textContent=`Card ${index+1} of ${pulls.length} • ${pulls[index].rarity}`;
 cards[index].classList.add("revealed");
 revealTimer=setTimeout(()=>revealNextCard(pulls,cards,index+1),500);
}
function renderCollection(){let grid=document.getElementById("collectionGrid"),cards=CARD_POOL.filter(c=>save.owned[c.id]);grid.innerHTML=cards.length?cards.map(c=>cardMarkup(c,save.owned[c.id],{interactive:true})).join(""):`<div class="empty">Your collection is waiting to be discovered.<br>Open a pack to find your first card!</div>`}
function renderCollectionRewards(){document.getElementById("collectionRewards").innerHTML=Object.entries(COLLECTION_REWARDS).filter(([rarity])=>rarity!=="Secret").map(([rarity,reward])=>{const cards=CARD_POOL.filter(card=>card.rarity===rarity),found=cards.filter(card=>save.discovered[card.id]).length,complete=save.completionRewards[rarity],status=complete?"Reward collected":found===cards.length?"Reward pending":"In progress";return `<article class="reward-tier${complete?" complete":""}"><div class="reward-heading" style="--rarity-color:${RARITY[rarity].color}"><h3>${rarity}</h3><span>${found} / ${cards.length}</span></div><p>Full set: <strong>+${reward.completion.toLocaleString()}</strong> coins</p><p>Sell value: <strong>+${reward.duplicate.toLocaleString()}</strong> coins</p><small>${status}</small></article>`}).join("")}
function renderIndex(){const discovered=CARD_POOL.filter(c=>save.discovered[c.id]).length;document.getElementById("indexStats").textContent=`${discovered} / ${CARD_POOL.length} discovered`;renderCollectionRewards();document.getElementById("indexGrid").innerHTML=CARD_POOL.map(c=>{const qty=save.owned[c.id]||0,found=Boolean(save.discovered[c.id]),concealed=c.rarity==="Secret"&&!found;return cardMarkup(c,qty,{locked:!found,index:true,concealed})}).join("")}
function showCardDetails(cardId){const card=CARD_POOL.find(c=>c.id===cardId),quantity=save.owned[cardId]||0;if(!card||!quantity)return;selectedCardId=card.id;document.getElementById("cardDetailCard").innerHTML=cardMarkup(card,quantity);document.getElementById("cardDetailName").textContent=card.name;document.getElementById("cardDetailRarity").textContent=card.rarity;document.getElementById("cardDetailQuote").textContent=`“${CARD_QUOTES[card.name]}”`;document.getElementById("cardDetailQuantity").textContent=`Owned: ${quantity}`;document.getElementById("sellSelectedCard").textContent=`Sell one copy · ${COLLECTION_REWARDS[card.rarity].duplicate.toLocaleString()} coins`;document.getElementById("cardDetailOverlay").classList.add("show")}
function closeCardDetails(){selectedCardId=null;document.getElementById("cardDetailOverlay").classList.remove("show")}
function sellSelectedCard(){const card=CARD_POOL.find(c=>c.id===selectedCardId),quantity=save.owned[selectedCardId]||0;if(!card||!quantity){closeCardDetails();return}const price=COLLECTION_REWARDS[card.rarity].duplicate;save.coins+=price;if(quantity===1)delete save.owned[card.id];else save.owned[card.id]=quantity-1;persist();renderPacks();renderCollection();if(save.owned[card.id])showCardDetails(card.id);else closeCardDetails();toast(`Sold ${card.name} for ${price.toLocaleString()} coins.`)}
function toast(msg){let el=document.getElementById("toast");el.textContent=msg;el.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>el.style.display="none",2200)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function escapeAttr(s){return escapeHtml(s)}
function moveGameTarget(){const board=document.getElementById("gameBoard"),target=document.getElementById("crystalTarget");target.style.left=`${Math.random()*Math.max(0,board.clientWidth-target.offsetWidth)}px`;target.style.top=`${Math.random()*Math.max(0,board.clientHeight-target.offsetHeight)}px`}
function finishMiniGame(){if(miniGameTimer===null)return;clearInterval(miniGameTimer);miniGameTimer=null;const reward=miniGameScore*1000000;save.coins+=reward;persist();renderPacks();document.getElementById("crystalTarget").disabled=true;document.getElementById("startMiniGame").disabled=false;document.getElementById("gameResult").textContent=`Time's up! You earned ${reward} coins.`}
function startMiniGame(){if(miniGameTimer!==null)return;miniGameTime=15;miniGameScore=0;document.getElementById("gameTime").textContent=miniGameTime;document.getElementById("gameScore").textContent=miniGameScore;document.getElementById("gameReward").textContent=0;document.getElementById("gameResult").textContent="Catch the coin!";const target=document.getElementById("crystalTarget");target.hidden=false;target.disabled=false;document.getElementById("startMiniGame").disabled=true;moveGameTarget();miniGameTimer=setInterval(()=>{miniGameTime--;document.getElementById("gameTime").textContent=miniGameTime;if(miniGameTime<=0)finishMiniGame()},1000)}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===t));["shop","collection","index","minigame"].forEach(tab=>document.getElementById(`${tab}View`).style.display=tab===t.dataset.tab?"block":"none");if(t.dataset.tab==="collection")renderCollection();if(t.dataset.tab==="index")renderIndex()}));
const collectionGrid=document.getElementById("collectionGrid");
collectionGrid.addEventListener("click",event=>{const card=event.target.closest("[data-card-id]");if(card)showCardDetails(card.dataset.cardId)});
collectionGrid.addEventListener("keydown",event=>{if(event.key!=="Enter"&&event.key!==" ")return;const card=event.target.closest("[data-card-id]");if(card){event.preventDefault();showCardDetails(card.dataset.cardId)}});
document.getElementById("sellSelectedCard").addEventListener("click",sellSelectedCard);
document.getElementById("closeCardDetail").addEventListener("click",closeCardDetails);
document.getElementById("startMiniGame").addEventListener("click",startMiniGame);
document.getElementById("crystalTarget").addEventListener("click",()=>{if(miniGameTimer===null)return;miniGameScore=Math.min(miniGameScore+1,30);document.getElementById("gameScore").textContent=miniGameScore;document.getElementById("gameReward").textContent=miniGameScore*10;if(miniGameScore===30)finishMiniGame();else moveGameTarget()});
document.getElementById("clickToOpenPack").addEventListener("click",clickPackToOpen);
document.getElementById("closeReveal").onclick=()=>document.getElementById("revealOverlay").classList.remove("show");
document.getElementById("openAnother").onclick=()=>{document.getElementById("revealOverlay").classList.remove("show");openPack(lastPack.id)};
renderWallet();renderPacks();renderCollectionCount();
