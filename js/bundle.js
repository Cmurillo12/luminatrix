// LUMATRIX BEAST 2026 v2.0
const SOUND_PROFILES={
default:{pop:[600,'sine'],success:[440,'triangle'],fail:[200,'sawtooth'],combo:[800,'sine']},
lava:{pop:[400,'sawtooth'],success:[350,'triangle'],fail:[150,'square'],combo:[500,'sawtooth']},
ice:{pop:[900,'sine'],success:[660,'sine'],fail:[300,'triangle'],combo:[1100,'sine']},
galaxy:{pop:[500,'triangle'],success:[440,'sine'],fail:[180,'sawtooth'],combo:[700,'triangle']},
matrix:{pop:[700,'square'],success:[523,'square'],fail:[120,'square'],combo:[900,'square']},
neon:{pop:[800,'sine'],success:[550,'triangle'],fail:[220,'sawtooth'],combo:[1000,'sine']},
ocean:{pop:[550,'sine'],success:[400,'sine'],fail:[200,'triangle'],combo:[750,'sine']},
toxic:{pop:[450,'square'],success:[380,'square'],fail:[160,'sawtooth'],combo:[600,'square']},
blood:{pop:[350,'sawtooth'],success:[300,'triangle'],fail:[130,'square'],combo:[450,'sawtooth']},
gold:{pop:[650,'triangle'],success:[520,'triangle'],fail:[250,'triangle'],combo:[850,'triangle']},
sakura:{pop:[750,'sine'],success:[500,'sine'],fail:[280,'triangle'],combo:[950,'sine']},
cyber:{pop:[680,'square'],success:[480,'triangle'],fail:[200,'square'],combo:[880,'square']},
storm:{pop:[520,'triangle'],success:[420,'triangle'],fail:[180,'sawtooth'],combo:[720,'triangle']},
ember:{pop:[380,'sawtooth'],success:[320,'triangle'],fail:[140,'square'],combo:[480,'sawtooth']},
aurora:{pop:[700,'sine'],success:[560,'sine'],fail:[240,'triangle'],combo:[900,'sine']},
phantom:{pop:[480,'triangle'],success:[380,'sine'],fail:[160,'sawtooth'],combo:[680,'triangle']},
inferno:{pop:[360,'sawtooth'],success:[280,'sawtooth'],fail:[120,'square'],combo:[460,'sawtooth']},
arctic:{pop:[850,'sine'],success:[620,'sine'],fail:[290,'triangle'],combo:[1050,'sine']},
void:{pop:[300,'square'],success:[250,'square'],fail:[100,'square'],combo:[400,'square']},
solar:{pop:[620,'triangle'],success:[500,'triangle'],fail:[230,'triangle'],combo:[820,'triangle']},
jungle:{pop:[440,'sine'],success:[360,'sine'],fail:[170,'triangle'],combo:[640,'sine']},
royal:{pop:[560,'triangle'],success:[460,'triangle'],fail:[210,'sawtooth'],combo:[760,'triangle']},
candy:{pop:[780,'sine'],success:[580,'sine'],fail:[260,'triangle'],combo:[980,'sine']},
thunder:{pop:[500,'square'],success:[400,'square'],fail:[190,'square'],combo:[700,'square']},
coral:{pop:[580,'sine'],success:[440,'sine'],fail:[220,'triangle'],combo:[780,'sine']},
mint:{pop:[720,'sine'],success:[540,'sine'],fail:[250,'triangle'],combo:[920,'sine']},
dusk:{pop:[460,'triangle'],success:[370,'triangle'],fail:[175,'sawtooth'],combo:[660,'triangle']},
frost:{pop:[820,'sine'],success:[600,'sine'],fail:[280,'triangle'],combo:[1020,'sine']},
magma:{pop:[340,'sawtooth'],success:[260,'sawtooth'],fail:[110,'square'],combo:[440,'sawtooth']},
nebula:{pop:[540,'triangle'],success:[430,'sine'],fail:[195,'sawtooth'],combo:[740,'triangle']},
jade:{pop:[660,'sine'],success:[510,'sine'],fail:[235,'triangle'],combo:[860,'sine']},
ruby:{pop:[420,'sawtooth'],success:[340,'triangle'],fail:[155,'square'],combo:[520,'sawtooth']},
steel:{pop:[400,'triangle'],success:[330,'triangle'],fail:[165,'triangle'],combo:[580,'triangle']},
phoenix:{pop:[580,'sawtooth'],success:[450,'triangle'],fail:[200,'square'],combo:[750,'sawtooth']},
shadow:{pop:[320,'square'],success:[270,'square'],fail:[105,'square'],combo:[420,'square']},
prism:{pop:[760,'sine'],success:[570,'sine'],fail:[255,'triangle'],combo:[960,'sine']},
beast:{pop:[680,'sine'],success:[530,'triangle'],fail:[220,'sawtooth'],combo:[880,'sine']},
sunset:{pop:[600,'sine'],success:[460,'sine'],fail:[210,'triangle'],combo:[800,'sine']}
};
function getSoundProfile(){const th=Storage.getTheme().replace('theme-','');return SOUND_PROFILES[th]||SOUND_PROFILES.default;}
function getVolume(){return(parseInt(localStorage.getItem('lmx_volume'))||70)/100;}
const Audio={ctx:null,active:false,
init(){if(!this.ctx)this.ctx=new(window.AudioContext||window.webkitAudioContext)();if(this.ctx.state==='suspended')this.ctx.resume();this.active=localStorage.getItem('lmx_audio')!=='false';},
_tone(freq,type,dur,vol=0.4){if(!this.active||!this.ctx)return;try{const v=vol*getVolume();if(v<0.001)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,this.ctx.currentTime);g.gain.setValueAtTime(v,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,this.ctx.currentTime+dur);o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+dur);}catch(e){}},
pitchShiftedPop(m=1){const p=getSoundProfile();const f=Math.min(p.pop[0]*m,1400);this._tone(f,p.pop[1],0.1,0.4);setTimeout(()=>this._tone(f*1.3,p.pop[1],0.12,0.25),35);},
success(){const p=getSoundProfile();this._tone(p.success[0],p.success[1],0.1,0.3);setTimeout(()=>this._tone(p.success[0]*1.26,p.success[1],0.1,0.3),100);setTimeout(()=>this._tone(p.success[0]*1.5,p.success[1],0.3,0.4),200);},
bossWin(){[261,329,392,523,659,784].forEach((n,i)=>setTimeout(()=>this._tone(n,'sawtooth',0.25,0.5),i*100));},
fail(){const p=getSoundProfile();this._tone(p.fail[0],p.fail[1],0.2,0.4);setTimeout(()=>this._tone(p.fail[0]*0.65,p.fail[1],0.35,0.5),100);},
sigh(){if(!this.active||!this.ctx)return;try{const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type='triangle';o.frequency.setValueAtTime(280,this.ctx.currentTime);o.frequency.exponentialRampToValueAtTime(90,this.ctx.currentTime+1);g.gain.setValueAtTime(0.25*getVolume(),this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,this.ctx.currentTime+1);o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+1);}catch(e){}},
menuClick(){this._tone(500,'sine',0.06,0.15);},
purchase(){this._tone(400,'sine',0.08,0.3);setTimeout(()=>this._tone(600,'sine',0.08,0.3),80);setTimeout(()=>this._tone(800,'sine',0.15,0.35),160);},
chestOpen(){[300,400,500,700,900].forEach((n,i)=>setTimeout(()=>this._tone(n,'triangle',0.15,0.3+i*0.04),i*70));},
comboUp(m){const p=getSoundProfile();this._tone(p.combo[0]*m*0.5,'sine',0.15,0.35);setTimeout(()=>this._tone(p.combo[0]*m*0.7,'sine',0.2,0.4),80);},
timerWarn(){this._tone(300,'square',0.1,0.3);setTimeout(()=>this._tone(300,'square',0.1,0.3),200);},
countdown(n){this._tone(n===0?880:440,'triangle',0.15,0.35);},
levelUp(){this._tone(523,'triangle',0.1,0.3);setTimeout(()=>this._tone(659,'triangle',0.1,0.3),100);setTimeout(()=>this._tone(784,'triangle',0.25,0.4),200);},
rankUp(){[523,659,784,1047].forEach((n,i)=>setTimeout(()=>this._tone(n,'triangle',0.3,0.45),i*150));},
streakMilestone(){this._tone(600,'sine',0.15,0.4);setTimeout(()=>this._tone(900,'sine',0.2,0.5),100);setTimeout(()=>this._tone(1200,'sine',0.3,0.5),200);}
};
function vibrate(ms=30){
  try {
    if(navigator.vibrate && (localStorage.getItem('lmx_vibration')!=='false')) {
      navigator.vibrate(ms);
    }
  } catch(e) { console.warn("Vibration failed:", e); }
}
const Storage={
getBestLevel:()=>parseInt(localStorage.getItem('lmx_best'))||1,
saveBestLevel(l){if(l>this.getBestLevel())localStorage.setItem('lmx_best',l);},
getGems:()=>{const g=parseInt(localStorage.getItem('lmx_gems'));if(isNaN(g)){localStorage.setItem('lmx_gems','5000');return 5000;}return g;},
addGems(n){localStorage.setItem('lmx_gems',this.getGems()+n);},
spendGems(n){if(this.getGems()>=n){localStorage.setItem('lmx_gems',this.getGems()-n);return true;}return false;},
getUnlockedSkins(){const d=localStorage.getItem('lmx_skins');return d?JSON.parse(d):['skin-default','skin-electric','skin-neon'];},
unlockSkin(id){const s=this.getUnlockedSkins();if(!s.includes(id)){s.push(id);localStorage.setItem('lmx_skins',JSON.stringify(s));}},
getEquippedSkin:()=>localStorage.getItem('lmx_skin')||'skin-default',
setEquippedSkin(id){localStorage.setItem('lmx_skin',id);},
getUsername:()=>localStorage.getItem('lmx_user')||'JUGADOR',
setUsername(n){localStorage.setItem('lmx_user',(n||'JUGADOR').toUpperCase().trim().substring(0,14));},
getTheme:()=>localStorage.getItem('lmx_theme')||'',
setTheme(t){localStorage.setItem('lmx_theme',t);},
getAudio:()=>localStorage.getItem('lmx_audio')!=='false',
setAudio(v){localStorage.setItem('lmx_audio',v);},
getStreak:()=>parseInt(localStorage.getItem('lmx_streak'))||0,
incrementStreak(){const s=this.getStreak()+1;localStorage.setItem('lmx_streak',s);return s;},
resetStreak(){localStorage.setItem('lmx_streak',0);},
getStreakBonus(){const s=this.getStreak();if(s>=10)return 0.5;if(s>=5)return 0.25;if(s>=3)return 0.1;return 0;},
getPowerups(){const d=localStorage.getItem('lmx_powerups');return d?JSON.parse(d):{time:0,ghost:0,lens:0};},
addPowerup(t){const p=this.getPowerups();p[t]=(p[t]||0)+1;localStorage.setItem('lmx_powerups',JSON.stringify(p));},
usePowerup(t){const p=this.getPowerups();if(p[t]>0){p[t]--;localStorage.setItem('lmx_powerups',JSON.stringify(p));return true;}return false;},
getRanking(){const d=localStorage.getItem('lmx_ranking');return d?JSON.parse(d):[];},
saveScore(name,score,mode){const r=this.getRanking();r.push({name,score,mode,date:new Date().toLocaleDateString()});r.sort((a,b)=>b.score-a.score);localStorage.setItem('lmx_ranking',JSON.stringify(r.slice(0,20)));},
getUsedCodes(){const d=localStorage.getItem('lmx_codes');return d?JSON.parse(d):[];},
markCodeUsed(c){const cc=this.getUsedCodes();cc.push(c);localStorage.setItem('lmx_codes',JSON.stringify(cc));},
isCodeUsed(c){return this.getUsedCodes().includes(c);},
getDailyMission(){const d=localStorage.getItem('lmx_mission');if(!d)return this._newMission();const p=JSON.parse(d);if(p.date!==new Date().toDateString())return this._newMission();return p;},
_newMission(){const ms=[{text:'Completa 5 niveles',target:5,type:'levels',reward:30,progress:0},{text:'No falles en 3 rondas',target:3,type:'nofail',reward:50,progress:0},{text:'Llega al nivel 10',target:10,type:'reach',reward:80,progress:0},{text:'Gana 3 en modo Caos',target:3,type:'chaos_wins',reward:100,progress:0},{text:'Haz 5 rondas perfectas',target:5,type:'perfect',reward:60,progress:0},{text:'Consigue combo x5',target:5,type:'combo_reach',reward:70,progress:0},{text:'Completa 3 niveles en Oscuridad',target:3,type:'darkness_wins',reward:90,progress:0},{text:'Llega al nivel 15',target:15,type:'reach',reward:120,progress:0},{text:'Gana 10 niveles',target:10,type:'levels',reward:60,progress:0},{text:'Vence un BOSS',target:1,type:'boss_wins',reward:80,progress:0},{text:'Completa 2 niveles en Terremoto',target:2,type:'earthquake_wins',reward:90,progress:0},{text:'Haz combo x3 tres veces',target:3,type:'combo3_count',reward:50,progress:0}];const m={...ms[Math.floor(Math.random()*ms.length)],date:new Date().toDateString()};localStorage.setItem('lmx_mission',JSON.stringify(m));return m;},
updateMissionProgress(type,value=1){const m=this.getDailyMission();if(m.completed)return m;if(m.type===type){m.progress=Math.min(m.target,m.progress+value);if(m.progress>=m.target){m.completed=true;this.addGems(m.reward);}}m.date=new Date().toDateString();localStorage.setItem('lmx_mission',JSON.stringify(m));return m;},
canClaimDailyChest(){const d=localStorage.getItem('lmx_daily_chest');return d!==new Date().toDateString();},
claimDailyChest(){localStorage.setItem('lmx_daily_chest',new Date().toDateString());},
getDifficulty(){return localStorage.getItem('lmx_difficulty')||'normal';},
exportData(){const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('lmx_'))data[k]=localStorage.getItem(k);}return btoa(JSON.stringify(data));},
importData(str){try{const data=JSON.parse(atob(str));Object.keys(data).forEach(k=>localStorage.setItem(k,data[k]));return true;}catch(e){return false;}},
getStats(){const d=localStorage.getItem('lmx_stats');return d?JSON.parse(d):{totalGames:0,totalLevels:0,totalCorrect:0,totalWrong:0,perfectRounds:0,bossWins:0,bestCombo:0};},
updateStats(key,value=1){const s=this.getStats();if(key==='bestCombo'){s.bestCombo=Math.max(s.bestCombo,value);}else{s[key]=(s[key]||0)+value;}localStorage.setItem('lmx_stats',JSON.stringify(s));},
getAccuracy(){const s=this.getStats();const total=s.totalCorrect+s.totalWrong;return total>0?Math.round((s.totalCorrect/total)*100):0;}
};
const RANKS=[
{min:0,label:'Novato',emoji:'\u{1F530}',color:'#aaa',desc:'Apenas empiezas!'},
{min:3,label:'Aprendiz',emoji:'\u{1F4D7}',color:'#44cc44',desc:'Ya le agarras la onda'},
{min:6,label:'Jugador',emoji:'\u{1F3AE}',color:'#66dd66',desc:'Te estas poniendo bueno'},
{min:10,label:'Guerrero',emoji:'\u2694\uFE0F',color:'var(--neon-cyan)',desc:'Mente de acero!'},
{min:15,label:'Veterano',emoji:'\u{1F6E1}\uFE0F',color:'#44aaff',desc:'La experiencia se nota'},
{min:20,label:'Elite',emoji:'\u{1F451}',color:'var(--neon-yellow)',desc:'Eres de los mejores!'},
{min:30,label:'Maestro',emoji:'\u{1F3C5}',color:'var(--neon-orange)',desc:'Memoria de elefante'},
{min:40,label:'Campeon',emoji:'\u{1F3C6}',color:'#ff6600',desc:'Casi nadie llega aqui!'},
{min:50,label:'Leyenda',emoji:'\u{1F451}',color:'var(--neon-red)',desc:'Tu memoria es legendaria'},
{min:65,label:'Mitico',emoji:'\u{1F52E}',color:'var(--neon-purple)',desc:'Poder sobrenatural!'},
{min:75,label:'BEAST',emoji:'\u{1F479}',color:'var(--neon-magenta)',desc:'ERES UNA BESTIA!'},
{min:100,label:'DIOS',emoji:'\u26A1',color:'#fff',desc:'NIVEL DIOS ALCANZADO!'}
];
function getRank(l){let r=RANKS[0];for(const rk of RANKS)if(l>=rk.min)r=rk;return r;}
function getNextRank(l){return RANKS.find(r=>r.min>l)||RANKS[RANKS.length-1];}
const LANG={
es:{play:'\u26A1 \u00A1JUGAR!',challenges:'\u{1F3AF} RETOS',store:'\u{1F48E} TIENDA',ranking:'\u{1F3C6} RANKING',settings:'\u2699\uFE0F AJUSTES',record:'\u{1F3C6} RECORD',streak:'\u{1F525} RACHA',gems:'\u{1F48E} GEMAS',back:'\u{1F519} VOLVER',saveBack:'\u{1F519} GUARDAR Y VOLVER',retryBtn:'\u{1F501} EMPEZAR DE CERO!',menuBtn:'\u{1F519} SALIR AL MENU',notEnoughGems:'\u{1F48E} No tienes suficientes gemas',settingsSaved:'\u2705 Ajustes guardados',codeUsed:'\u26A0\uFE0F Codigo ya usado.',codeInvalid:'\u274C Codigo invalido.',chestOpened:'\u{1F4E6} Cofre Abierto!',added:'a\u00F1adido',inventory:'Tienes:',buy:'COMPRAR',equip:'EQUIPAR',equipped:'\u2713 PUESTO',equippedBadge:'EQUIPADO',openChest:'ABRIR',noRecords:'Aun no hay records.',prep:['OBSERVA!','MEMORIZA!','CONCENTRA!'],playMsg:['ROMPELAS!','A JUGAR!','DALE!'],good:['BRUTAL!','BEAST!','PERFECTO!','CRACK!'],bad:['FALLASTE!','ERROR!'],classic:'CLASICO',chaos:'CAOS',darkness:'OSCURIDAD',infinite:'INFINITO',earthquake:'TERREMOTO',speed:'VELOZ',mirror:'ESPEJO',gravity:'GRAVEDAD',cascade:'CASCADA',invasion:'INVASION',rank:'RANGO:',chestCommon:'\u{1F4E6} COMUN',chestRare:'\u{1F7E3} RARO',chestLegendary:'\u{1F7E0} LEGENDARIO',clearConfirm:'Borrar TODO tu progreso? No se puede deshacer.',cleared:'\u{1F5D1}\uFE0F Progreso borrado',nextRank:'Siguiente:',locked:'\u{1F512} Requiere:',dailyChestClaimed:'Ya reclamaste tu cofre hoy',dailyChestReward:'\u{1F381} Cofre diario!',exported:'\u{1F4E4} Codigo copiado',imported:'\u{1F4E5} Datos importados!',importFail:'\u274C Codigo invalido'},
en:{play:'\u26A1 PLAY!',challenges:'\u{1F3AF} MODES',store:'\u{1F48E} STORE',ranking:'\u{1F3C6} RANKING',settings:'\u2699\uFE0F SETTINGS',record:'\u{1F3C6} RECORD',streak:'\u{1F525} STREAK',gems:'\u{1F48E} GEMS',back:'\u{1F519} BACK',saveBack:'\u{1F519} SAVE & BACK',retryBtn:'\u{1F501} START OVER!',menuBtn:'\u{1F519} EXIT TO MENU',notEnoughGems:'\u{1F48E} Not enough gems',settingsSaved:'\u2705 Settings saved',codeUsed:'\u26A0\uFE0F Already used.',codeInvalid:'\u274C Invalid code.',chestOpened:'\u{1F4E6} Chest Opened!',added:'added',inventory:'Have:',buy:'BUY',equip:'EQUIP',equipped:'\u2713 ON',equippedBadge:'EQUIPPED',openChest:'OPEN',noRecords:'No records yet.',prep:['OBSERVE!','MEMORIZE!','FOCUS!'],playMsg:['GO!','SMASH!','DO IT!'],good:['BRUTAL!','BEAST!','PERFECT!','EPIC!'],bad:['FAILED!','WRONG!'],classic:'CLASSIC',chaos:'CHAOS',darkness:'DARKNESS',infinite:'INFINITE',earthquake:'EARTHQUAKE',speed:'SPEED',mirror:'MIRROR',gravity:'GRAVITY',cascade:'CASCADE',invasion:'INVASION',rank:'RANK:',chestCommon:'\u{1F4E6} COMMON',chestRare:'\u{1F7E3} RARE',chestLegendary:'\u{1F7E0} LEGENDARY',clearConfirm:'Delete ALL progress? Cannot undo.',cleared:'\u{1F5D1}\uFE0F Progress cleared',nextRank:'Next:',locked:'\u{1F512} Requires:',dailyChestClaimed:'Already claimed today',dailyChestReward:'\u{1F381} Daily chest!',exported:'\u{1F4E4} Code copied',imported:'\u{1F4E5} Data imported!',importFail:'\u274C Invalid code'}
};
function getLang(){return localStorage.getItem('lmx_lang')||'es';}
function t(k){const l=getLang();return(LANG[l]&&LANG[l][k])||LANG.es[k]||k;}

