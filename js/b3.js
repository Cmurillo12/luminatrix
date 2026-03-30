// ====== 40 THEMES ======
const THEMES_DATA=[
{id:'skin-default',name:'NORMAL',emoji:'\u2B1C',desc:'El clasico.',price:0,theme:'',skinClass:'skin-default',rarity:'common'},
{id:'skin-electric',name:'ELECTRIC',emoji:'\u26A1',desc:'Plasma puro.',price:0,theme:'',skinClass:'skin-electric',rarity:'common'},
{id:'skin-neon',name:'NEON',emoji:'\u{1F308}',desc:'Luces futuras.',price:0,theme:'theme-neon',skinClass:'skin-neon',rarity:'common'},
{id:'skin-ocean',name:'OCEAN',emoji:'\u{1F30A}',desc:'Profundidad azul.',price:50,theme:'theme-ocean',skinClass:'skin-ocean',rarity:'common'},
{id:'skin-toxic',name:'TOXIC',emoji:'\u2623\uFE0F',desc:'Verde acido.',price:50,theme:'theme-toxic',skinClass:'skin-toxic',rarity:'common'},
{id:'skin-sunset',name:'SUNSET',emoji:'\u{1F304}',desc:'Atardecer calido.',price:80,theme:'theme-sunset',skinClass:'skin-sunset',rarity:'common'},
{id:'skin-mint',name:'MINT',emoji:'\u{1F343}',desc:'Frescura verde.',price:80,theme:'theme-mint',skinClass:'skin-mint',rarity:'common'},
{id:'skin-coral',name:'CORAL',emoji:'\u{1FAB8}',desc:'Arrecife tropical.',price:100,theme:'theme-coral',skinClass:'skin-coral',rarity:'common'},
{id:'skin-storm',name:'STORM',emoji:'\u{1F329}\uFE0F',desc:'Tormenta electrica.',price:100,theme:'theme-storm',skinClass:'skin-storm',rarity:'common'},
{id:'skin-steel',name:'STEEL',emoji:'\u{1F529}',desc:'Metal frio.',price:120,theme:'theme-steel',skinClass:'skin-steel',rarity:'common'},
{id:'skin-ice',name:'ICE',emoji:'\u2744\uFE0F',desc:'Cristal congelado.',price:200,theme:'theme-ice',skinClass:'skin-ice',rarity:'rare'},
{id:'skin-lava',name:'LAVA',emoji:'\u{1F525}',desc:'Magma ardiente.',price:200,theme:'theme-lava',skinClass:'skin-lava',rarity:'rare'},
{id:'skin-gold',name:'GOLD',emoji:'\u2728',desc:'Riqueza infinita.',price:250,theme:'theme-gold',skinClass:'skin-gold',rarity:'rare'},
{id:'skin-sakura',name:'SAKURA',emoji:'\u{1F338}',desc:'Flores de cerezo.',price:250,theme:'theme-sakura',skinClass:'skin-sakura',rarity:'rare'},
{id:'skin-candy',name:'CANDY',emoji:'\u{1F36D}',desc:'Dulce neon.',price:250,theme:'theme-candy',skinClass:'skin-candy',rarity:'rare'},
{id:'skin-jade',name:'JADE',emoji:'\u{1F7E2}',desc:'Piedra preciosa.',price:300,theme:'theme-jade',skinClass:'skin-jade',rarity:'rare'},
{id:'skin-thunder',name:'THUNDER',emoji:'\u26C8\uFE0F',desc:'Relampago puro.',price:300,theme:'theme-thunder',skinClass:'skin-thunder',rarity:'rare'},
{id:'skin-ruby',name:'RUBY',emoji:'\u2666\uFE0F',desc:'Gema roja.',price:350,theme:'theme-ruby',skinClass:'skin-ruby',rarity:'rare'},
{id:'skin-frost',name:'FROST',emoji:'\u{1F9CA}',desc:'Escarcha brillante.',price:350,theme:'theme-frost',skinClass:'skin-frost',rarity:'rare'},
{id:'skin-dusk',name:'DUSK',emoji:'\u{1F306}',desc:'Crepusculo.',price:400,theme:'theme-dusk',skinClass:'skin-dusk',rarity:'rare',minRank:10},
{id:'skin-crystal',name:'CRYSTAL',emoji:'\u{1F48E}',desc:'Diamante facetado.',price:500,theme:'',skinClass:'skin-crystal',rarity:'epic',minRank:15},
{id:'skin-galaxy',name:'GALAXY',emoji:'\u{1F30C}',desc:'Cosmos infinito.',price:500,theme:'theme-galaxy',skinClass:'skin-galaxy',rarity:'epic',minRank:15},
{id:'skin-ember',name:'EMBER',emoji:'\u{1FAA8}',desc:'Brasas brillantes.',price:500,theme:'theme-ember',skinClass:'skin-ember',rarity:'epic'},
{id:'skin-aurora',name:'AURORA',emoji:'\u{1F30C}',desc:'Luces boreales.',price:600,theme:'theme-aurora',skinClass:'skin-aurora',rarity:'epic',minRank:20},
{id:'skin-phantom',name:'PHANTOM',emoji:'\u{1F47B}',desc:'Espiritu purpura.',price:600,theme:'theme-phantom',skinClass:'skin-phantom',rarity:'epic'},
{id:'skin-jungle',name:'JUNGLE',emoji:'\u{1F33F}',desc:'Selva mistica.',price:700,theme:'theme-jungle',skinClass:'skin-jungle',rarity:'epic',minRank:20},
{id:'skin-royal',name:'ROYAL',emoji:'\u{1F451}',desc:'Realeza purpura.',price:700,theme:'theme-royal',skinClass:'skin-royal',rarity:'epic',minRank:25},
{id:'skin-blood',name:'BLOOD',emoji:'\u{1FA78}',desc:'Rojo intenso.',price:800,theme:'theme-blood',skinClass:'skin-blood',rarity:'epic',minRank:30},
{id:'skin-cyber',name:'CYBER',emoji:'\u{1F916}',desc:'Digital futurista.',price:800,theme:'theme-cyber',skinClass:'skin-cyber',rarity:'epic'},
{id:'skin-solar',name:'SOLAR',emoji:'\u2600\uFE0F',desc:'Energia solar.',price:900,theme:'theme-solar',skinClass:'skin-solar',rarity:'epic',minRank:30},
{id:'skin-matrix',name:'MATRIX',emoji:'\u{1F4BB}',desc:'Codigo digital.',price:1500,theme:'theme-matrix',skinClass:'skin-matrix',rarity:'legendary',minRank:40},
{id:'skin-inferno',name:'INFERNO',emoji:'\u{1F525}',desc:'Fuego infernal.',price:1500,theme:'theme-inferno',skinClass:'skin-inferno',rarity:'legendary',minRank:40},
{id:'skin-nebula',name:'NEBULA',emoji:'\u{1F320}',desc:'Nebulosa cosmica.',price:1500,theme:'theme-nebula',skinClass:'skin-nebula',rarity:'legendary'},
{id:'skin-arctic',name:'ARCTIC',emoji:'\u2744\uFE0F',desc:'Hielo artico.',price:2000,theme:'theme-arctic',skinClass:'skin-arctic',rarity:'legendary',minRank:50},
{id:'skin-void',name:'VOID',emoji:'\u{1F573}\uFE0F',desc:'Vacio absoluto.',price:2000,theme:'theme-void',skinClass:'skin-void',rarity:'legendary',minRank:50},
{id:'skin-magma',name:'MAGMA',emoji:'\u{1F30B}',desc:'Centro de la tierra.',price:2500,theme:'theme-magma',skinClass:'skin-magma',rarity:'legendary',minRank:50},
{id:'skin-phoenix',name:'PHOENIX',emoji:'\u{1F985}',desc:'Renacimiento.',price:3000,theme:'theme-phoenix',skinClass:'skin-phoenix',rarity:'mythic',minRank:65},
{id:'skin-shadow',name:'SHADOW',emoji:'\u{1F311}',desc:'Oscuridad eterna.',price:3000,theme:'theme-shadow',skinClass:'skin-shadow',rarity:'mythic',minRank:65},
{id:'skin-prism',name:'PRISM',emoji:'\u{1F52E}',desc:'Prisma magico.',price:4000,theme:'theme-prism',skinClass:'skin-prism',rarity:'mythic',minRank:75},
{id:'skin-beast',name:'BEAST',emoji:'\u{1F479}',desc:'El maximo poder.',price:5000,theme:'theme-beast',skinClass:'skin-beast',rarity:'mythic',minRank:75}
];
const CHESTS_DATA=[{id:'chest-common',emoji:'\u{1F4E6}',price:50,rarity:'common'},{id:'chest-rare',emoji:'\u{1F7E3}',price:200,rarity:'rare'},{id:'chest-legendary',emoji:'\u{1F7E0}',price:750,rarity:'legendary'}];
const POWERUP_STORE_DATA=[{id:'pu-time',nameKey:'\u23F1\uFE0F TIME',desc:'Muestra patron extra.',price:30,puType:'time'},{id:'pu-ghost',nameKey:'\u{1F47B} GHOST',desc:'Replay 1 segundo.',price:50,puType:'ghost'},{id:'pu-lens',nameKey:'\u{1F50D} LENS',desc:'Resalta correctos.',price:40,puType:'lens'}];

