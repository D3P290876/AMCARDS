/* Card art is loaded from src/; rarity weights are configured in RARITY. */
const RARITY = {
  Common:    {weight:62, color:"#b5b5b5", label:"COMMON"},
  Uncommon:  {weight:25, color:"#1eda4a", label:"UNCOMMON"},
  Rare:      {weight:10, color:"#2c85fa", label:"RARE"},
  Epic:      {weight:2.5, color:"#c18aff", label:"EPIC"},
  Legendary: {weight:.5, color:"#ffb300", label:"LEGENDARY"},
  Secret:    {weight:.05, color:"#ff4fd8", label:"SECRET"},
  Meme:      {color:"#eee53e", label:"MEME"}
};
const CARD_POOL = [
 ...["Stone","Coal","Boomite","Silver","Iron","Copper","Sapphire","Ruby","Sulfur","Emerald","Dragonstone","Gold","Dragonglass","Topaz","Nullstone","Diamond","Frightstone","Uranium","Serendibite","Opal",].map(name=>({name,rarity:"Common"})),
 ...["Mightstone","Baryte","Newtonium","Painite","Frostarium","Plutonium","Platinum","Amethyst","Stellarite","Darkmatter",].map(name=>({name,rarity:"Uncommon"})),
 ...["Frawstbyte","Antimatter","Sinistyte M","Firecrystal","Azure","Gingerbreadium","Sinistyte L","Peppermintium","Giftium","Promethium","Constellatium","Rainbonite","Corium","Alexandrite",].map(name=>({name,rarity:"Rare"})),
 ...["Sinistyte E","Sinistyte S","Noobite","Redmatter","Orichalcum","Moonstone","Garnet","Soulstone","Yunium","Mithril","Titanium","Shadow Metal","Tungsten",].map(name=>({name,rarity:"Epic"})),
 ...["Nightmarium","Solarium","Illuminunium","Symmetrium","Pumpkinite","Kappa","Nihilium","Valhalum","Element V","Havium","Twitchite","Ambrosia","Coin","Unobtainium",].map(name=>({name,rarity:"Legendary"})),
 ...["Sinistyte K","Samburned","ÆIUM","danfanPFP","AntiKappa","Bluetonium",].map(name=>({name,rarity:"Secret"})),
 ...["carchamp","boopsboops","deadium","moon fries","outoforderfoxium","sloarium","waltuhbottle","hunchbackgamer","Shrek Harvey","poopite","fims","gg","grug"].map(name=>({name,rarity:"Meme"})),
].map(({name,rarity})=>({
 id:name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),
 name,rarity,image:`src/${encodeURIComponent(name)}.png`,series:"ore (duh)"
}));
const PACKS = [
 {id:"miner-pack",name:"Miner Pack",price:100,desc:"Mainly commons/uncommons, small chance for Epic cards.",icon:"Ambrosia",glow:"#a9a9a9",cards:5},
 {id:"overlord-pack",name:"Overlord Pack",price:200,desc:"Better odds for Rare, Epics, and small chance for legendaries",icon:"Ambrosia",glow:"#ff0000",cards:5},
 {id:"deity-pack",name:"Deity Pack",price:500,desc:"Much better odds for Epic/Legendaary cards",icon:"Ambrosia",glow:"#a705ff",cards:5},
 {id:"Meme",name:"Meme Pack",price:500,desc:"Like the Deity Pack, but Meme cards replace Legendaries.",icon:"Ambrosia",glow:"#eee53e", cards:5},
 {id: "Soupdiet", name: "Soup Diet Pack", price:1000, desc:"The best odds for the most rare cards!", icon:"Ambrosia",glow:"#d650ff", cards:5},
 {id: "Superpack", name: "Souper Soup Diet Pack", price:5000, desc:"Open 5 Soup Diet Packs at once.", icon:"Ambrosia",glow:"#d650ff", cards:25},
];
const PACK_ODDS = {
 "miner-pack":{Common:80,Uncommon:10,Rare:8,Epic:2,},
 "overlord-pack":{Common:50,Uncommon:30,Rare:14,Epic:5,Legendary:0.8,Secret:0.04},
 "deity-pack":{Common:1,Uncommon:25,Rare:57.4,Epic:12,Legendary:4.5,Secret:0.1},
 Meme:{Common:1,Uncommon:25, Rare:57.4, Epic:12, Meme:4.5, Secret:0.1},
 Soupdiet:{Uncommon:15, Rare:56.8, Epic:22, Legendary:6, Secret:0.2},
 Superpack:{Uncommon:15, Rare:56.8, Epic:22, Legendary:6, Secret:0.2},
};
const COLLECTION_REWARDS = {
 Common:{completion:500,duplicate:10},
 Uncommon:{completion:1250,duplicate:25},
 Rare:{completion:2500,duplicate:50},
 Epic:{completion:3000,duplicate:100},
 Legendary:{completion:5000,duplicate:250},
 Secret:{completion:10000,duplicate:1000,discovery:2500},
 Meme:{completion:5000,duplicate:250,discovery:250}
};
const CARD_QUOTES = {
 Stone:"It's everywhere you look.",
 Coal:"stone but black",
 Boomite:"EXPLOSSSSSSSSSION!",
 Silver:"shiny stone ngl",
 Iron:"Advancement Made! Acquire Hardware",
 Copper:"poopite",
 Sapphire:"sapphire",
 Ruby:"meow",
 Sulfur:"'Whats the most useless ore?'",
 Emerald:"*villager noises*",
 Dragonstone:"actually just stone2",
 Gold:"Now this is shiny",
 Dragonglass:"Edible",
 Topaz:"Cave ore, looks tasty",
 Nullstone:"No comment.",
 Diamond:"its blue bro its blue",
 Frightstone:"OooOOOOoOoo!11!!",
 Uranium:"AVOID AT ALL COSTS",
 Serendibite:"hard ahh rock",
 Opal:"gay",
 Mightstone:"the mighty truegamer would like to know your location",
 Baryte:"twin tow-",
 Newtonium:"why are you green??",
 Painite:"nes",
 Frostarium:"ice on my wrist",
 Plutonium:"Pixie doesn't deserve this lb",
 Platinum:"buff me",
 Amethyst:"looks pointy",
 Stellarite:"Make a wish.",
 Darkmatter:"How...?",
 Frawstbyte:"Is it gonna snow this year?",
 Antimatter:"DON'T TOUCH THIS FOR OUR SAKE",
 "Sinistyte M":"Spooky scary skeletons!",
 Firecrystal:"You feel a burning sensation within",
 Azure:"ME CAPTAIN WANTS TO SPEAK WITH YER!.",
 Gingerbreadium:"mayumi would like to know your location.",
 "Sinistyte L":"why do you extend across two layers?",
 Peppermintium:"LICK LICK LICk lICK LIKC lckICK",
 Giftium:"Give it to your loved ones.",
 Promethium:"So who wants some debt?",
 Constellatium:"The stars aligned.",
 Rainbonite:"imagination..",
 Corium:"stawp that hurts :(",
 Alexandrite:"thank you diamondminer2019",
 "Sinistyte E":"looks like a boat...",
 "Sinistyte S":"Don't let it corrupt you",
 Noobite:"do not trade that matthew guy bro",
 Redmatter:"multiplication symbol",
 Orichalcum:"what does he even do?",
 Moonstone:"Top 5 ore in the game - uhc",
 Garnet:"Masochist required for this ore btw",
 Soulstone:"FETCH ME THEIR SOULS",
 Yunium:"ICE CREAM :D",
 Mithril:"mith loops come back to me...",
 Titanium:"This is what they put in Nokia phones.",
 "Shadow Metal":"L drop rates",
 Tungsten:"Who's idea was this?",
 Nightmarium:"2x val pick incident",
 Solarium:"The sun is a deadly lazer.",
 Illuminunium:"Don't let the AM government know about this one.",
 Symmetrium:"Not even symmetrical btw",
 Pumpkinite:"My pumpkin in 2023 had the roblox man face on it",
 Kappa:"Who wants to go into even more debt?",
 Nihilium:"Oops! All Nihilium!",
 Valhalum:"Stare into it's illusions.",
 "Element V":"The heart of the dreamscape.",
 Havium:"Expensive ahh",
 Twitchite:"https://www.twitch.tv/bereza",
 Ambrosia:"Aeium better",
 Coin:"Heads or tails?",
 Unobtainium:"Very obtainable actually :nerd:",
 "Sinistyte K":"You weren't supposed to find this.",
 Samburned:"4 silver for your ambrosia is best I can do.",
 "ÆIUM":"AE WILL TAKE OVER AE WILL TAKE OVER AE WILL TAKE OVER AE WILL TAKE OVER",
 danfanPFP:"A dissappointment.",
 AntiKappa:"You found a shiny!",
 Bluetonium:"Taiga Aisaka eyes you from afar....",
 carchamp: "IS THAT MCQUEEN????",
 boopsboops: "true...",
 deadium:"when someone says they have ambro but it's not for trade",
 "moon fries":"I WAS GONNA RISE TO THE SKY",
 outoforderfoxium:"*bulbmin stare*",
 sloarium:"Can you spot all the Solarium?",
 waltuhbottle:"waltuhhhhhhhhhh",
 hunchbackgamer:" 'truegamer mining the 6th secret underwater ore' - Supermanomanman (4/14/25)",
 "Shrek Harvey":"The goat",
 poopite:"Made by Tazo_gam",
 fims: "glubglubglublbugblgubgbgubgb",
 gg: "ortle",
 grug: "it rhymes with..."
};

