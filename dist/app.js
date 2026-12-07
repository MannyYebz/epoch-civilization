const $=id=>document.getElementById(id);let world=new World(Math.floor(Math.random()*1000000)),running=false;const fmt=n=>Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1}).format(n);const date=Calendar.format;const observations=[['climate','Temperature'],['resources','Resource abundance'],['cooperation','Cooperation'],['innovation','Innovation'],['fertility','Fertility'],['investment','Investment rate']];
function renderConditions(){const panel=$('conditions');panel.replaceChildren();for(const [key,label]of observations){const row=document.createElement('div');row.className='observation';const heading=document.createElement('div'),name=document.createElement('span'),value=document.createElement('strong');name.textContent=label;value.textContent=key==='fertility'?(1+world.conditions[key]*.065).toFixed(1)+' children':Math.round(world.conditions[key])+'%';heading.append(name,value);const meter=document.createElement('meter');meter.min=0;meter.max=100;meter.value=world.conditions[key];meter.setAttribute('aria-label',label+' (observation only)');row.append(heading,meter);panel.append(row)}}
function renderSetup() {
  const locked = world.started;
  const year = String(Calendar.toHistorical(world.startYear));
  const era = $('startEra');
  if (!Array.from(era.children).some(option => String(option.value) === year)) {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = date(world.startYear);
    era.append(option);
  }
  era.value = year;
  era.disabled = locked;
  $('emergenceToggle').checked = world.setup.allowEmergence;
  $('emergenceToggle').disabled = locked;
  $('setupOptions').hidden = locked;
  const emergence = world.setup.allowEmergence ? 'enabled' : 'disabled';
  $('setupStatus').textContent = locked
    ? 'Observing only · Started ' + date(world.startYear) + ' · Emergence ' + emergence
    : 'Starting or advancing time locks these settings.';
  $('play').textContent = running ? 'Pause' : locked ? 'Resume' : 'Start simulation';
}
$('emergenceToggle').onchange=e=>{if(world.started){renderSetup();return}world.configureSetup({allowEmergence:e.target.checked});renderSetup()};
$('startEra').onchange=e=>{if(world.started){renderSetup();return}const year=Number(e.target.value);if(!Number.isInteger(year)||year===0)return;world=new World(world.seed,year,world.setup);selectedPerson=null;selectedCiv=0;syncSettlementOptions();render();};
function chart(){ $('chartStart').textContent=date(world.history[0].year); $('chartEnd').textContent=date(world.year); const cv=$('chart'),ctx=cv.getContext('2d'),h=cv.height,w=cv.width,data=world.history;ctx.clearRect(0,0,w,h);const max=Math.max(1,...data.map(d=>d.pop))*1.15;ctx.strokeStyle='#293b40';for(let y=20;y<h;y+=45){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}ctx.beginPath();data.forEach((d,i)=>{const x=(d.year-data[0].year)/Math.max(1,data.at(-1).year-data[0].year)*w,y=h-10-d.pop/max*(h-20);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.strokeStyle='#d8e8a0';ctx.lineWidth=2;ctx.stroke();ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#d8e8a033');g.addColorStop(1,'#d8e8a000');ctx.fillStyle=g;ctx.fill();}
function renderWars(){const panel=$('wars');panel.replaceChildren();const wars=world.wars.filter(w=>w.end===null).concat(world.wars.filter(w=>w.end!==null).slice(-5).reverse());$('conflictReport').hidden = wars.length === 0;
  const active = wars.filter(war => war.end === null).length;
  $('warCount').textContent = active ? active + ' active' : world.wars.length + ' recorded';
  for(const war of wars){const row=document.createElement('div');row.className='event';const title=document.createElement('b');title.textContent=world.civs[war.attacker].name+' vs '+world.civs[war.defender].name;row.append(title,document.createTextNode(date(war.start)+' · '+(war.end===null?'Ongoing · '+(world.year-war.start)+' years':war.result+' · '+date(war.end))+' · '+fmt(war.losses)+' war deaths'));panel.append(row)}}
function render(){renderWars();renderSetup();if(typeof syncSettlementOptions==='function')syncSettlementOptions();renderConditions();const alive=world.civs.filter(c=>c.pop>0),avg=alive.reduce((s,c)=>s+c.tech,0)/Math.max(1,alive.length);$('year').textContent=date(world.year);$('era').textContent=World.eras[Math.round(alive.reduce((s,c)=>s+c.era,0)/Math.max(1,alive.length))];$('population').textContent=fmt(world.civs.reduce((s,c)=>s+c.pop,0));$('societies').textContent=alive.length.toLocaleString('en');$('societies').title=world.civs.length+' civilizations formed in this history';$('knowledge').textContent=Math.round(avg/8*100)+'%';$('health').textContent=Math.round(world.health)+'%';const total=alive.reduce((s,c)=>s+c.pop,0);$('output').textContent=fmt(alive.reduce((s,c)=>s+c.output,0));$('life').textContent=total?(alive.reduce((s,c)=>s+c.life*c.pop,0)/total).toFixed(1)+' years':'—';$('food').textContent=total?(alive.reduce((s,c)=>s+c.food*c.pop,0)/total*100).toFixed(0)+'%':'—';$('workers').textContent=total?(alive.reduce((s,c)=>s+c.cohorts.slice(2,7).reduce((a,b)=>a+b,0),0)/total*100).toFixed(0)+'%':'—';$('civs').replaceChildren(...world.civs.map((c,i)=>{const d=document.createElement('button');d.className='civ';d.onclick=()=>openSettlement(i);d.title='Explore residents of '+c.name;const dot=document.createElement('i');dot.style.background=c.color;const name=document.createElement('span');name.textContent=c.name;const value=document.createElement('small');value.textContent=c.conqueredBy!==null?'Conquered · ruled by '+Politics.ruler(world,c).name:c.pop?fmt(c.pop)+' · '+(c.warId!==null?'At war':World.eras[c.era]):'Abandoned';d.append(dot,name,value);return d}));$('events').replaceChildren(...world.events.slice(0,20).map(e=>{const d=document.createElement('div');d.className='event';const b=document.createElement('b');b.textContent=date(e.year);d.append(b,document.createTextNode(e.text));return d}));$('eventCount').textContent=Math.min(world.events.length,20)+' recent';map();chart();if(typeof renderDiscoveries==='function')renderDiscoveries();if(typeof renderSettlement==='function')renderSettlement()}
function pause() {
  running = false;
  renderSetup();
}
function advanceYears(years) {
  pause();
  world.tick(years);
  $('status').textContent = 'Advanced ' + years.toLocaleString('en') + (years === 1 ? ' year' : ' years');
  render();
}
$('play').onclick = () => {
  if (!running) world.begin();
  running = !running;
  renderSetup();
  $('status').textContent = running ? '' : 'Paused';
};
$('step').onclick = () => advanceYears(Number($('stepSize').value));
setInterval(()=>{if(!running)return;world.tick(Number($('speed').value));render()},300);
$('reset').onclick=()=>{if(!confirm('Start a new world? Save first to keep this one.'))return;pause();world=new World(Math.floor(Math.random()*1000000),Calendar.toHistorical(world.startYear));selectedPerson=null;selectedCiv=0;syncSettlementOptions();render();$('status').textContent='New world ready'};
$('save').onclick=()=>{try{localStorage.setItem('epoch-world-v7',JSON.stringify({version:7,world}));$('status').textContent='World saved in this browser'}catch{$('status').textContent='Saving unavailable: browser storage is blocked'}};
$('load').onclick=()=>{try{const raw=localStorage.getItem('epoch-world-v7')||localStorage.getItem('epoch-world-v6')||localStorage.getItem('epoch-world-v5')||localStorage.getItem('epoch-world-v4')||localStorage.getItem('epoch-world-v3')||localStorage.getItem('epoch-world-v2');if(!raw){$('status').textContent='No saved world in this browser';return}world=World.restore(JSON.parse(raw));selectedPerson=null;selectedCiv=0;syncSettlementOptions();pause();render();$('status').textContent='Saved world restored'}catch{$('status').textContent='Could not load this save'}};
render();