// ====== SECRET CODES ======
const SECRET_CODES={
// === ADMIN SUPREMO ===
'adrek123':()=>{localStorage.setItem('lmx_gems','999999');THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));['time','ghost','lens'].forEach(t=>{for(let i=0;i<99;i++)Storage.addPowerup(t);});return'\u{1F451} ADMIN ADREK: \u221E GEMAS + TODO DESBLOQUEADO + 297 POWER-UPS';},
// Legacy
'111':()=>{Storage.addGems(1000);return'+1000 \u{1F48E}';},'beast':()=>{THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));return'ALL SKINS!';},'lumatrix 2026':()=>{Storage.unlockSkin('skin-beast');Storage.addGems(500);return'+500 \u{1F48E}+BEAST';},'neo':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'memory patrick':()=>{Storage.unlockSkin('skin-galaxy');return'GALAXY!';},
// Reward codes
'lumatrix':()=>{Storage.addGems(100);return'+100 \u{1F48E}';},'beastmode':()=>{Storage.addGems(150);return'+150 \u{1F48E}';},'memoryking':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'neonpower':()=>{Storage.addGems(120);return'+120 \u{1F48E}';},'levelup':()=>{Storage.addGems(80);return'+80 \u{1F48E}';},'brainmaster':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'flashmind':()=>{Storage.addGems(130);return'+130 \u{1F48E}';},'speedbrain':()=>{Storage.addGems(110);return'+110 \u{1F48E}';},'ultramind':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'megamemory':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'neonbrain':()=>{Storage.addGems(150);return'+150 \u{1F48E}';},'gamerlevel':()=>{Storage.addGems(100);return'+100 \u{1F48E}';},'memorypro':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'gemhunter':()=>{Storage.addGems(350);return'+350 \u{1F48E}';},'lightspeed':()=>{Storage.addGems(120);return'+120 \u{1F48E}';},'ultrachallenge':()=>{Storage.addGems(200);Storage.addPowerup('time');return'+200 \u{1F48E}+TIME';},'mindmaster':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'superpattern':()=>{Storage.addGems(160);return'+160 \u{1F48E}';},'colormaster':()=>{Storage.addGems(140);return'+140 \u{1F48E}';},'matrixplayer':()=>{Storage.addGems(170);return'+170 \u{1F48E}';},'flashplayer':()=>{Storage.addGems(130);return'+130 \u{1F48E}';},'gamingpower':()=>{Storage.addGems(200);Storage.addPowerup('ghost');return'+200 \u{1F48E}+GHOST';},'brainstorm':()=>{Storage.addGems(220);return'+220 \u{1F48E}';},'ultimateplayer':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'glowpattern':()=>{Storage.addGems(110);return'+110 \u{1F48E}';},'lumagame':()=>{Storage.addGems(150);return'+150 \u{1F48E}';},'mindpower':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'speedmaster':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'quickbrain':()=>{Storage.addGems(90);return'+90 \u{1F48E}';},'megapattern':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'hypermemory':()=>{Storage.addGems(280);return'+280 \u{1F48E}';},'beastplayer':()=>{Storage.addGems(200);Storage.addPowerup('lens');return'+200 \u{1F48E}+LENS';},'patternking':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'matrixmaster':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'lumapower':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'colorgenius':()=>{Storage.addGems(220);return'+220 \u{1F48E}';},'patterngenius':()=>{Storage.addGems(260);return'+260 \u{1F48E}';},'ultraskill':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'skillmaster':()=>{Storage.addGems(230);return'+230 \u{1F48E}';},'neongame':()=>{Storage.addGems(150);Storage.unlockSkin('skin-electric');return'+150 \u{1F48E}+ELECTRIC';},'brainlegend':()=>{Storage.addGems(400);return'+400 \u{1F48E}';},'ultimatemind':()=>{Storage.addGems(350);return'+350 \u{1F48E}';},'lightmaster':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'patternlegend':()=>{Storage.addGems(500);return'+500 \u{1F48E}';},'megaskill':()=>{Storage.addGems(280);return'+280 \u{1F48E}';},'brainbeast':()=>{Storage.addGems(300);Storage.addPowerup('time');Storage.addPowerup('ghost');return'+300 \u{1F48E}+2PU';},'flashlegend':()=>{Storage.addGems(400);return'+400 \u{1F48E}';},'neonlegend':()=>{Storage.addGems(350);Storage.unlockSkin('skin-crystal');return'+350 \u{1F48E}+CRYSTAL';},'lumabeast':()=>{Storage.addGems(500);Storage.addPowerup('time');Storage.addPowerup('ghost');Storage.addPowerup('lens');return'+500 \u{1F48E}+3PU';},'gempower':()=>{Storage.addGems(600);return'+600 \u{1F48E}';},
// New user codes
'secretarchitect':()=>{Storage.addGems(2000);Storage.unlockSkin('skin-royal');return'+2000 \u{1F48E}+ROYAL';},'ultradev':()=>{Storage.addGems(3000);return'+3000 \u{1F48E}';},'patternoverlord':()=>{Storage.addGems(5000);Storage.unlockSkin('skin-prism');return'+5000 \u{1F48E}+PRISM';},'matrixcontrol':()=>{Storage.addGems(2500);Storage.unlockSkin('skin-matrix');return'+2500 \u{1F48E}+MATRIX';},'neoncreator':()=>{Storage.addGems(1500);Storage.unlockSkin('skin-nebula');return'+1500 \u{1F48E}+NEBULA';},'adminpower':()=>{Storage.addGems(10000);THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));return'+10K \u{1F48E}+ALL';},'luminacore':()=>{Storage.addGems(4000);Storage.unlockSkin('skin-aurora');return'+4000 \u{1F48E}+AURORA';},'devmaster':()=>{Storage.addGems(8000);return'+8000 \u{1F48E}';},'lumatrixgod':()=>{Storage.addGems(50000);THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));['time','ghost','lens'].forEach(t=>{for(let i=0;i<50;i++)Storage.addPowerup(t);});return'GOD MODE!';},
'lumatrix2026':()=>{Storage.addGems(500);return'+500 \u{1F48E}';},'neonmemory':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'memorymaster':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'brainpower':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'neonglow':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'matrixgrid':()=>{Storage.addGems(220);return'+220 \u{1F48E}';},'patternpro':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'galaxymind':()=>{Storage.addGems(350);Storage.unlockSkin('skin-galaxy');return'+350 \u{1F48E}+GALAXY';},'flashmemory':()=>{Storage.addGems(150);return'+150 \u{1F48E}';},'matrixpower':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'luminahelp':()=>{Storage.addGems(400);Storage.addPowerup('time');Storage.addPowerup('ghost');Storage.addPowerup('lens');return'+400 \u{1F48E}+3PU';},'brainchamp':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'neonflash':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'memoryboost':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'lightmatrix':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'colorbrain':()=>{Storage.addGems(160);return'+160 \u{1F48E}';},'fastthink':()=>{Storage.addGems(140);return'+140 \u{1F48E}';},'patternmaster':()=>{Storage.addGems(350);return'+350 \u{1F48E}';},'glowlevel':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'matrixwin':()=>{Storage.addGems(220);return'+220 \u{1F48E}';},'neonplayer':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'lumagems':()=>{Storage.addGems(500);return'+500 \u{1F48E}';},'colorflash':()=>{Storage.addGems(160);return'+160 \u{1F48E}';},'hypermind':()=>{Storage.addGems(280);return'+280 \u{1F48E}';},'matrixlevel':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'glowbrain':()=>{Storage.addGems(190);return'+190 \u{1F48E}';},'lumastar':()=>{Storage.addGems(350);return'+350 \u{1F48E}';},'neonking':()=>{Storage.addGems(400);return'+400 \u{1F48E}';},'brainhero':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'matrixstar':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'flashlevel':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'lumawin':()=>{Storage.addGems(220);return'+220 \u{1F48E}';},'patternstar':()=>{Storage.addGems(260);return'+260 \u{1F48E}';},'neonlevel':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'ultrabrain':()=>{Storage.addGems(350);return'+350 \u{1F48E}';},'lumatrixgems':()=>{Storage.addGems(1000);return'+1000 \u{1F48E}';},
// Admin
'adminbeast':()=>{Storage.addGems(10000);THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));return'+10K+ALL';},'creatorcode':()=>{Storage.addGems(5000);['time','ghost','lens'].forEach(t=>{for(let i=0;i<10;i++)Storage.addPowerup(t);});return'+5K+30PU';},'devpower':()=>{Storage.addGems(9999);return'+9999 \u{1F48E}';},'devgems':()=>{Storage.addGems(25000);return'+25K \u{1F48E}';},'beastadmin':()=>{Storage.addGems(15000);return'+15K \u{1F48E}';},'lumatrixdev':()=>{Storage.addGems(8000);return'+8K \u{1F48E}';},'superadmin':()=>{Storage.addGems(50000);return'+50K \u{1F48E}';},'masterdev':()=>{Storage.addGems(20000);return'+20K \u{1F48E}';},'creatorgems':()=>{Storage.addGems(30000);return'+30K \u{1F48E}';},'beastcreator':()=>{Storage.addGems(100000);THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));['time','ghost','lens'].forEach(t=>{for(let i=0;i<99;i++)Storage.addPowerup(t);});return'+100K GOD';}
};