function readAudioSetting(key, defaultValue) {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? defaultValue : stored !== "false";
  } catch {
    return defaultValue;
  }
}

function writeAudioSetting(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch (error) {
    console.warn(`Could not save audio setting "${key}":`, error);
  }
}

const audioSettings = {
  musicEnabled: readAudioSetting("musicEnabled", true),
  sfxEnabled: readAudioSetting("sfxEnabled", true),
  musicVolume: 0.35,
  sfxVolume: 0.7
};

const backgroundMusic = new Audio("audio/background.mp3");
backgroundMusic.loop = true;
backgroundMusic.volume = audioSettings.musicVolume;
backgroundMusic.preload = "auto";

const soundEffects = {
  click: new Audio("audio/UI.mp3"),
  purchase: new Audio("audio/buyingpacks.mp3"),
  packClick: new Audio("audio/clickingpacks.mp3"),
  open: new Audio("audio/packopen.mp3"),
  common: new Audio("audio/commoncard.mp3"),
  uncommon: new Audio("audio/uncommoncard.mp3"),
  rare: new Audio("audio/rarecard.mp3"),
  epic: new Audio("audio/epiccard.mp3"),
  legendary: new Audio("audio/legendarycard.mp3"),
  secret: new Audio("audio/secretcard.mp3"),
  meme: new Audio("audio/memecard.mp3")
};

