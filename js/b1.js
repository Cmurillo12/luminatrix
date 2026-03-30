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