// ====== STORE RENDER ======
let currentStoreTab='themes';
function renderStore(){UI.updateStoreGems(Storage.getGems());const c=document.getElementById('store-items-container');c.innerHTML='';if(currentStoreTab==='themes')renderThemes(c);else if(currentStoreTab==='chests')renderChests(c);else renderPowerups(c);}
function updateBackgroundAmbience(themeId, animated=true){
  const body = document.body;
  body.className = body.className.replace(/theme-\w+/g,'').trim();
  body.classList.remove('bg-fire', 'bg-ocean', 'bg-neon', 'bg-dark', 'bg-flash');
  
  if(themeId.includes('lava') || themeId.includes('inferno') || themeId.includes('magma') || themeId.includes('phoenix')){
    body.classList.add('bg-fire');
  } else if(themeId.includes('ocean') || themeId.includes('ice') || themeId.includes('arctic')){
    body.classList.add('bg-ocean');
  } else if(themeId.includes('neon') || themeId.includes('cyber')){
    body.classList.add('bg-neon');
  } else if(themeId.includes('shadow') || themeId.includes('void') || themeId.includes('darkness')){
    body.classList.add('bg-dark');
  }
  
  if(animated) {
    body.style.animation = 'none';
    void body.offsetWidth; // trigger reflow
    body.classList.add('bg-flash');
  }
}
function renderThemes(c){const unlocked=Storage.getUnlockedSkins(),equipped=Storage.getEquippedSkin(),playerLevel=Storage.getBestLevel();THEMES_DATA.forEach(skin=>{const isU=unlocked.includes(skin.id)||unlocked.includes(skin.skinClass);const isE=equipped===skin.id||equipped===skin.skinClass;const rankLocked=skin.minRank&&playerLevel<skin.minRank;const item=document.createElement('div');item.className=`store-item ${isE?'equipped':''} ${isU?'unlocked':''}`;let html='';if(isE)html+=`<div class="equipped-badge">${t('equippedBadge')}</div>`;html+=`<div class="item-rarity rarity-${skin.rarity}">${skin.rarity.toUpperCase()}</div>`;html+=`<div style="font-size:1.8rem; animation: floatEmoji 3s ease-in-out infinite;">${skin.emoji}</div><div class="item-name">${skin.name}</div><div class="item-desc">${skin.desc}</div>`;if(rankLocked&&!isU)html+=`<div class="item-lock">${t('locked')} ${getRank(skin.minRank).emoji} ${getRank(skin.minRank).label}</div>`;if(!isU)html+=`<div class="item-price">\u{1F48E} ${skin.price}</div>`;const canBuy=!rankLocked||isU;html+=`<button style="background:${isE?'rgba(255,255,255,0.1)':!canBuy?'rgba(255,255,255,0.05)':isU?'linear-gradient(135deg,var(--neon-cyan),#0090cc)':'linear-gradient(135deg,var(--neon-magenta),#cc00aa)'};${!canBuy&&!isU?'opacity:0.4;':''}color:white;">${isE?t('equipped'):isU?t('equip'):rankLocked?'\u{1F512}':t('buy')}</button>`;item.innerHTML=html;item.querySelector('button').addEventListener('pointerdown',e=>{e.stopPropagation();Audio.menuClick();vibrate(15);if(rankLocked&&!isU){showToast(`\u{1F512} ${t('locked')} ${getRank(skin.minRank).label}`,'error');return;}if(!isU){if(Storage.spendGems(skin.price)){Storage.unlockSkin(skin.id);applyThemeAndSkin(skin);Audio.purchase();renderStore();}else showToast(t('notEnoughGems'),'error');}else if(!isE){applyThemeAndSkin(skin);renderStore();}});c.appendChild(item);});}
function applyThemeAndSkin(skin){Storage.setEquippedSkin(skin.skinClass||skin.id);Storage.setTheme(skin.theme||'');applyTheme(skin.theme||'');updateBackgroundAmbience(skin.id);}
function renderChests(c){CHESTS_DATA.forEach(chest=>{const names={common:t('chestCommon'),rare:t('chestRare'),legendary:t('chestLegendary')};const descs={common:'1-2 Power-Ups o 50-100 \u{1F48E}',rare:'Skin aleatoria o 200+ \u{1F48E}',legendary:'Skin Premium + 500 \u{1F48E} + 3 PU'};const item=document.createElement('div');item.className=`store-item chest-item ${chest.rarity}`;item.innerHTML=`<div class="chest-emoji-container" style="font-size:2.5rem; animation: floatEmoji 2.5s ease-in-out infinite alternate;" id="chest-icon-${chest.id}">${chest.emoji}</div><div class="item-name">${names[chest.rarity]}</div><div class="item-desc">${descs[chest.rarity]}</div><div class="item-price">\u{1F48E} ${chest.price}</div><button style="background:linear-gradient(135deg,var(--neon-yellow),#cc9900);color:#000;font-size:0.75rem;">${t('openChest')}</button>`;item.querySelector('button').addEventListener('pointerdown',e=>{e.stopPropagation();openChest(chest);});c.appendChild(item);});}
function openChest(chest){if(!Storage.spendGems(chest.price)){showToast(t('notEnoughGems'),'error');return;}const ov=document.getElementById('chest-opening-overlay');const icon=document.getElementById('chest-opening-icon');const result=document.getElementById('chest-opening-result');if(ov){icon.textContent=chest.emoji;icon.style.animation='chestShake 0.8s ease-in-out';result.textContent='';ov.style.display='flex';updateBackgroundAmbience('lava', false);}Audio.chestOpen();vibrate(60);setTimeout(()=>{let reward='';const roll=Math.random();if(chest.rarity==='common'){if(roll<0.4){const g=50+Math.floor(Math.random()*50);Storage.addGems(g);reward=`+${g} \u{1F48E}`;}else{const pu=['time','ghost','lens'];const p1=pu[Math.floor(Math.random()*3)];Storage.addPowerup(p1);if(Math.random()>0.5){const p2=pu[Math.floor(Math.random()*3)];Storage.addPowerup(p2);reward=`\u26A1 ${p1.toUpperCase()} + ${p2.toUpperCase()}`;}else reward=`\u26A1 ${p1.toUpperCase()}`;}}else if(chest.rarity==='rare'){if(roll<0.35){const g=150+Math.floor(Math.random()*100);Storage.addGems(g);const pu=['time','ghost','lens'][Math.floor(Math.random()*3)];Storage.addPowerup(pu);reward=`+${g} \u{1F48E} + ${pu.toUpperCase()}`;}else{const locked=THEMES_DATA.filter(s=>!Storage.getUnlockedSkins().includes(s.id)&&s.price<=800);if(locked.length){const pick=locked[Math.floor(Math.random()*locked.length)];Storage.unlockSkin(pick.id);reward=`\u{1F3A8} ${pick.name}`;}else{Storage.addGems(250);reward='+250 \u{1F48E}';}}}else{Storage.addGems(500);['time','ghost','lens'].forEach(t=>Storage.addPowerup(t));const premium=THEMES_DATA.filter(s=>s.price>=1500&&!Storage.getUnlockedSkins().includes(s.id));if(premium.length){const pick=premium[Math.floor(Math.random()*premium.length)];Storage.unlockSkin(pick.id);reward=`\u{1F451} ${pick.name} + 500 \u{1F48E} + 3 PU`;}else reward='+500 \u{1F48E} + 3 PU';}if(result)result.textContent=reward;if(icon)icon.style.animation='chestBurst 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';setTimeout(()=>{if(ov)ov.style.display='none';if(icon)icon.style.animation='';updateBackgroundAmbience(Storage.getEquippedSkin(), true);showToast(`${t('chestOpened')} ${reward}`);UI.updatePowerupCounts();renderStore();},2000);},900);}
function renderPowerups(c){const pu=Storage.getPowerups();POWERUP_STORE_DATA.forEach(item=>{const div=document.createElement('div');div.className='store-item';div.innerHTML=`<div style="font-size:1.8rem; animation: floatEmoji 3s ease-in-out infinite alternate;">${item.nameKey.split(' ')[0]}</div><div class="item-name">${item.nameKey}</div><div class="item-desc">${item.desc}</div><div style="color:var(--neon-yellow);font-size:0.65rem;font-family:'Orbitron',monospace;">${t('inventory')} ${pu[item.puType]||0}</div><div class="item-price">\u{1F48E} ${item.price}</div><button style="background:linear-gradient(135deg,var(--neon-cyan),#0090cc);">${t('buy')}</button>`;div.querySelector('button').addEventListener('pointerdown',e=>{e.stopPropagation();if(Storage.spendGems(item.price)){Storage.addPowerup(item.puType);UI.updatePowerupCounts();Audio.purchase();vibrate(20);showToast(`\u2705 ${item.nameKey} ${t('added')}`);renderStore();}else showToast(t('notEnoughGems'),'error');});c.appendChild(div);});}
function renderRanking(){const list=document.getElementById('ranking-list');if(!list)return;list.innerHTML='';const records=Storage.getRanking();const medals=['gold','silver','bronze'];if(!records.length){list.innerHTML=`<div class="empty-list">${t('noRecords')}</div>`;return;}records.slice(0,10).forEach((r,i)=>{const row=document.createElement('div');row.className='ranking-row';row.innerHTML=`<div class="rank-number ${medals[i]||''}">${i<3?['\u{1F947}','\u{1F948}','\u{1F949}'][i]:i+1}</div><div class="rank-name">${r.name} <span class="rank-mode">${r.mode||''}</span></div><div class="rank-score">Lvl ${r.score}</div>`;list.appendChild(row);});}
function showToast(msg,type='success'){let toast=document.getElementById('global-toast');if(!toast){toast=document.createElement('div');toast.id='global-toast';document.body.appendChild(toast);}toast.textContent=msg;toast.style.borderColor=type==='error'?'var(--neon-red)':'var(--neon-cyan)';toast.style.opacity='1';clearTimeout(toast._t);toast._t=setTimeout(()=>toast.style.opacity='0',2200);}
function applyTheme(tc){document.body.className=document.body.className.replace(/theme-\w+/g,'').trim();if(tc)document.body.classList.add(tc);}