// ====== UI ======
const UI={
currentScreen:'screen-menu',
showScreen(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));const el=document.getElementById(id);if(el)el.classList.add('active');this.currentScreen=id;},
setModeLabel(mode){const el=document.getElementById('current-mode-label');if(el)el.textContent=t(mode)||mode;},
updateHUD(level,lives,gems){const l=document.getElementById('level-display');if(l)l.textContent=level;const g=document.getElementById('hud-gems');if(g)g.textContent=gems;const c=document.getElementById('lives-display');if(c){c.innerHTML='';for(let i=0;i<3;i++){const n=document.createElement('div');n.className=`life-node ${i>=lives?'lost':''}`;c.appendChild(n);}}},
updateMenuStats(b,g,s=0){const be=document.getElementById('best-level-display');if(be)be.textContent=b;const ge=document.getElementById('gems-display');if(ge)ge.textContent=g;const se=document.getElementById('streak-display');if(se)se.textContent=s;const sb=document.getElementById('streak-bonus-info');if(sb){const bonus=Storage.getStreakBonus();if(s>=3){sb.style.display='inline-flex';sb.textContent=`\u{1F525} x${s} = +${Math.round(bonus*100)}% Bonus`;}else sb.style.display='none';}},
updateStoreGems(g){const el=document.getElementById('store-gems-display');if(el)el.textContent=g;},
updatePlayerNames(n){document.querySelectorAll('#player-name-menu,#player-name-hud').forEach(el=>{if(el)el.textContent=n;});},
updateRankDisplay(level){const rank=getRank(level),next=getNextRank(level);const nameEl=document.getElementById('rank-name');const nextEl=document.getElementById('rank-next');const descEl=document.getElementById('rank-desc');const badge=document.getElementById('rank-badge');if(nameEl){nameEl.textContent=rank.label;nameEl.style.color=rank.color;}if(badge){badge.style.borderColor=rank.color;const emoji=badge.querySelector('.rank-emoji');if(emoji)emoji.textContent=rank.emoji;}if(nextEl)nextEl.textContent=next.min>rank.min?`${t('nextRank')} ${next.emoji} ${next.label} (Lvl ${next.min})`:'';if(descEl)descEl.textContent=rank.desc||'';const pct=next.min>rank.min?((level-rank.min)/(next.min-rank.min))*100:100;const fill=document.getElementById('xp-fill');if(fill)fill.style.width=Math.min(pct,100)+'%';},
checkRankUp(oldLevel,newLevel){const oldRank=getRank(oldLevel),newRank=getRank(newLevel);if(newRank.min>oldRank.min){const ov=document.getElementById('rank-up-overlay');const nm=document.getElementById('rank-up-name');const ds=document.getElementById('rank-up-desc');if(ov&&nm){nm.textContent=`${newRank.emoji} ${newRank.label}`;nm.style.color=newRank.color;if(ds)ds.textContent=newRank.desc||'';ov.style.display='flex';Audio.rankUp();vibrate(100);setTimeout(()=>{ov.style.display='none';},2500);}}},
showStreakMilestone(streak){const ov=document.getElementById('streak-overlay');const tx=document.getElementById('streak-milestone-text');if(!ov||!tx)return;let msg='';if(streak===3)msg='\u{1F525} RACHA DE FUEGO! x3';else if(streak===5)msg='\u26A1 COMBO ELECTRICO! x5';else if(streak===10)msg='\u{1F4A5} INFERNO! x10';else if(streak===25)msg='\u{1F479} BEAST MODE! x25';else return;tx.textContent=msg;ov.style.display='block';Audio.streakMilestone();vibrate(60);setTimeout(()=>{ov.style.display='none';},1800);},
updateDailyMission(m){const txt=document.getElementById('daily-mission-text'),fill=document.getElementById('mission-fill');if(txt){const pct=m.completed?100:(m.progress/m.target)*100;txt.textContent=m.completed?`\u2705 ${m.text} (+${m.reward} \u{1F48E})`:`${m.text} (${m.progress}/${m.target})`;if(fill)fill.style.width=pct+'%';}const dc=document.getElementById('daily-chest-label');if(dc)dc.style.display=Storage.canClaimDailyChest()?'inline':'none';},
updatePowerupCounts(){const pu=Storage.getPowerups();['time','ghost','lens','freeze'].forEach(tp=>{const el=document.getElementById(`pu-${tp}-count`),btn=document.getElementById(`pu-${tp}`);if(el)el.textContent=pu[tp]||0;if(btn)btn.disabled=!(pu[tp]>0);});},
setMessage(state,custom=''){const el=document.getElementById('instruction-display');if(!el)return;el.className='msg-box';const msgs={prep:t('prep'),play:t('playMsg'),good:t('good'),bad:t('bad')};if(custom)el.textContent=custom;else{const list=msgs[state]||msgs.prep;el.textContent=Array.isArray(list)?list[Math.floor(Math.random()*list.length)]:list;}el.classList.add(`msg-${state}`);},
setFrenzyMode(active,mult){const el=document.getElementById('combo-display');if(active){document.body.classList.add('frenzy-mode');el.classList.remove('hidden');el.textContent=mult>=5?`\u{1F525}\u{1F525} BEAST x${mult}`:`\u{1F525} COMBO x${mult}`;Audio.comboUp(mult);}else{document.body.classList.remove('frenzy-mode');el.classList.add('hidden');}},
// Item 1: ULTRA-SENSITIVE TOUCH
renderGrid(size,skinClass,onTileClick){const w=document.getElementById('grid-container');w.className=`grid-container ${skinClass}`;w.innerHTML='';w.style.gridTemplateColumns=`repeat(${size},1fr)`;w.style.gridTemplateRows=`repeat(${size},1fr)`;w.style.touchAction='none';w.style.position='relative';for(let i=0;i<size*size;i++){const tile=document.createElement('div');tile.className='tile locked';tile.dataset.index=i;tile.style.animationDelay=`${i*0.02}s`;// Ultra-sensitive touch styles
tile.style.touchAction='none';tile.style.userSelect='none';tile.style.webkitUserSelect='none';tile.style.webkitTapHighlightColor='transparent';tile.style.webkitTouchCallout='none';tile.style.cursor='pointer';
// Ultra-fast fire: no debounce, instant response
let _fired=false;
const fireClick=e=>{
  e.preventDefault();e.stopPropagation();
  if(tile.classList.contains('locked')){
    // Visual "not ready" pulse so user knows tile exists but game isn't ready
    tile.style.transition='opacity 0.08s';tile.style.opacity='0.5';
    setTimeout(()=>{tile.style.opacity='';},120);
    return;
  }
  if(_fired)return;_fired=true;
  tile.style.transition='transform 0.04s';tile.style.transform='scale(0.84)';
  vibrate(15);onTileClick(i,tile);
  setTimeout(()=>{_fired=false;},80);
};
const resetScale=()=>{if(!tile.classList.contains('guess-right')&&!tile.classList.contains('guess-wrong')){tile.style.transition='transform 0.08s';tile.style.transform='';}};
tile.addEventListener('touchstart',fireClick,{passive:false});
tile.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;fireClick(e);},{passive:false});
tile.addEventListener('pointerup',resetScale);tile.addEventListener('pointerleave',resetScale);tile.addEventListener('touchend',resetScale,{passive:true});w.appendChild(tile);}},
// Item 2: ACCELEROMETER SUPPORT
initAccelerometer(){if(!window.DeviceMotionEvent)return;this._tiltX=0;this._tiltY=0;window.addEventListener('devicemotion',e=>{const accel=e.accelerationIncludingGravity;if(!accel)return;const ax=accel.x||0;const ay=accel.y||0;this._tiltX=ax;this._tiltY=ay;const tiles=document.querySelectorAll('.tile');const shiftX=Math.max(-8,Math.min(8,ax*1.2));const shiftY=Math.max(-8,Math.min(8,-ay*1.2));tiles.forEach(t=>{const base=t.dataset.baseTransform||'';t.style.transition='transform 0.1s ease-out';// Only apply tilt if tile doesn't have a specific transform set by gameplay
if(!t.classList.contains('guess-right')&&!t.classList.contains('guess-wrong')){t.style.transform=`translate(${shiftX}px,${shiftY}px) ${base}`;}});// Strong tilt shake effect
const strength=Math.sqrt(ax*ax+ay*ay);if(strength>5){document.querySelectorAll('.tile').forEach(t=>{t.classList.add('accel-shake');setTimeout(()=>t.classList.remove('accel-shake'),300);});}});},
lockGrid(locked){const c=document.getElementById('grid-container');if(c){c.classList[locked?'add':'remove']('locked');c.querySelectorAll('.tile').forEach(t=>t.classList[locked?'add':'remove']('locked'));}},
flashTiles(indices,duration,onComplete){setTimeout(()=>{const tiles=document.querySelectorAll('.tile');indices.forEach((idx,i)=>{setTimeout(()=>{if(tiles[idx])tiles[idx].classList.add('active-flash');Audio.pitchShiftedPop(0.8+(idx%5)*0.12);},i*50);});setTimeout(()=>{document.querySelectorAll('.tile').forEach(t=>t.classList.remove('active-flash'));setTimeout(onComplete,250);},duration+indices.length*50);},300);},
markSuccess(tile){tile.classList.add('guess-right');tile.style.transform='scale(1.05)';this._explode(tile,'#00FF6A');vibrate(20);},
markFail(tile){tile.classList.add('guess-wrong');document.body.classList.remove('shake-camera');void document.body.offsetWidth;document.body.classList.add('shake-camera');setTimeout(()=>document.body.classList.remove('shake-camera'),350);this._explode(tile,'#FF2040');vibrate(80);},
triggerBossWin(){this.setMessage('good','\u26A0\uFE0F BOSS DEFEATED!');for(let i=0;i<30;i++)setTimeout(()=>{const colors=['#FFD700','#00E5FF','#00FF6A','#FF8800'];const fake={getBoundingClientRect:()=>({left:Math.random()*window.innerWidth,top:Math.random()*window.innerHeight,width:0,height:0})};this._explode(fake,colors[Math.floor(Math.random()*colors.length)]);},i*50);},
triggerWinShower(){const c=document.getElementById('particles-container');if(!c)return;for(let i=0;i<20;i++){const p=document.createElement('div');p.className='particle';p.style.cssText=`left:${Math.random()*100}%;top:-10px;width:6px;height:6px;background:var(--tile-active);box-shadow:0 0 8px var(--tile-glow);border-radius:50%;animation:winShower ${1+Math.random()*2}s linear ${i*0.05}s forwards;position:absolute;`;c.appendChild(p);setTimeout(()=>p.remove(),3500);}},
_explode(element,color){const rect=element.getBoundingClientRect(),container=document.getElementById('particles-container');if(!container)return;for(let i=0;i<12;i++){const p=document.createElement('div');p.className='particle';p.style.backgroundColor=color;const cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;p.style.left=cx+'px';p.style.top=cy+'px';const angle=(i/12)*Math.PI*2+Math.random()*0.5,force=40+Math.random()*80;const vx=Math.cos(angle)*force,vy=Math.sin(angle)*force;p.style.transition='all 0.5s cubic-bezier(0.1,0.8,0.2,1)';container.appendChild(p);requestAnimationFrame(()=>{p.style.transform=`translate(${vx}px,${vy}px) rotate(${Math.random()*360}deg) scale(1.5)`;p.style.opacity='1';setTimeout(()=>{p.style.opacity='0';setTimeout(()=>p.remove(),250);},250);});}},
updateTimerBar(pct){const fill=document.getElementById('timer-fill');const bar=document.getElementById('timer-bar');if(fill)fill.style.width=pct+'%';if(bar)bar.classList.toggle('warning',pct<25);},
showGameOver(level,hasUsedContinue,gemsEarned=0,stats={}){const el=document.getElementById('final-score');if(el)el.textContent=level;const ge=document.getElementById('over-gems-earned');if(ge)ge.textContent=`+${gemsEarned} \u{1F48E}`;const sd=document.getElementById('over-stats-detail');if(sd){const mins=Math.floor((stats.time||0)/60);const secs=(stats.time||0)%60;sd.innerHTML=`<div class="over-stat-row"><span>\u{1F3AF} Precisi\u00F3n</span><span>${stats.accuracy||0}%</span></div><div class="over-stat-row"><span>\u23F1\uFE0F Tiempo</span><span>${mins}:${secs<10?'0':''}${secs}</span></div><div class="over-stat-row"><span>\u{1F525} Mejor combo</span><span>x${stats.combo||0}</span></div><div class="over-stat-row"><span>\u2B50 Rondas perfectas</span><span>${stats.perfectRounds||0}</span></div>`;sd.style.display='block';}const panel=document.getElementById('continue-panel');if(panel){const ok=!hasUsedContinue&&level>5&&Storage.getGems()>=50;panel.style.display=ok?'block':'none';}const cp=document.getElementById('chest-reward-panel');if(cp&&level>3&&Math.random()>0.5){const rewards=['+30 \u{1F48E}','+50 \u{1F48E}','+80 \u{1F48E}','\u26A1 TIME','\u{1F47B} GHOST','\u{1F50D} LENS'];const reward=rewards[Math.floor(Math.random()*rewards.length)];document.getElementById('chest-reward-text').textContent=reward;cp.style.display='block';if(reward.includes('\u{1F48E}')){const amt=parseInt(reward);if(!isNaN(amt))Storage.addGems(amt);}else if(reward.includes('TIME'))Storage.addPowerup('time');else if(reward.includes('GHOST'))Storage.addPowerup('ghost');else if(reward.includes('LENS'))Storage.addPowerup('lens');Audio.chestOpen();}else if(cp)cp.style.display='none';this.showScreen('screen-over');},
showPerfectBonus(){const toast=document.createElement('div');toast.className='perfect-bonus-toast';toast.textContent='\u2B50 PERFECTO! +30% GEMAS';document.body.appendChild(toast);setTimeout(()=>toast.remove(),1800);}
};
// ====== GAME ======
const Game={
state:null,timerInterval:null,
resetState(mode='classic'){this.state={phase:'idle',mode,level:1,lives:3,pattern:[],guessed:[],combo:0,pitchMult:1.0,hasUsedContinue:false,gemsEarned:0,isBossLevel:false,isGemRound:false,speedTimer:null,gravityTimer:null,chaosTimer:null,mirrorDecoy:null,wrongThisRound:0,perfectRounds:0,totalCorrect:0,totalWrong:0,startTime:Date.now()};},
start(mode='classic'){this.resetState(mode);UI.setModeLabel(mode);UI.initAccelerometer();this.startLevel();},
resumeWithContinue(){this.state.lives=3;this.state.hasUsedContinue=true;this.state.phase='idle';this.startLevel();},
getDiffMult(){const d=Storage.getDifficulty();return d==='easy'?1.4:d==='hard'?0.6:1;},
// Item 5: Updated level thresholds and XP formula
generateLevelConfig(level,mode){let size=3;if(level>7)size=4;if(level>15)size=5;if(level>27)size=6;if(level>44)size=7;// Infinite mode: grid keeps growing beyond normal caps
if(mode==='infinite'&&level>60)size=Math.min(10,size+Math.floor((level-60)/15)+1);const isBoss=(level%15===0)&&level>0&&mode!=='infinite';// Item 5: Slower XP formula
const activeCap=mode==='infinite'?Math.min(0.75,0.45+(level*0.003)):0.45;const active=isBoss?Math.floor(size*size*0.65):Math.min(Math.floor(2+level*0.5),Math.floor(size*size*activeCap));let memTime=Math.max(500,2000-level*60);if(mode==='darkness')memTime=1000;if(mode==='classic')memTime=Math.max(800,memTime);if(isBoss)memTime=1200;// Speed mode: MUCH faster flash
if(mode==='speed')memTime=Math.max(280,Math.min(900,900-level*38));memTime*=this.getDiffMult();let answerTime=Math.max(3000,(15000-level*400)*this.getDiffMult());// Item 5: Gem round detection
const isGemRound=(level%5===0)&&!isBoss&&level>5;return{size,active,memTime:Math.round(memTime),skin:Storage.getEquippedSkin(),isBoss,isGemRound,answerTime:Math.round(answerTime)};},
generatePattern(size,count){const all=[...Array(size*size).keys()];for(let i=all.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[all[i],all[j]]=[all[j],all[i]];}return all.slice(0,count);},
startLevel(){const{mode}=this.state;const config=this.generateLevelConfig(this.state.level,mode);this.state.pattern=this.generatePattern(config.size,config.active);this.state.guessed=[];this.state.pitchMult=1.0;this.state.isBossLevel=config.isBoss;this.state.isGemRound=config.isGemRound||false;clearInterval(this.state.speedTimer);clearInterval(this.state.gravityTimer);clearInterval(this.state.chaosTimer);clearInterval(this.timerInterval);
// Mirror: keep original as correct answer, store mirrored as decoy to show alongside
if(mode==='mirror'){const s=config.size;this.state.mirrorDecoy=this.state.pattern.map(i=>{const r=Math.floor(i/s),c=i%s;return r*s+(s-1-c);});}else{this.state.mirrorDecoy=null;}
UI.updateHUD(this.state.level,this.state.lives,Storage.getGems());UI.setMessage('prep');UI.renderGrid(config.size,config.skin,(id,el)=>this.onTileClick(id,el));UI.lockGrid(true);UI.updateTimerBar(100);
// Item 5: Gem round overlay
if(this.state.isGemRound){const gro=document.getElementById('gem-round-overlay');if(gro)gro.style.display='flex';}
if(mode==='chaos')this._startChaosMode(config.size,this.state.level);
if(mode==='confusion')this._startConfusionPrep(config.size,this.state.level);
if(mode==='storm')document.getElementById('grid-container').classList.add('storm-mode');
if(mode==='earthquake')document.getElementById('grid-container').classList.add('earthquake-mode');
document.body.classList.toggle('low-hp',this.state.lives===1);
if(config.isBoss){document.getElementById('boss-overlay').classList.remove('hidden');setTimeout(()=>{document.getElementById('boss-overlay').classList.add('hidden');this._showCountdown(config);},1800);}else this._showCountdown(config);},
_showCountdown(config){const ov=document.getElementById('countdown-overlay');if(!ov||this.state.level<=1){this._beginFlash(config);return;}ov.style.display='flex';ov.innerHTML='';const nums=['3','2','1','GO!'];let i=0;const next=()=>{if(i>=nums.length){ov.style.display='none';this._beginFlash(config);return;}ov.innerHTML=`<div class="countdown-number">${nums[i]}</div>`;Audio.countdown(i===3?0:1);vibrate(20);i++;setTimeout(next,600);};next();},
_beginFlash(config){
this.state.phase='prep';
const doRealFlash=()=>{
  // Mirror: show decoy (mirrored positions) briefly before the real flash
  if(this.state.mirrorDecoy&&this.state.mirrorDecoy.length){
    const allTiles=document.querySelectorAll('.tile');
    this.state.mirrorDecoy.forEach(idx=>{if(allTiles[idx]){allTiles[idx].style.background='rgba(180,0,255,0.55)';allTiles[idx].style.boxShadow='0 0 22px rgba(180,0,255,0.9)';}});
    setTimeout(()=>{
      this.state.mirrorDecoy.forEach(idx=>{if(allTiles[idx]){allTiles[idx].style.background='';allTiles[idx].style.boxShadow='';}});
      setTimeout(()=>UI.flashTiles(this.state.pattern,config.memTime,afterFlash),150);
    },Math.min(700,config.memTime*0.35));
  }else{
    UI.flashTiles(this.state.pattern,config.memTime,afterFlash);
  }
};
const afterFlash=()=>{
  const{mode}=this.state;
  // Darkness: intermittent random darkening instead of always-on
  if(mode==='darkness')this._startDarknessMode(this.state.level);
  this.state.phase='play';UI.setMessage('play');UI.lockGrid(false);this._startAnswerTimer(config.answerTime);
  if(mode==='earthquake')this._startEarthquake(config.size,this.state.level);
  if(mode==='speed')this._startSpeedMode(this.state.level);
  if(mode==='gravity')this._startGravityMode(config.size,this.state.level);
  if(mode==='cascade')this._startCascadeMode(config.size,this.state.level);
  if(mode==='invasion')this._startInvasionMode(config.size,this.state.level);
  if(mode==='storm')this._startStormMode(this.state.level);
  if(mode==='confusion')this._startConfusionMode(this.state.level);
};
doRealFlash();
},
_startAnswerTimer(duration){clearInterval(this.timerInterval);const start=Date.now();this.timerInterval=setInterval(()=>{if(this.state.phase!=='play'){clearInterval(this.timerInterval);return;}const elapsed=Date.now()-start;const pct=Math.max(0,100-(elapsed/duration)*100);UI.updateTimerBar(pct);if(pct<=20&&pct>15)Audio.timerWarn();if(pct<=0){clearInterval(this.timerInterval);this.handleLoss(false);}},100);},
// CHAOS MODE — escalating automatic shake, re-randomizes continuously
_startChaosMode(size,level){
const gc=document.getElementById('grid-container');gc.classList.add('chaos-mode');
const isWild=level>15,isMid=level>5;
const rxMax=isWild?50:isMid?24:14;
const rrMax=isWild?40:isMid?18:8;
const flashColors=['#FF2040','#FFD700','#00E5FF','#FF00FF'];
const rerandomize=()=>{
  document.querySelectorAll('.tile').forEach(tile=>{
    tile.style.setProperty('--rx',`${(Math.random()-0.5)*rxMax*2}px`);
    tile.style.setProperty('--ry',`${(Math.random()-0.5)*rxMax*2}px`);
    tile.style.setProperty('--rr',`${(Math.random()-0.5)*rrMax*2}deg`);
    tile.style.setProperty('--rs',isWild?`${0.8+Math.random()*0.4}`:'1');
    if(isWild&&Math.random()>0.6)tile.style.background=flashColors[Math.floor(Math.random()*flashColors.length)]+'33';
  });
};
rerandomize();
// Continuous re-randomization: tiles never stop moving
const reInterval=isWild?280:isMid?480:700;
this.state.chaosTimer=setInterval(()=>{
  if(this.state.phase==='idle'){clearInterval(this.state.chaosTimer);return;}
  rerandomize();
  if(isMid)vibrate(6);
},reInterval);
// Set animation speed based on level
if(isWild){document.querySelectorAll('.tile').forEach(t=>{t.style.animationDuration=`${0.12+Math.random()*0.15}s`;t.style.animationDelay=`${Math.random()*0.1}s`;});}
else if(isMid){document.querySelectorAll('.tile').forEach(t=>{t.style.animationDuration=`${0.22+Math.random()*0.22}s`;t.style.animationDelay=`${Math.random()*0.3}s`;});}
else{document.querySelectorAll('.tile').forEach(t=>{t.style.animationDuration=`${0.4+Math.random()*0.3}s`;t.style.animationDelay=`${Math.random()*0.5}s`;});}
},
// EARTHQUAKE — whole board shakes + tile position swap
_startEarthquake(size,level){
const gc=document.getElementById('grid-container');
const wrapper=gc?gc.parentElement:null;
let ticks=0;
const interval=level>=16?700:level>=6?1000:1400;
const swapCount=level>=16?3:level>=6?2:1;
const intensity=level>=16?14:level>=6?8:4;
this.state.speedTimer=setInterval(()=>{
  if(this.state.phase!=='play'){clearInterval(this.state.speedTimer);if(gc)gc.style.transform='';return;}
  ticks++;
  // Shake the whole grid container
  const sx=(Math.random()-0.5)*intensity*2;
  const sy=(Math.random()-0.5)*intensity;
  const sr=(Math.random()-0.5)*(level>=16?3:1.5);
  if(gc){gc.style.transition='transform 0.08s ease-out';gc.style.transform=`translate(${sx}px,${sy}px) rotate(${sr}deg)`;}
  setTimeout(()=>{if(gc)gc.style.transform='';},120+Math.random()*80);
  vibrate(level>=16?40:25);
  if(ticks%2===0){
    const tiles=document.querySelectorAll('.tile');
    const indices=[...tiles].map((_,i)=>i);
    for(let s=0;s<swapCount;s++){for(let i=indices.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[indices[i],indices[j]]=[indices[j],indices[i]];}}
    tiles.forEach((tile,i)=>tile.style.order=indices[i]);
  }
  if(level>=16&&ticks%3===0){document.body.style.boxShadow='inset 0 0 80px rgba(255,80,0,0.5)';setTimeout(()=>document.body.style.boxShadow='',180);}
},interval);
},
// Item 3: _startSpeedMode - enhanced at high levels
_startSpeedMode(level){let elapsed=0;const highLevel=level>=15;const interval=highLevel?400:1500;const fadeCount=highLevel?4:2;this.state.speedTimer=setInterval(()=>{if(this.state.phase!=='play'){clearInterval(this.state.speedTimer);return;}elapsed++;const tiles=[...document.querySelectorAll('.tile')].filter(t=>!t.classList.contains('guess-right')&&!t.classList.contains('guess-wrong')&&!t.classList.contains('locked'));if(tiles.length>1&&elapsed%2===0){const count=Math.min(fadeCount,Math.floor(tiles.length/2));for(let f=0;f<count;f++){const fi=Math.floor(Math.random()*tiles.length);const fadeDur=highLevel?500:1200;tiles[fi].style.opacity='0.15';// High level: some tiles blink rapidly
if(highLevel&&Math.random()>0.5){let blinks=0;const blink=setInterval(()=>{if(tiles[fi])tiles[fi].style.opacity=blinks%2===0?'0':'0.15';blinks++;if(blinks>6)clearInterval(blink);},80);}setTimeout(()=>{if(tiles[fi])tiles[fi].style.opacity='';},fadeDur);}vibrate(15);}},interval);},
// Item 3: _startGravityMode - enhanced at high levels
_startGravityMode(size,level){const fast=level>=16;const interval=fast?400:800;const fallSpeed=fast?6:2;this.state.gravityTimer=setInterval(()=>{if(this.state.phase!=='play'){clearInterval(this.state.gravityTimer);return;}document.querySelectorAll('.tile:not(.guess-right):not(.guess-wrong)').forEach(t=>{const y=parseFloat(t.dataset.offsetY||'0')+fallSpeed;t.dataset.offsetY=y;t.style.transform=`translateY(${y}px)`;if(y>50){// High level: some tiles bounce back up randomly
if(fast&&Math.random()>0.6){const bounceY=-20-Math.random()*20;t.dataset.offsetY=bounceY;t.style.transition='transform 0.2s cubic-bezier(0.1,0.8,0.2,1)';t.style.transform=`translateY(${bounceY}px)`;setTimeout(()=>{t.dataset.offsetY='0';t.style.transform='';t.style.transition='';},300);}else{t.dataset.offsetY='0';t.style.transform='';vibrate(10);}}});},interval);},
// Item 3: _startCascadeMode - enhanced at high levels
_startCascadeMode(size,level){let tick=0;const highLevel=level>=16;const interval=highLevel?300:600;const cascadeColors=['#FF204033','#00E5FF33','#FFD70033','#FF00FF33'];this.state.speedTimer=setInterval(()=>{if(this.state.phase!=='play'){clearInterval(this.state.speedTimer);return;}tick++;const tiles=document.querySelectorAll('.tile');tiles.forEach(t=>{const curY=parseFloat(t.dataset.cascadeY||'0')+(tick%3===0?3:1);// High level: random X drift
let curX=parseFloat(t.dataset.cascadeX||'0');if(highLevel)curX+=(Math.random()-0.5)*3;t.dataset.cascadeY=curY;t.dataset.cascadeX=curX;t.style.transform=`translate(${curX}px,${curY}px)`;if(curY>60){t.dataset.cascadeY='0';t.dataset.cascadeX='0';t.style.transform='';t.style.order=Math.floor(Math.random()*size*size);// High level: random color tint
if(highLevel)t.style.background=cascadeColors[Math.floor(Math.random()*cascadeColors.length)];}});if(tick%4===0)vibrate(15);},interval);},
// Item 3: _startInvasionMode - enhanced at high levels
_startInvasionMode(size,level){const highLevel=level>=16;const glowCount=highLevel?3:1;this.state.speedTimer=setInterval(()=>{if(this.state.phase!=='play'){clearInterval(this.state.speedTimer);return;}const tiles=document.querySelectorAll('.tile');const free=[...tiles].filter(t=>!t.classList.contains('guess-right')&&!t.classList.contains('guess-wrong')&&!t.classList.contains('active-flash'));if(free.length>2){for(let g=0;g<glowCount;g++){if(free.length<=g)break;const target=free[Math.floor(Math.random()*free.length)];// High level: some tiles have fake red "wrong" glow to confuse
const fakeWrong=highLevel&&Math.random()>0.5;if(fakeWrong){target.style.background='rgba(255,32,64,0.15)';target.style.boxShadow='0 0 15px rgba(255,32,64,0.4)';}else{target.style.background='rgba(var(--particle-color),0.15)';target.style.boxShadow='0 0 10px rgba(var(--particle-color),0.2)';}setTimeout(()=>{target.style.background='';target.style.boxShadow='';},800);}vibrate(10);}},highLevel?1000:2000);},
// STORM MODE: lightning flashes that temporarily blind the grid
_startStormMode(level){const highLevel=level>=16;const interval=highLevel?1200:2000;this.state.speedTimer=setInterval(()=>{if(this.state.phase!=='play'){clearInterval(this.state.speedTimer);return;}// Create lightning flash overlay
const gc=document.getElementById('grid-container');if(!gc)return;const flashCount=highLevel?3:1;for(let f=0;f<flashCount;f++){setTimeout(()=>{const bolt=document.createElement('div');bolt.className='storm-lightning';gc.appendChild(bolt);// Random position covering some tiles
const col=Math.floor(Math.random()*4);const row=Math.floor(Math.random()*4);bolt.style.cssText=`position:absolute;left:${col*25}%;top:${row*25}%;width:${25+Math.random()*50}%;height:${25+Math.random()*50}%;background:rgba(100,150,255,0.85);z-index:10;pointer-events:none;border-radius:4px;animation:stormFlash 0.4s ease-out forwards;`;setTimeout(()=>bolt.remove(),500);vibrate(20);},f*150);}// Screen flash
document.body.classList.remove('storm-screen-flash');void document.body.offsetWidth;document.body.classList.add('storm-screen-flash');setTimeout(()=>document.body.classList.remove('storm-screen-flash'),300);},interval);},

// DARKNESS — random moments of low-contrast grey darkness during play
_startDarknessMode(level){
const gc=document.getElementById('grid-container');
if(!gc)return;
// Create a persistent overlay element
const ov=document.createElement('div');
ov.id='darkness-overlay';
ov.style.cssText='position:absolute;inset:0;background:rgba(0,0,0,0);z-index:6;pointer-events:none;border-radius:inherit;transition:background 0.35s ease,filter 0.35s ease;filter:grayscale(0);';
gc.style.position='relative';
gc.appendChild(ov);
const baseMs=Math.max(1200,4500-level*120);
const darkDur=Math.min(1200,600+level*30);
let lastDark=Date.now();
this.state.speedTimer=setInterval(()=>{
  if(this.state.phase!=='play'){clearInterval(this.state.speedTimer);if(ov.parentNode)ov.remove();return;}
  // Random chance to trigger darkness
  if(Math.random()>0.55)return;
  const now=Date.now();
  if(now-lastDark<baseMs*0.5)return;// prevent too frequent
  lastDark=now;
  // Go dark + grey
  ov.style.background='rgba(0,0,0,0.82)';
  ov.style.filter='grayscale(1) brightness(0.25)';
  gc.classList.add('darkness-moment');
  vibrate(25);
  setTimeout(()=>{
    ov.style.background='rgba(0,0,0,0)';
    ov.style.filter='grayscale(0) brightness(1)';
    gc.classList.remove('darkness-moment');
  },darkDur);
},baseMs);
},

// CONFUSION PREP — during memorization, decoy tiles change color
_startConfusionPrep(size,level){
const colors=['#FF2040','#FFD700','#00E5FF','#FF00FF','#00FF88'];
const confInterval=Math.max(300,800-level*25);
this.state.chaosTimer=setInterval(()=>{
  if(this.state.phase!=='prep'){clearInterval(this.state.chaosTimer);this.state.chaosTimer=null;return;}
  const tiles=[...document.querySelectorAll('.tile')].filter(t=>!t.classList.contains('active-flash'));
  if(tiles.length<2)return;
  const count=Math.min(2,Math.ceil(tiles.length*0.15));
  for(let i=0;i<count;i++){
    const t=tiles[Math.floor(Math.random()*tiles.length)];
    const col=colors[Math.floor(Math.random()*colors.length)];
    t.style.background=col+'55';
    t.style.transform=`translate(${(Math.random()-0.5)*6}px,${(Math.random()-0.5)*6}px)`;
    setTimeout(()=>{if(t.style){t.style.background='';t.style.transform='';}},180+Math.random()*160);
  }
},confInterval);
},

// CONFUSION PLAY — during answer phase, tiles keep shifting color & position
_startConfusionMode(level){
const colors=['#FF2040','#FFD700','#00E5FF','#FF00FF','#00FF88','#FF8800'];
const interval=Math.max(280,900-level*30);
this.state.chaosTimer=setInterval(()=>{
  if(this.state.phase==='idle'){clearInterval(this.state.chaosTimer);return;}
  const tiles=[...document.querySelectorAll('.tile')].filter(t=>!t.classList.contains('guess-right')&&!t.classList.contains('guess-wrong'));
  if(tiles.length<2)return;
  const count=Math.min(4,Math.ceil(tiles.length*0.25));
  for(let i=0;i<count;i++){
    const t=tiles[Math.floor(Math.random()*tiles.length)];
    const col=colors[Math.floor(Math.random()*colors.length)];
    const ox=t.style.background;
    t.style.background=col+'44';
    t.style.transform=`translate(${(Math.random()-0.5)*10}px,${(Math.random()-0.5)*10}px) rotate(${(Math.random()-0.5)*4}deg)`;
    setTimeout(()=>{if(t.style){t.style.background=ox;t.style.transform='';}},160+Math.random()*180);
  }
},interval);
},

onTileClick(id,el){if(this.state.phase!=='play'||this.state.guessed.includes(id))return;// Item 5: Gem round restriction - no powerups during gem round (handled elsewhere)
this.state.guessed.push(id);if(this.state.pattern.includes(id)){this.state.totalCorrect++;Storage.updateStats('totalCorrect');Audio.pitchShiftedPop(this.state.pitchMult);this.state.pitchMult=Math.min(this.state.pitchMult*1.06,2.5);UI.markSuccess(el);// Item 5: Gem round - +5 gems per correct tile + floating number
if(this.state.isGemRound){Storage.addGems(5);const rect=el.getBoundingClientRect();const floater=document.createElement('div');floater.textContent='+5 \u{1F48E}';floater.style.cssText=`position:fixed;left:${rect.left+rect.width/2}px;top:${rect.top}px;color:#FFD700;font-family:'Orbitron',monospace;font-size:0.9rem;font-weight:bold;pointer-events:none;z-index:9999;text-shadow:0 0 8px #FFD700;transition:transform 0.8s ease-out,opacity 0.8s ease-out;`;document.body.appendChild(floater);requestAnimationFrame(()=>{floater.style.transform='translateY(-40px)';floater.style.opacity='0';});setTimeout(()=>floater.remove(),800);}if(this.state.guessed.filter(g=>this.state.pattern.includes(g)).length===this.state.pattern.length)this.handleWin();}else{this.state.totalWrong++;this.state.wrongThisRound++;Storage.updateStats('totalWrong');Audio.fail();UI.markFail(el);this.state.pitchMult=1.0;const correct=this.state.guessed.filter(g=>this.state.pattern.includes(g)).length;this.handleLoss(this.state.pattern.length-correct===1&&this.state.pattern.length>2);}},
handleWin(){this.state.phase='idle';UI.lockGrid(true);clearInterval(this.state.speedTimer);clearInterval(this.state.gravityTimer);clearInterval(this.state.chaosTimer);clearInterval(this.timerInterval);const _gc=document.getElementById('grid-container');if(_gc){const _do=document.getElementById('darkness-overlay');if(_do)_do.remove();_gc.style.transform='';}_gc&&(_gc.className='grid-container');// Item 5: Clear gem round overlay
if(this.state.isGemRound){const gro=document.getElementById('gem-round-overlay');if(gro)gro.style.display='none';}this.state.combo++;Storage.updateStats('bestCombo',this.state.combo);Storage.updateStats('totalLevels');if(this.state.combo>=3){UI.setFrenzyMode(true,this.state.combo);Storage.updateMissionProgress('combo_reach',this.state.combo);Storage.updateMissionProgress('combo3_count');}const isPerfect=this.state.wrongThisRound===0;if(isPerfect){this.state.perfectRounds++;Storage.updateStats('perfectRounds');Storage.updateMissionProgress('perfect');}this.state.wrongThisRound=0;const mm={classic:1,chaos:2,darkness:3,infinite:1,earthquake:3,speed:4,mirror:2,gravity:3,cascade:4,invasion:5,storm:4,confusion:3}[this.state.mode]||1;const bonus=Storage.getStreakBonus();const oldLevel=this.state.level;let reward=Math.floor(((this.state.level/2+1)*mm)*(1+bonus))+(this.state.isBossLevel?50:0);if(isPerfect){reward=Math.floor(reward*1.3);UI.showPerfectBonus();}// Item 5: Gem round reward multiplier x5 + extra celebration
if(this.state.isGemRound){reward=reward*5;UI.triggerBossWin();const toast=document.createElement('div');toast.className='perfect-bonus-toast';toast.textContent='\u{1F48E}\u{1F48E}\u{1F48E} GEM ROUND! x5 GEMAS! \u{1F48E}\u{1F48E}\u{1F48E}';toast.style.background='linear-gradient(135deg,#FFD700,#FF8800)';toast.style.color='#000';document.body.appendChild(toast);setTimeout(()=>toast.remove(),2500);}Storage.addGems(reward);this.state.gemsEarned+=reward;const s=Storage.incrementStreak();Storage.updateMissionProgress('levels');Storage.updateMissionProgress('reach',this.state.level);if(this.state.mode==='chaos')Storage.updateMissionProgress('chaos_wins');if(this.state.mode==='darkness')Storage.updateMissionProgress('darkness_wins');if(this.state.mode==='earthquake')Storage.updateMissionProgress('earthquake_wins');if(this.state.isBossLevel){Storage.updateStats('bossWins');Storage.updateMissionProgress('boss_wins');UI.triggerBossWin();Audio.bossWin();}else{UI.setMessage('good');Audio.success();UI.triggerWinShower();}this.state.level++;Storage.saveBestLevel(this.state.level);document.getElementById('hud-gems').textContent=Storage.getGems();Audio.levelUp();UI.checkRankUp(oldLevel,this.state.level);if([3,5,10,25].includes(s))UI.showStreakMilestone(s);setTimeout(()=>this.startLevel(),1000);},
handleLoss(wasNearMiss){this.state.phase='idle';UI.lockGrid(true);clearInterval(this.state.speedTimer);clearInterval(this.state.gravityTimer);clearInterval(this.state.chaosTimer);clearInterval(this.timerInterval);const _gcL=document.getElementById('grid-container');if(_gcL){const _doL=document.getElementById('darkness-overlay');if(_doL)_doL.remove();_gcL.style.transform='';}_gcL&&(_gcL.className='grid-container');// Clear gem round overlay on loss too
if(this.state.isGemRound){const gro=document.getElementById('gem-round-overlay');if(gro)gro.style.display='none';this.state.isGemRound=false;}this.state.combo=0;UI.setFrenzyMode(false,0);Storage.resetStreak();Storage.updateMissionProgress('nofail',-999);this.state.lives--;UI.updateHUD(this.state.level,this.state.lives,Storage.getGems());UI.setMessage('bad',wasNearMiss?'\u{1F624} CASI!':undefined);if(wasNearMiss)Audio.sigh();else Audio.fail();const missed=this.state.pattern.filter(id=>!this.state.guessed.includes(id));const tiles=document.querySelectorAll('.tile');missed.forEach(id=>{if(tiles[id]){tiles[id].style.background='var(--tile-active)';tiles[id].style.boxShadow='0 0 20px var(--tile-glow)';setTimeout(()=>{if(tiles[id]){tiles[id].style.background='';tiles[id].style.boxShadow='';}},1200);}});if(this.state.lives<=0){Storage.updateStats('totalGames');Storage.saveScore(Storage.getUsername(),this.state.level,this.state.mode);const elapsed=Math.round((Date.now()-this.state.startTime)/1000);setTimeout(()=>UI.showGameOver(this.state.level,this.state.hasUsedContinue,this.state.gemsEarned,{time:elapsed,combo:this.state.combo,perfectRounds:this.state.perfectRounds,accuracy:this.state.totalCorrect+this.state.totalWrong>0?Math.round((this.state.totalCorrect/(this.state.totalCorrect+this.state.totalWrong))*100):0}),1400);}else setTimeout(()=>{this.state.guessed=[];this.state.wrongThisRound=0;this.startLevel();},wasNearMiss?2000:1400);},
// Item 4: Enhanced usePowerup with visual overlays and freeze
usePowerup(type){// Item 5: No powerups during gem rounds
if(this.state.isGemRound)return;if(!Storage.usePowerup(type))return;UI.updatePowerupCounts();Audio.purchase();vibrate(30);if(type==='time'){// Item 4: Visual clock overlay + +3 seconds
document.body.classList.add('power-time-active');const overlay=document.createElement('div');overlay.id='power-time-overlay';overlay.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);font-size:4rem;z-index:9999;animation:powerTimePulse 2s ease-out forwards;pointer-events:none;';overlay.textContent='\u23F0';document.body.appendChild(overlay);setTimeout(()=>{document.body.classList.remove('power-time-active');overlay.remove();},2000);// Extend timer by ~3 seconds and re-flash pattern
const timerFill=document.getElementById('timer-fill');if(timerFill){const curPct=parseFloat(timerFill.style.width||'100');timerFill.style.width=Math.min(100,curPct+20)+'%';}UI.flashTiles(this.state.pattern,2000,()=>{});}else if(type==='ghost'&&this.state.phase==='play'){// Item 4: ghost overlay + body class
document.body.classList.add('power-ghost-active');const overlay=document.createElement('div');overlay.style.cssText='position:fixed;inset:0;background:rgba(0,229,255,0.08);z-index:998;pointer-events:none;animation:ghostFade 1.4s ease-out forwards;';document.body.appendChild(overlay);setTimeout(()=>{document.body.classList.remove('power-ghost-active');overlay.remove();},1400);UI.lockGrid(true);UI.flashTiles(this.state.pattern,1200,()=>UI.lockGrid(false));}else if(type==='lens'&&this.state.phase==='play'){// Item 4: lens overlay + body class
document.body.classList.add('power-lens-active');setTimeout(()=>document.body.classList.remove('power-lens-active'),1200);const tiles=document.querySelectorAll('.tile');this.state.pattern.forEach(id=>{if(!this.state.guessed.includes(id)&&tiles[id]){tiles[id].style.opacity='0.4';tiles[id].style.boxShadow='0 0 15px var(--tile-glow)';setTimeout(()=>{if(tiles[id]){tiles[id].style.opacity='';tiles[id].style.boxShadow='';}},1200);}});}else if(type==='freeze'&&this.state.phase==='play'){// Item 4: freeze - pause answer timer for 3 seconds
document.body.classList.add('power-freeze-active');clearInterval(this.timerInterval);const timerFill=document.getElementById('timer-fill');if(timerFill)timerFill.style.boxShadow='0 0 12px #00E5FF';const overlay=document.createElement('div');overlay.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);font-size:3.5rem;z-index:9999;pointer-events:none;animation:freezePulse 3s ease-out forwards;';overlay.textContent='\u2744\uFE0F';document.body.appendChild(overlay);setTimeout(()=>{document.body.classList.remove('power-freeze-active');if(timerFill)timerFill.style.boxShadow='';overlay.remove();// Resume timer from current position
const currentPct=parseFloat(timerFill?timerFill.style.width||'100':'100');const remainingMs=(currentPct/100)*15000;this._startAnswerTimer(remainingMs);},3000);}}
};
const TwoPlayer={
state:null,
start(p1,p2,rounds){this.state={p1:p1||'P1',p2:p2||'P2',rounds:parseInt(rounds)||5,currentRound:1,currentPlayer:1,scores:{1:0,2:0},phase:'playing'};UI.showScreen('screen-game');this._playRound();},
_playRound(){if(this.state.currentRound>this.state.rounds){this._showResults();return;}const pName=this.state.currentPlayer===1?this.state.p1:this.state.p2;document.getElementById('player-name-hud').textContent=pName;document.getElementById('player-name-hud').style.color=this.state.currentPlayer===1?'var(--neon-cyan)':'var(--neon-magenta)';document.getElementById('current-mode-label').textContent=`R${this.state.currentRound}/${this.state.rounds}`;const size=3+Math.floor(this.state.currentRound/2);const active=Math.min(Math.floor(2+this.state.currentRound*0.8),Math.floor(size*size*0.5));const pattern=Game.generatePattern(size,active);UI.updateHUD(this.state.currentRound,3,0);UI.setMessage('prep',`TURNO DE ${pName}!`);UI.renderGrid(size,Storage.getEquippedSkin(),(id,el)=>this._onTileClick(id,el,pattern));UI.lockGrid(true);const memTime=Math.max(800,2000-this.state.currentRound*80);setTimeout(()=>{UI.flashTiles(pattern,memTime,()=>{this.state.phase='play';this.state._pattern=pattern;this.state._guessed=[];UI.setMessage('play');UI.lockGrid(false);});},500);},
_onTileClick(id,el,pattern){if(this.state.phase!=='play'||this.state._guessed.includes(id))return;this.state._guessed.push(id);if(pattern.includes(id)){Audio.pitchShiftedPop(1);UI.markSuccess(el);if(this.state._guessed.filter(g=>pattern.includes(g)).length===pattern.length){this.state.scores[this.state.currentPlayer]++;Audio.success();vibrate(30);this._nextTurn();}}else{Audio.fail();UI.markFail(el);this._nextTurn();}},
_nextTurn(){this.state.phase='idle';UI.lockGrid(true);setTimeout(()=>{if(this.state.currentPlayer===1){this.state.currentPlayer=2;}else{this.state.currentPlayer=1;this.state.currentRound++;}this._playRound();},1200);},
_showResults(){const s=this.state;const winner=s.scores[1]>s.scores[2]?s.p1:s.scores[2]>s.scores[1]?s.p2:'EMPATE';const title=document.getElementById('2p-winner-title');const content=document.getElementById('2p-results-content');if(title)title.textContent=winner==='EMPATE'?'\u{1F91D} EMPATE!':'\u{1F451} '+winner+' GANA!';if(content)content.innerHTML=`<div style="display:flex;justify-content:space-around;padding:1rem 0;"><div style="text-align:center;"><div style="color:var(--neon-cyan);font-family:'Orbitron',monospace;font-size:0.8rem;">${s.p1}</div><div style="font-family:'Orbitron',monospace;font-size:2rem;color:white;">${s.scores[1]}</div></div><div style="color:rgba(255,255,255,0.2);font-size:1.5rem;align-self:center;">VS</div><div style="text-align:center;"><div style="color:var(--neon-magenta);font-family:'Orbitron',monospace;font-size:0.8rem;">${s.p2}</div><div style="font-family:'Orbitron',monospace;font-size:2rem;color:white;">${s.scores[2]}</div></div></div>`;Audio.bossWin();UI.showScreen('screen-2p-result');}
};

