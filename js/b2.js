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
