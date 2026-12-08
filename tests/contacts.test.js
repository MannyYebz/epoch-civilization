const test=require('node:test'),assert=require('node:assert/strict');
const World=require('../dist/engine.js'),Contacts=require('../dist/contact.js'),People=require('../dist/people.js'),Politics=require('../dist/politics.js');
const {Discoveries}=require('../dist/history.js');
function pair(seed=5){const w=new World(seed,-1000),a=w.civs[0],b=w.civs[1];b.lon=a.lon+2;b.lat=a.lat;b.territories[0].lon=b.lon;b.territories[0].lat=b.lat;Contacts.refresh(w);return {w,a,b};}

test('nearby societies connect; distant ones need sea travel',()=>{const {w,a,b}=pair();assert(w.contacts.links[a.id].includes(b.id));assert(w.contacts.links[b.id].includes(a.id));const americas=w.civs[4];assert(!Contacts.of(w,americas).some(c=>c===a));for(const c of [a,americas])for(const id of ['sailing','compass','steam','flight'])c.discoveries[id]={year:w.year,inherited:false};Contacts.refresh(w);assert(Contacts.of(w,americas).includes(a));});

test('partner counts stay bounded in crowded worlds',()=>{const w=new World(9,-1000),a=w.civs[0];for(let i=0;i<40;i++){a.pop=100000;a.cohorts=Array(10).fill(10000);w.foundCivilization(a);}Contacts.refresh(w);Contacts.validate(w);for(const list of Object.values(w.contacts.links)){assert(list.length<=Contacts.PARTNERS*3);assert.equal(new Set(list).size,list.length);}});

test('trade raises output within a cap and stops during war',()=>{const {w,a,b}=pair();const t=Contacts.trade(w,a);assert(t>1&&t<=1.25);Politics.declare(w,a,b);assert(!Contacts.partners(w,a).includes(b));});

test('ideas diffuse faster from partners and record their source',()=>{const run=teach=>{const {w,a,b}=pair(11);const next=Discoveries.next(a);if(teach)b.discoveries[next.id]={year:w.year,inherited:false};else delete b.discoveries[next.id];let years=0;while(!a.discoveries[next.id]&&years<5000){w.year++;Discoveries.gain(w,a);years++;}return {years,record:a.discoveries[next.id],b};};const taught=run(true),alone=run(false);assert(taught.years<alone.years);assert.equal(taught.record.from,taught.b.id);assert.equal(alone.record.from,undefined);});

test('outbreaks travel only along contact routes',()=>{const {w,a,b}=pair();const americas=w.civs[4];const before=americas.pop;let r=0;w.random=()=>[0,0,0,0][r++]??.99;const reached=w.outbreak();assert(reached.has(a.id));assert(!reached.has(americas.id));assert.equal(americas.pop,before);assert(w.people.records.filter(p=>p.civ===americas.id).every(p=>p.cause!=='outbreak'));assert(w.events[0].text.includes('spontaneous outbreak'));});

test('contacts survive save and replay deterministically',()=>{const w=new World(14,-1000);w.tick(25);const copy=World.restore(JSON.parse(JSON.stringify({version:7,world:w})));assert.deepEqual(copy.contacts,w.contacts);w.tick(40);copy.tick(40);assert.equal(JSON.stringify(w),JSON.stringify(copy));const legacy=JSON.parse(JSON.stringify({version:7,world:w}));delete legacy.world.contacts;assert(World.restore(legacy).contacts);const bad=JSON.parse(JSON.stringify({version:7,world:w}));bad.world.contacts.links[0]=[999];assert.throws(()=>World.restore(bad),/Invalid contacts/);});

test('incremental resident index matches a full rebuild',()=>{const w=new World(3,-1000);w.tick(60);const index=People.index(w);assert.equal(index.byId.size,w.people.records.length);for(const p of w.people.records){assert.equal(index.byId.get(p.id),p);for(const parent of p.parents)assert(index.children.get(parent).includes(p));}});