function playSfx(name) {
  if (!audioSettings.sfxEnabled) return;

  const source = soundEffects[name];
  if (!source) return;

  // A new element allows the same effect to overlap itself.
  const sound = new Audio(source.src);
  sound.volume = audioSettings.sfxVolume;

  sound.play().catch(error => {
    console.warn(`Could not play sound effect "${name}":`, error);
  });
}

function startBackgroundMusic() {
  if (!audioSettings.musicEnabled) return Promise.resolve(false);

  return backgroundMusic.play().then(() => true).catch(error => {
    console.debug("Background music waiting for user interaction:", error);
    return false;
  });
}

function stopBackgroundMusic() {
  backgroundMusic.pause();
  backgroundMusic.currentTime = 0;
}

function setMusicEnabled(enabled) {
  audioSettings.musicEnabled = enabled;
  writeAudioSetting("musicEnabled", enabled);

  if (enabled) startBackgroundMusic();
  else stopBackgroundMusic();
}

function setSfxEnabled(enabled) {
  audioSettings.sfxEnabled = enabled;
  writeAudioSetting("sfxEnabled", enabled);
}

async function unlockAudio() {
  const started = await startBackgroundMusic();
  if (started || !audioSettings.musicEnabled) {
    document.removeEventListener("pointerdown", unlockAudio);
    document.removeEventListener("keydown", unlockAudio);
  }
}
document.addEventListener("pointerdown", unlockAudio);
document.addEventListener("keydown", unlockAudio);

const settingsButton = document.getElementById("settingsButton");
const settingsPanel = document.getElementById("settingsPanel");
const musicButton = document.getElementById("toggleMusic");
const sfxButton = document.getElementById("toggleSfx");

function updateAudioButtons() {
  musicButton.textContent = audioSettings.musicEnabled
    ? "Music On"
    : "Music Off";

  sfxButton.textContent = audioSettings.sfxEnabled
    ? "Sound On"
    : "Sound Off";
}

musicButton.addEventListener("click", () => {
  setMusicEnabled(!audioSettings.musicEnabled);
  updateAudioButtons();
});

sfxButton.addEventListener("click", () => {
  setSfxEnabled(!audioSettings.sfxEnabled);
  updateAudioButtons();
});

updateAudioButtons();

function closeSettings() {
  settingsPanel.hidden = true;
  settingsButton.setAttribute("aria-expanded", "false");
}

settingsButton.addEventListener("click", event => {
  event.stopPropagation();
  const opening = settingsPanel.hidden;
  settingsPanel.hidden = !opening;
  settingsButton.setAttribute("aria-expanded", String(opening));
});

settingsPanel.addEventListener("click", event => event.stopPropagation());
document.addEventListener("pointerdown", event => {
  if (!settingsPanel.hidden && !settingsPanel.contains(event.target)) closeSettings();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !settingsPanel.hidden) closeSettings();
});

const revealSoundByRarity = {
  Common: "common",
  Uncommon: "uncommon",
  Rare: "rare",
  Epic: "epic",
  Legendary: "legendary",
  Secret: "secret",
  Meme: "meme"
};

function changeMusic(file) {
  const wasPlaying = !backgroundMusic.paused;

  backgroundMusic.src = `audio/${file}`;
  backgroundMusic.load();

  if (wasPlaying) {
    backgroundMusic.play().catch(console.warn);
  }
}

