/* SAKURA DASH Atlas — schematic drawing of level blocks (one case per BlockType). World y is up; SVG y = -y. */
window.MapDraw=(function(){
'use strict';
var layers={tex:true};
function n2(v){return Math.round(v*100)/100}
function R(x,y,w,h,a){return '<rect x="'+n2(x-w/2)+'" y="'+n2(-y-h/2)+'" width="'+n2(w)+'" height="'+n2(h)+'" '+(a||'')+'/>'}
function L(x1,y1,x2,y2,a){return '<line x1="'+n2(x1)+'" y1="'+n2(-y1)+'" x2="'+n2(x2)+'" y2="'+n2(-y2)+'" '+(a||'')+'/>'}
function C(x,y,r,a){return '<circle cx="'+n2(x)+'" cy="'+n2(-y)+'" r="'+n2(r)+'" '+(a||'')+'/>'}
function T(x,y,s,t,a){return '<text x="'+n2(x)+'" y="'+n2(-y)+'" font-size="'+s+'" text-anchor="middle" dominant-baseline="central" '+(a||'fill="#fff"')+'>'+t+'</text>'}
function IMG(u,x,ytop,w,h,a){return '<image class="px" href="'+u+'" x="'+n2(x)+'" y="'+n2(-ytop)+'" width="'+n2(w)+'" height="'+n2(h)+'" preserveAspectRatio="none" '+(a||'')+'/>'}
var DASH='stroke-dasharray="0.4 0.3" fill="none"';
function drawBlock(b,m){var x=b.x,y=b.y,w=b.w,h=b.h,s=b.s==null?2:b.s,d=b.d==null?3.2:b.d,o='',i,n,a,r;
  switch(b.t){
  case 'Ground':var tex=m.deftex;for(i=0;i<m.zones.length;i++){var z=m.zones[i];if(x>=z.x0&&x<=z.x1&&y>=z.y0&&y<=z.y1){if(z.tex)tex=z.tex;break}}
    return R(x,y,w,h,'fill="'+(layers.tex?'url(#tx-'+tex+')':'#5d556e')+'" stroke="#0b0a10" stroke-width="0.06"')+L(x-w/2,y+h/2,x+w/2,y+h/2,'stroke="#ffffff" stroke-opacity=".35" stroke-width="0.1"');
  case 'Platform':return R(x,y,w,h,'fill="'+(layers.tex?'url(#tx-wood)':'#a47c52')+'" stroke="#3b2a18" stroke-width="0.06"')+L(x-w/2,y+h/2,x+w/2,y+h/2,'stroke="#e9c58f" stroke-width="0.12"');
  case 'Wall':return R(x,y,w,h,'fill="#4b5275" stroke="#aab4ff" stroke-width="0.08"');
  case 'Kill':o=R(x,y,w,h,'fill="#e5383b" fill-opacity="'+(h>6||w>40?.12:.4)+'" stroke="#e5383b" stroke-width="0.08" stroke-dasharray="0.3 0.2"');
    if(h<=2&&w<60){var p='',k=Math.max(2,Math.round(w/0.6));for(i=0;i<=k;i++){p+=n2(x-w/2+w*i/k)+','+n2(-(y+(i%2?h/2+0.35:h/2-0.05)))+' '}o+='<polyline points="'+p+'" fill="none" stroke="#ff9a9a" stroke-width="0.1"/>'}return o;
  case 'Lava':var wt=b.c==='water';return R(x,y,w,h,'fill="'+(wt?'#19a7a0':'#ff5a1f')+'" fill-opacity=".8"')+L(x-w/2,y+h/2,x+w/2,y+h/2,'stroke="'+(wt?'#9ff5ee':'#ffd23b')+'" stroke-width="0.18"');
  case 'Flood':var lv=d>=1;return R(x,y,w,h,'fill="'+(lv?'#ff5a1f':'#3b82f6')+'" fill-opacity=".1" stroke="'+(lv?'#ff5a1f':'#3b82f6')+'" stroke-width="0.12" stroke-dasharray="0.6 0.4"')+T(x,y,2.2,'⇧','fill="'+(lv?'#ff9a6a':'#8ab8ff')+'"');
  case 'MovingH':return L(x-d,y,x+d,y,'stroke="#ffd23b" stroke-width="0.07" stroke-dasharray="0.3 0.25"')+R(x,y,w,Math.max(h,.3),'fill="#d9b06f" stroke="#3b2a18" stroke-width="0.06"')+T(x,y+0.9,0.9,'↔','fill="#ffd23b"');
  case 'MovingV':return L(x,y-d,x,y+d,'stroke="#ffd23b" stroke-width="0.07" stroke-dasharray="0.3 0.25"')+R(x,y,w,Math.max(h,.3),'fill="#d9b06f" stroke="#3b2a18" stroke-width="0.06"')+T(x,y+0.9,0.9,'↕','fill="#ffd23b"');
  case 'Bounce':return R(x,y,w,Math.max(h,.3),'fill="#37d67a"')+T(x,y+0.8,1,'⇑','fill="#37d67a"');
  case 'Speed':return R(x,y,w,Math.max(h,.25),'fill="#ffd23b"')+T(x,y+0.7,0.9,'»','fill="#ffd23b"');
  case 'Wind':o=R(x,y,w,h,'fill="#7dd3fc" fill-opacity=".13" stroke="#7dd3fc" stroke-width="0.06" stroke-dasharray="0.3 0.3"');for(i=1;i<4;i++)o+=T(x,y-h/2+h*i/4,1.3,'↑','fill="#7dd3fc" fill-opacity=".8"');return o;
  case 'Fan':return R(x,y,w,h,'fill="#e0f2fe" fill-opacity=".12" stroke="#e0f2fe" stroke-width="0.06" stroke-dasharray="0.3 0.3"')+T(x,y,1.6,s<0?'⇐ ⇐':'⇒ ⇒','fill="#e0f2fe" fill-opacity=".85"');
  case 'Geyser':var stm=b.c==='steam';return R(x,y,w,h,'fill="'+(stm?'#ffffff':'#ff7a1a')+'" fill-opacity=".22" stroke="'+(stm?'#ffffff':'#ff7a1a')+'" stroke-width="0.08" stroke-dasharray="0.3 0.25"')+R(x,y-h/2+0.2,w,0.4,'fill="'+(stm?'#dbeafe':'#ff7a1a')+'"');
  case 'Conveyor':return R(x,y,w,h,'fill="#586174" stroke="#cbd5e1" stroke-width="0.07"')+T(x,y,Math.min(1.1,h*1.4+0.4),s<0?'‹ ‹ ‹':'› › ›','fill="#ffd23b"');
  case 'IceSlide':return R(x,y,w,h,'fill="#a5e1ff" stroke="#fff" stroke-width="0.07"')+T(x,y,Math.min(1.1,h),s<0?'‹ ‹':'› ›','fill="#1e5a85"');
  case 'Checkpoint':return L(x,y-h/2,x,y+h/2,'stroke="#34c26b" stroke-width="0.12" stroke-dasharray="0.4 0.3"')+'<polygon points="'+n2(x)+','+n2(-(y+h/2))+' '+n2(x+1.3)+','+n2(-(y+h/2-0.45))+' '+n2(x)+','+n2(-(y+h/2-0.9))+'" fill="#34c26b"/>';
  case 'Finish':return R(x,y,Math.max(w,.6),h,'fill="url(#chk)" stroke="#fff" stroke-width="0.06"')+T(x,y+h/2+1,1.5,'ФИНИШ','fill="#fff" class="lab"');
  case 'Rope':return L(x,y+h/2,x,y-h/2,'stroke="#e0b66c" stroke-width="0.16"')+C(x,y+h/2,0.22,'fill="#e0b66c"');
  case 'Saw':r=Math.max(w,h)/2;return L(x-d,y,x+d,y,'stroke="#e5383b" stroke-width="0.07" stroke-dasharray="0.3 0.25"')+saw(x,y,r);
  case 'SawArm':r=w/2;n=Math.max(1,Math.min(3,Math.round(d)));o=C(x,y,r,'stroke="#e5383b" stroke-width="0.06" '+DASH);for(i=0;i<n;i++){a=i*2*Math.PI/n+0.6;o+=L(x,y,x+r*Math.cos(a),y+r*Math.sin(a),'stroke="#8d8f99" stroke-width="0.22"')+saw(x+r*Math.cos(a),y+r*Math.sin(a),0.7)}return o+C(x,y,0.3,'fill="#cfd3dc"');
  case 'SawRail':return (w>=h?L(x-w/2,y,x+w/2,y,'stroke="#8d8f99" stroke-width="0.14"')+saw(x-w/2+0.6,y,0.65):L(x,y-h/2,x,y+h/2,'stroke="#8d8f99" stroke-width="0.14"')+saw(x,y-h/2+0.6,0.65));
  case 'Windmill':r=w/2;n=Math.max(2,Math.min(4,Math.round(d)));o=C(x,y,r,'stroke="#3b82f6" stroke-width="0.05" '+DASH);for(i=0;i<n;i++){a=i*2*Math.PI/n+0.5;o+=L(x,y,x+r*Math.cos(a),y+r*Math.sin(a),'stroke="#c9a06c" stroke-width="'+Math.max(h,.3)+'" stroke-linecap="round"')}return o+C(x,y,0.35,'fill="#5b4326" stroke="#e9c58f" stroke-width="0.08"');
  case 'Wheel':r=w/2;n=Math.max(3,Math.min(12,Math.round(d)));o=C(x,y,r,'stroke="#f472b6" stroke-width="0.12" fill="none"');for(i=0;i<n;i++){a=i*2*Math.PI/n;o+=L(x,y,x+r*Math.cos(a),y+r*Math.sin(a),'stroke="#f472b6" stroke-opacity=".4" stroke-width="0.06"')+R(x+r*Math.cos(a),y+r*Math.sin(a)-0.5,1.8,0.3,'fill="#ffd9a0"')}return o+C(x,y,0.35,'fill="#f472b6"');
  case 'SnapMill':r=w/2;o=C(x,y,r,'stroke="#3b82f6" stroke-width="0.05" '+DASH);for(i=0;i<4;i++){a=i*Math.PI/2;o+=L(x,y,x+r*Math.cos(a),y+r*Math.sin(a),'stroke="#9a6b3c" stroke-width="0.25"')+R(x+r*Math.cos(a),y+r*Math.sin(a),2,0.35,'fill="#ffd9a0"')}return o+C(x,y,0.35,'fill="#9a6b3c"');
  case 'RotorBar':r=Math.max(w,h)/2;return C(x,y,r,'stroke="'+(d===1?'#e5383b':'#3b82f6')+'" stroke-width="0.05" '+DASH)+R(x,y,w,h,'fill="#b98a5a" stroke="#3b2a18" stroke-width="0.06"')+(d===1?L(x-w/2,y+h/2+0.12,x+w/2,y+h/2+0.12,'stroke="#e5383b" stroke-width="0.22" stroke-dasharray="0.25 0.2"'):'')+C(x,y,0.25,'fill="#fff"');
  case 'TiltBlock':a=(d>=180||b.d==null)?30:d;var gh='';[-a,a].forEach(function(q){gh+='<g transform="rotate('+q+' '+n2(x)+' '+n2(-y)+')">'+R(x,y,w,h,'fill="none" stroke="#3b82f6" stroke-width="0.05" stroke-dasharray="0.3 0.25"')+'</g>'});return gh+R(x,y,w,h,'fill="#b98a5a" stroke="#3b2a18" stroke-width="0.06"')+C(x,y,0.22,'fill="#fff"');
  case 'Pusher':case 'Crusher':var cr=b.t==='Crusher',col=cr?'#e5383b':'#f59e0b',hz=w>=h,len=(hz?w:h)*0.32,pos=s>=0?-1:1;
    o=R(x,y,w,h,'stroke="'+col+'" stroke-width="0.07" '+DASH);
    o+=hz?R(x+pos*(w/2-len/2),y,len,h,'fill="'+(cr?'#8d8f99':'#f59e0b')+'" stroke="'+col+'" stroke-width="0.1"'):R(x,y+pos*(h/2-len/2),w,len,'fill="'+(cr?'#8d8f99':'#f59e0b')+'" stroke="'+col+'" stroke-width="0.1"');
    return o+T(x,y,1.1,hz?(s>=0?'→':'←'):(s>=0?'↑':'↓'),'fill="'+col+'"');
  case 'Pendulum':case 'GiantBell':var py=y+h/2,bell=b.t==='GiantBell',sw=bell?0.45:0.7;
    o='<path d="M '+n2(x-h*Math.sin(sw))+' '+n2(-(py-h*Math.cos(sw)))+' A '+n2(h)+' '+n2(h)+' 0 0 0 '+n2(x+h*Math.sin(sw))+' '+n2(-(py-h*Math.cos(sw)))+'" stroke="'+(bell?'#3b82f6':'#f59e0b')+'" stroke-width="0.06" '+DASH+'/>';
    o+=L(x,py,x,y-h/2+(bell?h*0.4:0.4),'stroke="#e0b66c" stroke-width="0.12"')+C(x,py,0.25,'fill="#e0b66c"');
    if(bell){var bh2=w/0.645;o+=IMG('img/spr/giant_bell.png',x-w/2,y-h/2+bh2,w,bh2)}
    else o+=R(x,y-h/2+0.4,w,0.8,'fill="#8a5a2b" stroke="#3b2a18" stroke-width="0.06" rx="0.4"');return o;
  case 'GiantMallet':/* since 28.12 this block builds a wide SPIKED PRESS (the barrel mallet is gone) */
    o=R(x,y,w,h,'stroke="#e5383b" stroke-width="0.06" '+DASH)+R(x,y+h/2-0.2,w+1.2,0.4,'fill="#6b7080" stroke="#0b0a10" stroke-width="0.05"')+L(x-w*0.3,y+h/2,x-w*0.3,y+h/2-1.6,'stroke="#9aa0b0" stroke-width="0.14"')+L(x+w*0.3,y+h/2,x+w*0.3,y+h/2-1.6,'stroke="#9aa0b0" stroke-width="0.14"')+R(x,y+h/2-1.95,w,0.7,'fill="#8a8f9c" stroke="#0b0a10" stroke-width="0.06"');
    n=Math.max(3,Math.round(w/0.6));for(i=0;i<n;i++){a=x-w/2+(i+0.5)*w/n;o+='<path d="M'+n2(a-w/n/2)+' '+n2(-(y+h/2-2.3))+' L'+n2(a)+' '+n2(-(y+h/2-2.9))+' L'+n2(a+w/n/2)+' '+n2(-(y+h/2-2.3))+' Z" fill="#e5383b"/>'}
    return o+T(x,y-h/2+0.8,1.2,'⇓','fill="#e5383b"');
  case 'Crumble':return R(x,y,w,h,'fill="#b9a58a" stroke="#fff" stroke-width="0.07" stroke-dasharray="0.25 0.18"')+L(x-w*0.15,y+h/2,x+w*0.05,y-h/2,'stroke="#3b2a18" stroke-width="0.07"');
  case 'Blink':return R(x,y,w,h,'fill="#a78bfa" fill-opacity=".55" stroke="#ddd6fe" stroke-width="0.08" stroke-dasharray="0.2 0.2"');
  case 'StepPlat':var vv=b.beat==='v';return R(x,y,w,h,'fill="#60a5fa" stroke="#dbeafe" stroke-width="0.07"')+(vv?L(x,y,x,y+s*(b.d||1),'stroke="#60a5fa" stroke-width="0.08" stroke-dasharray="0.3 0.25"'):L(x,y,x+s*(b.d||1),y,'stroke="#60a5fa" stroke-width="0.08" stroke-dasharray="0.3 0.25"'));
  case 'OneWay':return R(x,y,w,Math.max(h,.22),'fill="#86c35a" stroke="#2f5d1c" stroke-width="0.05"');
  case 'Crate':return R(x,y,w,h,'fill="#9a6b3c" stroke="#3b2a18" stroke-width="0.08"')+L(x-w/2,y-h/2,x+w/2,y+h/2,'stroke="#3b2a18" stroke-width="0.07"')+L(x-w/2,y+h/2,x+w/2,y-h/2,'stroke="#3b2a18" stroke-width="0.07"');
  case 'Zipline':var m1=s<0?-1:1;return L(x-m1*w/2,y+h/2,x+m1*w/2,y-h/2,'stroke="#e2e8f0" stroke-width="0.12"')+C(x-m1*w/2,y+h/2,0.3,'fill="#e2e8f0"')+C(x+m1*w/2,y-h/2,0.2,'fill="#e2e8f0"');
  case 'Gate':return R(x,y,w,h,'fill="#ffd23b" fill-opacity=".8" stroke="#111" stroke-width="0.1" stroke-dasharray="0.4 0.4"');
  case 'Trapdoor':return R(x,y,w,h,'fill="#d97706" stroke="#fff" stroke-width="0.08" stroke-dasharray="0.4 0.3"');
  case 'Barrier':return R(x,y,w,Math.max(h,.35),'fill="#ef4444" stroke="#fff" stroke-width="0.08" stroke-dasharray="0.5 0.5"')+C(s<0?x+w/2:x-w/2,y,0.35,'fill="#fff"');
  case 'Seesaw':return R(x,y,w,Math.max(h,.3),'fill="#b98a5a" stroke="#3b2a18" stroke-width="0.06"')+'<polygon points="'+n2(x)+','+n2(-(y-h/2))+' '+n2(x-0.7)+','+n2(-(y-h/2-1))+' '+n2(x+0.7)+','+n2(-(y-h/2-1))+'" fill="#6b7280"/>';
  case 'Coin':return C(x,y,0.33,'fill="#ffd23b" stroke="#f472b6" stroke-width="0.1"');
  case 'Shield':return C(x,y,0.5,'fill="#60a5fa" stroke="#fff" stroke-width="0.1"');
  case 'Boost':return C(x,y,0.5,'fill="#facc15" stroke="#fff" stroke-width="0.1"');
  case 'Weapon':return C(x,y,1.25,'fill="#f472b6" fill-opacity=".18" stroke="#f472b6" stroke-width="0.07" stroke-dasharray="0.25 0.2"')+IMG('img/spr/weapon_bamboo.png',x-1.15,y+0.5,0.9,0.9)+IMG('img/spr/weapon_fan.png',x-0.45,y+0.5,0.9,0.9)+IMG('img/spr/weapon_mallet.png',x+0.3,y+0.5,0.9,0.9);
  case 'Oni':return R(x,y,w,h,'fill="#e5383b" fill-opacity=".1" stroke="#e5383b" stroke-width="0.06" stroke-dasharray="0.4 0.3"')+C(x,y+h/2,1.1,'fill="#b91c1c" stroke="#fff" stroke-width="0.1"')+C(x-0.4,y+h/2+0.15,0.22,'fill="#ffd23b"')+C(x+0.4,y+h/2+0.15,0.22,'fill="#ffd23b"');
  case 'Crown':return R(x,y,w,h,'fill="#6b7280" stroke="#ffd23b" stroke-width="0.08"')+T(x,y+h/2+0.9,1.6,'♛','fill="#ffd23b"');
  case 'GravFlip':return R(x,y,w,h,'fill="#3b82f6" fill-opacity=".1" stroke="#3b82f6" stroke-width="0.07" stroke-dasharray="0.4 0.3"')+T(x-w/2+1,y,2,'⇧','fill="#60a5fa"')+T(x+w/2-1,y,2,'⇩','fill="#60a5fa"');
  case 'Fireworks':return R(x,y,w,h,'fill="#f59e0b" fill-opacity=".08" stroke="#f59e0b" stroke-width="0.06" stroke-dasharray="0.4 0.3"')+C(x,y-h/2+0.2,1.4,'stroke="#f59e0b" stroke-width="0.12" fill="none"')+T(x,y,1.8,'✺','fill="#f59e0b"');
  case 'WingGate':return R(x,y,w,h,'fill="#fff" fill-opacity=".05" stroke="#fff" stroke-width="0.06" stroke-dasharray="0.4 0.3"');
  case 'WingPillar':return R(x,y,w,h,'stroke="#f472b6" stroke-width="0.08" '+DASH);
  case 'Bumper':return C(x,y,w/2,'fill="#f3e8d0" stroke="#b91c1c" stroke-width="0.22"')+C(x,y,w/6,'fill="#b91c1c"');
  case 'SpinBlock':return R(x,y,w,h,'fill="#7c6f9b" stroke="#ddd6fe" stroke-width="0.08"')+T(x,y,Math.min(w,h)*0.7,'↻','fill="#ddd6fe"');
  case 'Sign':var bc=b.c==='risky'?'#ff8577':b.c==='safe'?'#9eff99':'#e8d5a8';return (d>0&&b.d!=null?L(x,y-h/2,x,y-h/2-d,'stroke="#8a5a2b" stroke-width="0.15"'):'')+R(x,y,w,h,'fill="'+bc+'" stroke="#3b2a18" stroke-width="0.08" rx="0.15"')+'<g transform="rotate('+(-s)+' '+n2(x)+' '+n2(-y)+')">'+T(x,y,Math.min(w,h)*0.8,'➜','fill="#3b2a18"')+'</g>';
  case 'KillBlock':var kmv=/mv=(-?[\d.]+),(-?[\d.]+)/.exec(b.beat||''),ksp=/spk=([LRTB]+)/.exec(b.beat||'');o='';
    if(kmv)o+=R(x+ +kmv[1],y+ +kmv[2],w,h,'fill="#e5383b" fill-opacity=".1" stroke="#e5383b" stroke-width="0.06" stroke-dasharray="0.3 0.2"');
    o+=R(x,y,w,h,'fill="#6b6478" stroke="#e5383b" stroke-width="0.12"');
    if(ksp&&ksp[1].indexOf('B')>=0){var kp='',kk=Math.max(2,Math.round(w/0.5));for(i=0;i<=kk;i++){kp+=n2(x-w/2+w*i/kk)+','+n2(-(y-h/2-(i%2?0.45:0)))+' '}o+='<polyline points="'+kp+'" fill="none" stroke="#ffd0d0" stroke-width="0.1"/>'}return o;
  case 'LaserBeam':var lb=b.beat||'',lmv=/mv=(-?[\d.]+),(-?[\d.]+)/.exec(lb),lc='stroke="#ff2d55" stroke-width="0.22" stroke-linecap="round"';
    if(/rot=1/.test(lb))return C(x,y,w/2,'fill="#ff2d55" fill-opacity=".07" stroke="#ff2d55" stroke-width="0.05" stroke-dasharray="0.3 0.25"')+L(x,y,x+w/2*0.7,y+w/2*0.7,lc)+C(x,y,0.22,'fill="#ffd23b" stroke="#ff2d55" stroke-width="0.08"');
    var lhz=w>=h;o=lhz?L(x-w/2,y,x+w/2,y,lc):L(x,y-h/2,x,y+h/2,lc);
    if(lmv){var lx=x+ +lmv[1],ly=y+ +lmv[2];o+=(lhz?L(lx-w/2,ly,lx+w/2,ly,'stroke="#ff2d55" stroke-opacity=".5" stroke-width="0.08" stroke-dasharray="0.3 0.25"'):L(lx,ly-h/2,lx,ly+h/2,'stroke="#ff2d55" stroke-opacity=".5" stroke-width="0.08" stroke-dasharray="0.3 0.25"'))+R((x+lx)/2,(y+ly)/2,Math.abs(lx-x)+(lhz?w:0.3),Math.abs(ly-y)+(lhz?0.3:h),'fill="#ff2d55" fill-opacity=".07"')}
    return o+(lhz?C(x-w/2,y,0.16,'fill="#3a3340" stroke="#ff2d55" stroke-width="0.06"')+C(x+w/2,y,0.16,'fill="#3a3340" stroke="#ff2d55" stroke-width="0.06"'):C(x,y-h/2,0.16,'fill="#3a3340" stroke="#ff2d55" stroke-width="0.06"'));
  case 'FlowField':var fp=/p=([^;]+)/.exec(b.beat||''),pts=fp?fp[1].trim().split(/\s+/).map(function(q){q=q.split(',');return [x+ +q[0],y+ +q[1]]}):[[x,y]],fs='';
    for(i=0;i<pts.length;i++)fs+=n2(pts[i][0])+','+n2(-pts[i][1])+' ';
    return '<polyline points="'+fs+'" fill="none" stroke="#2dd4bf" stroke-opacity=".45" stroke-width="'+n2(w)+'" stroke-linejoin="round" stroke-linecap="round"/><polyline points="'+fs+'" fill="none" stroke="#e6fffb" stroke-width="0.1" stroke-dasharray="0.5 0.5" stroke-linejoin="round"/>';
  case 'Dummy':return R(x,y+1,1.2,2,'fill="'+(s===1?'#d9b36a':s===2?'#8a6a3a':'#d83a3a')+'" stroke="#fff" stroke-width="0.08" rx="0.5"')+(d>0&&b.d!=null?L(x,y+0.1,x+d,y+0.1,'stroke="#ffd23b" stroke-width="0.08" stroke-dasharray="0.25 0.75"'):'');
  case 'Pedestal':return L(x,y-1.6,x,y-0.5,'stroke="#8a5a2b" stroke-width="0.25"')+C(x,y,0.55,'fill="'+(['#4ade80','#f472b6','#facc15','#38bdf8'][s]||'#fff')+'" fill-opacity=".35" stroke="#fff" stroke-width="0.07"');
  case 'Plate':return R(x,y,w,h,'fill="#15101c" stroke="#ffd23b" stroke-width="0.09"')+T(x,y,Math.min(0.9,w/Math.max(6,((b.beat||'').split('|')[2]||'').length)*1.5),((b.beat||'').split('|')[2]||'').replace(/&/g,'&amp;').replace(/</g,'&lt;'),'fill="#ffd23b"');
  default:return R(x,y,w,h,'fill="none" stroke="#fff" stroke-width="0.06"');}
}
function saw(x,y,r){var p='',k=10,i;for(i=0;i<k*2;i++){var a=i*Math.PI/k,rr=i%2?r:r*0.72;p+=n2(x+rr*Math.cos(a))+','+n2(-(y+rr*Math.sin(a)))+' '}return '<polygon points="'+p+'" fill="#cfd3dc" stroke="#e5383b" stroke-width="0.08"/>'+C(x,y,r*0.2,'fill="#e5383b"')}
return {drawBlock:drawBlock,R:R,L:L,C:C,T:T,IMG:IMG,n2:n2,layers:layers};
})();
