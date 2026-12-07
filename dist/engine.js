(function(root){
'use strict';
const People=root.People||(typeof require==='function'?require('./people.js'):null);
const {Calendar,Discoveries}=root.Discoveries?root:require('./history.js');
const colors=['#e1bd77','#79ceb8','#aeb0ee','#e79687','#a9cf7a'];
const regions=[['Nile Valley',31,27],['Mesopotamia',44,33],['Indus Valley',69,28],['Yellow River',112,35],['Mesoamerica',-99,19]];
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
class World{
 constructor(seed=12345,startYear=-10000){this.seed=seed>>>0;this.rng=this.seed;this.year=Calendar.fromHistorical(startYear);this.startYear=this.year;this.conditions={climate:55,resources:60,cooperation:65,innovation:50,fertility:60,investment:25};this.health=90;this.rain=0;this.civs=regions.map(([name,lon,lat],i)=>({name,lon,lat,color:colors[i],pop:8000+i*1700,tech:0,era:0,capital:3000,output:0,food:1,life:35,births:0,deaths:0,cohorts:[.24,.20,.17,.14,.10,.07,.045,.025,.008,.002].map(v=>v*(8000+i*1700))}));this.history=[];this.events=[];Discoveries.ensure(this);this.log('Five fictional regional societies begin their alternate history on Earth.');this.record();People.ensure(this)}
 random(){this.rng=(Math.imul(1664525,this.rng)+1013904223)>>>0;return this.rng/4294967296}
 log(text){this.events.unshift({year:this.year,text});this.events=this.events.slice(0,80)}
 record(){const row={year:this.year,pop:this.civs.reduce((s,c)=>s+c.pop,0)};if(this.history.at(-1)?.year===this.year)this.history[this.history.length-1]=row;else this.history.push(row);if(this.history.length>600)this.history=this.history.filter((_,i)=>i%2===0||i===this.history.length-1)}
 // Retain the decade API for existing integrations; UI requests annual steps explicitly.
 tick(years=10){if(!Number.isInteger(years)||years<1||years>10000)throw Error('Invalid time step');for(let i=0;i<years;i++)this.tickYear();this.record();return this}
 tickYear(){this.year++;const c=this.conditions;this.rain=Math.max(0,this.rain-1);const warmth=Math.max(.12,1-Math.abs(c.climate-53)/65);const industry=this.civs.reduce((s,x)=>s+x.tech,0)/5;this.health=clamp(this.health+((90-this.health)*.003-industry*.012+(c.cooperation-50)*.001)/10,8,100);
 for(const civ of this.civs){if(civ.pop<=0)continue;const effects=Discoveries.effects(civ),labor=civ.cohorts.slice(2,7).reduce((a,b)=>a+b,0);const productivity=1.8*Math.exp(civ.tech*.20)*effects.Production;const capitalBoost=1+Math.log1p(civ.capital/Math.max(1,labor))*.25;
 civ.output=labor*productivity*capitalBoost;const land=50000*(c.resources+10)/70*warmth*(.35+this.health/140);const foodOutput=Math.min(land*effects.Food,civ.output*.85)*(this.rain?1.4:1);civ.food=foodOutput/Math.max(1,civ.pop);const scarcity=clamp(1-civ.food,0,1),medicine=clamp(civ.tech/8*.65+effects.Health,0,.9);const tfr=1+c.fertility*.065,mothers=(civ.cohorts[2]+civ.cohorts[3])*.5;civ.births=mothers*tfr/20*(1-scarcity*.7);
 const mortality=[.22,.05,.06,.09,.16,.28,.48,.72,.91,1],next=Array(10).fill(0);next[0]=civ.births*(1-(.20*(1-medicine*.92)+scarcity*.35));let deaths=civ.births-next[0];
 for(let i=0;i<10;i++){const decadeRate=clamp(mortality[i]*(1-medicine*.75)+scarcity*.45,0,.999);const survivors=civ.cohorts[i]*Math.pow(1-decadeRate,.1);deaths+=civ.cohorts[i]-survivors;const moving=survivors*.1;next[i]+=survivors-moving;if(i<9)next[i+1]+=moving;else deaths+=moving;}
 civ.deaths=deaths;civ.cohorts=next;civ.pop=next.reduce((a,b)=>a+b,0);civ.life=0;let survival=1;for(let i=0;i<10;i++){civ.life+=survival*10;survival*=1-clamp(mortality[i]*(1-medicine*.75)+scarcity*.45,0,1)}
 civ.capital=Math.max(0,civ.capital*Math.pow(.60,.1)+Math.max(0,civ.output-civ.pop*.6)*(c.investment/100));
 if(this.random()<1-Math.pow(1-(100-c.cooperation)*.00006,.1)){civ.cohorts=civ.cohorts.map(n=>n*.85);civ.capital*=.8;this.log('Conflict in '+civ.name+' destroys lives and capital.')}if(this.random()<1-Math.pow(1-.0015,.1)){civ.cohorts=civ.cohorts.map(n=>n*.78);this.log('A failed harvest strikes '+civ.name+'.')}civ.pop=civ.cohorts.reduce((a,b)=>a+b,0);if(civ.pop<100){civ.pop=0;civ.cohorts.fill(0);this.log(civ.name+' is abandoned.')}Discoveries.gain(this,civ);}
 People.tick(this);if((this.year-this.startYear)%10===0)this.record();return this;
 }
 intervene(type){if(type==='rain'){this.rain=100;this.log('A century of generous rainfall begins.')}if(type==='plague'){People.outbreak(this);this.civs.forEach(c=>{c.pop*=.65;c.cohorts=c.cohorts.map(n=>n*.65)});this.log('An outbreak reduces the population by 35%.')}if(type==='discovery'){Discoveries.spark(this);this.log('A shared insight adds 25% of the next discovery’s research cost.')}this.record()}
 static restore(data){if(!data||![2,3,4].includes(data.version)||!data.world)throw Error('Invalid save');const w=JSON.parse(JSON.stringify(data.world));if(!Number.isFinite(w.year)||!Number.isFinite(w.rng)||!Array.isArray(w.civs)||w.civs.length!==5||!Array.isArray(w.history)||!Array.isArray(w.events)||!Number.isFinite(w.health)||!Number.isFinite(w.rain))throw Error('Invalid world');for(const key of ['climate','resources','cooperation','innovation','fertility','investment'])if(!Number.isFinite(w.conditions?.[key])||w.conditions[key]<0||w.conditions[key]>100)throw Error('Invalid conditions');w.civs.forEach(c=>{if(!Array.isArray(c.cohorts)||c.cohorts.length!==10||c.cohorts.some(n=>!Number.isFinite(n)||n<0)||!Number.isFinite(c.capital))throw Error('Invalid demographics');if(!Number.isFinite(c.pop)||c.pop<0||!Number.isFinite(c.tech)||c.tech<0||c.tech>8)throw Error('Invalid society')});
 if(data.version<4){w.year++;w.startYear=(w.history[0]?.year??w.year-1)+1;for(const e of [...w.history,...w.events])e.year++;if(w.people)for(const p of w.people.records){p.born++;if(p.died!==null)p.died++;for(const e of p.events)e.year++;}w.civs.forEach((c,i)=>{c.lon=regions[i][1];c.lat=regions[i][2];delete c.discoveries;delete c.research;});}
 if(!Number.isFinite(w.startYear))w.startYear=w.year;if(w.people)People.validate(w.people);const restored=Object.assign(new World(w.seed),w);if(!w.people){delete restored.people;People.ensure(restored)}Discoveries.ensure(restored);Discoveries.validate(restored);return restored;
 }
}
World.eras=['Early prehistory','Foraging societies','Agrarian societies','Metalworking societies','Classical technologies','Medieval technologies','Industrial technologies','Electrical technologies','Information age'];
World.regions=regions;root.World=World;if(typeof module!=='undefined')module.exports=World;
})(typeof window!=='undefined'?window:globalThis);