// ====== 40 THEMES — Lumatrix Beast v4.0 ======
const THEMES_DATA=[
// common
{id:'skin-default',name:'NORMAL',emoji:'\u2B1C',desc:'Luz Magenta \u2192 Azul. Lluvia lenta de colores MrBeast.',price:0,theme:'',skinClass:'skin-default',rarity:'common'},
{id:'skin-electric',name:'ELECTRIC',emoji:'\u26A1',desc:'Luz Azul Oscuro \u2192 Verde Glow. Rayos aleatorios.',price:0,theme:'',skinClass:'skin-electric',rarity:'common'},
{id:'skin-neon',name:'NEON',emoji:'\u{1F308}',desc:'Luz Azul Ne\u00f3n \u2192 Amarillo Ne\u00f3n. Lluvia glow.',price:0,theme:'theme-neon',skinClass:'skin-neon',rarity:'common'},
{id:'skin-ocean',name:'OCEAN',emoji:'\u{1F30A}',desc:'Luz Azul Mar \u2192 Arena. Olas rompiendo.',price:50,theme:'theme-ocean',skinClass:'skin-ocean',rarity:'common'},
{id:'skin-toxic',name:'TOXIC',emoji:'\u2623\uFE0F',desc:'Luz Amarillo \u2192 Verde T\u00f3xico. Burbujas de slime.',price:50,theme:'theme-toxic',skinClass:'skin-toxic',rarity:'common'},
{id:'skin-sunset',name:'SUNSET',emoji:'\u{1F304}',desc:'Luz Naranja \u2192 Violeta. Atardecer vaporwave.',price:80,theme:'theme-sunset',skinClass:'skin-sunset',rarity:'common'},
{id:'skin-storm',name:'STORM',emoji:'\u{1F329}\uFE0F',desc:'Luz Gris \u2192 Blanco Flash. Lluvia densa y rayos.',price:100,theme:'theme-storm',skinClass:'skin-storm',rarity:'common'},
{id:'skin-mint',name:'MINT',emoji:'\u{1F343}',desc:'Luz Verde Menta \u2192 Cian. Brisa suave y refrescante.',price:80,theme:'theme-mint',skinClass:'skin-mint',rarity:'common'},
{id:'skin-coral',name:'CORAL',emoji:'\u{1FAB8}',desc:'Luz Coral \u2192 Rosa. Arrecife tropical brillante.',price:100,theme:'theme-coral',skinClass:'skin-coral',rarity:'common'},
{id:'skin-steel',name:'STEEL',emoji:'\u{1F529}',desc:'Luz Plata \u2192 Azul Met\u00e1lico. Frialdad industrial.',price:120,theme:'theme-steel',skinClass:'skin-steel',rarity:'common'},
// rare
{id:'skin-ice',name:'ICE',emoji:'\u2744\uFE0F',desc:'Luz Cyan \u2192 Blanco. Escarcha y copos de nieve.',price:500,theme:'theme-ice',skinClass:'skin-ice',rarity:'rare'},
{id:'skin-lava',name:'LAVA',emoji:'\u{1F525}',desc:'Luz Rojo Oscuro \u2192 Naranja Fuego. Magma fluyendo.',price:550,theme:'theme-lava',skinClass:'skin-lava',rarity:'rare'},
{id:'skin-gold',name:'GOLD',emoji:'\u2728',desc:'Luz Dorado \u2192 Brillo Blanco. Monedas y lingotes.',price:600,theme:'theme-gold',skinClass:'skin-gold',rarity:'rare'},
{id:'skin-sakura',name:'SAKURA',emoji:'\u{1F338}',desc:'Luz Rosa Pastel \u2192 Blanco. P\u00e9talos de cerezo.',price:650,theme:'theme-sakura',skinClass:'skin-sakura',rarity:'rare'},
{id:'skin-candy',name:'CANDY',emoji:'\u{1F36D}',desc:'Luz Rosa Chicle \u2192 Turquesa. Confeti y dulces.',price:700,theme:'theme-candy',skinClass:'skin-candy',rarity:'rare'},
{id:'skin-jade',name:'JADE',emoji:'\u{1F7E2}',desc:'Luz Verde Esmeralda \u2192 Blanco. Piedra preciosa.',price:750,theme:'theme-jade',skinClass:'skin-jade',rarity:'rare'},
{id:'skin-thunder',name:'THUNDER',emoji:'\u26C8\uFE0F',desc:'Luz Amarillo \u2192 Blanco. Rel\u00e1mpago puro.',price:800,theme:'theme-thunder',skinClass:'skin-thunder',rarity:'rare'},
{id:'skin-ruby',name:'RUBY',emoji:'\u2666\uFE0F',desc:'Luz Rub\u00ed \u2192 Blanco. Gema roja encendida.',price:850,theme:'theme-ruby',skinClass:'skin-ruby',rarity:'rare'},
{id:'skin-frost',name:'FROST',emoji:'\u{1F9CA}',desc:'Luz Azul Hielo \u2192 Blanco. Escarcha brillante.',price:900,theme:'theme-frost',skinClass:'skin-frost',rarity:'rare'},
{id:'skin-dusk',name:'DUSK',emoji:'\u{1F306}',desc:'Luz Rosa \u2192 Violeta. Crep\u00fasculo m\u00e1gico.',price:950,theme:'theme-dusk',skinClass:'skin-dusk',rarity:'rare',minRank:10},
// epic
{id:'skin-crystal',name:'CRYSTAL',emoji:'\u{1F48E}',desc:'Luz Diamante \u2192 Arco\u00edris. Cristales rotando.',price:1500,theme:'',skinClass:'skin-crystal',rarity:'epic',minRank:15},
{id:'skin-galaxy',name:'GALAXY',emoji:'\u{1F30C}',desc:'Luz P\u00farpura \u2192 Estelar. Nebulosas y estrellas fugaces.',price:1600,theme:'theme-galaxy',skinClass:'skin-galaxy',rarity:'epic',minRank:15},
{id:'skin-ember',name:'EMBER',emoji:'\u{1FAA8}',desc:'Luz Naranja \u2192 Rojo. Brasas volando en el viento.',price:1800,theme:'theme-ember',skinClass:'skin-ember',rarity:'epic'},
{id:'skin-aurora',name:'AURORA',emoji:'\u{1F30C}',desc:'Luz Verde Norte \u2192 Violeta. Ondas boreales.',price:2000,theme:'theme-aurora',skinClass:'skin-aurora',rarity:'epic',minRank:20},
{id:'skin-phantom',name:'PHANTOM',emoji:'\u{1F47B}',desc:'Luz Negro \u2192 Morado. Humo espectral sigue el dedo.',price:2200,theme:'theme-phantom',skinClass:'skin-phantom',rarity:'epic'},
{id:'skin-jungle',name:'JUNGLE',emoji:'\u{1F33F}',desc:'Luz Verde Selva \u2192 Amarillo. Vegetaci\u00f3n exuberante.',price:2500,theme:'theme-jungle',skinClass:'skin-jungle',rarity:'epic',minRank:20},
{id:'skin-royal',name:'ROYAL',emoji:'\u{1F451}',desc:'Luz P\u00farpura Real \u2192 Dorado. Realeza absoluta.',price:2800,theme:'theme-royal',skinClass:'skin-royal',rarity:'epic',minRank:25},
{id:'skin-blood',name:'BLOOD',emoji:'\u{1FA78}',desc:'Luz Rojo Sangre \u2192 Blanco. Intensidad m\u00e1xima.',price:3000,theme:'theme-blood',skinClass:'skin-blood',rarity:'epic',minRank:30},
{id:'skin-cyber',name:'CYBER SOLAR',emoji:'\u{1F916}',desc:'Luz Amarillo Sol \u2192 Negro. Sol digital con glitches.',price:3000,theme:'theme-cyber',skinClass:'skin-cyber',rarity:'epic'},
{id:'skin-solar',name:'SOLAR',emoji:'\u2600\uFE0F',desc:'Luz Solar \u2192 Negro Espacio. Energ\u00eda estelar.',price:3200,theme:'theme-solar',skinClass:'skin-solar',rarity:'epic',minRank:30},
// legendary
{id:'skin-matrix',name:'MATRIX',emoji:'\u{1F4BB}',desc:'Luz Verde C\u00f3digo \u2192 Verde Lima. Lluvia de c\u00f3digo.',price:5000,theme:'theme-matrix',skinClass:'skin-matrix',rarity:'legendary',minRank:40},
{id:'skin-inferno',name:'INFERNO',emoji:'\u{1F525}',desc:'Luz Rojo \u2192 Naranja Oscuro. Fuego infernal total.',price:6000,theme:'theme-inferno',skinClass:'skin-inferno',rarity:'legendary',minRank:40},
{id:'skin-nebula',name:'NEBULA',emoji:'\u{1F320}',desc:'Luz Cosmos \u2192 Estelar. Nebulosa cosm\u00edca expansiva.',price:7000,theme:'theme-nebula',skinClass:'skin-nebula',rarity:'legendary'},
{id:'skin-arctic',name:'ARCTIC',emoji:'\u2744\uFE0F',desc:'Luz Azul Glaciar \u2192 Turquesa. Tormenta de nieve.',price:8000,theme:'theme-arctic',skinClass:'skin-arctic',rarity:'legendary',minRank:50},
{id:'skin-void',name:'VOID',emoji:'\u{1F573}\uFE0F',desc:'Luz Gris Oscuro \u2192 Blanco Singular. Agujero negro.',price:9000,theme:'theme-void',skinClass:'skin-void',rarity:'legendary',minRank:50},
{id:'skin-magma',name:'MAGMA',emoji:'\u{1F30B}',desc:'Luz Naranja \u2192 Rojo Sangre. Grietas en el suelo.',price:10000,theme:'theme-magma',skinClass:'skin-magma',rarity:'legendary',minRank:50},
// mythic
{id:'skin-phoenix',name:'PHOENIX',emoji:'\u{1F985}',desc:'Luz Naranja Fuego \u2192 Oro. Plumas de fuego y cenizas.',price:15000,theme:'theme-phoenix',skinClass:'skin-phoenix',rarity:'mythic',minRank:65},
{id:'skin-shadow',name:'SHADOW',emoji:'\u{1F311}',desc:'Luz Gris Ceniza \u2192 Negro Absoluto. Sombras vivas.',price:20000,theme:'theme-shadow',skinClass:'skin-shadow',rarity:'mythic',minRank:65},
{id:'skin-prism',name:'PRISM',emoji:'\u{1F52E}',desc:'Luz RGB Cambiante \u2192 Blanco. Fondo explosivo de color.',price:35000,theme:'theme-prism',skinClass:'skin-prism',rarity:'mythic',minRank:75},
{id:'skin-beast',name:'BEAST',emoji:'\u{1F479}',desc:'Luz Magenta Ultra Glow \u2192 Cyan El\u00e9ctrico. EL M\u00c1XIMO.',price:50000,theme:'theme-beast',skinClass:'skin-beast',rarity:'mythic',minRank:75}
];