// ====== PARTICLES & EFFECTS ======
function initParticles(){const canvas=document.getElementById('particles-canvas');if(!canvas)return;const ctx=canvas.getContext('2d');let particles=[];let mouseX=-1000,mouseY=-1000;const density=parseInt(localStorage.getItem('lmx_particles'))||60;function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}resize();window.addEventListener('resize',resize);window.addEventListener('mousemove',e=>{mouseX=e.clientX;mouseY=e.clientY;});window.addEventListener('touchmove',e=>{mouseX=e.touches[0].clientX;mouseY=e.touches[0].clientY;},{passive:true});
for(let i=0;i<density;i++)particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,vx:(Math.random()-0.5)*0.35,vy:(Math.random()-0.5)*0.35-0.12,size:Math.random()*1.5+0.4,alpha:Math.random()*0.25+0.08,hueOffset:Math.random()*20});
function animate(){requestAnimationFrame(animate);ctx.clearRect(0,0,canvas.width,canvas.height);const bgFire = document.body.classList.contains('bg-fire');
const pc = bgFire ? '255,100,0' : (getComputedStyle(document.body).getPropertyValue('--particle-color').trim()||'0,229,255');
for(const p of particles){const dx=p.x-mouseX,dy=p.y-mouseY,dist=Math.sqrt(dx*dx+dy*dy);if(dist<100){p.x+=(dx/dist)*1;p.y+=(dy/dist)*1;}p.x+=p.vx*(bgFire?2:1);p.y+=p.vy*(bgFire?2.5:1);if(p.x<0)p.x=canvas.width;if(p.x>canvas.width)p.x=0;if(p.y<-10)p.y=canvas.height+10;if(p.y>canvas.height+10)p.y=-10;ctx.beginPath();ctx.arc(p.x,p.y,bgFire?p.size*1.5:p.size,0,Math.PI*2);ctx.fillStyle=`rgba(${pc},${p.alpha*(bgFire?0.8:1)})`;ctx.fill();}for(let i=0;i<particles.length;i++){for(let j=i+1;j<particles.length;j++){const dx=particles[i].x-particles[j].x,dy=particles[i].y-particles[j].y,d2=dx*dx+dy*dy;if(d2<10000){ctx.beginPath();ctx.strokeStyle=`rgba(${pc},${0.05*(1-d2/10000)})`;ctx.lineWidth=0.4;ctx.moveTo(particles[i].x,particles[i].y);ctx.lineTo(particles[j].x,particles[j].y);ctx.stroke();}}}}animate();}

