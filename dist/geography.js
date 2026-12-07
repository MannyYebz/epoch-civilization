(function(root){
'use strict';
const land=typeof EARTH_LAND!=='undefined'?EARTH_LAND:require('./earth-data.js');
const bounds=land.map(p=>{const xs=p[0].map(v=>v[0]),ys=p[0].map(v=>v[1]);return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]});
function inside(ring,x,y){let hit=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [xi,yi]=ring[i],[xj,yj]=ring[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)hit=!hit;}return hit;}
const Geography={
 isLand(lon,lat){if(!Number.isFinite(lon)||!Number.isFinite(lat))return false;return land.some((p,i)=>{const [x0,y0,x1,y1]=bounds[i];return lon>=x0&&lon<=x1&&lat>=y0&&lat<=y1&&inside(p[0],lon,lat)&&!p.slice(1).some(h=>inside(h,lon,lat))})},
 nearby(w,c){for(let i=0;i<80;i++){const angle=w.random()*Math.PI*2,radius=1+w.random()*7;const lon=((c.lon+Math.cos(angle)*radius+540)%360)-180,lat=Math.max(-70,Math.min(75,c.lat+Math.sin(angle)*radius));if(this.isLand(lon,lat))return {lon,lat}}return null;}
};root.Geography=Geography;if(typeof module!=='undefined')module.exports=Geography;
})(typeof window!=='undefined'?window:globalThis);