// ====== THEME CONFIG SYSTEM v4.0 ======
// hint_color: tile color during memorization phase
// select_color: tile color when player picks correctly
// bg_effect: background animation class
// glow: intensity multiplier (1=normal, 3=max)
// warp: particle warp colors [r,g,b][]
const THEME_CONFIGS={
  'skin-default':  {hint:'#FF00E5',select:'#0046FF',bg:'bg-rain',   glow:1,   warp:[[255,0,229],[0,70,255],[255,255,0],[0,229,255]]},
  'skin-electric': {hint:'#1a1aff',select:'#00ff88',bg:'bg-lightning',glow:1.2, warp:[[0,200,255],[100,100,255],[0,255,136],[255,255,0]]},
  'skin-neon':     {hint:'#0099ff',select:'#ffff00',bg:'bg-rain-neon',glow:1.3, warp:[[0,153,255],[255,255,0],[255,0,255],[0,255,255]]},
  'skin-ocean':    {hint:'#0088cc',select:'#c8a000',bg:'bg-ocean',  glow:1,   warp:[[0,136,204],[0,200,255],[0,80,150],[0,240,255]]},
  'skin-toxic':    {hint:'#bbbb00',select:'#00ff44',bg:'bg-bubbles',glow:1.1, warp:[[187,187,0],[0,255,68],[0,180,0],[200,255,0]]},
  'skin-sunset':   {hint:'#ff6600',select:'#9900cc',bg:'bg-sunset', glow:1,   warp:[[255,102,0],[255,0,102],[200,0,180],[255,200,0]]},
  'skin-storm':    {hint:'#8888aa',select:'#ffffff',bg:'bg-storm',  glow:1.2, warp:[[119,136,255],[200,200,255],[100,100,180],[255,255,255]]},
  'skin-mint':     {hint:'#44ffaa',select:'#00eeee',bg:'',          glow:1,   warp:[[68,255,170],[0,220,220],[0,180,120],[100,255,200]]},
  'skin-coral':    {hint:'#ff7744',select:'#ffee00',bg:'',          glow:1,   warp:[[255,119,68],[255,200,0],[200,80,40],[255,160,80]]},
  'skin-steel':    {hint:'#8899aa',select:'#ccddee',bg:'',          glow:1,   warp:[[136,153,170],[180,200,220],[80,100,120],[200,220,240]]},
  // rare
  'skin-ice':      {hint:'#00ffff',select:'#ffffff',bg:'bg-snow',   glow:1.3, warp:[[0,255,255],[200,240,255],[0,180,220],[170,238,255]]},
  'skin-lava':     {hint:'#990000',select:'#ff6600',bg:'bg-fire',   glow:1.4, warp:[[255,100,0],[255,50,0],[200,0,0],[255,200,0]]},
  'skin-gold':     {hint:'#cc8800',select:'#ffffaa',bg:'bg-gold',   glow:1.4, warp:[[255,200,0],[255,240,100],[200,150,0],[255,255,200]]},
  'skin-sakura':   {hint:'#ffaacc',select:'#ffffff',bg:'bg-sakura', glow:1.2, warp:[[255,170,204],[255,200,220],[200,100,150],[255,220,240]]},
  'skin-candy':    {hint:'#ff55aa',select:'#00ddcc',bg:'bg-confetti',glow:1.3, warp:[[255,85,170],[0,221,204],[255,100,200],[100,255,240]]},
  'skin-jade':     {hint:'#00aa55',select:'#ffffff',bg:'',          glow:1.2, warp:[[0,170,85],[0,220,100],[0,120,60],[100,255,150]]},
  'skin-thunder':  {hint:'#ffff00',select:'#ffffff',bg:'bg-lightning',glow:1.3,warp:[[255,255,0],[255,255,200],[200,200,0],[255,255,100]]},
  'skin-ruby':     {hint:'#ff2244',select:'#ffffff',bg:'',          glow:1.2, warp:[[255,34,68],[255,0,50],[180,0,30],[255,120,120]]},
  'skin-frost':    {hint:'#88ccff',select:'#ffffff',bg:'bg-snow',   glow:1.2, warp:[[136,204,255],[200,230,255],[80,160,220],[220,240,255]]},
  'skin-dusk':     {hint:'#cc44aa',select:'#ffcc00',bg:'',          glow:1.1, warp:[[204,68,170],[180,0,150],[255,100,200],[255,200,100]]},
  // epic
  'skin-crystal':  {hint:'#aaddff',select:'#ff88ff',bg:'bg-crystal',glow:1.6, warp:[[255,0,0],[0,255,136],[0,204,255],[170,0,255]]},
  'skin-galaxy':   {hint:'#8800ff',select:'#ffdd88',bg:'bg-nebula', glow:1.6, warp:[[170,68,255],[255,0,200],[0,100,255],[255,200,100]]},
  'skin-ember':    {hint:'#ff4400',select:'#ffaa00',bg:'bg-fire',   glow:1.5, warp:[[255,68,0],[255,140,0],[200,30,0],[255,200,50]]},
  'skin-aurora':   {hint:'#00ff88',select:'#cc44ff',bg:'bg-aurora', glow:1.6, warp:[[0,255,136],[140,0,255],[0,200,255],[100,255,200]]},
  'skin-phantom':  {hint:'#220022',select:'#9900ff',bg:'bg-phantom',glow:1.5, warp:[[100,0,180],[50,0,80],[180,0,255],[30,0,50]]},
  'skin-jungle':   {hint:'#22cc44',select:'#ffee00',bg:'',          glow:1.3, warp:[[34,204,68],[255,238,0],[0,150,30],[150,255,50]]},
  'skin-royal':    {hint:'#8844ff',select:'#ffcc00',bg:'',          glow:1.4, warp:[[136,68,255],[255,204,0],[80,0,200],[200,150,255]]},
  'skin-blood':    {hint:'#ff0033',select:'#ffffff',bg:'bg-fire',   glow:1.5, warp:[[255,0,51],[200,0,0],[255,50,50],[255,200,200]]},
  'skin-cyber':    {hint:'#ffcc00',select:'#000000',bg:'bg-cyber',  glow:1.5, warp:[[255,204,0],[0,204,255],[255,100,0],[0,255,200]]},
  'skin-solar':    {hint:'#ffbb00',select:'#ff4400',bg:'bg-solar',  glow:1.5, warp:[[255,187,0],[255,100,0],[255,255,0],[200,80,0]]},
  // legendary
  'skin-matrix':   {hint:'#00cc22',select:'#88ff00',bg:'bg-matrix', glow:2,   warp:[[0,255,65],[0,180,0],[100,255,0],[0,100,0]]},
  'skin-inferno':  {hint:'#ff2200',select:'#ffaa00',bg:'bg-fire',   glow:2,   warp:[[255,34,0],[255,140,0],[180,0,0],[255,80,0]]},
  'skin-nebula':   {hint:'#bb44ff',select:'#00ffee',bg:'bg-nebula', glow:1.8, warp:[[187,68,255],[0,255,238],[100,0,200],[255,100,255]]},
  'skin-arctic':   {hint:'#4488ff',select:'#00ffee',bg:'bg-snow',   glow:1.8, warp:[[68,136,255],[0,255,238],[150,200,255],[0,200,255]]},
  'skin-void':     {hint:'#334444',select:'#ffffff',bg:'bg-void',   glow:1.8, warp:[[40,0,80],[20,0,40],[80,0,150],[10,0,20]]},
  'skin-magma':    {hint:'#ff6600',select:'#cc0000',bg:'bg-fire',   glow:2,   warp:[[255,102,0],[200,0,0],[255,50,0],[150,30,0]]},
  // mythic
  'skin-phoenix':  {hint:'#ff6600',select:'#ffcc00',bg:'bg-fire',   glow:2.5, warp:[[255,102,0],[255,220,0],[200,50,0],[255,180,0]]},
  'skin-shadow':   {hint:'#555566',select:'#000000',bg:'bg-shadow', glow:1.5, warp:[[80,80,100],[40,40,60],[120,120,150],[20,20,30]]},
  'skin-prism':    {hint:'#ff0000',select:'#ffffff',bg:'bg-prism',  glow:3,   warp:[[255,0,0],[0,255,136],[0,204,255],[170,0,255]]},
  'skin-beast':    {hint:'#FF00E5',select:'#00ffff',bg:'bg-beast',  glow:3,   warp:[[255,0,229],[0,255,255],[255,200,0],[0,200,255]]},
};