const SAVE_KEY="cardVaultSave_v1";
const WELCOME_DISMISSED_KEY="am-packs-welcome-dismissed";
const PACK_OPEN_CLICKS=5;
const ACHIEVEMENTS=[
 {id:"first-pack",name:"First Pack",description:"Buy your first pack.",icon:"Stone",category:"pack",test:()=>save.stats.packsOpened>=1},
 {id:"professional-chud",name:"Professional Chud",description:"Buy 50 packs.",icon:"Mightstone",category:"pack",test:()=>save.stats.packsOpened>=50},
 {id:"deity-chud",name:"Deity Chud",description:"Buy 200 packs.",icon:"Sinistyte E",category:"pack",test:()=>save.stats.packsOpened>=200},
 {id:"super-chud",name:"Super Chud",description:"Buy 1,000 packs.",icon:"Kappa",category:"pack",test:()=>save.stats.packsOpened>=1000},
 {id:"collector",name:"Collector",description:"Get 25 ores in the Ore Index unlocked.",icon:"Frostarium",test:()=>CARD_POOL.filter(card=>save.discovered?.[card.id]).length>=25},
 {id:"hoarder",name:"Hoarder",description:"Get 50 ores in the Ore Index unlocked.",icon:"Moonstone",test:()=>CARD_POOL.filter(card=>save.discovered?.[card.id]).length>=50},
 {id:"g",name:"G",description:"Unlock every card in the Ore Index.",icon:"Nihilium",test:()=>CARD_POOL.every(card=>save.discovered?.[card.id])},
 {id:"high-tier-collector",name:"High Tier Collector",description:"Obtain 5 of every card in the game.",icon:"Element V",test:()=>CARD_POOL.every(card=>(save.owned?.[card.id]||0)>=5)},
 {id:"millionarie",name:"ProAtAzureMines",description:"Obtain 10 of every card in the game.",icon:"Valhalum",test:()=>CARD_POOL.every(card=>(save.owned?.[card.id]||0)>=10)},
 {id:"top-g",name:"Top G",description:"Obtain 100 of every card in the game.",icon:"Unobtainium",test:()=>CARD_POOL.every(card=>(save.owned?.[card.id]||0)>=100)},
 {id:"rich",name:"RICH",description:"Have 10,000 coins in your pocket at once.",icon:"Coin",test:()=>save.coins>=10000},
 {id:"super-rich",name:"Super Rich",description:"Have 100,000 coins in your pocket at once.",icon:"Coin",test:()=>save.coins>=100000},
 {id:"stacked",name:"Stacked",description:"Have 1M+ coins in your pocket at once.",icon:"Coin",test:()=>save.coins>=1000000},
 {id:"chosen-one",name:"The Chosen One",description:"Discover a ? card.",icon:"UnknownOre",test:()=>CARD_POOL.filter(card=>card.rarity==="Secret").some(card=>save.discovered?.[card.id])}
];
let save=loadSave(),lastPack=null,lastPulls=[],lastNewCardIds=new Set(),selectedCardId=null;
let miniGameTimer=null,miniGameTime=15,miniGameScore=0;
let revealTimer=null;
let packOpenClicks=0;
let collectionRewardNotifications=[];
let pendingCollectionAchievementNotifications=[];
const blackjack={deck:[],player:[],dealer:[],bet:0,active:false};
function loadSave(){try{const stored=JSON.parse(localStorage.getItem(SAVE_KEY));if(!stored)return {coins:1000,owned:{},discovered:{},completionRewards:{},achievements:{},stats:{packsOpened:0,cardsSold:0,miniGameWins:0}};const owned=stored.owned||{};const discovered=stored.discovered||Object.fromEntries(Object.entries(owned).filter(([,copies])=>copies>0).map(([id])=>[id,true]));return {...stored,owned,discovered,completionRewards:stored.completionRewards||{},achievements:stored.achievements||{},stats:{packsOpened:0,cardsSold:0,miniGameWins:0,...stored.stats}}}catch{return {coins:1000,owned:{},discovered:{},completionRewards:{},achievements:{},stats:{packsOpened:0,cardsSold:0,miniGameWins:0}}}}
function evaluateAchievements(){
 const newlyUnlocked=[];
 for(const achievement of ACHIEVEMENTS){
  if(!save.achievements[achievement.id]&&achievement.test()){
   save.achievements[achievement.id]=Date.now();
   newlyUnlocked.push(achievement);
  }
 }
 return newlyUnlocked;
}
function persist({notifyAchievements=true}={}){const newlyUnlocked=evaluateAchievements();localStorage.setItem(SAVE_KEY,JSON.stringify(save));renderWallet();renderCollectionCount();renderAchievements();renderBlackjack();if(notifyAchievements)newlyUnlocked.forEach(achievement=>toast(`Achievement unlocked: ${achievement.name}!`));return newlyUnlocked}
function renderWallet(){document.getElementById("coins").textContent=save.coins.toLocaleString()}
function renderCollectionCount(){let n=Object.values(save.owned).reduce((a,b)=>a+b,0);document.getElementById("ownedCount").textContent=`(${n})`;document.getElementById("collectionStats").textContent=`${Object.keys(save.owned).length} unique cards • ${n} cards owned`}
function renderPacks(){document.getElementById("packGrid").innerHTML=PACKS.map(p=>`<article class="pack" style="--glow:${p.glow}"><div class="pack-art"><img class="pack-icon" src="src/${encodeURIComponent(p.icon)}.png" alt="${escapeAttr(p.name)}"></div><h3>${p.name}</h3><p>${p.desc}</p><div class="price"><img class="coin-icon" src="src/Coin.png" alt=""> ${p.price} coins</div><button class="open-btn" data-pack="${p.id}" ${save.coins<p.price?"disabled":""}>Open pack</button></article>`).join("");document.querySelectorAll("[data-pack]").forEach(b=>b.addEventListener("click",()=>openPack(b.dataset.pack)))}
function chooseWeighted(weights){let total=Object.values(weights).reduce((a,b)=>a+b,0),r=Math.random()*total;for(const [key,w] of Object.entries(weights)){r-=w;if(r<=0)return key}return Object.keys(weights)[0]}
function pullCard(packId){let rarity=chooseWeighted(PACK_ODDS[packId]);let pool=CARD_POOL.filter(c=>c.rarity===rarity);if(!pool.length)pool=CARD_POOL;return {...pool[Math.floor(Math.random()*pool.length)]}}
function applyCollectionRewards(pulls){
 let earned=0;
 const rewardsByCard=new Map();
 const addReward=(cardId,amount,type)=>{
  earned+=amount;
  const rewards=rewardsByCard.get(cardId)||{discovery:0,completion:0};
  rewards[type]+=amount;
  rewardsByCard.set(cardId,rewards);
 };
 const newlyDiscoveredByRarity=new Map();
 for(const card of pulls){
  const copies=save.owned[card.id]||0;
  if(!save.discovered[card.id]){
   if(card.rarity==="Secret")addReward(card.id,COLLECTION_REWARDS.Secret.discovery,"discovery");
   const newlyDiscovered=newlyDiscoveredByRarity.get(card.rarity)||[];
   newlyDiscovered.push(card.id);
   newlyDiscoveredByRarity.set(card.rarity,newlyDiscovered);
  }
  save.discovered[card.id]=true;
  save.owned[card.id]=copies+1;
 }
 for(const [rarity,reward] of Object.entries(COLLECTION_REWARDS)){
  const cards=CARD_POOL.filter(card=>card.rarity===rarity);
  if(cards.length&&!save.completionRewards[rarity]&&cards.every(card=>save.discovered[card.id])){
   const newlyDiscovered=newlyDiscoveredByRarity.get(rarity)||[];
   addReward(newlyDiscovered[newlyDiscovered.length-1]||pulls[0].id,reward.completion,"completion");
   save.completionRewards[rarity]=true;
  }
 }
 save.coins+=earned;
 return [...rewardsByCard].flatMap(([cardId,rewards])=>[
  ...(rewards.discovery?[{cardId,delay:0,message:`Collection rewards: +${rewards.discovery.toLocaleString()} coins!`}]:[]),
  ...(rewards.completion?[{cardId,delay:350,message:`Collection rewards: +${rewards.completion.toLocaleString()} coins!`}]:[])
 ]);
}
function openPack(packId){const pack=PACKS.find(p=>p.id===packId);if(!pack||save.coins<pack.price){toast("Not enough coins!");return}playSfx("purchase");save.coins-=pack.price;save.stats.packsOpened=(save.stats.packsOpened||0)+1;lastPack=pack;lastPulls=Array.from({length:pack.cards},()=>pullCard(packId));lastNewCardIds=new Set(lastPulls.filter(card=>!save.discovered[card.id]).map(card=>card.id));collectionRewardNotifications=applyCollectionRewards(lastPulls);const newlyUnlocked=persist({notifyAchievements:false});newlyUnlocked.forEach(achievement=>{const notification=`Achievement unlocked: ${achievement.name}!`;if(achievement.category==="pack")toast(notification);else pendingCollectionAchievementNotifications.push(notification)});renderPacks();showReveal()}
function cardMarkup(c,qty=0,{locked=false,index=false,concealed=false,interactive=false,newCard=false}={}){const color=concealed?"#9aa8c2":RARITY[c.rarity]?.color||"#aab6c9",name=concealed?"Unknown Ore":c.name,image=concealed?"src/UnknownOre.png":c.image,rarity=concealed?"???":c.rarity.toUpperCase(),interactiveAttrs=interactive?`data-card-id="${escapeAttr(c.id)}" role="button" tabindex="0" aria-label="View ${escapeAttr(c.name)}"`:"";let art=image?`<img src="${escapeAttr(image)}" alt="${escapeAttr(name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><span class="placeholder" style="display:none">${c.symbol||"✦"}</span>`:`<span class="placeholder">${c.symbol||"✦"}</span>`;return `<article class="card${locked?" index-card locked":""}${interactive?" collection-card":""}" ${interactiveAttrs} style="--rarity-color:${color}" title="${concealed?"Undiscovered secret card":escapeAttr(c.name)}">${newCard?'<span class="new-card-badge">NEW</span>':""}<div class="card-art">${art}</div><div class="card-name">${escapeHtml(name)}</div><div class="card-meta"><span class="rarity">${rarity}</span><span>${qty?`×${qty}`:index?(locked?"Not found":"Found"):c.series||""}</span></div></article>`}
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
  playSfx("open");
  document.getElementById("clickToOpenPack").disabled=true;
  packVisual.classList.add("opening");
  packVisual.addEventListener("animationend",showPackCards,{once:true});
 }else{playSfx("packClick");packVisual.classList.add("bump")}
}
function showPackCards(){
 document.getElementById("packOpeningStage").hidden=true;
 document.getElementById("cardsRevealStage").hidden=false;
 const rarityOrder=Object.keys(RARITY);
 const orderedPulls=lastPulls.slice().sort((a,b)=>rarityOrder.indexOf(a.rarity)-rarityOrder.indexOf(b.rarity));
 const revealGrid=document.getElementById("revealGrid");
 const shownNewCards=new Set();
 document.getElementById("revealTitle").textContent=`${lastPack.name} pulls`;
 document.getElementById("revealSubtitle").textContent="";
 revealGrid.innerHTML=orderedPulls.map(c=>{const newCard=lastNewCardIds.has(c.id)&&!shownNewCards.has(c.id);if(newCard)shownNewCards.add(c.id);return cardMarkup(c,0,{newCard})}).join("");
 const revealCards=revealGrid.querySelectorAll(".card");
 document.getElementById("openAnother").disabled=true;
 revealNextCard(orderedPulls,revealCards,0);
}
function revealNextCard(pulls,cards,index){
 const subtitle=document.getElementById("revealSubtitle");
 if(index>=cards.length){
  const newCards=new Set(pulls.filter(card=>lastNewCardIds.has(card.id)).map(card=>card.id)).size;
  subtitle.textContent=`${newCards?`${newCards} new! • `:""}${pulls.length} cards added to your collection • Best pull: ${pulls[pulls.length-1].rarity}!`;
  document.getElementById("openAnother").disabled=false;
  showPendingCollectionAchievementNotifications();
  return;
 }
 playSfx(revealSoundByRarity[pulls[index].rarity]);
 subtitle.textContent=`Card ${index+1} of ${pulls.length} • ${pulls[index].rarity}`;
 cards[index].classList.add("revealed");
 if(pulls[index].rarity==="Legendary")cards[index].classList.add("legendary-reveal");
 if(pulls[index].rarity==="Secret"){
  cards[index].classList.add("secret-reveal");
  createSecretParticles(pulls[index],cards[index]);
 }
 showCollectionRewardNotifications(pulls[index].id);
 revealTimer=setTimeout(()=>revealNextCard(pulls,cards,index+1),200);
}
function createSecretParticles(card,sourceCard){
 const rect=sourceCard.getBoundingClientRect();
 const startX=rect.left+rect.width/2,startY=rect.top+rect.height/2;
 for(let i=0;i<18;i++){
  const particle=document.createElement("span"),image=document.createElement("img");
  particle.className="secret-particle";
  image.src=card.image;
  image.alt="";
  particle.appendChild(image);
  const angle=(i/18)*Math.PI*2+Math.random()*.35;
  const burstDistance=120+Math.random()*150;
  const burstX=Math.cos(angle)*burstDistance,burstY=Math.sin(angle)*burstDistance;
  const fallX=(Math.random()-.5)*120;
  particle.style.left=`${startX}px`;
  particle.style.top=`${startY}px`;
  particle.style.setProperty("--burst-x",`${burstX}px`);
  particle.style.setProperty("--burst-y",`${burstY}px`);
  particle.style.setProperty("--peak-x",`${burstX+fallX*.15}px`);
  particle.style.setProperty("--peak-y",`${burstY+20+Math.random()*35}px`);
  particle.style.setProperty("--fall-x",`${burstX+fallX}px`);
  particle.style.setProperty("--fall-one-y",`${startY+180+Math.random()*120}px`);
  particle.style.setProperty("--fall-two-y",`${startY+window.innerHeight*.55}px`);
  particle.style.setProperty("--bottom-y",`${window.innerHeight+80}px`);
  particle.style.setProperty("--spin",`${(Math.random()-.5)*720}deg`);
  particle.style.setProperty("--duration",`${3000+Math.random()*1000}ms`);
  particle.style.setProperty("--delay",`${Math.random()*.25}s`);
  particle.addEventListener("animationend",()=>particle.remove(),{once:true});
  document.body.appendChild(particle);
 }
}
function renderCollection(){let grid=document.getElementById("collectionGrid"),cards=CARD_POOL.filter(c=>save.owned[c.id]);grid.innerHTML=cards.length?cards.map(c=>cardMarkup(c,save.owned[c.id],{interactive:true})).join(""):`<div class="empty">Your collection is waiting to be discovered.<br>Open a pack to find your first card!</div>`}
function renderCollectionRewards(){document.getElementById("collectionRewards").innerHTML=Object.entries(COLLECTION_REWARDS).filter(([rarity])=>rarity!=="Secret").map(([rarity,reward])=>{const cards=CARD_POOL.filter(card=>card.rarity===rarity),found=cards.filter(card=>save.discovered[card.id]).length,complete=save.completionRewards[rarity],status=complete?"Reward collected":found===cards.length?"Reward pending":"In progress";return `<article class="reward-tier${complete?" complete":""}" style="--rarity-color:${RARITY[rarity].color}"><div class="reward-heading"><h3>${rarity}</h3><span>${found} / ${cards.length}</span></div><p>Full set: <strong>+${reward.completion.toLocaleString()}</strong> coins</p><p>Sell value: <strong>+${reward.duplicate.toLocaleString()}</strong> coins</p><small>${status}</small></article>`}).join("")}
function renderIndex(){const discovered=CARD_POOL.filter(c=>save.discovered[c.id]).length;document.getElementById("indexStats").textContent=`${discovered} / ${CARD_POOL.length} discovered`;renderCollectionRewards();document.getElementById("indexGrid").innerHTML=CARD_POOL.map(c=>{const qty=save.owned[c.id]||0,found=Boolean(save.discovered[c.id]),concealed=c.rarity==="Secret"&&!found;return cardMarkup(c,qty,{locked:!found,index:true,concealed})}).join("")}
function renderAchievements(){
 const unlocked=ACHIEVEMENTS.filter(achievement=>save.achievements[achievement.id]).length;
 document.getElementById("achievementStats").textContent=`${unlocked} / ${ACHIEVEMENTS.length} unlocked`;
 document.getElementById("achievementGrid").innerHTML=ACHIEVEMENTS.map(achievement=>{
  const complete=Boolean(save.achievements[achievement.id]);
  return `<article class="achievement${complete?" unlocked":""}"><div class="achievement-icon"><img src="src/${encodeURIComponent(achievement.icon)}.png" alt="${escapeAttr(achievement.name)} ore"></div><div class="achievement-info"><h3>${escapeHtml(achievement.name)}</h3><p>${escapeHtml(achievement.description)}</p><small>${complete?"Unlocked":"Locked"}</small></div></article>`;
 }).join("");
}
function showCardDetails(cardId){const card=CARD_POOL.find(c=>c.id===cardId),quantity=save.owned[cardId]||0;if(!card||!quantity)return;selectedCardId=card.id;document.getElementById("cardDetailCard").innerHTML=cardMarkup(card,quantity);document.querySelector(".card-detail-info").style.setProperty("--rarity-color",RARITY[card.rarity]?.color||"#aab6c9");document.getElementById("cardDetailName").textContent=card.name;document.getElementById("cardDetailRarity").textContent=card.rarity;document.getElementById("cardDetailQuote").textContent=`“${CARD_QUOTES[card.name]}”`;document.getElementById("cardDetailQuantity").textContent=`Owned: ${quantity}`;document.getElementById("sellSelectedCard").textContent=`Sell one copy · ${COLLECTION_REWARDS[card.rarity].duplicate.toLocaleString()} coins`;document.getElementById("cardDetailOverlay").classList.add("show")}
function closeCardDetails(){selectedCardId=null;document.getElementById("cardDetailOverlay").classList.remove("show")}
function sellSelectedCard(){const card=CARD_POOL.find(c=>c.id===selectedCardId),quantity=save.owned[selectedCardId]||0;if(!card||!quantity){closeCardDetails();return}const price=COLLECTION_REWARDS[card.rarity].duplicate;save.coins+=price;save.stats.cardsSold=(save.stats.cardsSold||0)+1;if(quantity===1)delete save.owned[card.id];else save.owned[card.id]=quantity-1;persist();renderPacks();renderCollection();if(save.owned[card.id])showCardDetails(card.id);else closeCardDetails();toast(`Sold ${card.name} for ${price.toLocaleString()} coins.`)}
function showCollectionRewardNotifications(cardId){const earned=collectionRewardNotifications.filter(notification=>notification.cardId===cardId);collectionRewardNotifications=collectionRewardNotifications.filter(notification=>notification.cardId!==cardId);earned.forEach(notification=>setTimeout(()=>toast(notification.message),notification.delay))}
function showPendingCollectionAchievementNotifications(){pendingCollectionAchievementNotifications.splice(0).forEach(toast)}
function toast(msg){const container=document.getElementById("toast"),el=document.createElement("div"),close=document.createElement("button");el.className="toast";el.textContent=msg;close.className="toast-close";close.type="button";close.setAttribute("aria-label","Dismiss notification");close.textContent="×";close.addEventListener("click",()=>el.remove());el.appendChild(close);container.appendChild(el);setTimeout(()=>el.remove(),5000)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function escapeAttr(s){return escapeHtml(s)}
function moveGameTarget(){const board=document.getElementById("gameBoard"),target=document.getElementById("crystalTarget");target.style.left=`${Math.random()*Math.max(0,board.clientWidth-target.offsetWidth)}px`;target.style.top=`${Math.random()*Math.max(0,board.clientHeight-target.offsetHeight)}px`}
function makeBlackjackDeck(){
 const deck=[];
 for(const suit of ["♠","♥","♦","♣"])for(const rank of ["A","2","3","4","5","6","7","8","9","10","J","Q","K"])deck.push({rank,suit});
 for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 return deck;
}
function blackjackTotal(hand){
 let total=0,aces=0;
 for(const card of hand){if(card.rank==="A"){total+=11;aces++}else total+=["J","Q","K"].includes(card.rank)?10:Number(card.rank)}
 while(total>21&&aces){total-=10;aces--}
 return total;
}
function renderBlackjack(){
 const hideHoleCard=blackjack.active;
 const dealerTotal=document.getElementById("dealerTotal");
 const playerTotal=document.getElementById("playerTotal");
 document.getElementById("blackjackBet").max=String(save.coins);
 document.getElementById("dealerHand").innerHTML=blackjack.dealer.map((card,index)=>hideHoleCard&&index===1?'<span class="playing-card card-back" aria-label="Face-down card">?</span>':`<span class="playing-card${card.suit==="♥"||card.suit==="♦"?" red-suit":""}"><span>${card.rank}</span><span>${card.suit}</span></span>`).join("");
 document.getElementById("playerHand").innerHTML=blackjack.player.map(card=>`<span class="playing-card${card.suit==="♥"||card.suit==="♦"?" red-suit":""}"><span>${card.rank}</span><span>${card.suit}</span></span>`).join("");
 dealerTotal.textContent=blackjack.dealer.length?`(${hideHoleCard?"?":blackjackTotal(blackjack.dealer)})`:"";
 playerTotal.textContent=blackjack.player.length?`(${blackjackTotal(blackjack.player)})`:"";
 document.getElementById("startBlackjack").disabled=blackjack.active||save.coins<1;
 document.getElementById("blackjackBet").disabled=blackjack.active;
 document.getElementById("hitBlackjack").disabled=!blackjack.active;
 document.getElementById("standBlackjack").disabled=!blackjack.active;
}
function finishBlackjack(outcome,message){
 if(!blackjack.active)return;
 blackjack.active=false;
 const payout=outcome==="blackjack"?blackjack.bet+Math.floor(blackjack.bet*1.5):outcome==="win"?blackjack.bet*2:outcome==="push"?blackjack.bet:0;
 save.coins+=payout;
 persist();
 renderPacks();
 renderBlackjack();
 document.getElementById("blackjackResult").textContent=`${message}${payout?` You received ${payout.toLocaleString()} coins.`:""}`;
}
function startBlackjack(){
 if(blackjack.active)return;
 const bet=Number(document.getElementById("blackjackBet").value);
 if(!Number.isSafeInteger(bet)||bet<1){toast("Enter a whole-number bet of at least 1 coin.");return}
 if(bet>save.coins){toast("You don't have enough coins for that bet.");return}
 blackjack.bet=bet;
 blackjack.deck=makeBlackjackDeck();
 blackjack.player=[blackjack.deck.pop(),blackjack.deck.pop()];
 blackjack.dealer=[blackjack.deck.pop(),blackjack.deck.pop()];
 blackjack.active=true;
 save.coins-=bet;
 persist();
 renderPacks();
 document.getElementById("blackjackResult").textContent=`Bet: ${bet.toLocaleString()} coins.`;
 const playerNatural=blackjackTotal(blackjack.player)===21;
 const dealerNatural=blackjackTotal(blackjack.dealer)===21;
 if(playerNatural&&dealerNatural)finishBlackjack("push","Both have blackjack. Push.");
 else if(playerNatural)finishBlackjack("blackjack","Blackjack! You win.");
 else if(dealerNatural)finishBlackjack("lose","Dealer has blackjack. You lose.");
 else renderBlackjack();
}
function hitBlackjack(){
 if(!blackjack.active)return;
 blackjack.player.push(blackjack.deck.pop());
 const total=blackjackTotal(blackjack.player);
 if(total>21)finishBlackjack("lose",`You busted with ${total}.`);
 else renderBlackjack();
}
function standBlackjack(){
 if(!blackjack.active)return;
 while(blackjackTotal(blackjack.dealer)<17)blackjack.dealer.push(blackjack.deck.pop());
 const playerTotal=blackjackTotal(blackjack.player),dealerTotal=blackjackTotal(blackjack.dealer);
 if(dealerTotal>21)finishBlackjack("win",`Dealer busted with ${dealerTotal}. You win.`);
 else if(playerTotal>dealerTotal)finishBlackjack("win",`You win ${playerTotal} to ${dealerTotal}.`);
 else if(playerTotal===dealerTotal)finishBlackjack("push",`Push at ${playerTotal}.`);
 else finishBlackjack("lose",`Dealer wins ${dealerTotal} to ${playerTotal}.`);
}
function finishMiniGame(){if(miniGameTimer===null)return;clearInterval(miniGameTimer);miniGameTimer=null;if(miniGameScore===10)save.stats.miniGameWins=(save.stats.miniGameWins||0)+1;const reward=miniGameScore*10;save.coins+=reward;persist();renderPacks();document.getElementById("crystalTarget").disabled=true;document.getElementById("startMiniGame").disabled=false;document.getElementById("gameResult").textContent=`You earned ${reward} coins.`}
function startMiniGame(){if(miniGameTimer!==null)return;miniGameTime=5;miniGameScore=0;document.getElementById("gameTime").textContent=miniGameTime;document.getElementById("gameScore").textContent=miniGameScore;document.getElementById("gameReward").textContent=0;document.getElementById("gameResult").textContent="";const target=document.getElementById("crystalTarget");target.hidden=false;target.disabled=false;document.getElementById("startMiniGame").disabled=true;moveGameTarget();miniGameTimer=setInterval(()=>{miniGameTime--;document.getElementById("gameTime").textContent=miniGameTime;if(miniGameTime<=0)finishMiniGame()},1000)}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{playSfx("click");document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===t));["shop","collection","index","achievements","minigame"].forEach(tab=>document.getElementById(`${tab}View`).style.display=tab===t.dataset.tab?"block":"none");if(t.dataset.tab==="collection")renderCollection();if(t.dataset.tab==="index")renderIndex();if(t.dataset.tab==="achievements")renderAchievements()}));
const collectionGrid=document.getElementById("collectionGrid");
collectionGrid.addEventListener("click",event=>{const card=event.target.closest("[data-card-id]");if(card){playSfx("click");showCardDetails(card.dataset.cardId)}});
collectionGrid.addEventListener("keydown",event=>{if(event.key!=="Enter"&&event.key!==" ")return;const card=event.target.closest("[data-card-id]");if(card){event.preventDefault();showCardDetails(card.dataset.cardId)}});
document.getElementById("sellSelectedCard").addEventListener("click",sellSelectedCard);
document.getElementById("closeCardDetail").addEventListener("click",closeCardDetails);
document.getElementById("startMiniGame").addEventListener("click",startMiniGame);
document.getElementById("crystalTarget").addEventListener("click",()=>{if(miniGameTimer===null)return;miniGameScore=Math.min(miniGameScore+1,10);document.getElementById("gameScore").textContent=miniGameScore;document.getElementById("gameReward").textContent=miniGameScore*10;if(miniGameScore===10)finishMiniGame();else moveGameTarget()});
document.getElementById("startBlackjack").addEventListener("click",startBlackjack);
document.getElementById("hitBlackjack").addEventListener("click",hitBlackjack);
document.getElementById("standBlackjack").addEventListener("click",standBlackjack);
document.getElementById("clickToOpenPack").addEventListener("click",clickPackToOpen);
const welcomeNotice=document.getElementById("welcomeNotice");
if(sessionStorage.getItem(WELCOME_DISMISSED_KEY)==="true")welcomeNotice.hidden=true;
document.getElementById("closeWelcome").addEventListener("click",()=>{sessionStorage.setItem(WELCOME_DISMISSED_KEY,"true");welcomeNotice.hidden=true});
document.getElementById("closeReveal").onclick=()=>document.getElementById("revealOverlay").classList.remove("show");
document.getElementById("openAnother").onclick=()=>{document.getElementById("revealOverlay").classList.remove("show");openPack(lastPack.id)};
persist();renderPacks();renderBlackjack();