function setupAccelerometer(){if(localStorage.getItem('lmx_accel')!=='true')return;const wrapper=document.querySelector('.grid-wrapper');if(!wrapper)return;if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){document.addEventListener('touchstart',function rp(){DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')window.addEventListener('deviceorientation',ho);}).catch(()=>{});document.removeEventListener('touchstart',rp);},{once:true});}else if(window.DeviceOrientationEvent)window.addEventListener('deviceorientation',ho);function ho(e){if(UI.currentScreen!=='screen-game')return;const x=Math.max(-15,Math.min(15,e.gamma||0)),y=Math.max(-15,Math.min(15,(e.beta||0)-45));wrapper.style.transform=`rotateX(${y*-0.6}deg) rotateY(${x*0.6}deg)`;}}

function setupParallax(){const wrapper=document.querySelector('.grid-wrapper');if(!wrapper)return;document.addEventListener('mousemove',e=>{if(UI.currentScreen!=='screen-game')return;const x=(e.clientX/window.innerWidth)*2-1,y=(e.clientY/window.innerHeight)*2-1;wrapper.style.transform=`rotateX(${y*-8}deg) rotateY(${x*8}deg)`;});document.addEventListener('mouseleave',()=>{if(wrapper)wrapper.style.transform='';});}

function applyTranslations(){const tx=LANG[getLang()]||LANG.es;const $=id=>document.getElementById(id);if($('btn-play'))$('btn-play').textContent=tx.play;if($('btn-challenges'))$('btn-challenges').textContent=tx.challenges;if($('btn-store'))$('btn-store').textContent=tx.store;if($('btn-ranking'))$('btn-ranking').textContent=tx.ranking;if($('btn-settings'))$('btn-settings').textContent=tx.settings;const labels=document.querySelectorAll('#screen-menu .stat .label');if(labels[0])labels[0].textContent=tx.record;if(labels[1])labels[1].textContent=tx.streak;if(labels[2])labels[2].textContent=tx.gems;if($('btn-store-back'))$('btn-store-back').textContent=tx.back;if($('btn-settings-back'))$('btn-settings-back').textContent=tx.saveBack;if($('btn-challenges-back'))$('btn-challenges-back').textContent=tx.back;if($('btn-ranking-back'))$('btn-ranking-back').textContent=tx.back;if($('btn-retry'))$('btn-retry').textContent=tx.retryBtn;if($('btn-menu'))$('btn-menu').textContent=tx.menuBtn;}

// ====== INIT ======
function init(){
  try {
    console.log('--- INIT STARTED ---');
    applyTheme(Storage.getTheme());
    updateBackgroundAmbience(Storage.getEquippedSkin(), false);
    const savedLang=localStorage.getItem('lmx_lang')||'es';
    const langSelect=document.getElementById('select-lang');
    if(langSelect)langSelect.value=savedLang;
    document.documentElement.lang=savedLang;
    applyTranslations();
    UI.updateMenuStats(Storage.getBestLevel(),Storage.getGems(),Storage.getStreak());
    UI.updatePlayerNames(Storage.getUsername());
    UI.updateRankDisplay(Storage.getBestLevel());
    UI.updateDailyMission(Storage.getDailyMission());
    UI.updatePowerupCounts();
    setupParallax();
    setupAccelerometer();
    initParticles();
    document.body.classList.add('animate-bg');
    console.log('--- INIT ATTACHING EVENTS ---');

// Events
document.getElementById('btn-play').addEventListener('pointerdown',()=>{
  UI.showScreen('screen-game');
  Audio.init(); 
  Audio.menuClick(); 
  vibrate(15); 
  updateBackgroundAmbience(Storage.getEquippedSkin(), true); 
  Game.start('classic');
});
document.getElementById('btn-challenges').addEventListener('pointerdown',()=>{
  UI.showScreen('screen-challenges');
  Audio.init(); 
  Audio.menuClick(); 
  vibrate(15);
});
document.getElementById('btn-store').addEventListener('pointerdown',()=>{
  UI.showScreen('screen-store');
  Audio.init(); 
  Audio.menuClick(); 
  vibrate(15); 
  currentStoreTab='themes'; 
  renderStore(); 
  document.querySelectorAll('.store-tab').forEach((t,i)=>t.classList.toggle('active',i===0));
});
document.getElementById('btn-settings').addEventListener('pointerdown',()=>{
  UI.showScreen('screen-settings');
  Audio.init(); 
  Audio.menuClick(); 
  vibrate(15); 
  const inp=document.getElementById('input-username');
  if(inp)inp.value=Storage.getUsername();
  const vol=document.getElementById('volume-slider');
  if(vol)vol.value=localStorage.getItem('lmx_volume')||'70';
  const vib=document.getElementById('toggle-vibration');
  if(vib)vib.checked=localStorage.getItem('lmx_vibration')!=='false';
  const acc=document.getElementById('toggle-accel');
  if(acc)acc.checked=localStorage.getItem('lmx_accel')==='true';
  const pd=document.getElementById('particle-density');
  if(pd)pd.value=localStorage.getItem('lmx_particles')||'60';
  const diff=document.getElementById('select-difficulty');
  if(diff)diff.value=Storage.getDifficulty();
});
document.getElementById('btn-ranking').addEventListener('pointerdown',()=>{
  UI.showScreen('screen-ranking');
  Audio.menuClick(); 
  vibrate(15); 
  renderRanking();
});
const btn2p=document.getElementById('btn-2player');if(btn2p)btn2p.addEventListener('pointerdown',()=>{Audio.menuClick();vibrate(15);UI.showScreen('screen-2p-setup');});
document.querySelectorAll('.store-tab').forEach(tab=>{tab.addEventListener('pointerdown',()=>{Audio.menuClick();vibrate(10);document.querySelectorAll('.store-tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');currentStoreTab=tab.dataset.tab;renderStore();});});
document.getElementById('btn-store-back').addEventListener('pointerdown',()=>{Audio.menuClick();UI.updateMenuStats(Storage.getBestLevel(),Storage.getGems(),Storage.getStreak());updateBackgroundAmbience(Storage.getEquippedSkin(), false);UI.showScreen('screen-menu');});
document.getElementById('btn-settings-back').addEventListener('pointerdown',()=>{const name=document.getElementById('input-username')?.value||'JUGADOR';Storage.setUsername(name);UI.updatePlayerNames(Storage.getUsername());const audioOn=true;Storage.setAudio(audioOn);Audio.active=audioOn;localStorage.setItem('lmx_volume',document.getElementById('volume-slider')?.value||'70');localStorage.setItem('lmx_vibration',document.getElementById('toggle-vibration')?.checked??true);localStorage.setItem('lmx_accel',document.getElementById('toggle-accel')?.checked??false);localStorage.setItem('lmx_particles',document.getElementById('particle-density')?.value||'60');localStorage.setItem('lmx_difficulty',document.getElementById('select-difficulty')?.value||'normal');showToast(t('settingsSaved'));UI.updateMenuStats(Storage.getBestLevel(),Storage.getGems(),Storage.getStreak());UI.updateRankDisplay(Storage.getBestLevel());UI.showScreen('screen-menu');});
const langSel=document.getElementById('select-lang');if(langSel)langSel.addEventListener('change',e=>{localStorage.setItem('lmx_lang',e.target.value);document.documentElement.lang=e.target.value;applyTranslations();UI.updateDailyMission(Storage.getDailyMission());});
document.getElementById('btn-apply-code').addEventListener('pointerdown',()=>{const code=document.getElementById('input-code')?.value.toLowerCase().trim();const fb=document.getElementById('code-feedback');if(!code)return;if(Storage.isCodeUsed(code)){if(fb)fb.textContent=t('codeUsed');return;}const fn=SECRET_CODES[code];if(fn){const msg=fn();Storage.markCodeUsed(code);if(fb)fb.textContent=`\u2705 ${msg}`;Audio.success();updateBackgroundAmbience('lava', false);vibrate(40);renderStore();UI.updateMenuStats(Storage.getBestLevel(),Storage.getGems(),Storage.getStreak());setTimeout(()=>updateBackgroundAmbience(Storage.getEquippedSkin(), false),2000);}else{if(fb)fb.textContent=t('codeInvalid');}if(document.getElementById('input-code'))document.getElementById('input-code').value='';});
document.querySelectorAll('.btn-mode-play').forEach(btn=>{btn.addEventListener('pointerdown',()=>{Audio.init();Audio.menuClick();vibrate(15);UI.showScreen('screen-game');
const md = btn.dataset.mode;
if(md === 'earthquake' || md === 'chaos') updateBackgroundAmbience('lava', true);
else if(md === 'speed') updateBackgroundAmbience('neon', true);
else if(md === 'darkness') updateBackgroundAmbience('shadow', true);
else updateBackgroundAmbience(Storage.getEquippedSkin(), true);
Game.start(md);});});
document.getElementById('btn-challenges-back').addEventListener('pointerdown',()=>{Audio.menuClick();UI.showScreen('screen-menu');});
document.getElementById('btn-ranking-back').addEventListener('pointerdown',()=>{Audio.menuClick();UI.showScreen('screen-menu');});
document.getElementById('btn-game-back').addEventListener('pointerdown',()=>{if(Game.state){Game.state.phase='idle';clearInterval(Game.state.speedTimer);clearInterval(Game.state.gravityTimer);}clearInterval(Game.timerInterval);updateBackgroundAmbience(Storage.getEquippedSkin(), false);UI.updateMenuStats(Storage.getBestLevel(),Storage.getGems(),Storage.getStreak());UI.showScreen('screen-menu');});
document.querySelectorAll('.powerup-btn').forEach(btn=>{btn.addEventListener('pointerdown',()=>Game.usePowerup(btn.dataset.pu));});
document.getElementById('btn-retry').addEventListener('pointerdown',()=>{Audio.init();UI.showScreen('screen-game');Game.start(Game.state?.mode||'classic');});
document.getElementById('btn-continue').addEventListener('pointerdown',()=>{if(Storage.spendGems(50)){Audio.purchase();UI.showScreen('screen-game');Game.resumeWithContinue();}else showToast(t('notEnoughGems'),'error');});
document.getElementById('btn-menu').addEventListener('pointerdown',()=>{if(Game.state){Game.state.phase='idle';clearInterval(Game.state.speedTimer);clearInterval(Game.state.gravityTimer);}clearInterval(Game.timerInterval);updateBackgroundAmbience(Storage.getEquippedSkin(), false);UI.updateMenuStats(Storage.getBestLevel(),Storage.getGems(),Storage.getStreak());UI.updateRankDisplay(Storage.getBestLevel());UI.updateDailyMission(Storage.getDailyMission());UI.showScreen('screen-menu');});
const tut=document.getElementById('btn-tutorial');if(tut)tut.addEventListener('pointerdown',()=>{Audio.menuClick();UI.showScreen('screen-tutorial');});
const tutBack=document.getElementById('btn-tutorial-back');if(tutBack)tutBack.addEventListener('pointerdown',()=>{Audio.menuClick();UI.showScreen('screen-settings');});
const clearBtn=document.getElementById('btn-clear-data');if(clearBtn)clearBtn.addEventListener('pointerdown',()=>{if(confirm(t('clearConfirm'))){localStorage.clear();localStorage.setItem('lmx_gems','5000');localStorage.setItem('lmx_skins',JSON.stringify(['skin-default','skin-electric','skin-neon']));localStorage.setItem('lmx_skin','skin-default');showToast(t('cleared'));setTimeout(()=>location.reload(),800);}});
// Export/Import
const expBtn=document.getElementById('btn-export-data');if(expBtn)expBtn.addEventListener('pointerdown',()=>{const code=Storage.exportData();navigator.clipboard?.writeText(code).then(()=>showToast(t('exported'))).catch(()=>{prompt('Copia este codigo:',code);showToast(t('exported'));});});
const impBtn=document.getElementById('btn-import-data');if(impBtn)impBtn.addEventListener('pointerdown',()=>{const code=document.getElementById('input-import')?.value?.trim();if(code&&Storage.importData(code)){showToast(t('imported'));setTimeout(()=>location.reload(),800);}else showToast(t('importFail'),'error');});
// Daily chest
const dcl=document.getElementById('daily-chest-label');if(dcl)dcl.addEventListener('pointerdown',()=>{if(Storage.canClaimDailyChest()){Storage.claimDailyChest();const g=30+Math.floor(Math.random()*70);Storage.addGems(g);const pu=['time','ghost','lens'][Math.floor(Math.random()*3)];Storage.addPowerup(pu);Audio.chestOpen();vibrate(40);updateBackgroundAmbience('neon', true);showToast(`${t('dailyChestReward')} +${g} \u{1F48E} + ${pu.toUpperCase()}`);UI.updateMenuStats(Storage.getBestLevel(),Storage.getGems(),Storage.getStreak());UI.updatePowerupCounts();UI.updateDailyMission(Storage.getDailyMission());setTimeout(()=>updateBackgroundAmbience(Storage.getEquippedSkin(), false), 2000);}else showToast(t('dailyChestClaimed'),'error');});
// 2 Player
const start2p=document.getElementById('btn-start-2p');if(start2p)start2p.addEventListener('pointerdown',()=>{Audio.init();Audio.menuClick();const p1=document.getElementById('p1-name')?.value;const p2=document.getElementById('p2-name')?.value;const rounds=document.getElementById('select-2p-rounds')?.value;TwoPlayer.start(p1,p2,rounds);});
const back2p=document.getElementById('btn-2p-back');if(back2p)back2p.addEventListener('pointerdown',()=>{Audio.menuClick();UI.showScreen('screen-menu');});
const rematch=document.getElementById('btn-2p-rematch');if(rematch)rematch.addEventListener('pointerdown',()=>{Audio.menuClick();const s=TwoPlayer.state;if(s)TwoPlayer.start(s.p1,s.p2,s.rounds);});
const menu2p=document.getElementById('btn-2p-menu');if(menu2p)menu2p.addEventListener('pointerdown',()=>{Audio.menuClick();UI.showScreen('screen-menu');});
// Chest overlay dismiss
const chestOv=document.getElementById('chest-opening-overlay');if(chestOv)chestOv.addEventListener('pointerdown',()=>{chestOv.style.display='none';});
UI.showScreen('screen-menu');
console.log('--- INIT FINISHED SUCCESSFULLY ---');
} catch(e) { console.error('CRITICAL INIT ERROR:', e); alert('init fail: ' + e.message + '\n' + e.stack); }
}
document.addEventListener('DOMContentLoaded',init);