const CHESTS_DATA=[
  {id:'chest-common',emoji:'\u{1F4E6}',price:50,rarity:'common'},
  {id:'chest-rare',emoji:'\u{1F7E3}',price:200,rarity:'rare'},
  {id:'chest-legendary',emoji:'\u{1F7E0}',price:750,rarity:'legendary'},
  {id:'chest-epic',emoji:'\u{1F7E3}',price:500,rarity:'epic'},
  {id:'chest-legendary-plus',emoji:'\u{1F31F}',price:1500,rarity:'legendary-plus'},
  {id:'chest-mythic',emoji:'\u{1F52E}',price:5000,rarity:'mythic'}
];

const POWERUP_STORE_DATA=[
  {id:'pu-time',nameKey:'\u23F1\uFE0F TIME',desc:'Muestra patron extra.',price:30,puType:'time'},
  {id:'pu-ghost',nameKey:'\u{1F47B} GHOST',desc:'Replay 1 segundo.',price:50,puType:'ghost'},
  {id:'pu-lens',nameKey:'\u{1F50D} LENS',desc:'Resalta correctos.',price:40,puType:'lens'},
  {id:'pu-freeze',nameKey:'\u2744\uFE0F FREEZE',desc:'Congela el tiempo 3s.',price:60,puType:'freeze'}
];

