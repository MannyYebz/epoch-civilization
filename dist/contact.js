(function(root){
'use strict';
// Contact network: which living societies can reach one another, and what flows between them.
// Links are refreshed once a decade and stored on the world, so saves replay exactly.
const Geography=root.Geography||(typeof require==='function'?require('./geography.js'):null);
const tiers=[['flight',20040,true],['steam',6000,true],['compass',4000,true],['sailing',1500,true],['wheel',900,false]];
const PARTNERS=6,LOCAL_KM=3000,CELL=10,routes=new Map();
const distance=(a,b)=>{const r=Math.PI/180,dlat=(b.lat-a.lat)*r,dlon=(b.lon-a.lon)*r;return 6371*2*Math.asin(Math.sqrt(Math.min(1,Math.sin(dlat/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dlon/2)**2)))};
const cellOf=(lon,lat)=>[Math.floor((lon+180)/CELL),Math.floor((lat+90)/CELL)];
const Contacts={
 PARTNERS,
 // Reach of a society: the best transport milestone it knows. Sea travel needs sailing or later.
 reach(c){const known=c.discoveries||{};for(const [id,km,sea] of tiers)if(known[id])return {km,sea,tier:id};return {km:600,sea:false,tier:'foot'};},
 // Territory coordinates never move, so overland results are cached for the session.
 overland(x,y){const key=x.lon+','+x.lat+'>'+y.lon+','+y.lat;if(routes.has(key))return routes.get(key);const km=distance(x,y),steps=Math.max(12,Math.ceil(km/75));let dlon=y.lon-x.lon;if(dlon>180)dlon-=360;if(dlon<-180)dlon+=360;let ok=true;for(let i=1;i<steps&&ok;i++)ok=Geography.isLand(((x.lon+dlon*i/steps+540)%360)-180,x.lat+(y.lat-x.lat)*i/steps);routes.set(key,ok);return ok;},
 // Each society links to its nearest reachable neighbours; links are mutual.
 refresh(w){const living=w.civs.filter(c=>c.pop>0&&c.territories.length),grid=new Map(),points=[];for(const c of living)for(const t of c.territories){const [gx,gy]=cellOf(t.lon,t.lat),key=gx+','+gy,pt={civ:c,t};points.push(pt);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(pt);}
 const links=new Map(living.map(c=>[c.id,new Set()]));
 for(const a of living){const ra=this.reach(a),best=new Map(),consider=pts=>{for(const {civ:b,t:y} of pts){if(b===a)continue;for(const x of a.territories){const d=distance(x,y),prev=best.get(b.id);if(d<ra.km&&(!prev||d<prev.d))best.set(b.id,{b,x,y,d});}}};
  const radius=Math.min(ra.km,LOCAL_KM),dy=Math.ceil(radius/111/CELL);for(const x of a.territories){const [gx,gy]=cellOf(x.lon,x.lat),dx=Math.min(18,Math.ceil(radius/(111*Math.max(.1,Math.cos(x.lat*Math.PI/180)))/CELL));for(let i=-dx;i<=dx;i++)for(let j=-dy;j<=dy;j++){const cell=grid.get(((gx+i)%36+36)%36+','+(gy+j));if(cell)consider(cell);}}
  if(ra.km>LOCAL_KM&&best.size<PARTNERS)consider(points);
  let found=0;for(const {b,x,y,d} of [...best.values()].sort((p,q)=>p.d-q.d||p.b.id-q.b.id)){if(found>=PARTNERS)break;const rb=this.reach(b);if(d>=Math.min(ra.km,rb.km))continue;if(!(ra.sea&&rb.sea)&&!this.overland(x,y))continue;links.get(a.id).add(b.id);links.get(b.id).add(a.id);found++;}}
 w.contacts={year:w.year,links:Object.fromEntries([...links].map(([id,set])=>[id,[...set].sort((p,q)=>p-q)]))};return w.contacts;},
 ensure(w){if(!w.contacts||typeof w.contacts.links!=='object')this.refresh(w);},
 validate(w){if(!w.contacts)return;if(!Number.isFinite(w.contacts.year)||typeof w.contacts.links!=='object')throw Error('Invalid contacts');for(const [id,list] of Object.entries(w.contacts.links))if(!w.civs[id]||!Array.isArray(list)||list.some(n=>!Number.isInteger(n)||!w.civs[n]||n===Number(id)))throw Error('Invalid contacts');},
 hostile(a,b){return a.warId!==null&&a.warId!==undefined&&a.warId===b.warId;},
 of(w,c){this.ensure(w);return (w.contacts.links[c.id]||[]).map(id=>w.civs[id]).filter(p=>p.pop>0);},
 partners(w,c){return this.of(w,c).filter(p=>!this.hostile(c,p));},
 // Peaceful partners raise productivity through exchange. Smaller partners add less, and gains
 // saturate smoothly toward +25% so well-connected hubs stay distinguishable from the periphery.
 trade(w,c){let ties=0;for(const p of this.partners(w,c))ties+=.12*Math.sqrt(Math.min(1,p.pop/Math.max(1,c.pop)));return 1+.25*(1-Math.exp(-ties));},
 // Partners that already know a milestone make adopting it faster than inventing it.
 teachers(w,c,discovery){return this.partners(w,c).filter(p=>p.discoveries?.[discovery.id]);},
 // An outbreak starts in one society and travels along contacts, weakening with each hop.
 spread(w,origin,severity=.35){const reached=new Map([[origin.id,severity]]),queue=[origin];while(queue.length){const c=queue.shift(),s=reached.get(c.id)*.7;if(s<.05)continue;for(const p of this.of(w,c))if(!reached.has(p.id)&&w.random()<.75){reached.set(p.id,s);queue.push(p);}}return reached;}
};
root.Contacts=Contacts;if(typeof module!=='undefined')module.exports=Contacts;
})(typeof window!=='undefined'?window:globalThis);
