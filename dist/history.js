(function(root){
'use strict';
// Astronomical years internally: 0 = 1 BCE, 1 = 1 CE. No displayed year zero.
const Calendar={toHistorical:y=>y<=0?y-1:y,fromHistorical:y=>y<0?y+1:y,format:y=>y<=0?`${(1-y).toLocaleString('en')} BCE`:`${y} CE`};
const source={flight:'https://www.nasa.gov/history/120-years-ago-the-first-powered-flight-at-kitty-hawk/',computing:'https://www.computerhistory.org/timeline/1946/',space:'https://www.nasa.gov/history/dawn-of-the-space-age/',penicillin:'https://www.sciencehistory.org/education/scientific-biographies/alexander-fleming/',origins:'https://humanorigins.si.edu/human-characteristics/tools-food',archery:'https://www.science.org/doi/10.1126/sciadv.add4675',pottery:'https://pubmed.ncbi.nlm.nih.gov/22745428/',farming:'https://humanorigins.si.edu/human-characteristics/humans-change-world',writing:'https://sites.utexas.edu/dsb/tokens/the-evolution-of-writing/',timeline:'https://web.engr.oregonstate.edu/~funkk/Courses/TGL/Resources/history_of_tech_v4.pdf',china:'https://afe.easia.columbia.edu/songdynasty-module/tech-gunpowder.html',modern:'https://designmuseum.nl/en/verdieping-item/timeline-development-of-technology/',vaccine:'https://www.gov.uk/government/publications/vaccination-timeline/vaccination-timeline-from-1796-to-present',web:'https://home.cern/science/computing/the-birth-of-the-web/short-history-web/'};
// Dates are rounded reference markers, not claims that adoption happened everywhere at once.
const rows=[
 ['stone','Stone tools',-2600000,'Food',.05,'origins','Early stone-tool traditions; older tools are also known.'],
 ['fire','Control of fire',-790000,'Food',.12,'origins','Early evidence of controlled fire; its beginnings remain debated.'],
 ['archery','Bow and arrow',-62000,'Food',.08,'archery','Approximate marker for evidence from southern Africa around 64,000 years ago.'],
 ['pottery','Pottery',-18000,'Food',.08,'pottery','Containers improve cooking and food storage.'],
 ['farming','Agriculture',-10000,'Food',.30,'farming','Cultivation emerged independently in several regions.'],
 ['copper','Copper working',-6400,'Production',.06,'timeline','An early reference for casting copper.'],
 ['sailing','Sailing',-3500,'Production',.08,'timeline','Sails extend transport beyond human and animal power.'],
 ['wheel','Wheel and axle',-3500,'Production',.12,'timeline','Wheeled transport appears in the fourth millennium BCE.'],
 ['bronze','Bronze working',-3300,'Production',.10,'timeline','A rounded Bronze Age marker; regional chronologies differ.'],
 ['writing','Writing',-3200,'Research',.12,'writing','Durable records allow knowledge to accumulate.'],
 ['glass','Glassmaking',-2000,'Production',.05,'timeline','Glass becomes a useful manufactured material.'],
 ['irrigation','Large-scale irrigation',-1900,'Food',.18,'timeline','A reference to major irrigation works, rather than the first use of irrigation.'],
 ['iron','Cast iron',-300,'Production',.14,'timeline','Cast iron expands the range of durable tools and equipment.'],
 ['paper','Papermaking',-140,'Research',.10,'timeline','Early paper evidence predates later improvements attributed to Cai Lun.'],
 ['watermill','Water mills',-100,'Production',.12,'timeline','Flowing water powers mechanical work.'],
 ['steel','Steelmaking',400,'Production',.12,'timeline','A marker for improved steel production, not its earliest occurrence.'],
 ['gunpowder','Gunpowder',850,'Production',.06,'timeline','Chinese experimentation leads to gunpowder; formulas are documented by 1044 CE.'],
 ['printing','Movable type',1040,'Research',.18,'timeline','Reusable type develops in China before European printing presses.'],
 ['compass','Navigational compass',1086,'Production',.08,'timeline','Magnetic navigation supports long-distance voyages.'],
 ['clock','Mechanical clocks',1280,'Production',.06,'timeline','Mechanical timekeeping changes coordination of work.'],
 ['press','Printing press',1450,'Research',.20,'timeline','A marker for the spread of European movable-type presses.'],
 ['steam','Improved steam engine',1776,'Production',.25,'modern','Watt-era engines expand practical industrial power.'],
 ['vaccination','Vaccination',1796,'Health',.12,'vaccine','Smallpox vaccination opens a new route to disease prevention.'],
 ['motor','Electric motor',1837,'Production',.18,'modern','An early patented motor illustrates the rise of electrical machinery.'],
 ['telephone','Telephone',1876,'Research',.12,'modern','Voice communication connects distant communities.'],
 ['lighting','Practical electric lighting',1879,'Production',.12,'modern','A milestone in practical lighting, following earlier experiments.'],
 ['radio','Radio communication',1899,'Research',.12,'modern','Long-distance wireless communication develops through many contributors.'],
 ['flight','Powered flight',1903,'Production',.14,'flight','Controlled powered flight opens a new form of transportation.'],
 ['penicillin','Penicillin',1928,'Health',.16,'penicillin','Discovery of penicillin precedes its later development into a widely available medicine.'],
 ['computer','Electronic computing',1946,'Research',.25,'computing','The public unveiling of ENIAC marks a major computing milestone.'],
 ['satellite','Artificial satellites',1957,'Research',.15,'space','Sputnik 1 marks the beginning of the satellite era.'],
 ['web','World Wide Web',1989,'Research',.30,'web','Linked information systems make sharing knowledge easier.']
];
rows.sort((a,b)=>a[2]-b[2]);
const catalog=rows.map(([id,name,year,kind,bonus,ref,note])=>({id,name,year:Calendar.fromHistorical(year),kind,bonus,source:source[ref],note}));
const Discoveries={catalog,
 ensure(w){for(const c of w.civs){if(!c.discoveries){c.discoveries={};for(const d of catalog)if(d.year<=w.year)c.discoveries[d.id]={year:w.year,inherited:true};const next=this.next(c),i=catalog.indexOf(next);c.research=next?Math.max(0,w.year-(catalog[i-1]?.year??w.year)):0;}this.update(c)}},
 update(c){c.tech=Object.keys(c.discoveries).length/catalog.length*8;c.era=c.discoveries.web?8:c.discoveries.motor?7:c.discoveries.steam?6:c.discoveries.printing?5:c.discoveries.writing?4:c.discoveries.bronze?3:c.discoveries.farming?2:c.discoveries.fire?1:0;},
 next(c){return catalog.find(d=>!c.discoveries[d.id])},
 cost(c){const next=this.next(c);if(!next)return 1;const i=catalog.indexOf(next);return Math.max(20,next.year-(catalog[i-1]?.year??next.year-100));},
 effects(c){const result={Food:1,Production:1,Health:0,Research:1};for(const d of catalog)if(c.discoveries[d.id])result[d.kind]+=d.bonus;return result;},
 gain(w,c,amount=1){if(c.pop<=0)return;const next=this.next(c);if(!next)return;const effects=this.effects(c);const contacts=root.Contacts||(typeof require==='function'?require('./contact.js'):null),teachers=contacts?contacts.teachers(w,c,next):[];const diffusion=teachers.length?2+.5*Math.min(2,teachers.length-1):1;const rate=diffusion*(w.conditions.innovation/50)*(.6+w.conditions.cooperation/100)*Math.max(.2,Math.min(1.2,c.food))*effects.Research;c.research+=amount*rate;if(c.research>=this.cost(c)){c.research-=this.cost(c);c.discoveries[next.id]=teachers.length?{year:w.year,inherited:false,from:teachers[0].id}:{year:w.year,inherited:false};this.update(c);w.log(teachers.length?c.name+' adopts '+next.name+' from '+teachers[0].name+'.':c.name+' discovers '+next.name+'.');}},
 validate(w){const ids=new Set(catalog.map(d=>d.id));for(const c of w.civs){if(!c.discoveries||!Number.isFinite(c.research)||c.research<0)throw Error('Invalid research');for(const [id,v]of Object.entries(c.discoveries))if(!ids.has(id)||!Number.isFinite(v.year)||typeof v.inherited!=='boolean'||(v.from!==undefined&&(!Number.isInteger(v.from)||!w.civs[v.from])))throw Error('Invalid discovery');}}
};
root.Calendar=Calendar;root.Discoveries=Discoveries;if(typeof module!=='undefined')module.exports={Calendar,Discoveries};
})(typeof window!=='undefined'?window:globalThis);