// ====== SECRET CODES ======
const SECRET_CODES={
// === ADMIN SUPREMO ===
'adrek123':()=>{localStorage.setItem('lmx_gems','999999');THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));['time','ghost','lens','freeze'].forEach(t=>{for(let i=0;i<99;i++)Storage.addPowerup(t);});return'\u{1F451} ADMIN ADREK: \u221E GEMAS + TODO DESBLOQUEADO + 297 POWER-UPS';},
'comentarios123':()=>{renderComments();UI.showScreen('screen-comments');return '\uD83D\uDCAC PANEL DE RECOMENDACIONES';},
// Legacy
'111':()=>{Storage.addGems(1000);return'+1000 \u{1F48E}';},'beast':()=>{THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));return'ALL SKINS!';},'lumatrix 2026':()=>{Storage.unlockSkin('skin-beast');Storage.addGems(500);return'+500 \u{1F48E}+BEAST';},'neo':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'memory patrick':()=>{Storage.unlockSkin('skin-galaxy');return'GALAXY!';},
// Reward codes
'lumatrix':()=>{Storage.addGems(100);return'+100 \u{1F48E}';},'beastmode':()=>{Storage.addGems(150);return'+150 \u{1F48E}';},'memoryking':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'neonpower':()=>{Storage.addGems(120);return'+120 \u{1F48E}';},'levelup':()=>{Storage.addGems(80);return'+80 \u{1F48E}';},'brainmaster':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'flashmind':()=>{Storage.addGems(130);return'+130 \u{1F48E}';},'speedbrain':()=>{Storage.addGems(110);return'+110 \u{1F48E}';},'ultramind':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'megamemory':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'neonbrain':()=>{Storage.addGems(150);return'+150 \u{1F48E}';},'gamerlevel':()=>{Storage.addGems(100);return'+100 \u{1F48E}';},'memorypro':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'gemhunter':()=>{Storage.addGems(350);return'+350 \u{1F48E}';},'lightspeed':()=>{Storage.addGems(120);return'+120 \u{1F48E}';},'ultrachallenge':()=>{Storage.addGems(200);Storage.addPowerup('time');return'+200 \u{1F48E}+TIME';},'mindmaster':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'superpattern':()=>{Storage.addGems(160);return'+160 \u{1F48E}';},'colormaster':()=>{Storage.addGems(140);return'+140 \u{1F48E}';},'matrixplayer':()=>{Storage.addGems(170);return'+170 \u{1F48E}';},'flashplayer':()=>{Storage.addGems(130);return'+130 \u{1F48E}';},'gamingpower':()=>{Storage.addGems(200);Storage.addPowerup('ghost');return'+200 \u{1F48E}+GHOST';},'brainstorm':()=>{Storage.addGems(220);return'+220 \u{1F48E}';},'ultimateplayer':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'glowpattern':()=>{Storage.addGems(110);return'+110 \u{1F48E}';},'lumagame':()=>{Storage.addGems(150);return'+150 \u{1F48E}';},'mindpower':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'speedmaster':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'quickbrain':()=>{Storage.addGems(90);return'+90 \u{1F48E}';},'megapattern':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'hypermemory':()=>{Storage.addGems(280);return'+280 \u{1F48E}';},'beastplayer':()=>{Storage.addGems(200);Storage.addPowerup('lens');return'+200 \u{1F48E}+LENS';},'patternking':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'matrixmaster':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'lumapower':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'colorgenius':()=>{Storage.addGems(220);return'+220 \u{1F48E}';},'patterngenius':()=>{Storage.addGems(260);return'+260 \u{1F48E}';},'ultraskill':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'skillmaster':()=>{Storage.addGems(230);return'+230 \u{1F48E}';},'neongame':()=>{Storage.addGems(150);Storage.unlockSkin('skin-electric');return'+150 \u{1F48E}+ELECTRIC';},'brainlegend':()=>{Storage.addGems(400);return'+400 \u{1F48E}';},'ultimatemind':()=>{Storage.addGems(350);return'+350 \u{1F48E}';},'lightmaster':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'patternlegend':()=>{Storage.addGems(500);return'+500 \u{1F48E}';},'megaskill':()=>{Storage.addGems(280);return'+280 \u{1F48E}';},'brainbeast':()=>{Storage.addGems(300);Storage.addPowerup('time');Storage.addPowerup('ghost');return'+300 \u{1F48E}+2PU';},'flashlegend':()=>{Storage.addGems(400);return'+400 \u{1F48E}';},'neonlegend':()=>{Storage.addGems(350);Storage.unlockSkin('skin-crystal');return'+350 \u{1F48E}+CRYSTAL';},'lumabeast':()=>{Storage.addGems(500);Storage.addPowerup('time');Storage.addPowerup('ghost');Storage.addPowerup('lens');return'+500 \u{1F48E}+3PU';},'gempower':()=>{Storage.addGems(600);return'+600 \u{1F48E}';},
// New user codes
'secretarchitect':()=>{Storage.addGems(2000);Storage.unlockSkin('skin-royal');return'+2000 \u{1F48E}+ROYAL';},'ultradev':()=>{Storage.addGems(3000);return'+3000 \u{1F48E}';},'patternoverlord':()=>{Storage.addGems(5000);Storage.unlockSkin('skin-prism');return'+5000 \u{1F48E}+PRISM';},'matrixcontrol':()=>{Storage.addGems(2500);Storage.unlockSkin('skin-matrix');return'+2500 \u{1F48E}+MATRIX';},'neoncreator':()=>{Storage.addGems(1500);Storage.unlockSkin('skin-nebula');return'+1500 \u{1F48E}+NEBULA';},'adminpower':()=>{Storage.addGems(10000);THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));return'+10K \u{1F48E}+ALL';},'luminacore':()=>{Storage.addGems(4000);Storage.unlockSkin('skin-aurora');return'+4000 \u{1F48E}+AURORA';},'devmaster':()=>{Storage.addGems(8000);return'+8000 \u{1F48E}';},'lumatrixgod':()=>{Storage.addGems(50000);THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));['time','ghost','lens','freeze'].forEach(t=>{for(let i=0;i<50;i++)Storage.addPowerup(t);});return'GOD MODE!';},
'lumatrix2026':()=>{Storage.addGems(500);return'+500 \u{1F48E}';},'neonmemory':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'memorymaster':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'brainpower':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'neonglow':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'matrixgrid':()=>{Storage.addGems(220);return'+220 \u{1F48E}';},'patternpro':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'galaxymind':()=>{Storage.addGems(350);Storage.unlockSkin('skin-galaxy');return'+350 \u{1F48E}+GALAXY';},'flashmemory':()=>{Storage.addGems(150);return'+150 \u{1F48E}';},'matrixpower':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'luminahelp':()=>{Storage.addGems(400);Storage.addPowerup('time');Storage.addPowerup('ghost');Storage.addPowerup('lens');return'+400 \u{1F48E}+3PU';},'brainchamp':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'neonflash':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'memoryboost':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'lightmatrix':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'colorbrain':()=>{Storage.addGems(160);return'+160 \u{1F48E}';},'fastthink':()=>{Storage.addGems(140);return'+140 \u{1F48E}';},'patternmaster':()=>{Storage.addGems(350);return'+350 \u{1F48E}';},'glowlevel':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'matrixwin':()=>{Storage.addGems(220);return'+220 \u{1F48E}';},'neonplayer':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'lumagems':()=>{Storage.addGems(500);return'+500 \u{1F48E}';},'colorflash':()=>{Storage.addGems(160);return'+160 \u{1F48E}';},'hypermind':()=>{Storage.addGems(280);return'+280 \u{1F48E}';},'matrixlevel':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'glowbrain':()=>{Storage.addGems(190);return'+190 \u{1F48E}';},'lumastar':()=>{Storage.addGems(350);return'+350 \u{1F48E}';},'neonking':()=>{Storage.addGems(400);return'+400 \u{1F48E}';},'brainhero':()=>{Storage.addGems(300);return'+300 \u{1F48E}';},'matrixstar':()=>{Storage.addGems(250);return'+250 \u{1F48E}';},'flashlevel':()=>{Storage.addGems(180);return'+180 \u{1F48E}';},'lumawin':()=>{Storage.addGems(220);return'+220 \u{1F48E}';},'patternstar':()=>{Storage.addGems(260);return'+260 \u{1F48E}';},'neonlevel':()=>{Storage.addGems(200);return'+200 \u{1F48E}';},'ultrabrain':()=>{Storage.addGems(350);return'+350 \u{1F48E}';},'lumatrixgems':()=>{Storage.addGems(1000);return'+1000 \u{1F48E}';},
// Admin
'adminbeast':()=>{Storage.addGems(10000);THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));return'+10K+ALL';},'creatorcode':()=>{Storage.addGems(5000);['time','ghost','lens','freeze'].forEach(t=>{for(let i=0;i<10;i++)Storage.addPowerup(t);});return'+5K+40PU';},'devpower':()=>{Storage.addGems(9999);return'+9999 \u{1F48E}';},'devgems':()=>{Storage.addGems(25000);return'+25K \u{1F48E}';},'beastadmin':()=>{Storage.addGems(15000);return'+15K \u{1F48E}';},'lumatrixdev':()=>{Storage.addGems(8000);return'+8K \u{1F48E}';},'superadmin':()=>{Storage.addGems(50000);return'+50K \u{1F48E}';},'masterdev':()=>{Storage.addGems(20000);return'+20K \u{1F48E}';},'creatorgems':()=>{Storage.addGems(30000);return'+30K \u{1F48E}';},'beastcreator':()=>{Storage.addGems(100000);THEMES_DATA.forEach(s=>Storage.unlockSkin(s.id));['time','ghost','lens','freeze'].forEach(t=>{for(let i=0;i<99;i++)Storage.addPowerup(t);});return'+100K GOD';}
};

// ====== COMMENTS SYSTEM ======
const ADMIN_CODES=['adrek123','comentarios123'];
const VISIBLE_CODES=[
  {code:'lumatrix',reward:'+100 💎'},
  {code:'beastmode',reward:'+150 💎'},
  {code:'memoryking',reward:'+200 💎'},
  {code:'neonpower',reward:'+120 💎'},
  {code:'levelup',reward:'+80 💎'},
  {code:'brainmaster',reward:'+250 💎'},
  {code:'flashmind',reward:'+130 💎'},
  {code:'speedbrain',reward:'+110 💎'},
  {code:'ultramind',reward:'+300 💎'},
  {code:'megamemory',reward:'+200 💎'},
  {code:'neonbrain',reward:'+150 💎'},
  {code:'gamerlevel',reward:'+100 💎'},
  {code:'memorypro',reward:'+180 💎'},
  {code:'gemhunter',reward:'+350 💎'},
  {code:'lightspeed',reward:'+120 💎'},
  {code:'ultrachallenge',reward:'+200 💎 +⏱️'},
  {code:'mindmaster',reward:'+250 💎'},
  {code:'superpattern',reward:'+160 💎'},
  {code:'colormaster',reward:'+140 💎'},
  {code:'matrixplayer',reward:'+170 💎'},
  {code:'flashplayer',reward:'+130 💎'},
  {code:'gamingpower',reward:'+200 💎 +👻'},
  {code:'brainstorm',reward:'+220 💎'},
  {code:'ultimateplayer',reward:'+300 💎'},
  {code:'glowpattern',reward:'+110 💎'},
  {code:'lumagame',reward:'+150 💎'},
  {code:'mindpower',reward:'+180 💎'},
  {code:'speedmaster',reward:'+200 💎'},
  {code:'quickbrain',reward:'+90 💎'},
  {code:'megapattern',reward:'+250 💎'},
  {code:'hypermemory',reward:'+280 💎'},
  {code:'beastplayer',reward:'+200 💎 +🔍'},
  {code:'patternking',reward:'+300 💎'},
  {code:'matrixmaster',reward:'+250 💎'},
  {code:'lumapower',reward:'+180 💎'},
  {code:'colorgenius',reward:'+220 💎'},
  {code:'patterngenius',reward:'+260 💎'},
  {code:'ultraskill',reward:'+200 💎'},
  {code:'skillmaster',reward:'+230 💎'},
  {code:'neongame',reward:'+150 💎 +⚡ ELECTRIC'},
  {code:'brainlegend',reward:'+400 💎'},
  {code:'ultimatemind',reward:'+350 💎'},
  {code:'lightmaster',reward:'+200 💎'},
  {code:'patternlegend',reward:'+500 💎'},
  {code:'megaskill',reward:'+280 💎'},
  {code:'brainbeast',reward:'+300 💎 +2 PU'},
  {code:'flashlegend',reward:'+400 💎'},
  {code:'neonlegend',reward:'+350 💎 +💎 CRYSTAL'},
  {code:'lumabeast',reward:'+500 💎 +3 PU'},
  {code:'gempower',reward:'+600 💎'}
];
function saveComment(name,text){const comments=JSON.parse(localStorage.getItem('lmx_comments')||'[]');comments.unshift({name:name.trim(),text:text.trim(),date:new Date().toLocaleDateString('es-MX')});localStorage.setItem('lmx_comments',JSON.stringify(comments));}
function renderComments(){const list=document.getElementById('comments-list');if(!list)return;const comments=JSON.parse(localStorage.getItem('lmx_comments')||'[]');if(!comments.length){list.innerHTML='<div class="comment-empty">Aún no hay recomendaciones. ¡Sé el primero!</div>';return;}list.innerHTML=comments.map(c=>`<div class="comment-card"><div class="comment-header"><span class="comment-username">\uD83D\uDC64 ${c.name}</span><span class="comment-date">${c.date}</span></div><div class="comment-text">${c.text}</div></div>`).join('');}
function renderCodesScreen(){const container=document.getElementById('codes-list-container');if(!container)return;const usedCodes=JSON.parse(localStorage.getItem('lmx_used_codes')||'[]');container.innerHTML=VISIBLE_CODES.map((item,i)=>{const used=usedCodes.includes(item.code);return`<div class="code-item ${used?'code-used':''}"><div class="code-number">${i+1}</div><div class="code-info"><div class="code-text">${item.code}</div><div class="code-reward">${item.reward}</div></div><div class="code-status">${used?'✅':'🔓'}</div></div>`;}).join('');}

// ====== STORE RENDER ======
let currentStoreTab='themes';
function renderStore(){UI.updateStoreGems(Storage.getGems());const c=document.getElementById('store-items-container');c.innerHTML='';if(currentStoreTab==='themes')renderThemes(c);else if(currentStoreTab==='chests')renderChests(c);else renderPowerups(c);}

const ALL_BG_CLASSES=['bg-fire','bg-ocean','bg-neon','bg-dark','bg-rain','bg-rain-neon','bg-lightning','bg-bubbles','bg-sunset','bg-storm','bg-snow','bg-gold','bg-sakura','bg-confetti','bg-crystal','bg-nebula','bg-aurora','bg-phantom','bg-cyber','bg-solar','bg-matrix','bg-void','bg-shadow','bg-prism','bg-beast'];

function updateBackgroundAmbience(themeId, animated=true){
  const body = document.body;
  body.classList.remove(...ALL_BG_CLASSES,'bg-flash');

  // Look up config first
  const cfg=THEME_CONFIGS[themeId]||THEME_CONFIGS['skin-'+themeId]||null;
  if(cfg&&cfg.bg){
    body.classList.add(cfg.bg);
  } else {
    // Fallback by keyword for equipped skin names
    const id=themeId||'';
    if(id.includes('lava')||id.includes('inferno')||id.includes('magma')||id.includes('phoenix')||id.includes('blood')){body.classList.add('bg-fire');}
    else if(id.includes('ocean')){body.classList.add('bg-ocean');}
    else if(id.includes('ice')||id.includes('frost')){body.classList.add('bg-snow');}
    else if(id.includes('arctic')){body.classList.add('bg-snow');}
    else if(id.includes('neon')){body.classList.add('bg-rain-neon');}
    else if(id.includes('cyber')){body.classList.add('bg-cyber');}
    else if(id.includes('shadow')){body.classList.add('bg-shadow');}
    else if(id.includes('void')){body.classList.add('bg-void');}
    else if(id.includes('matrix')){body.classList.add('bg-matrix');}
    else if(id.includes('galaxy')||id.includes('nebula')){body.classList.add('bg-nebula');}
    else if(id.includes('aurora')){body.classList.add('bg-aurora');}
    else if(id.includes('beast')){body.classList.add('bg-beast');}
    else if(id.includes('prism')){body.classList.add('bg-prism');}
    else if(id.includes('gold')){body.classList.add('bg-gold');}
    else if(id.includes('sakura')){body.classList.add('bg-sakura');}
    else if(id.includes('storm')||id.includes('thunder')){body.classList.add('bg-storm');}
    else if(id.includes('toxic')){body.classList.add('bg-bubbles');}
    else if(id.includes('phantom')){body.classList.add('bg-phantom');}
  }

  if(animated) {
    body.style.animation = 'none';
    void body.offsetWidth;
    body.classList.add('bg-flash');
  }
}

// ====== SKIN TEXTURE HELPERS ======
function getSkinTilePreviewCSS(skin){
  const id=skin.id;
  if(id.includes('lava')||id.includes('inferno')||id.includes('magma')){
    return`radial-gradient(circle at 30% 70%,#ff6600,#cc2200 40%,#ff9900 70%,#330000)`;
  }
  if(id.includes('ice')||id.includes('arctic')||id.includes('frost')){
    return`linear-gradient(135deg,#a8e6ff,#00cfff 40%,#e0f8ff 70%,#0099cc)`;
  }
  if(id.includes('galaxy')||id.includes('nebula')||id.includes('aurora')){
    return`radial-gradient(ellipse at 20% 30%,#7b2fff,#0a0a2e 50%,#1a0040)`;
  }
  if(id.includes('void')||id.includes('shadow')){
    return`radial-gradient(circle,#1a0030,#050508 60%,#0d0010)`;
  }
  if(id.includes('gold')){
    return`linear-gradient(135deg,#ffe066,#ffaa00 40%,#fff0a0 70%,#cc8800)`;
  }
  if(id.includes('neon')||id.includes('electric')){
    return`linear-gradient(135deg,#00ffe1,#ff00cc 50%,#00e5ff)`;
  }
  if(id.includes('ocean')){
    return`linear-gradient(180deg,#0044aa,#00ccff 50%,#003366)`;
  }
  if(id.includes('toxic')){
    return`linear-gradient(135deg,#00ff44,#33cc00 50%,#004400)`;
  }
  if(id.includes('sunset')){
    return`linear-gradient(135deg,#ff6600,#ff0066 50%,#ffaa00)`;
  }
  if(id.includes('crystal')){
    return`linear-gradient(135deg,#e0f0ff,#aaddff 50%,#ffffff)`;
  }
  if(id.includes('ruby')||id.includes('blood')){
    return`linear-gradient(135deg,#cc0022,#ff3355 50%,#660011)`;
  }
  if(id.includes('phantom')){
    return`linear-gradient(135deg,#7700cc,#aa00ff 50%,#330044)`;
  }
  if(id.includes('jungle')){
    return`linear-gradient(135deg,#004400,#00aa44 50%,#002200)`;
  }
  if(id.includes('matrix')){
    return`linear-gradient(180deg,#001100,#00ff44 10%,#003300 50%,#00cc22)`;
  }
  if(id.includes('cyber')){
    return`linear-gradient(135deg,#001133,#0055ff 40%,#00ccff)`;
  }
  if(id.includes('royal')){
    return`linear-gradient(135deg,#220055,#7700cc 40%,#ffaa00)`;
  }
  if(id.includes('ember')){
    return`radial-gradient(circle,#ff8800,#cc3300 50%,#330000)`;
  }
  if(id.includes('solar')){
    return`radial-gradient(circle,#fff700,#ff8800 40%,#cc4400)`;
  }
  if(id.includes('thunder')){
    return`linear-gradient(135deg,#112244,#ffff00 40%,#aaaaff 80%)`;
  }
  if(id.includes('prism')){
    return`linear-gradient(135deg,#ff0000,#ffaa00 20%,#ffff00 40%,#00ff88 60%,#00ccff 80%,#aa00ff)`;
  }
  if(id.includes('beast')){
    return`radial-gradient(circle,#ff0044,#7700cc 40%,#000000)`;
  }
  if(id.includes('phoenix')){
    return`linear-gradient(135deg,#ff6600,#ffdd00 30%,#ff0033 70%,#330000)`;
  }
  return`linear-gradient(135deg,#223366,#0088cc 50%,#004488)`;
}

