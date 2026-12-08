const earthView={zoom:1,x:0,y:0};
function project(lon,lat){return [(lon+180)/360*1600,(90-lat)/180*800]}
function screenPoint(lon,lat){const [x,y]=project(lon,lat);return [x*earthView.zoom+earthView.x,y*earthView.zoom+earthView.y]}
function map(){const cv=document.getElementById('map'),ctx=cv.getContext('2d'),v=earthView;ctx.clearRect(0,0,1600,800);ctx.fillStyle='#0b2635';ctx.fillRect(0,0,1600,800);ctx.save();ctx.translate(v.x,v.y);ctx.scale(v.zoom,v.zoom);ctx.strokeStyle='#29424a';ctx.lineWidth=.7/v.zoom;for(let lon=-180;lon<=180;lon+=30){const [x]=project(lon,0);ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,800);ctx.stroke()}for(let lat=-60;lat<=60;lat+=30){const [,y]=project(0,lat);ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(1600,y);ctx.stroke()}
ctx.fillStyle=world.conditions.climate<25?'#91aaa4':world.conditions.climate>80?'#84744b':'#38594b';ctx.strokeStyle='#799381';ctx.lineWidth=.8/v.zoom;for(const polygon of EARTH_LAND){ctx.beginPath();for(const ring of polygon){ring.forEach(([lon,lat],i)=>{const [x,y]=project(lon,lat);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)});ctx.closePath()}ctx.fill('evenodd');ctx.stroke()}ctx.restore();
// Convert display pixels to canvas units so markers remain usable on a phone.
const width = cv.getBoundingClientRect().width || cv.width;
const unit = cv.width / width;
const sites = world.civs.map(civ => {
  const [x, y] = screenPoint(civ.lon, civ.lat);
  return { civ, x, y };
});
// Peaceful contact routes: faint lines between trading partners.
ctx.strokeStyle = 'rgba(214, 226, 196, 0.22)';
ctx.lineWidth = 1 * unit;
for (const [id, partners] of Object.entries(world.contacts?.links || {})) {
  const a = sites[id];
  for (const other of partners) {
    const b = sites[other];
    if (other < Number(id) || !a || !b || !a.civ.pop || !b.civ.pop || Contacts.hostile(a.civ, b.civ)) continue;
    if (Math.abs(a.x - b.x) > cv.width * earthView.zoom / 2) continue;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
}
for (const war of world.wars) {
  if (war.end !== null) continue;
  const a = sites[war.attacker], b = sites[war.defender];
  ctx.strokeStyle = '#ef947e';
  ctx.lineWidth = 1.5 * unit;
  ctx.setLineDash([5 * unit, 4 * unit]);
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
}
ctx.setLineDash([]);
const visible = sites.filter(site => site.x >= 0 && site.x <= cv.width && site.y >= 0 && site.y <= cv.height);
for (const { civ, x, y } of visible) {
  const occupied = civ.conqueredBy !== null;
  const color = occupied ? Politics.ruler(world, civ).color : civ.pop ? civ.color : '#859292';
  const radius = (6 + Math.log10(1 + civ.pop / 1000) * 4) * unit;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = color + '28';
  ctx.fill();
  ctx.fillStyle = color;
  if (occupied) {
    ctx.fillRect(x - 4 * unit, y - 4 * unit, 8 * unit, 8 * unit);
  } else {
    ctx.beginPath();
    ctx.arc(x, y, 3.8 * unit, 0, Math.PI * 2);
    ctx.fill();
  }
}
// Give each place a readable label where there is room, keeping markers clear.
if (width >= 600 || v.zoom >= 2) {
  ctx.font = (13 * unit) + 'px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const occupied = visible.map(({ x, y }) => ({ x, y, halfWidth: 5 * unit, halfHeight: 6 * unit }));
  for (const { civ, x, y } of visible) {
    const halfWidth = (ctx.measureText(civ.name)?.width || civ.name.length * 7 * unit) / 2 + 3 * unit;
    for (const dy of [15, -15, 30, -30]) {
      const cy = y + dy * unit, halfHeight = 8 * unit;
      if (x - halfWidth < 0 || x + halfWidth > cv.width || cy - halfHeight < 0 || cy + halfHeight > cv.height) continue;
      if (occupied.some(box => Math.abs(x - box.x) < halfWidth + box.halfWidth && Math.abs(cy - box.y) < halfHeight + box.halfHeight)) continue;
      ctx.lineWidth = 3 * unit;
      ctx.strokeStyle = '#0b2027';
      ctx.fillStyle = '#f2f3de';
      ctx.strokeText(civ.name, x, cy);
      ctx.fillText(civ.name, x, cy);
      occupied.push({ x, y: cy, halfWidth, halfHeight });
      break;
    }
  }
}
document.getElementById('zoomLevel').textContent=Math.round(v.zoom*100)+'%';}
function clampView(){const v=earthView;v.x=Math.max(1600*(1-v.zoom),Math.min(0,v.x));v.y=Math.max(800*(1-v.zoom),Math.min(0,v.y))}
function zoomMap(factor,px=800,py=400){const v=earthView,z=Math.max(1,Math.min(8,v.zoom*factor)),ratio=z/v.zoom;v.x=px-(px-v.x)*ratio;v.y=py-(py-v.y)*ratio;v.zoom=z;clampView();map()}
function setupEarthMap(){const cv=document.getElementById('map');if(typeof ResizeObserver==='function')new ResizeObserver(map).observe(cv);let drag=null,moved=false;const coords=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*1600,(e.clientY-r.top)/r.height*800]};cv.addEventListener('pointerdown',e=>{const [x,y]=coords(e);drag={x,y,startX:x,startY:y};moved=false;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(!drag)return;const [x,y]=coords(e);if(Math.hypot(x-drag.startX,y-drag.startY)>5)moved=true;earthView.x+=x-drag.x;earthView.y+=y-drag.y;drag.x=x;drag.y=y;clampView();map()});cv.addEventListener('pointerup',e=>{drag=null;if(moved)return;const [x,y]=coords(e);let best=-1,d=Infinity;world.civs.forEach((c,i)=>{const [cx,cy]=screenPoint(c.lon,c.lat),dist=Math.hypot(cx-x,cy-y);if(dist<d){best=i;d=dist}});if(d<20*cv.width/cv.getBoundingClientRect().width)openSettlement(best)});cv.addEventListener('pointercancel',()=>drag=null);cv.addEventListener('wheel',e=>{e.preventDefault();const [x,y]=coords(e);zoomMap(e.deltaY<0?1.15:1/1.15,x,y)},{passive:false});cv.addEventListener('keydown',e=>{if(e.key==='+'||e.key==='=')zoomMap(1.4);else if(e.key==='-')zoomMap(1/1.4);else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){earthView.x+=e.key==='ArrowLeft'?80:e.key==='ArrowRight'?-80:0;earthView.y+=e.key==='ArrowUp'?80:e.key==='ArrowDown'?-80:0;clampView();map()}else return;e.preventDefault()});document.getElementById('zoomIn').onclick=()=>zoomMap(1.5);document.getElementById('zoomOut').onclick=()=>zoomMap(1/1.5);document.getElementById('fitMap').onclick=()=>{Object.assign(earthView,{zoom:1,x:0,y:0});map()};document.getElementById('expandMap').onclick=async()=>{const frame=document.getElementById('earthFrame');try{if(document.fullscreenElement)await document.exitFullscreen();else await frame.requestFullscreen()}catch{document.getElementById('status').textContent='Fullscreen is unavailable in this browser; use the zoom controls.'}};document.addEventListener('fullscreenchange',()=>{document.getElementById('expandMap').textContent=document.fullscreenElement?'Exit fullscreen':'Expand map'});}