function getRarityConfig(rarity){
  const cfg={
    common:{color:'#aaaaaa',emoji:'',label:'COMMON',border:'rgba(170,170,170,0.3)'},
    rare:{color:'#44aaff',emoji:'\u{1F539}',label:'RARE',border:'rgba(68,170,255,0.4)'},
    epic:{color:'#aa44ff',emoji:'\u{1F7E3}',label:'EPIC',border:'rgba(170,68,255,0.5)'},
    legendary:{color:'#ffaa00',emoji:'\u{1F451}',label:'LEGENDARY',border:'rgba(255,170,0,0.6)'},
    mythic:{color:'#ff44aa',emoji:'\u{1F525}',label:'MYTHIC',border:'rgba(255,68,170,0.7)'}
  };
  return cfg[rarity]||cfg.common;
}

// Apply full skin theme with CSS variable updates — uses THEME_CONFIGS v4.0
function applyFullSkinTheme(skinId){
  const root=document.documentElement;
  const cfg=THEME_CONFIGS[skinId]||null;

  if(cfg){
    // hint_color → tile flash during memorization
    root.style.setProperty('--tile-active',cfg.hint);
    root.style.setProperty('--tile-glow',cfg.hint);
    // select_color → correct answer feedback
    root.style.setProperty('--select-color',cfg.select);
    // glow intensity
    const g=cfg.glow||1;
    root.style.setProperty('--theme-glow-mult',g);
  } else {
    // fallback: derive from skin name
    if(skinId.includes('lava')||skinId.includes('inferno')||skinId.includes('magma')){
      root.style.setProperty('--tile-active','#ff4400');root.style.setProperty('--tile-glow','#ff4400');root.style.setProperty('--select-color','#ff6600');
    } else if(skinId.includes('ice')||skinId.includes('arctic')||skinId.includes('frost')){
      root.style.setProperty('--tile-active','#00cfff');root.style.setProperty('--tile-glow','#00cfff');root.style.setProperty('--select-color','#ffffff');
    } else if(skinId.includes('void')||skinId.includes('shadow')){
      root.style.setProperty('--tile-active','#6600ff');root.style.setProperty('--tile-glow','#6600ff');root.style.setProperty('--select-color','#ffffff');
    } else if(skinId.includes('galaxy')||skinId.includes('nebula')||skinId.includes('aurora')){
      root.style.setProperty('--tile-active','#aa44ff');root.style.setProperty('--tile-glow','#aa44ff');root.style.setProperty('--select-color','#ffdd88');
    } else {
      root.style.removeProperty('--tile-active');root.style.removeProperty('--tile-glow');root.style.setProperty('--select-color','#00FF57');
    }
  }
  window.dispatchEvent(new CustomEvent('skinChange',{detail:{skinId}}));
}

function renderThemes(c){
  const unlocked=Storage.getUnlockedSkins();
  const equipped=Storage.getEquippedSkin();
  const playerLevel=Storage.getBestLevel();
  const rarityOrder=['common','rare','epic','legendary','mythic'];
  let lastRarity=null;

  const sorted=[...THEMES_DATA].sort((a,b)=>rarityOrder.indexOf(a.rarity)-rarityOrder.indexOf(b.rarity));

  sorted.forEach(skin=>{
    const isU=unlocked.includes(skin.id)||unlocked.includes(skin.skinClass);
    const isE=equipped===skin.id||equipped===skin.skinClass;
    const rankLocked=skin.minRank&&playerLevel<skin.minRank;
    const rc=getRarityConfig(skin.rarity);
    const previewCSS=getSkinTilePreviewCSS(skin);

    // Rarity section header
    if(skin.rarity!==lastRarity){
      lastRarity=skin.rarity;
      const header=document.createElement('div');
      header.className='rarity-section-header';
      header.style.cssText=`grid-column:1/-1;width:100%;text-align:center;padding:12px 4px 4px;font-family:'Orbitron',monospace;font-size:0.75rem;font-weight:700;letter-spacing:3px;color:${rc.color};text-shadow:0 0 10px ${rc.color};border-top:1px solid ${rc.border};margin-top:10px;`;
      header.textContent=`${rc.emoji} ${rc.label} ${rc.emoji}`;
      c.appendChild(header);
    }

    const item=document.createElement('div');
    item.className=`store-item ${isE?'equipped':''} ${isU?'unlocked':''}`;
    item.dataset.rarity=skin.rarity;
    item.style.cssText=`border-color:${isE?rc.color:rc.border};background:linear-gradient(135deg,rgba(0,0,0,0.7),${rc.border});${isE?`box-shadow:0 0 18px ${rc.color},0 0 6px ${rc.color};`:''}`;

    // 2x2 tile preview
    const miniTiles=['','','',''].map(()=>`<div style="width:18px;height:18px;border-radius:3px;background:${previewCSS};border:1px solid rgba(255,255,255,0.2);flex-shrink:0;"></div>`).join('');
    const tilePreview=`<div style="display:grid;grid-template-columns:1fr 1fr;gap:3px;width:42px;height:42px;margin:0 auto 6px;">${miniTiles}</div>`;

    let html='';
    if(isE) html+=`<div class="equipped-badge" style="background:${rc.color};color:#000;font-size:0.6rem;padding:2px 6px;border-radius:8px;margin-bottom:4px;font-weight:700;">EQUIPADO \u2713</div>`;
    html+=`<div class="item-rarity rarity-${skin.rarity}" style="color:${rc.color};font-size:0.6rem;letter-spacing:2px;">${skin.rarity.toUpperCase()}</div>`;
    html+=tilePreview;
    html+=`<div style="font-size:1.5rem;">${skin.emoji}</div>`;
    html+=`<div class="item-name" style="color:${rc.color};">${skin.name}</div>`;
    html+=`<div class="item-desc">${skin.desc}</div>`;
    if(rankLocked&&!isU) html+=`<div class="item-lock">\u{1F512} ${getRank(skin.minRank).emoji} ${getRank(skin.minRank).label}</div>`;
    if(!isU) html+=`<div class="item-price">\u{1F48E} ${skin.price.toLocaleString()}</div>`;
    const canBuy=!rankLocked||isU;
    html+=`<button style="background:${isE?'rgba(255,255,255,0.1)':!canBuy?'rgba(255,255,255,0.05)':isU?`linear-gradient(135deg,${rc.color},${rc.color}aa)`:`linear-gradient(135deg,${rc.color},${rc.color}88)`};${!canBuy&&!isU?'opacity:0.4;':''}color:${isE||isU?'#fff':'#000'};font-size:0.7rem;border:1px solid ${rc.color}aa;">${isE?t('equipped'):isU?t('equip'):rankLocked?'\u{1F512}':t('buy')}</button>`;

    item.innerHTML=html;
    item.querySelector('button').addEventListener('pointerdown',e=>{
      e.stopPropagation();
      Audio.menuClick();
      vibrate(15);
      if(rankLocked&&!isU){showToast(`\u{1F512} ${t('locked')} ${getRank(skin.minRank).label}`,'error');return;}
      if(!isU){
        if(Storage.spendGems(skin.price)){
          Storage.unlockSkin(skin.id);
          applyThemeAndSkin(skin);
          applyFullSkinTheme(skin.id);
          Audio.purchase();
          renderStore();
        }else showToast(t('notEnoughGems'),'error');
      }else if(!isE){
        applyThemeAndSkin(skin);
        applyFullSkinTheme(skin.id);
        renderStore();
      }
    });
    c.appendChild(item);
  });
}

function applyThemeAndSkin(skin){Storage.setEquippedSkin(skin.skinClass||skin.id);Storage.setTheme(skin.theme||'');applyTheme(skin.theme||'');updateBackgroundAmbience(skin.id);}

// ====== EPIC CHEST CELEBRATE ======
function celebrateEpicChest(skinName, rarity){
  let ov=document.getElementById('epic-chest-overlay');
  if(!ov){
    ov=document.createElement('div');
    ov.id='epic-chest-overlay';
    ov.style.cssText='position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,0.88);animation:epicChestIn 0.5s ease;';
    const rc=getRarityConfig(rarity);
    ov.innerHTML=`<div style="font-size:3rem;animation:floatEmoji 1s ease-in-out infinite;">${rarity==='mythic'?'\u{1F52E}':rarity==='legendary'?'\u{1F451}':'\u{1F7E3}'}</div><div id="epic-chest-name" style="font-family:'Orbitron',monospace;font-size:1.5rem;font-weight:900;color:${rc.color};text-shadow:0 0 30px ${rc.color},0 0 60px ${rc.color};text-align:center;padding:10px;letter-spacing:4px;">${skinName}</div><div style="color:#aaa;font-size:0.8rem;margin-top:6px;">${rarity.toUpperCase()} UNLOCKED!</div><div style="margin-top:18px;color:rgba(255,255,255,0.5);font-size:0.65rem;">TAP TO CLOSE</div>`;
    document.body.appendChild(ov);
  } else {
    const rc=getRarityConfig(rarity);
    ov.style.display='flex';
    const nameEl=ov.querySelector('#epic-chest-name')||ov.querySelector('div:nth-child(2)');
    if(nameEl){nameEl.textContent=skinName;nameEl.style.color=rc.color;nameEl.style.textShadow=`0 0 30px ${rc.color},0 0 60px ${rc.color}`;}
  }
  ov.onclick=()=>{ov.style.display='none';};
  // Extended audio
  try{Audio.bossWin&&Audio.bossWin();}catch(x){}
  // Particle burst via skinChange event
  window.dispatchEvent(new CustomEvent('skinChange',{detail:{skinId:rarity,celebrate:true}}));
}

function renderChests(c){
  const names={common:t('chestCommon'),rare:t('chestRare'),legendary:t('chestLegendary'),epic:'COFRE EPICO',['legendary-plus']:'COFRE LEGENDARIO+',mythic:'COFRE MITICO'};
  const descs={common:'1-2 Power-Ups o 50-100 \u{1F48E}',rare:'Skin aleatoria o 200+ \u{1F48E}',legendary:'Skin Premium + 500 \u{1F48E} + 3 PU',epic:'Skin Epica garantizada o 600+ \u{1F48E}',['legendary-plus']:'Skin Legendaria o 2000 \u{1F48E} + todos PUs',mythic:'Skin Mitica o 5000 \u{1F48E} + todo'};
  const rarityColors={common:'#aaa',rare:'#44aaff',legendary:'#ffaa00',epic:'#aa44ff',['legendary-plus']:'#ffcc00',mythic:'#ff44aa'};
  CHESTS_DATA.forEach(chest=>{
    const item=document.createElement('div');
    item.className=`store-item chest-item ${chest.rarity}`;
    const col=rarityColors[chest.rarity]||'#aaa';
    item.style.cssText=`border-color:${col}66;background:linear-gradient(135deg,rgba(0,0,0,0.7),${col}22);`;
    item.innerHTML=`<div class="chest-emoji-container" style="font-size:2.5rem; animation: floatEmoji 2.5s ease-in-out infinite alternate;" id="chest-icon-${chest.id}">${chest.emoji}</div><div class="item-name" style="color:${col};">${names[chest.rarity]||chest.rarity.toUpperCase()}</div><div class="item-desc">${descs[chest.rarity]||''}</div><div class="item-price">\u{1F48E} ${chest.price.toLocaleString()}</div><button style="background:linear-gradient(135deg,${col},${col}88);color:#000;font-size:0.75rem;border:1px solid ${col};">${t('openChest')}</button>`;
    item.querySelector('button').addEventListener('pointerdown',e=>{e.stopPropagation();openChest(chest);});
    c.appendChild(item);
  });
}

function openChest(chest){
  if(!Storage.spendGems(chest.price)){showToast(t('notEnoughGems'),'error');return;}
  const ov=document.getElementById('chest-opening-overlay');
  const icon=document.getElementById('chest-opening-icon');
  const result=document.getElementById('chest-opening-result');
  if(ov){icon.textContent=chest.emoji;icon.style.animation='chestShake 0.8s ease-in-out';result.textContent='';ov.style.display='flex';updateBackgroundAmbience('lava',false);}
  Audio.chestOpen();vibrate(60);
  setTimeout(()=>{
    let reward='';
    const roll=Math.random();
    const allPus=['time','ghost','lens','freeze'];

    if(chest.rarity==='common'){
      if(roll<0.4){const g=50+Math.floor(Math.random()*100);Storage.addGems(g);reward=`+${g} \u{1F48E}`;}
      else{const p1=allPus[Math.floor(Math.random()*allPus.length)];Storage.addPowerup(p1);if(Math.random()>0.5){const p2=allPus[Math.floor(Math.random()*allPus.length)];Storage.addPowerup(p2);reward=`\u26A1 ${p1.toUpperCase()} + ${p2.toUpperCase()}`;}else reward=`\u26A1 ${p1.toUpperCase()}`;}

    }else if(chest.rarity==='rare'){
      if(roll<0.2){const rare=THEMES_DATA.filter(s=>s.rarity==='rare'&&!Storage.getUnlockedSkins().includes(s.id));if(rare.length){const pick=rare[Math.floor(Math.random()*rare.length)];Storage.unlockSkin(pick.id);reward=`\u{1F3A8} RARE: ${pick.name}`;}else{Storage.addGems(300);reward='+300 \u{1F48E}';}}
      else if(roll<0.5){const locked=THEMES_DATA.filter(s=>!Storage.getUnlockedSkins().includes(s.id)&&s.price<=800);if(locked.length){const pick=locked[Math.floor(Math.random()*locked.length)];Storage.unlockSkin(pick.id);reward=`\u{1F3A8} ${pick.name}`;}else{Storage.addGems(250);reward='+250 \u{1F48E}';}}
      else{const g=200+Math.floor(Math.random()*300);Storage.addGems(g);const pu=allPus[Math.floor(Math.random()*allPus.length)];Storage.addPowerup(pu);reward=`+${g} \u{1F48E} + ${pu.toUpperCase()}`;}

    }else if(chest.rarity==='epic'){
      if(roll<0.1){const leg=THEMES_DATA.filter(s=>s.rarity==='legendary'&&!Storage.getUnlockedSkins().includes(s.id));if(leg.length){const pick=leg[Math.floor(Math.random()*leg.length)];Storage.unlockSkin(pick.id);reward=`\u{1F451} LEGENDARY: ${pick.name}`;celebrateEpicChest(pick.name,'legendary');}else{Storage.addGems(2000);reward='+2000 \u{1F48E}';}}
      else if(roll<0.4){const g=800+Math.floor(Math.random()*700);Storage.addGems(g);for(let i=0;i<3;i++)Storage.addPowerup(allPus[Math.floor(Math.random()*allPus.length)]);reward=`+${g} \u{1F48E} + 3 PU`;}
      else{const epic=THEMES_DATA.filter(s=>s.rarity==='epic'&&!Storage.getUnlockedSkins().includes(s.id));if(epic.length){const pick=epic[Math.floor(Math.random()*epic.length)];Storage.unlockSkin(pick.id);reward=`\u{1F7E3} EPIC: ${pick.name}`;celebrateEpicChest(pick.name,'epic');}else{Storage.addGems(1000);reward='+1000 \u{1F48E}';}}

    }else if(chest.rarity==='legendary-plus'){
      if(roll<0.3){const epic=THEMES_DATA.filter(s=>s.rarity==='epic'&&!Storage.getUnlockedSkins().includes(s.id));const picked=[];for(let i=0;i<2&&epic.length;i++){const idx=Math.floor(Math.random()*epic.length);const p=epic.splice(idx,1)[0];Storage.unlockSkin(p.id);picked.push(p.name);}Storage.addGems(2000);reward=`\u{1F7E3}\u{1F7E3} ${picked.join('+')} +2000 \u{1F48E}`;if(picked.length)celebrateEpicChest(picked[0],'epic');}
      else{const leg=THEMES_DATA.filter(s=>s.rarity==='legendary'&&!Storage.getUnlockedSkins().includes(s.id));if(leg.length){const pick=leg[Math.floor(Math.random()*leg.length)];Storage.unlockSkin(pick.id);Storage.addGems(1000);reward=`\u{1F451} LEGENDARY: ${pick.name} +1000 \u{1F48E}`;celebrateEpicChest(pick.name,'legendary');}else{Storage.addGems(3000);reward='+3000 \u{1F48E}';}}

    }else if(chest.rarity==='mythic'){
      if(roll<0.5){const myth=THEMES_DATA.filter(s=>s.rarity==='mythic'&&!Storage.getUnlockedSkins().includes(s.id));if(myth.length){const pick=myth[Math.floor(Math.random()*myth.length)];Storage.unlockSkin(pick.id);reward=`\u{1F52E} MYTHIC: ${pick.name}`;celebrateEpicChest(pick.name,'mythic');}else{Storage.addGems(5000);reward='+5000 \u{1F48E}';}}
      else{const leg=THEMES_DATA.filter(s=>s.rarity==='legendary'&&!Storage.getUnlockedSkins().includes(s.id));if(leg.length){const pick=leg[Math.floor(Math.random()*leg.length)];Storage.unlockSkin(pick.id);Storage.addGems(5000);reward=`\u{1F451} ${pick.name} +5000 \u{1F48E}`;celebrateEpicChest(pick.name,'legendary');}else{Storage.addGems(8000);reward='+8000 \u{1F48E}';}}

    }else{
      // fallback old legendary
      Storage.addGems(500);allPus.forEach(t=>Storage.addPowerup(t));
      const premium=THEMES_DATA.filter(s=>s.price>=5000&&!Storage.getUnlockedSkins().includes(s.id));
      if(premium.length){const pick=premium[Math.floor(Math.random()*premium.length)];Storage.unlockSkin(pick.id);reward=`\u{1F451} ${pick.name} + 500 \u{1F48E} + PUs`;}
      else reward='+500 \u{1F48E} + PUs';
    }

    if(result)result.textContent=reward;
    if(icon)icon.style.animation='chestBurst 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
    setTimeout(()=>{if(ov)ov.style.display='none';if(icon)icon.style.animation='';updateBackgroundAmbience(Storage.getEquippedSkin(),true);showToast(`${t('chestOpened')} ${reward}`);UI.updatePowerupCounts();renderStore();},2000);
  },900);
}

// Boss level epic chest surprise (call this from game.js after boss win)
function maybeTriggerEpicChestSurprise(){
  if(Math.random()<0.15){
    setTimeout(()=>{
      showToast('\u{1F7E3} EPIC CHEST APPEARED!','success');
      celebrateEpicChest('SURPRISE EPIC CHEST!','epic');
      const epic=THEMES_DATA.filter(s=>s.rarity==='epic'&&!Storage.getUnlockedSkins().includes(s.id));
      if(epic.length){const pick=epic[Math.floor(Math.random()*epic.length)];Storage.unlockSkin(pick.id);celebrateEpicChest(pick.name,'epic');}
      else Storage.addGems(600);
    },1200);
  }
}

function renderPowerups(c){
  const pu=Storage.getPowerups();
  // Ensure freeze key exists
  if(typeof pu.freeze==='undefined') Storage.addPowerup('freeze',0);
  POWERUP_STORE_DATA.forEach(item=>{
    const div=document.createElement('div');
    div.className='store-item';
    div.innerHTML=`<div style="font-size:1.8rem; animation: floatEmoji 3s ease-in-out infinite alternate;">${item.nameKey.split(' ')[0]}</div><div class="item-name">${item.nameKey}</div><div class="item-desc">${item.desc}</div><div style="color:var(--neon-yellow);font-size:0.65rem;font-family:'Orbitron',monospace;">${t('inventory')} ${pu[item.puType]||0}</div><div class="item-price">\u{1F48E} ${item.price}</div><button style="background:linear-gradient(135deg,var(--neon-cyan),#0090cc);">${t('buy')}</button>`;
    div.querySelector('button').addEventListener('pointerdown',e=>{e.stopPropagation();if(Storage.spendGems(item.price)){Storage.addPowerup(item.puType);UI.updatePowerupCounts();Audio.purchase();vibrate(20);showToast(`\u2705 ${item.nameKey} ${t('added')}`);renderStore();}else showToast(t('notEnoughGems'),'error');});
    c.appendChild(div);
  });
}

function renderRanking(){const list=document.getElementById('ranking-list');if(!list)return;list.innerHTML='';const records=Storage.getRanking();const medals=['gold','silver','bronze'];if(!records.length){list.innerHTML=`<div class="empty-list">${t('noRecords')}</div>`;return;}records.slice(0,10).forEach((r,i)=>{const row=document.createElement('div');row.className='ranking-row';row.innerHTML=`<div class="rank-number ${medals[i]||''}">${i<3?['\u{1F947}','\u{1F948}','\u{1F949}'][i]:i+1}</div><div class="rank-name">${r.name} <span class="rank-mode">${r.mode||''}</span></div><div class="rank-score">Lvl ${r.score}</div>`;list.appendChild(row);});}
function showToast(msg,type='success'){let toast=document.getElementById('global-toast');if(!toast){toast=document.createElement('div');toast.id='global-toast';document.body.appendChild(toast);}toast.textContent=msg;toast.style.borderColor=type==='error'?'var(--neon-red)':'var(--neon-cyan)';toast.style.opacity='1';clearTimeout(toast._t);toast._t=setTimeout(()=>toast.style.opacity='0',2200);}
function applyTheme(tc){document.body.className=document.body.className.replace(/theme-\w+/g,'').trim();if(tc)document.body.classList.add(tc);}

// ====== PARTICLES & EFFECTS (WARP + ASTEROIDS) ======
const ParticleSystem=(function(){
  let canvas,ctx,particles=[],mode='warp',animId=null;
  let mouseX=-1000,mouseY=-1000;
  let warpColors=[[255,255,255],[0,229,255],[255,0,255],[255,255,0]];
  let colorIdx=0,colorTimer=0;
  let skinParticleColor=[0,229,255];

  function resize(){if(canvas){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}}

  function makeWarpParticle(){
    const angle=Math.random()*Math.PI*2;
    const speed=2+Math.random()*5;
    return{x:canvas.width/2,y:canvas.height/2,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,size:1.5+Math.random()*1.5,alpha:0.7+Math.random()*0.3,dist:0,angle};
  }

  function makeAsteroidParticle(){
    const side=Math.floor(Math.random()*4);
    let x,y;
    if(side===0){x=Math.random()*canvas.width;y=-20;}
    else if(side===1){x=canvas.width+20;y=Math.random()*canvas.height;}
    else if(side===2){x=Math.random()*canvas.width;y=canvas.height+20;}
    else{x=-20;y=Math.random()*canvas.height;}
    const cx=canvas.width/2,cy=canvas.height/2;
    const dx=cx-x,dy=cy-y,dist=Math.sqrt(dx*dx+dy*dy);
    const speed=0.5+Math.random()*2;
    return{x,y,vx:(dx/dist)*speed*(0.5+Math.random()),vy:(dy/dist)*speed*(0.5+Math.random()),size:Math.random()<0.3?8+Math.random()*12:2+Math.random()*5,alpha:0.4+Math.random()*0.5,rotation:Math.random()*Math.PI*2,rotSpeed:(Math.random()-0.5)*0.08};
  }

  function initParticles_warp(){
    const density=parseInt(localStorage.getItem('lmx_particles'))||60;
    const count=Math.max(150,density*2);
    particles=[];
    if(!canvas)return;
    for(let i=0;i<count;i++){
      const p=makeWarpParticle();
      // scatter initial positions so not all start at center
      p.dist=Math.random()*Math.max(canvas.width,canvas.height)*0.5;
      p.x=canvas.width/2+Math.cos(p.angle)*p.dist;
      p.y=canvas.height/2+Math.sin(p.angle)*p.dist;
      particles.push(p);
    }
  }

  function initParticles_asteroids(){
    particles=[];
    if(!canvas)return;
    for(let i=0;i<70;i++) particles.push(makeAsteroidParticle());
  }

  function animateWarp(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    colorTimer++;
    if(colorTimer>120){colorTimer=0;colorIdx=(colorIdx+1)%warpColors.length;}
    const [r,g,b]=warpColors[colorIdx];
    const cx=canvas.width/2,cy=canvas.height/2;
    const maxDist=Math.sqrt(cx*cx+cy*cy);

    for(const p of particles){
      p.x+=p.vx;
      p.y+=p.vy;
      p.vx*=1.012;
      p.vy*=1.012;
      p.dist=Math.sqrt((p.x-cx)*(p.x-cx)+(p.y-cy)*(p.y-cy));
      const progress=p.dist/maxDist;
      const stretch=1+progress*12;
      const alpha=p.alpha*(0.3+progress*0.7);

      if(p.x<-50||p.x>canvas.width+50||p.y<-50||p.y>canvas.height+50){
        const np=makeWarpParticle();
        p.x=np.x;p.y=np.y;p.vx=np.vx;p.vy=np.vy;p.dist=0;p.angle=np.angle;p.alpha=np.alpha;
        continue;
      }

      ctx.save();
      ctx.translate(p.x,p.y);
      const lineAngle=Math.atan2(p.vy,p.vx);
      ctx.rotate(lineAngle);
      ctx.scale(stretch,1);
      ctx.beginPath();
      ctx.arc(0,0,p.size,0,Math.PI*2);
      ctx.fillStyle=`rgba(${r},${g},${b},${alpha})`;
      ctx.fill();
      ctx.restore();
    }
  }

  function animateAsteroids(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const [r,g,b]=skinParticleColor;
    for(const p of particles){
      p.x+=p.vx;
      p.y+=p.vy;
      p.rotation+=p.rotSpeed;
      if(p.x<-50||p.x>canvas.width+50||p.y<-50||p.y>canvas.height+50){
        const np=makeAsteroidParticle();
        Object.assign(p,np);
        continue;
      }
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.rotation);
      ctx.beginPath();
      ctx.rect(-p.size/2,-p.size/2,p.size,p.size);
      ctx.fillStyle=`rgba(${r},${g},${b},${p.alpha})`;
      ctx.fill();
      ctx.restore();
    }
  }

  function animate(){
    animId=requestAnimationFrame(animate);
    if(mode==='warp') animateWarp();
    else animateAsteroids();
  }

  function setMode(m){
    mode=m;
    if(m==='warp') initParticles_warp();
    else initParticles_asteroids();
  }

  function updateSkinColor(skinId){
    const cfg=THEME_CONFIGS[skinId]||THEME_CONFIGS['skin-'+skinId]||null;
    if(cfg&&cfg.warp){
      warpColors=cfg.warp;
      skinParticleColor=cfg.warp[0];
    } else {
      // keyword fallback
      if(skinId.includes('lava')||skinId.includes('inferno')||skinId.includes('magma')){skinParticleColor=[255,100,0];warpColors=[[255,100,0],[255,200,0],[255,50,0],[200,0,0]];}
      else if(skinId.includes('ice')||skinId.includes('arctic')||skinId.includes('frost')){skinParticleColor=[0,207,255];warpColors=[[0,207,255],[200,240,255],[0,150,220],[160,230,255]];}
      else if(skinId.includes('void')||skinId.includes('shadow')){skinParticleColor=[80,0,150];warpColors=[[80,0,150],[40,0,80],[120,0,200],[20,0,40]];}
      else if(skinId.includes('galaxy')||skinId.includes('nebula')||skinId.includes('aurora')){skinParticleColor=[170,68,255];warpColors=[[170,68,255],[255,0,200],[0,100,255],[255,200,100]];}
      else if(skinId.includes('gold')){skinParticleColor=[255,200,0];warpColors=[[255,200,0],[255,240,100],[200,150,0],[255,255,200]];}
      else if(skinId.includes('prism')||skinId.includes('crystal')){skinParticleColor=[200,200,255];warpColors=[[255,0,0],[0,255,136],[0,204,255],[170,0,255]];}
      else{skinParticleColor=[0,229,255];warpColors=[[255,255,255],[0,229,255],[255,0,255],[255,255,0]];}
    }
  }

  function init(){
    canvas=document.getElementById('particles-canvas');
    if(!canvas)return;
    ctx=canvas.getContext('2d');
    resize();
    window.addEventListener('resize',resize);
    window.addEventListener('mousemove',e=>{mouseX=e.clientX;mouseY=e.clientY;});
    window.addEventListener('touchmove',e=>{mouseX=e.touches[0].clientX;mouseY=e.touches[0].clientY;},{passive:true});
    window.addEventListener('skinChange',e=>{
      if(e.detail&&e.detail.skinId) updateSkinColor(e.detail.skinId);
    });
    initParticles_warp();
    animate();
  }

  return{init,setMode,updateSkinColor};
})();

function initParticles(){ParticleSystem.init();}

function setupAccelerometer(){if(localStorage.getItem('lmx_accel')!=='true')return;const wrapper=document.querySelector('.grid-wrapper');if(!wrapper)return;if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){document.addEventListener('touchstart',function rp(){DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')window.addEventListener('deviceorientation',ho);}).catch(()=>{});document.removeEventListener('touchstart',rp);},{once:true});}else if(window.DeviceOrientationEvent)window.addEventListener('deviceorientation',ho);function ho(e){if(UI.currentScreen!=='screen-game')return;const x=Math.max(-15,Math.min(15,e.gamma||0)),y=Math.max(-15,Math.min(15,(e.beta||0)-45));wrapper.style.transform=`rotateX(${y*-0.6}deg) rotateY(${x*0.6}deg)`;}}

function setupParallax(){const wrapper=document.querySelector('.grid-wrapper');if(!wrapper)return;document.addEventListener('mousemove',e=>{if(UI.currentScreen!=='screen-game')return;const x=(e.clientX/window.innerWidth)*2-1,y=(e.clientY/window.innerHeight)*2-1;wrapper.style.transform=`rotateX(${y*-8}deg) rotateY(${x*8}deg)`;});document.addEventListener('mouseleave',()=>{if(wrapper)wrapper.style.transform='';});}

function applyTranslations(){const tx=LANG[getLang()]||LANG.es;const $=id=>document.getElementById(id);if($('btn-play'))$('btn-play').textContent=tx.play;if($('btn-challenges'))$('btn-challenges').textContent=tx.challenges;if($('btn-store'))$('btn-store').textContent=tx.store;if($('btn-ranking'))$('btn-ranking').textContent=tx.ranking;if($('btn-settings'))$('btn-settings').textContent=tx.settings;const labels=document.querySelectorAll('#screen-menu .stat .label');if(labels[0])labels[0].textContent=tx.record;if(labels[1])labels[1].textContent=tx.streak;if(labels[2])labels[2].textContent=tx.gems;if($('btn-store-back'))$('btn-store-back').textContent=tx.back;if($('btn-settings-back'))$('btn-settings-back').textContent=tx.saveBack;if($('btn-challenges-back'))$('btn-challenges-back').textContent=tx.back;if($('btn-ranking-back'))$('btn-ranking-back').textContent=tx.back;if($('btn-retry'))$('btn-retry').textContent=tx.retryBtn;if($('btn-menu'))$('btn-menu').textContent=tx.menuBtn;}

// ====== INIT ======
function init(){
  try {
    console.log('--- INIT STARTED ---');
    applyTheme(Storage.getTheme());
    updateBackgroundAmbience(Storage.getEquippedSkin(), false);
    // Ensure freeze powerup key exists in storage
    const pus=Storage.getPowerups();
    if(typeof pus.freeze==='undefined'){const raw=JSON.parse(localStorage.getItem('lmx_powerups')||'{}');raw.freeze=0;localStorage.setItem('lmx_powerups',JSON.stringify(raw));}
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
document.getElementById('btn-apply-code').addEventListener('pointerdown',()=>{const code=document.getElementById('input-code')?.value.toLowerCase().trim();const fb=document.getElementById('code-feedback');if(!code)return;if(Storage.isCodeUsed(code)){if(fb)fb.textContent=t('codeUsed');return;}const fn=SECRET_CODES[code];if(fn){const msg=fn();// Admin/navigation codes never get marked as used (can be reused infinitely)
if(!ADMIN_CODES.includes(code))Storage.markCodeUsed(code);if(fb)fb.textContent=`\u2705 ${msg}`;Audio.success();updateBackgroundAmbience('lava', false);vibrate(40);renderStore();UI.updateMenuStats(Storage.getBestLevel(),Storage.getGems(),Storage.getStreak());setTimeout(()=>updateBackgroundAmbience(Storage.getEquippedSkin(), false),2000);}else{if(fb)fb.textContent=t('codeInvalid');}if(document.getElementById('input-code'))document.getElementById('input-code').value='';});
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
const dcl=document.getElementById('daily-chest-label');if(dcl)dcl.addEventListener('pointerdown',()=>{if(Storage.canClaimDailyChest()){Storage.claimDailyChest();const g=30+Math.floor(Math.random()*70);Storage.addGems(g);const pu=['time','ghost','lens','freeze'][Math.floor(Math.random()*4)];Storage.addPowerup(pu);Audio.chestOpen();vibrate(40);updateBackgroundAmbience('neon', true);showToast(`${t('dailyChestReward')} +${g} \u{1F48E} + ${pu.toUpperCase()}`);UI.updateMenuStats(Storage.getBestLevel(),Storage.getGems(),Storage.getStreak());UI.updatePowerupCounts();UI.updateDailyMission(Storage.getDailyMission());setTimeout(()=>updateBackgroundAmbience(Storage.getEquippedSkin(), false), 2000);}else showToast(t('dailyChestClaimed'),'error');});
// 2 Player
const start2p=document.getElementById('btn-start-2p');if(start2p)start2p.addEventListener('pointerdown',()=>{Audio.init();Audio.menuClick();const p1=document.getElementById('p1-name')?.value;const p2=document.getElementById('p2-name')?.value;const rounds=document.getElementById('select-2p-rounds')?.value;TwoPlayer.start(p1,p2,rounds);});
const back2p=document.getElementById('btn-2p-back');if(back2p)back2p.addEventListener('pointerdown',()=>{Audio.menuClick();UI.showScreen('screen-menu');});
const rematch=document.getElementById('btn-2p-rematch');if(rematch)rematch.addEventListener('pointerdown',()=>{Audio.menuClick();const s=TwoPlayer.state;if(s)TwoPlayer.start(s.p1,s.p2,s.rounds);});
const menu2p=document.getElementById('btn-2p-menu');if(menu2p)menu2p.addEventListener('pointerdown',()=>{Audio.menuClick();UI.showScreen('screen-menu');});
// Chest overlay dismiss
const chestOv=document.getElementById('chest-opening-overlay');if(chestOv)chestOv.addEventListener('pointerdown',()=>{chestOv.style.display='none';});
// Comments
const sendCommentBtn=document.getElementById('btn-send-comment');if(sendCommentBtn)sendCommentBtn.addEventListener('pointerdown',()=>{const name=(document.getElementById('input-comment-name')?.value||'').trim();const text=(document.getElementById('input-comment-text')?.value||'').trim();const fb=document.getElementById('comment-feedback');if(!name||!text){if(fb){fb.textContent='\u26A0\uFE0F Escribe tu nombre y comentario';fb.style.color='var(--neon-red)';}return;}saveComment(name,text);if(fb){fb.textContent='\u2705 \u00A1Comentario enviado! Gracias \uD83D\uDE04';fb.style.color='var(--neon-green)';}const ni=document.getElementById('input-comment-name');const ti=document.getElementById('input-comment-text');if(ni)ni.value='';if(ti)ti.value='';Audio.success();vibrate(30);setTimeout(()=>{if(fb)fb.textContent='';},3000);});
const commentsBack=document.getElementById('btn-comments-back');if(commentsBack)commentsBack.addEventListener('pointerdown',()=>{Audio.menuClick();UI.showScreen('screen-settings');});
// Codes screen
const viewCodesBtn=document.getElementById('btn-view-codes');if(viewCodesBtn)viewCodesBtn.addEventListener('pointerdown',()=>{Audio.menuClick();renderCodesScreen();UI.showScreen('screen-codes');});
const codesBack=document.getElementById('btn-codes-back');if(codesBack)codesBack.addEventListener('pointerdown',()=>{Audio.menuClick();UI.showScreen('screen-settings');});
UI.showScreen('screen-menu');
console.log('--- INIT FINISHED SUCCESSFULLY ---');
} catch(e) { console.error('CRITICAL INIT ERROR:', e); alert('init fail: ' + e.message + '\n' + e.stack); }
}
document.addEventListener('DOMContentLoaded',init);
