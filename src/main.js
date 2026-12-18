import {yanxiangCourt} from './yanxiang.js'
import {inTableBay,westMove,westY,westStair,westCut,westRecesses,southRunOffset} from './west-stair.js'
import {siwei,siweiCut,siweiHeight} from './siwei.js'
import {westService} from './west-service.js'
import {guardRoom,guardApron} from './guard-room.js'
import * as T from 'three'
import {cockroachGame} from './cockroach-game.js'
const scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.06,600),r=new T.WebGLRenderer({antialias:true})
document.body.append(r.domElement)
function resize(){cam.fov=innerWidth<innerHeight?69:55;r.setPixelRatio(Math.min(1.6,devicePixelRatio));r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
onresize=resize;resize()
import {daylight,surfaces} from './finishes.js'
daylight(scene,r)
const finish=surfaces()
const batches=new Map(),walls=[],cube=new T.BoxGeometry()
function box(x,y,z,w,h,d,color,g=cube){
 if(g===cube)g=finish.kind(color,w,h,d,cube)
 if(!batches.has(g))batches.set(g,[])
 const item=[new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z),new T.Color(color)]
 batches.get(g).push(item)
 return item
}
function block(x,z,w,d){walls.push([x,z,w/2+.34,d/2+.34])}
function label(text,x,y,z,width){
 const c=document.createElement('canvas');c.width=1024;c.height=128
 const a=c.getContext('2d');a.fillStyle='#254741';a.fillRect(0,0,1024,128);a.fillStyle='#fff5cd';a.font='bold 83px sans-serif';a.textAlign='center';a.fillText(text,512,94,985)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
 const m=new T.Mesh(new T.PlaneGeometry(width,width/8),new T.MeshBasicMaterial({map:t}));m.position.set(x,y,z);scene.add(m)
}
// Roof bounds picked on the 850 × 700 north-up Esri reference, approximate metres.
import campus from '../data/campus.json'
import buildings from '../data/buildings/roofs.json'
const {metersPerPixel:scale,originPixel:[originX,originZ]}=campus
const X=u=>(u-originX)*scale,Z=v=>(v-originZ)*scale
const stone=0xb3aa99,light=0xd8d2c2,metal=0x777363
import {thirdOffice,office} from './east-return.js'
import {wingPlan,eastFacade,galleryCeiling} from './zhongxiao.js'
const wings=wingPlan(buildings,campus)
// Align the low passage on the court-facing edge of Yanxiang.
// Keep the stairs in local coordinates, including their cut-outs and collision.
const westShift=wings.west.bay
const placeWest=([a,b,...rest])=>[a+westShift,b+westShift,...rest]
const roofs=buildings.map(({name,boundsPx,floors})=>[name,...boundsPx,floors])
const cream=0xe7d9bb,white=0xf6f0df,red=0xa85943,glass=0x456674,solar=0x273746
for(const [name,l,t,b,e,n] of roofs){
 const south=name.startsWith('忠孝樓')
 const wing=south?(name.endsWith("東棟")?wings.east:wings.west):null
 // East lower classroom starts beyond the open bay beside the steps.
 const left=wing===wings.east?16.8:X(l)
 const x=(left+X(b))/2,w=X(b)-left,d=wing?wing.body:(e-t)*scale,z=wing?wing.north+wing.walk+d/2:Z((t+e)/2),H=n*3.7
 if(wing===wings.west){
  block(x-1.9,z,w-3.8,d)
  block(left+w-1.9,(34.6+42.5)/2,3.8,42.5-34.6)
 }else block(x,z,w,d)
 if(wing===wings.east)thirdOffice(box,z-d/2,z+d/2,H,left+w,stone)
 else if(wing===wings.west){
  box(x,(H+3.7)/2,z,w,H-3.7,d,stone)
  box(x-1.9,1.85,z,w-3.8,3.7,d,stone)

 }
 else box(x,H/2,z,w,H,d,south?stone:cream)
 for(let k=0;k<n;k++){
 const y=k*3.7
 if(wing===wings.east)box(x+.225,y+3.55,z,w+.45,.32,d+.9,stone)
 else box(x,y+3.55,z,w+.9,.32,d+.9,white)
 for(const side of [-1,1])for(const vertical of [true,false]){
 if(wing===wings.east&&vertical&&side===-1)continue
 // Guard counter and 2F study wall replace the generic end windows here.
 if(wing===wings.west&&vertical&&side===1&&k<=1)continue
 const len=vertical?d:w,N=Math.round(len/4),step=len/N
 function face(u,v,f,a,h,c,col){const off=side*((vertical?w:d)/2+f);box(x+(vertical?off:u),y+v,z+(vertical?u:off),vertical?c:a,h,vertical?a:c,col)}
 const west=name==='雁翔樓',hall=name==='四維樓',north=name==='信義樓'
 const library=name==='教資館',lab=name==='科實樓',dye=name==='印染大樓'
 const rear=name==='教資中心'
 const street=vertical?(side<0?west:!south&&!west&&!hall&&!rear):side<0&&(hall||rear)
 if(street){
 const tile=west?0xd5d3c9:hall?0xceb5a1:rear?0xaaa9a3:lab?0x939ca4:0xc8c9bf
 const frame=lab?0x56616e:hall?0x513b40:0xdad8ca
 face(0,1.85,.03,len,3.69,.06,hall?0xf2eee3:tile)
 face(0,3.49,.29,len,.38,.68,hall?white:tile)
 const count=Math.round(len/(hall?6:4.25)),bay=len/count
 function arch(u){
 const shape=new T.Shape(),b=bay/2-.19
 shape.moveTo(-b,0);shape.quadraticCurveTo(0,1.25,b,0);shape.lineTo(b,.67);shape.lineTo(-b,.67)
 const mesh=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.23,bevelEnabled:false}),new T.MeshStandardMaterial({color:tile}))
 mesh.position.set(vertical?x-w/2-1.03:x+u,y+2.78,vertical?z+u:z-d/2-.38)
 if(vertical)mesh.rotation.y=Math.PI/2
 mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
 }
 for(let j=0;j<count;j++){
 const u=(j+.5)*bay-len/2
 const post=u-bay/2+.15
 face(post,1.85,west?.52:.31,.31,3.7,west?1.1:.67,tile)
 if(rear&&Math.abs(u)<bay*.6){
 for(let i=1;i<=3;i++)face(u,i,.14,bay,.065,.19,tile)
 continue
 }
 if(library&&k===2){
 face(u,1.83,.32,bay-.18,3.2,.62,0xacaea4)
 const ring=new T.Mesh(new T.RingGeometry(1.04,1.15,48),new T.MeshStandardMaterial({color:0xe1e0d6}))
 ring.rotation.y=Math.PI/2;ring.position.set(x+w/2+.65,y+1.85,z+u);scene.add(ring)
 const pane=new T.Mesh(new T.CircleGeometry(1.05,48),new T.MeshStandardMaterial({color:0x394044}))
 pane.rotation.copy(ring.rotation);pane.position.copy(ring.position);scene.add(pane)
 continue
 }
 const ww=bay*(rear?.65:hall?.94:.84),height=hall&&k===2?1.05:west&&k>=3?1.23:1.9
 face(u,2,.1,ww,height,.08,j%3===1?0x637480:0x445463)
 for(let i=0;i<=4;i++)face(u+ww*(i/4-.5),2,.17,.058,height,.07,frame)
 face(u,2+height*.24,.18,ww,.067,.08,frame)
 if(west){
 face(u,.52,.55,bay,1.04,1.12,tile)
 if(k===3||k===2&&u<0)arch(u)
 if(k===1||k===2&&u>0)for(let i=1;i<4;i++)face(post+i*bay/4,1.89,.54,.12,3.12,1.15,tile)
 }
 if(hall&&k===1){
 face(u,.06,1,bay,.34,2.2,white)
 face(post,1.85,1.9,.35,3.7,.42,tile)
 face(u,.72,1.96,bay-.3,.85,.05,0xbac5c5)
 for(const v of [.26,1.12,1.31])face(u,v,2,bay,.065,.095,frame)
 for(let i=0;i<5;i++)face(post+i*bay/5,.76,2,.06,1.12,.09,frame)
 face(u,3.15,1.74,bay,.069,.069,0x993b32)
 }
 if(rear&&k===0&&Math.abs(u)>bay*1.6)arch(u)
 if(lab)for(let i=1;i<=2;i++)face(post+i*bay/3,1.85,.46,.135,3.7,.56,frame)
 if(rear||west&&k>=3||hall&&k===2||lab&&j%3===1){
 const ac=u+ww*.27
 face(ac,1.18,.65,.92,.7,.66,white)
 for(let i=0;i<7;i++)face(ac, .96+i*.073,1,.54,.044,.035,0x747879)
 }
 }
 if(rear&&k===1){
 const path=new T.CurvePath()
 const corners=[[-1.1,2.95],[1.1,2.95],[0,.93],[-1.1,2.95]].map(([u,v])=>new T.Vector3(x+u,y+v,z-d/2-.39))
 for(let i=1;i<4;i++)path.add(new T.LineCurve3(corners[i-1],corners[i]))
 const trim=new T.MeshStandardMaterial({color:0xe2e6ee})
 scene.add(new T.Mesh(new T.TubeGeometry(path,60,.068,8,true),trim))
 const circle=new T.Mesh(new T.TorusGeometry(.3,.053,8,24),trim)
 circle.position.set(x,y+2.46,z-d/2-.39);scene.add(circle)
 }
 if(rear)for(const s of [-1,1])for(let i=0;i<11;i++)face(s*(2.24+i*.16),1.85,.67,.069,3.7,.28,0x696e96)
 if(dye)for(let i=0;i<8;i++)face(0,.1+i*.11,.09,len,.012,.09,0x929489)
 continue
 }
 if(south&&side===1&&!vertical){
 if(wing===wings.west&&k===0)continue
 if(wing===wings.east){eastFacade(face,w,k,n,wing.setback);continue}
 westStreetFacade(box,k,left,left+w-18,wing.south)
 continue
 }
 // Faces towards the track. Local u runs east or south.
 const east=name==='仁愛樓'
 if(vertical?(west&&side===1||east&&side===-1):side===(south||lab?-1:1)&&(south||lab||hall||library||north)){
 const wall=south||lab?0xb8b4aa:west?0xe1d7bb:north?0xd3ccb5:0xdad7c9
 const depth=south?wing.walk:west?1.32:east&&k===3?2.4:east?1.12:1.7
 const bays=Math.round(len/(west?4.3:north?5.6:4.9)),span=len/bays
 face(0,1.85,.035,len,3.69,.07,wall)
 face(0,3.52,depth/2,len,.32,depth+.25,wall)
 for(let j=0;j<bays;j++){
 const u=(j+.5)*span-len/2
 if(west&&(j<9||(k===2&&j<=10))){
  yanxiangCourt(face,u,span,k,j)
  continue
 }
 // Two projecting stair fronts from satellite view and May 2023 field photo.
 if(north&&(j===3||j===10)){
 if(!k)block(x+u,z+d/2+depth+.35,4,.42)
 const panel=new T.Shape()
 panel.moveTo(-2,0);panel.lineTo(2,0);panel.lineTo(2,3.7);panel.lineTo(-2,3.7);panel.closePath()
 // 140832 150,157: a fourth aperture below the west slope.
 if(k||j===3){
 const cy=k?1.9:2.13
 const hole=new T.Path();hole.absarc(0,cy,.42,0,2*Math.PI,true);panel.holes.push(hole)
 for(let b=-3;b<=3;b++)face(u+b*.1,cy,depth+.14,.022,.86,.025,0x383a37)
 }
 for(const dx of [-1.94,1.94])face(u+dx,1.85,depth+.53,.065,3.7,.062,0xb0a99d)
 if(j===3)face(u+2.08,1.85,depth+.43,.084,3.7,.09,0x8b463c)
 const mesh=new T.Mesh(new T.ExtrudeGeometry(panel,{depth:.32,bevelEnabled:false}),new T.MeshStandardMaterial({color:0xe1d8c6}))
 mesh.position.set(x+u,y,z+d/2+depth+.2);mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
 face(u,1.85,.18,4.1,3.68,.11,0x373832)
 face(u+2.95,1.85,.14,1.92,3.64,.1,0x263b39)
 for(let a=0;a<11;a++)face(u+2.95,.15+a*.17,1.58-a*.13,1.82,.17,.16,0x7b837e)
 for(let a=0;a<3;a++)face(u+2.96,.78+a*.16,1.85,1.92,.04,.04,0xbcbdb5)
 if(k===3){
 // Two rooftop drum faces in 140832 173–174. Relief is unresolved.
 const dx=j===3?-7.25:.28
 face(u+dx,4.97,-.88,4.6,2.83,3.9,wall)
 face(u+dx,6.41,-.88,5,.21,4.15,white)
 const disc=new T.Mesh(new T.CylinderGeometry(1.03,1.03,.14,40),new T.MeshStandardMaterial({color:0xd0a453}))
 disc.rotation.x=Math.PI/2
 disc.position.set(x+u+dx+1.09,y+5.23,z+d/2+1.16)
 scene.add(disc)
 face(u,3.7,1.05,4.2,.26,2.55,wall)
 }
 continue
 }
 if(north){
 if(!k)block(x+u-span/2+.16,z+d/2+depth-.09,.34,.51)
 // The first floor is on the raised landing. Align sills and doors
 // with that surface instead of burying them in the nine front steps.
 const floor=k?0:1.125,clear=3.38-floor
 face(u,floor+clear/2,.14,span-.1,clear,.09,k?0x726e62:0xd5d1c3)
 const jamb=u-span/2+.16
 face(jamb,floor+clear/2,depth-.09,.38,clear,.51,wall)
 const door=u-span/2+1.03
 face(door,floor+clear*.45,.24,1.08,clear*.9,.12,0x393c37)
 if(j!==1||k){
  face(door,floor+clear*.44,.326,.91,clear*.86,.06,0x817971)
  face(door,floor+clear*.65,.373,.72,clear*.27,.048,0x565e5d)
 }
 const cx=u+.6,ww=span-1.94,wh=k?1.79:1.15,sill=floor+(k?1.03:.83)
 face(cx,sill+wh/2,.265,ww,wh,.084,0x465255)
 for(let i=0;i<=5;i++)face(cx+ww*(i/5-.5),sill+wh/2,.34,.05,wh,.05,0xb5b8af)
 for(const h of [0,wh*.74,wh])face(cx,sill+h,.34,ww,.052,.05,0xd5d3c6)
 face(cx,sill-.065,.36,ww+.16,.096,.32,wall)
 face(u,3.24,depth-.16,span,.082,.082,k?0x4b4943:0x874731)
 if(k){
 face(u,.37,depth,span,.74,.2,0xc3c2ad)
 for(let a=0;a<3;a++)face(u,.78+a*.16,depth,span,.039,.05,0x77786d)
 for(let a=0;a<6;a++)face(u+(a-2.5)*span/6,.93,depth,.038,.37,.05,0x77786d)
 }
 if(k===3)for(const q of [-1,1]){
 face(u+q*span/4,3.71,depth,span/2,.8,.23,wall)
 face(u+q*span/4,3.72,depth+.12,span/2-.4,.51,.05,0xaaa18d)
 face(u+q*span/4,3.72,depth+.16,span/2-.53,.4,.055,wall)
 }
 continue
 }
 if(east){
 face(u,1.65,.12,span,3.24,.1,0xbdb6a7)
 face(u,2.54,.31,span-1.35,.065,.074,white)
 face(u,1.27,.32,span-1.3,.092,.19,light)
 face(u-span*.39,2.17,.37,.64,.73,.055,0x475955)
 face(u-span*.39+.3,1.36,.37,.045,.2,.06,0xd5cdc0)
 if(k)for(let i=0;i<5;i++)face(u+(i-2)*span/5,1.13,depth,.043,.37,.06,metal)
 face(u,2.05,.2,span-1.42,1.53,.09,0x495954)
 for(let i=0;i<5;i++)face(u+(i-2)*.79,2.05,.27,.067,1.53,.08,white)
 face(u-span*.39,1.61,.28,.91,2.95,.13,0x6f5844)
 face(u-span/2+.16,1.85,depth,.35,3.7,.39,wall)
 if(k){
 face(u,.49,depth,span,.97,.2,wall)
 for(let h=0;h<3;h++)face(u,1+h*.13,depth,span,.04,.05,metal)
 }
 // Maps, May 2023: light tiled fascia, two screened floors above open corridor.
 face(u,3.5,depth+.13,span,.39,.16,0xbab6af)
 face(u,3.28,depth+.14,span,.065,.17,0x706c69)
 if(k){
 face(u,.96,depth+.12,span,.095,.13,white)
 for(let i=0;i<8;i++)face(u+(i-3.5)*span/8,.48,depth+.105,.015,.89,.018,0xb0aba4)
 }
 if(k>=2){
 for(const dx of [-.5,0])face(u+dx*span,2.54,depth+.36,.083,1.81,.12,white)
 for(let h=k===3?5:0;h<16;h++)face(u,1.74+h*.107,depth+.22,span-.03,.078,.27,0xeeeae4)
 face(u,k===3?2.22:1.69,depth+.22,span,.065,.35,white)
 }
 if(k===3){
 face(u,4.08,depth,span,.8,.31,0xc7c3ba)
 face(u,4.5,depth,span,.09,.45,metal)
 face(u-span/2,4.09,depth+.16,.026,.78,.023,0x84817d)
 }
 continue
 }
 // The office has a single pier between the landing and the sinks.
 const officeBay=wing===wings.west&&k===2&&(j===5||j===6)
 if(south){
  galleryCeiling(face,u,span,depth,!officeBay)
  if(!k&&wing===wings.east){
   face(u,.94,depth,span,4,.24,0xaaa599)
   face(u,1.64,depth+.14,span-.29,1.78,.09,0x586467)
   for(let f=0;f<=4;f++)face(u+(f/4-.5)*(span-.29),1.64,depth+.21,.065,1.8,.07,white)
   face(u,1.98,depth+.22,span,.066,.06,white)
   for(const dx of [-.24,.24]){
    face(u+dx*span,-.48,depth+.17,span*.41,.64,.08,0x47433d)
    for(let q=0;q<6;q++)face(u+dx*span,-.73+q*.1,depth+.2,span*.41,.045,.08,0xaaa397)
   }
   face(u-span/2+.15,1.38,depth+.18,.35,4.84,.38,wall)
   continue
  }
 }
 const tower=west&&(j===0||j===bays-1||j===Math.floor(bays/2))
 const closed=west&&k===2||tower
 const off=closed?depth:.13
 face(u,1.85,off,span-.1,3.3,.12,closed?wall:0x736f62)
 const ww=tower?1.7:span-.55,wh=tower?3.22:closed?1.34:1.85
 face(u,1.95,off+.09,ww,wh,.07,closed?0x627583:0x34464a)
 const bars=tower?2:closed?6:4
 for(let b=0;b<=bars;b++)face(u+ww*(b/bars-.5),1.95,off+.14,.065,wh,.06,white)
 face(u,2.32,off+.15,ww,.065,.06,white)
 if(!officeBay)face(u-span/2+.16,1.85,depth-.09,south?.68:.34,3.7,south?.69:.51,wall)
 // The bridge-side section after the change of level has open purple rails.
 if(south&&k){
  const officeRun=wing===wings.west&&k===2&&j>=6&&j<=8
  // 140832 4–10: the polished hall continues past the transverse band.
  const westSecond=wing===wings.west&&k===1
  face(u,officeBay||westSecond?-.0175:.014,depth*.53,span,.035,depth-.15,westSecond?0x65666a:officeBay||officeRun?0x918c85:k===4&&wing===wings.west?0xbcb7ae:0x585b61)
  // 3F 47 and 2F 120: alternating doors, windows and short shoe racks.
  face(u,1.44,.24,span-.03,2.86,.06,0xaca99e)
  const service=wing===wings.west&&k===2
  if(service&&j===7)westService(face,u-span/2,depth)
  const door=j%2===0&&!(service&&(j===5||j===6||j===8)),ww=span-(door?1.38:.36),wx=u+(door?.54:0)
  face(wx,1.92,.289,ww,1.49,.062,0x627583)
  const panes=Math.round(ww/.75)
  for(let q=0;q<=panes;q++)face(wx+ww*(q/panes-.5),1.92,.33,.048,1.55,.062,white)
  for(const h of [1.16,2.32,2.67])face(wx,h,.33,ww+.07,.045,.095,white)
  if(door){
   const dx=u-span/2+.59
   face(dx,1.33,.305,1.05,2.66,.08,white)
   face(dx,1.32,.36,.91,2.44,.06,0x799198)
   for(const h of [.42,1.02,2.22])face(dx,h,.4,.94,.065,.04,white)
   face(dx+.36,1.13,.43,.13,.04,.065,metal)
   const rack=.72
   face(wx,.32,.435,ww*rack,.59,.31,0xcabf9e)
   for(let h=0;h<3;h++)face(wx,.13+.18*h,.596,ww*(rack-.03),.137,.015,0x817862)
  }
  if(officeRun){
   if(!officeBay)face(u-span/2+.16,.036,depth/2,.49,.01,depth-.24,0xb6b1a6)
   face(wx,1.72,.33,ww,.78,.015,0xaebbbd)
   face(wx,1.215,.33,ww,.16,.015,0x91a6ac)
  }else if(!officeBay)face(u-span/2,westSecond?-.003:.036,depth/2,.28,.01,depth-.24,westSecond?0x9c9990:0xb6b1a6)


  face(u,3.22,depth-.11,span,.12,.22,0x918c85)
  if(k===4&&wing===wings.west){
   face(u,.59,depth,span,1.18,.19,wall)
   face(u,1.18,depth,span,.062,.24,stone)
   continue
  }
  if(k<=3){
   if(wing===wings.west&&k===2&&j===bays-1)continue
   const base=.54,paint=0x65578b
   face(u,base/2,depth,span,base,.21,0x9c9990)
   face(u,base,depth,span,.05,.25,light)
   for(let q=0;q<4;q++)face(u+(q/4-.5)*span,(1.23+base)/2,depth,.057,1.23-base,.066,paint)
   const bars=service?3:4
   for(let q=0;q<bars;q++)face(u,1.23-q*(1.23-base)/bars,depth,span,q?.043:.075,q?.055:.092,paint)
   continue
  }
 }
 if(!closed&&k){
 const solid=west||north||library
 if(solid)face(u,.46,depth,span,.92,.19,wall)
 for(let h=solid?3:0;h<=4;h++)face(u,.14+h*.255,depth,span,.052,.08,0xa4a69e)
 for(let b=0;b<4;b++)face(u+span*(b/4-.5),.61,depth,.049,1.16,.055,0x888c85)
 }
 if(!k&&west){
 face(u,1.55,depth,span-.3,2.93,.09,0x675f51)
 for(let h=0;h<13;h++)face(u,.17+h*.23,depth+.07,span,.078,.12,wall)
 for(let i=0;i<17;i++)face(u+span*(i/17-.5),1.55,depth+.07,.068,2.91,.12,wall)
 }
 }
 if(!k&&wing===wings.west)block(x-1.9,z-depth/2,len-3.8,depth+.4)
 else if(!k)block(x+(vertical?side*depth/2:0),z+(vertical?0:side*depth/2),vertical?depth+.4:len,vertical?len:depth+.4)
 continue
 }
 face(0,.55,.03,len,.95,.09,red)
 for(let j=0;j<N;j++){
 let u=(j+.5)*step-len/2
 face(u,2.05,.06,step-.48,1.97,.12,glass)
 face(u,2.05,.14,.08,2,.07,white)
 face(u,2.58,.14,step-.4,.065,.07,white)
 face(u-step/2,1.8,.18,.31,3.6,.38,cream)
 face(u,1.05,.18,step-.35,.15,.4,white)
 }
 }}
 // Roof outlines use the same pixel grid as the footprint table.
 const frontWing=l===235||l===463
 const deck=l===242?0xc4ccb4:l===234?0x97a29a:frontWing?0xa5a39c:0xbcbab1
 function slab(a,c,f,g,v,h,col){
  box(X((a+f)/2),H+v,Z((c+g)/2),(f-a)*scale,h,(g-c)*scale,col)
 }
 function rim(a,c,f,g,h){
  const cx=X((a+f)/2),cz=Z((c+g)/2),sx=(f-a)*scale,sz=(g-c)*scale
  for(const sign of [-1,1])for(const cap of [false,true]){
   const thick=cap?.31:.19,v=H+.24+(cap?h:h/2),height=cap?.085:h,col=cap?0xe5dfce:0xc6c1af
   box(cx+sign*sx/2,v,cz,thick,height,sz+thick,col)
   box(cx,v,cz+sign*sz/2,sx,height,thick,col)
  }
 }
 const roofLeft=wing===wings.east?originX+left/scale:l
 slab(roofLeft-1,t-1,b+1,e+1,.1,.3,deck)
 rim(roofLeft,t,b,e,frontWing?.52:l===365?.43:.73)
 // Roof access volumes are schematic. Heights are not survey measurements.
 function head(a,c,f,g,h){
  slab(a,c,f,g,.25+h/2,h,0xd0ccbb)
  slab(a-.7,c-.7,f+.7,g+.7,h+.18,.15,0x918e84)
  slab(a-1,c-1,f+1,g+1,h+.34,.18,white)
  const u=X((a+f)/2),v=Z(g)+.04
  box(u,H+1.31,v,1.18,2.12,.09,0x626b69)
  for(let j=0;j<5;j++)box(u,H+1.68+j*.08,v+.06,.91,.044,.08,0x9ea49b)
 }
 if(l===387)head(453,66,466,82,2.1)
 if(l===235)head(239,310,263,336,2.65)
 if(l===234)head(239,155,260,170,2.55)
 if(l===242){
  slab(341,66,364,149,.32,.13,0x67998b)
  slab(344,80,354,91,.64,.55,0xd3d8c4)
  slab(344,98,354,108,.64,.55,0xd3d8c4)
 }
 if(l===234)slab(236,290,282,302,.37,.22,0x78988a)
 if(l===365){
  head(388,96,399,122,1.45)
  head(526,97,536,127,2.35)
  slab(366,101,385,137,.42,.35,0x989b95)
 }
 if(l===560)head(565,130,598,148,2.65)
 if(l===562){
  head(567,155,588,173,2.6)
  head(566,274,593,292,2.75)
  slab(561,294,600,302,.03,.42,light)
  // Infill visible immediately behind the bright roof seam.
  for(let k=1;k<=3;k++){
   slab(562,294,600,301,k*3.7-H,.23,light)
   for(const a of [562,599])for(const v of [.95,1.17])slab(a,294,a+.24,301,k*3.7-H+v,.06,metal)
  }
 }
 if(l===547){
  head(552,316,576,341,2.85)
  slab(548,302,599,313,.45,.4,0xe5e3d4)
  slab(582,321,598,345,.34,.18,0x81897e)
  // Southeastern projecting end, distinguish the pale south apron from dark strips.
  slab(601,351,644,363,-H/2,H,0xbab9ac)
  slab(600,351,645,364,.1,.3,0x879576)
  rim(601,351,644,363,.52)
  block(X(622.5),Z(357),43*scale,12*scale)
  slab(601,302,619,351,.31,.09,0x809567)
  for(let j=0;j<4;j++){
   slab(601,362.9,644,363.3,2+3.7*j-H,1.67,glass)
   slab(601,363,644,364,3.4+3.7*j-H,.23,light)
   for(let u=601;u<644;u+=4)slab(u,363,u+.34,363.7,2+3.7*j-H,1.85,white)
  }
  // Narrow return along Zhongyi Road, offset from the main laboratory.
  slab(601,281,641,301,-H/2,H,0xb5b6ae)
  slab(600,280,642,301,.1,.3,deck)
  rim(601,281,641,301,.62)
  block(X(621),Z(291),40*scale,20*scale)
  for(let k=0;k<4;k++){
   box(X(641),k*3.7+2,Z(291),.14,1.85,6.4,glass)
   for(let j=0;j<8;j++)box(X(641)+.1,k*3.7+2,Z(291)+(j-3.5)*.9,.21,2,.09,white)
   box(X(641),k*3.7+3.48,Z(291),.85,.25,7.5,light)
  }
 }
 const arrays={
  387:[[421,65,449,82,2,1],[488,65,536,84,3,1]],
  235:[[270,314,388,336,3,1]],463:[[477,320,526,338,1,2]],
  234:[[237,176,279,286,1,5]],242:[[246,76,337,124,4,3]],
  365:[[414,99,525,130,2,2]],560:[[564,83,619,126,4,1]],
  562:[[568,184,594,264,2,6]],601:[[603,157,643,197,1,1]],
  547:[[604,284,635,299,2,1],[619,306,636,360,1,2]]
 }
 for(const [a,c,f,g,nx,nz] of arrays[l]||[]){
  const lift=frontWing?1.55:l===234?.98:.5
  for(let i=0;i<nx;i++){
   const mid=X(a+(i+.5)*(f-a)/nx)
   for(const sign of [-1,1]){
    const u=mid+sign*(f-a)*scale/nx*.38
    box(u,H+lift+.02,Z((g+c)/2),.13,.16,(g-c)*scale-.55,metal)
    for(let j=0;j<=nz;j++)box(u,H+.125+lift/2,Z(c+(g-c)*j/nz)-.42*(2*j/nz-1),.12,lift-.25,.12,metal)
   }
  }
  const sx=(f-a)*scale/nx,sz=(g-c)*scale/nz
  const cols=Math.ceil(sx/1.7),rows=Math.ceil(sz/2.2)
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)
   for(let m=0;m<cols;m++)for(let q=0;q<rows;q++)
    box(X(a)+(i+(m+.5)/cols)*sx,H+lift+.19,Z(c)+(j+(q+.5)/rows)*sz,(sx-.48)/cols-.035,.23,(sz-.48)/rows-.035,solar)
 }


}
// Visible secondary roofs, no assumption of occupied rooms underneath.
const covers=[
 [618,128,642,153,3.2],
 [361,86,388,95,10.9], [539,88,561,99,10.9],
 [603,199,616,268,3.32], [557,298,597,315,15.85]
]
for(const [a,c,f,g,h] of covers){
 const w=(f-a)*scale,d=(g-c)*scale,u=X((a+f)/2),v=Z((c+g)/2)
 box(u,h,v,w,.23,d,h>10?0xd8d5c9:0xb8baa8)
 for(const side of [-1,1]){
  box(u,h-.16,v+side*d/2,w,.19,.13,metal)
  if(h>10)continue
  const count=Math.ceil(Math.max(w,d)/5)
  for(let i=0;i<=count;i++){
   const x=u+(w>d?i/count-.5:side*.43)*w,z=v+(w>d?side*.43:i/count-.5)*d
   box(x,h/2,z,.22,h,.22,stone);block(x,z,.22,.22)
  }
 }
}
// West inclined gallery in the 00:16 shot. Exterior only.
function slopingRun(x0,x1,y0,y1,z,h,d,color){
 const [matrix]=box(0,0,0,Math.hypot(x1-x0,y1-y0),h,d,color)
 matrix.makeRotationZ(Math.atan2(y1-y0,x1-x0)).scale(new T.Vector3(Math.hypot(x1-x0,y1-y0),h,d)).setPosition((x0+x1)/2,(y0+y1)/2,z)
}
// Keep the ramp outside the round-window wall, with a continuous
// outer handrail, kick plate and posts supported at the stair treads.
const rampStart=X(364),rampEnd=X(440)
const rampBottom=2.68,rampTop=3.57,outerZ=-24.68
slopingRun(rampStart,rampEnd,rampBottom,rampTop,-25.55,.22,1.82,light)
for(const [dy,h,col] of [[-.09,.15,0xebe6d7],[.08,.09,0x514f49],[.24,.04,metal],[.48,.043,metal],[.73,.043,metal],[1.13,.058,white]]){
 slopingRun(rampStart,rampEnd,rampBottom+dy,rampTop+dy,outerZ,h,.068,col)
}
for(let j=0;j<=20;j++){
 const u=rampStart+(rampEnd-rampStart)*j/20,v=rampBottom+(rampTop-rampBottom)*j/20
 box(u,v+.6,outerZ,.048,1.08,.064,white)
 if(j%5===0){
  box(u,v/2,-24.98,.255,v,.26,light);block(u,-24.98,.255,.26)
  box(u,v-.18,-25.55,.31,.18,1.91,stone)
 }
}
// Clearance under the slope decreases toward Siwei. Include the
// cross-beams and existing step height before allowing a ground walk.
function lowGallery(u,v){
 if(u<rampStart-.2||u>rampEnd+.2||v< -26.66||v> -24.43)return false
 const t=(u-rampStart)/(rampEnd-rampStart)
 const underside=rampBottom+(rampTop-rampBottom)*t-(Math.abs(t*4-Math.round(t*4))<.06?.27:.11)
 return underside-elevation(u,v)<1.93
}
// Return gallery at the north-east corner. Deck levels estimated from adjacent floors.
function gallery(x,z,w,d,levels){
 for(let i=1;i<=levels;i++){
  const y=3.7*i-.15
  box(x,y,z,w,.3,d,light)
  if(i===levels)continue
  for(let sign of [-1,1]){
   box(x,y+.57,z+sign*d/2,w,.85,.15,cream)
   box(x,y+1.15,z+sign*d/2,w,.055,.065,metal)
  }
 }
 for(let a of [-1,1])for(let c of [-1,1]){
  const u=x+a*(w/2-.16),v=z+c*(d/2-.16)
  box(u,levels*1.85,v,.31,levels*3.7,.31,light);block(u,v,.31,.31)
 }
}

gallery(X(580),Z(297.5),37*scale,7*scale,4)
// Central connection on the accessibility plan. End roofs do not establish through access.
gallery(X(465),Z(92),5.9,1.53,4)
box(X(465),14.96,Z(92),6.35,.31,2.38,stone)
// Jiankang Rd, Jan 2025. The tiled wall fronts an open sidewalk.
import {southeastStreet} from './southeast-street.js'
southeastStreet(box,block)
const gate=X(435)
function front(u,y,z,w,h,d,c){box(gate+u,y,z,w,h,d,c)}
function lettering(s,u,y,z,w,h,color){
 const c=document.createElement('canvas');c.width=1024;c.height=256
 if(s.length===1)c.width=256;const a=c.getContext('2d');a.fillStyle=color;a.font='bold 216px "Kaiti TC",serif';a.textAlign='center'
 Array.from(s).forEach((ch,i)=>a.fillText(ch,(i+.5)*c.width/s.length,206))
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true}))
 m.position.set(gate+u,y,z);scene.add(m)
}
// School banner baner1.jpg: the sign faces south, next to the east return.
const cornerX=X(644),cornerZ=Z(363),graphite=0x525b66,pebble=0xd8cbb3
function corner(u,y,v,w,h,d,c){box(cornerX+u,y,cornerZ+v,w,h,d,c)}
corner(-7.9,7.68,.47,16.1,15.36,.76,0xa6a39b)
for(const center of [-13.1,-3.1]){
 for(let k=0;k<4;k++){
  const y=3.7*k+2
  corner(center,y,.9,5.14,2.08,.14,0x4d5b60)
  for(let j=-3;j<=3;j++)corner(center+j*.78,y,1.01,.048,2.08,.1,0xbebbb0)
  for(let j=0;j<3;j++)corner(center,y-.93+j*.16,1.12,5.1,.035,.08,graphite)
  corner(center,y+.57,1.04,5.1,.065,.1,light)
 }
 for(let j=-2;j<=2;j++)corner(center+j*1.28,7.42,1.08,.15,14.84,.52,graphite)
}
for(const u of [-15.72,-10.3,-6,-.38])corner(u,7.72,1.04,.53,15.44,.85,0x90908c)
corner(-8.15,7.6,1.01,3.78,15.2,.41,pebble)
corner(-8,15.21,1.03,16.55,.59,1,0xa7a59e)
for(let i=0;i<4;i++){
 const u=cornerX-8.15-gate,y=11.1-i*1.85
 lettering('家齊高中'[i],u+.045,y-.05,cornerZ+1.25,1.42,1.42,'#60482a')
 lettering('家齊高中'[i],u,y,cornerZ+1.27,1.42,1.42,'#d5ac55')
}
lettering('▽',cornerX-8.15-gate,13.52,cornerZ+1.26,1.66,1.55,'#886d32')
lettering('Chia Chi',cornerX-8.15-gate,12.66,cornerZ+1.28,1.87,.38,'#886d32')
block(cornerX-8,cornerZ+.72,16,1.5)
for(let k=0;k<4;k++){
 const v=2+3.7*k
 corner(.19,v,-1.98,.28,2.08,4.46,0x64737a)
 corner(.28,v+.51,-1.98,.25,.064,4.52,light)
 corner(.17,v+1.49,-1.98,.36,.74,4.54,pebble)
 for(let i=0;i<3;i++)corner(.46,v-.91+i*.15,-1.98,.065,.042,4.45,graphite)
}
for(let i=0;i<=5;i++)corner(.44,7.56,.29-i*.905,.72,15.12,.17,0x777d80)
corner(.26,15.14,-1.8,1,.58,5.72,0xa7a59e)
for(let i=0;i<4;i++){
 corner(-8.15,11.1-i*1.85,1.223,3.62,.022,.016,0xb4a287)
}
for(const u of [-25,-22]){
 corner(u,8.77,-4.85,.48,17.54,.51,stone)
 corner(u,16.15,-8.3,.44,.46,7.4,stone)
}
for(let j=0;j<30;j++)corner(-23.5,6+j*.36,-4.57,2.66,.13,.37,light)
corner(-23.5,17.03,-4.87,3.45,.44,.52,stone)
for(let k=0;k<4;k++){
 const y=3.7*k
 corner(-30.4,y+3.36,-4.09,10.2,.47,1.42,stone)
 corner(-30.4,y+.54,-4.24,10.15,1.05,.49,0xb5ab98)
 for(const u of [-28,-32.5]){
  corner(u,y+1.3,-3.82,1.08,.73,.55,white)
  for(let j=0;j<5;j++)corner(u,y+1.05+j*.12,-3.52,.81,.045,.06,metal)
 }
 corner(-30.4,y+2,-4.28,10.1,1.65,.35,glass)
 for(let j=0;j<12;j++)corner(-35+j*.84,y+2,-4.05,.064,1.7,.12,metal)
}
// 162344 00:00, 00:23–25. Beam returns and the west pier meet the bridge.
// The obstruction behind the old sign and the free-floating slabs are removed.
const porticoLeft=wings.west.right,porticoRight=bridgeWest
const porticoWidth=porticoRight-porticoLeft,porticoX=(porticoLeft+porticoRight)/2
for(const x of [porticoLeft+.14,porticoRight-.44]){
 if(x<0){
  box(x,5.53,signEdge-.52,.89,3.86,1.18,stone)
  continue
 }
 box(x,3.73,signEdge-.52,.89,7.46,1.18,stone)
 block(x,signEdge-.52,.89,1.18)
 box(x,7.65,(streetEdge+signEdge)/2,.54,.6,signEdge-streetEdge,stone)
}
for(const z of [39.52,41.83,43.87])box(porticoX,6.94,z,porticoWidth,.69,.67,stone)
for(const x of [porticoLeft+.14,-6.65,porticoRight-.44]){
 box(x,6.96,41.61,.76,.65,5.14,stone)
}
// 162848 00:09–12. The upper web stops at the beam above the apron.
box(-6.65,5.4,43.66,.86,3.8,1.15,stone)
box(porticoX,7.22,41.61,porticoWidth,.13,5.14,0xded8ca)
box(porticoX,3.5,signEdge-.2,porticoWidth,.38,.41,stone)
guardFront(box,block,porticoLeft,wings.west.south)
import {guardElevation} from './guard-elevation.js'
guardElevation(box,lettering,gate,porticoLeft,bridgeWest,signEdge,upperEdge,streetEdge)
box(porticoLeft+.16,16.53,41.16,.32,3.46,4.54,stone)
box(porticoX,18.48,41.16,porticoWidth,.18,4.54,light)
box(porticoX,18.83,43.23,porticoWidth,.62,.19,stone)
box(.23,18.83,41.06,.18,.62,4.38,stone)
// At grade these are decorative vertical fins, not a walkable bridge.
const violet=0x382677
for(let j=0;j<6;j++)box(12.33+j*.13,1.56,40.73,.057,3.12,.15,violet)
// Outer steel frames are offset from the walking surface (163307 02:37).

for(let k=1;k<=3;k++)box(boardX,3.7*k+1.84,coreZ,.062,3.68,.074,0x877aa0)
import {screens,tower,guardFront} from './entrance.js'
screens(scene,box,bridgeWest,bridgeEast,coreZ,streetEdge+.46)
import {eastCorner} from './east-corner.js'
eastCorner(box,block)
box(14.1,18.37,35.66,5.45,.26,7.7,light)
// Open bay and separate abutment, visible between classroom and bridge.
for(const x of [13.18,16.8]){
 box(x,9.18,31.94,.87,18.36,.93,stone)
 block(x,31.94,.87,.93)
}
for(let k=1;k<=5;k++){
 box(14.98,3.7*k-.32,31.94,4.46,.64,.9,stone)
 if(k<5){
  box(14.98,3.7*k+.27,31.89,3.6,.54,.19,stone)
  for(let j=0;j<4;j++)box(14.98,3.7*k+.58+j*.19,31.89,3.6,.045,.06,0x786d86)
 }
}
// 00:09 — courtyard side of the entrance. Perforated stair enclosure on the west.
import {installCore,coreX,coreZ,wellHalf,wellDepth,slab,stairStep,tread,floorY,floorName} from './stairway.js'
installCore(box,scene,garage)
const deckBox=(...args)=>slab(box,...args)
block(coreX,coreZ-2.4,7.6,4.8)
tower(box,coreX,coreZ)
import {galleryDetails,galleryFree,bridgeZ,streetEdge,bridgeWest,bridgeEast,signEdge,upperEdge,boardX,noticeBoard} from './gallery.js'
// 163307 01:39–02:06. The third-floor reading area continues west
// of the lift lobby, through the generic classroom wall and window array.
subtractBoxes(batches,[cube,...Array.from(finish.mats.keys()).filter(g=>g!==finish.sprig)],
 [siweiCut,placeWest(westCut),...westRecesses.map(placeWest),[-20.14,-9.68,7.4,10.74,31.26,39.16]])
westStair((u,...args)=>box(u+westShift,...args),{add(mesh){mesh.position.x+=westShift;scene.add(mesh)}})
galleryDetails(box,wings,scene)
// First-floor seating below the east landing.
box(13.16,1.65,35.74,.72,3.3,.72,stone)
block(13.16,35.74,.72,.72)
box(14.87,3.28,34.42,4.28,.54,5.35,stone)
noticeBoard(box,block)
box(16.68,1.75,36.85,.24,3.5,5.3,stone)
for(let i=0;i<6;i++){
 const z=35.22+i*.66
 box(16.15,.47,z,.46,.08,.54,0x8d654a)
 box(16.4,.74,z,.06,.48,.54,0x836249)
 for(const a of [-.2,.2])for(const d of [-.2,.2])box(16.15+a,.22,z+d,.04,.44,.04,metal)
}
block(16.24,36.9,.75,4.2)
box(16.53,1.78,37.1,.05,1.13,4.12,0x826753)
box(16.49,1.78,37.1,.04,.98,3.99,0xd8c59e)
// The grey apron ends before the red pavers (162344 00:07, 162848 00:09).
// 162344 00:41, 162848 00:06 and 140600 frames 36–44.
// Bench ends at the hall pier, separate from the bulletin board plinth.
const seatX=coreX-.52
for(const x of [.54,seatX]){
 box(x,1.77,40.18,.94,3.54,1.02,stone)
 block(x,40.18,.94,1.02)
}
for(let i=0;i<9;i++)box(seatX+(i-4)*.128,.429,38.53,.123,.058,2.36,0x66554a)
for(const z of [37.4,38.51,39.64]){
 box(seatX,.39,z,1.18,.065,.066,0x353234)
 for(const side of [-1,1])box(seatX+side*.555,.21,z,.069,.38,.07,0x353234)
}
for(const side of [-1,1]){
 box(seatX+side*.56,.08,38.51,.065,.07,2.32,0x353234)
 for(let i=0;i<4;i++)box(seatX+side*.475,.75+i*.59,40.18,.013,.012,1.02,0x69635d)
}
block(seatX,38.53,1.18,2.36)
box(seatX-.482,.49,40.19,.14,.69,.21,0xad302a)
deckBox(3.15,.013,37.61,26.9,.014,5.62,0xb7aba0)
for(let i=-16;i<28;i++)deckBox(i*.6,.022,37.61,.012,.004,5.62,0x91887e)
for(let i=0;i<10;i++)deckBox(3.15,.022,34.9+.6*i,26.9,.004,.012,0x91887e)
box(2.84,.031,48.91,26.32,.014,16.98,0xa1624b)
for(let i=0;i<84;i++)box(2.84,.039,40.45+.2*i,26.32,.005,.012,0xcd9277)
for(let i=0;i<65;i++)box(-10+i*.4,.039,48.91,.009,.005,16.98,0xb47b64)
for(const z of [35.02,37.68,40.18]){
 box(-4.55,3.04,z,10.9,.5,.38,stone)
 for(const x of [-7.65,-3.56,-.14])box(x,3.37,z+.86,1.23,.07,.17,0xfff6dd)
}
for(const x of [-9.9,.47])box(x,3.07,37.56,.47,.59,5.91,stone)
guardRoom(box,block,scene)
guardApron(box,block,scene)
front(0,.036,59.4,18,.024,2.18,0x8e7968)
for(let i=-9;i<9;i++){
 const z=59.4+(i%2?.43:-.43)
 front(i+.5,.054,z,1.16,.012,.17,white)
 front(i,.054,59.4,.16,.012,1,white)
 front(i+.5,.055,118.8-z,.54,.012,.44,0x524f49)
}
for(const s of [-1,1]){
 const u=s*10
 front(u,1.3,58,1.1,2.6,1.15,0x635f55);block(gate+u,58,1.1,1.15)
 front(u,2.97,58,.34,.55,.34,white);front(u,3.3,58,.52,.15,.52,metal)
 const fenceLength=s>0?62-gate-10.5:61
 const fenceMid=s*(10.5+fenceLength/2)
 front(fenceMid,.42,58,fenceLength,.84,.55,stone);block(gate+fenceMid,58,fenceLength,.55)
 for(let i=0;i<(s>0?106:128);i++)front(s*(10.7+i*.47),1.33,58,.2,1.3,.32,light)
 front(s*13.9,1.57,58,6.3,2,.65,0x385956)
 front(s*13.9,2.65,58,6.7,.15,1,metal)
 for(let i=0;i<6;i++)front(s*(11.42+i),1.54,58.34,.83,1.35,.04,white)
 for(let i=0;i<40;i++){
 const h=1.8+1.15*Math.cos(i/39*Math.PI/2)**2
 front(s*(2.2+i*.18),h/2,58,.032,h,.045,0x958968)
 front(s*(2.2+i*.18),h,58,.19,.09,.12,metal)
 }
 for(const y of [.2,.62,1.73])front(s*5.75,y,58,7.16,.065,.12,metal)
 block(gate+s*5.75,58,7.16,.12)
 lettering(s<0?'家':'齊',s*3.4,1.3,58.11,1.43,1.25,'#f3d799')
}
// Keep the gate, hall and lift on one datum. Lower the entire playing surface.
// Seven main risers and the shallow trackside lip seen in 16:27 at 10.2s.
const stairCount=7,stepRise=.14,stepRun=.32,lip=.075,drop=stepRise*stairCount+lip
const foot=28.64,stepStart=foot+.58,headZ=stepStart+stepRun*stairCount
const stairLeft=8.2,stairRight=16.8,stairX=(stairLeft+stairRight)/2,stairW=stairRight-stairLeft
const gradeX=[-52,-47.5,stairRight,stairRight+.04,41.9,42,43.5,44],gradeZ=[-22,-14.1,foot,headZ]
function grade(x,z){
 if(x>stairRight&&x<42&&z>=foot&&z<headZ)return -drop
 return -drop*Math.max(0,Math.min(1,(x+52)/4.5,(44-x)/.5,(z+22)/7.9,(headZ-z)/(headZ-foot)))
}
// Split paving and joints around the lowered court, retaining the stairwell cut.
function paving(x,y,z,w,h,d,col){
 const l=x-w/2,r=x+w/2,n=z-d/2,s=z+d/2
 function part(a,b,c,e){if(c>a&&e>b)deckBox((a+c)/2,y,(b+e)/2,c-a,h,e-b,col)}
 part(l,n,r,Math.min(s,-22));part(l,Math.max(n,headZ),r,s)
 part(l,Math.max(n,-22),Math.min(r,-52),Math.min(s,headZ))
 part(Math.max(l,44),Math.max(n,-22),r,Math.min(s,headZ))
}
paving(0,-.15,0,650,.15,650,0xbfcab0)
paving(0,-.06,0,162,.11,124,0xd4cbb9)
for(let i=-80;i<81;i+=3)paving(i,.002,0,.018,.003,124,0xa79f92)
for(let i=-60;i<61;i+=3)paving(0,.002,i,162,.003,.018,0xa79f92)
const groundVertices=[]
for(let i=0;i<gradeX.length-1;i++)for(let j=0;j<3;j++){
 const a=gradeX[i],b=gradeX[i+1],c=gradeZ[j],d=gradeZ[j+1]
 // Cut the sloping terrain under the steps so it cannot cover their noses.
 if(j===2&&i===1){
  const q=stairLeft
  // The court apron is a triangle mesh, so the box slab cutter cannot
  // remove its intersection with the B1 cross flight. Split at the well.
  const west=coreX-wellHalf,east=coreX+wellHalf,north=coreZ-wellDepth
  function slope(l,r,south){
   const y=grade(l,south)
   groundVertices.push(l,-drop,c,l,y,south,r,-drop,c,r,-drop,c,l,y,south,r,y,south)
  }
  slope(a,west,d)
  slope(west,east,north)
  slope(east,q,d)
  groundVertices.push(q,-drop,c,q,-drop,d,b,-drop,d,q,-drop,c,b,-drop,d,b,-drop,c)
  continue
 }
 if(j===2&&i===3){groundVertices.push(a,-drop,c,a,-drop,d,b,-drop,d,a,-drop,c,b,-drop,d,b,-drop,c);continue}
 const pts=[[a,c],[a,d],[b,d],[b,c]]
 if((i===0&&j===2)||(i===gradeX.length-2&&j===0))pts.push(pts.shift())
 for(const id of [0,1,2,0,2,3]){
  const [u,v]=pts[id];groundVertices.push(u,grade(u,v)-.005,v)
 }
}
const courtBase=new T.BufferGeometry()
courtBase.setAttribute('position',new T.Float32BufferAttribute(groundVertices,3))
courtBase.computeVertexNormals()
const apron=new T.Mesh(courtBase,new T.MeshStandardMaterial({color:0xd4cbb9}))
apron.receiveShadow=true;scene.add(apron)
front(0,.012,56,25,.014,12,0xb97e69)
for(let i=-25;i<=25;i++)front(i*.5,.022,56,.012,.005,12,light)
for(let i=0;i<24;i++)front(0,.023,50+i*.5,25,.005,.012,light)
box(0,-.02,72,162,.04,20,0x555554)
for(let i=0;i<12;i++)front(12,.026,63+i*1.5,5,.01,.66,white)
const track=document.createElement('canvas');track.width=2048;track.height=1024
const a=track.getContext('2d')
// Define the tangent points in metres. The texture has unequal X and Z texel scales.
const fieldW=91,fieldD=42.6,fieldX=-2,fieldZ=7.2
const radius=fieldD/2,tangent=fieldW/2-radius,px=track.width/fieldW,pz=track.height/fieldD
// Six painted lanes, plus a narrow drain apron, and a south straight past both bends.
// Metres are estimates, not certified race distances.
const laneCount=6,laneWidth=1.03,outerMargin=.11,trackBand=outerMargin+laneCount*laneWidth+.38
const straightWest=-46,straightEast=41
const sx0=1024+(straightWest-fieldX)*px,sx1=1024+(straightEast-fieldX)*px
// 121318 #6 and 140832 #158, joint ground-plane fit. Keep the
// stadium independent: no evidence for changing its radii here.
const courtHalf=13.05,sideHalf=7.461,shortGap=1.135
const courtCenters=[-8.048,7.352,23.902].map(x=>1024+(x-fieldX)*px)
function stadium(ctx,inset){
 const r=radius-inset
 ctx.beginPath();ctx.moveTo(-tangent,-r);ctx.lineTo(tangent,-r)
 ctx.arc(tangent,0,r,-Math.PI/2,Math.PI/2)
 ctx.lineTo(-tangent,r);ctx.arc(-tangent,0,r,Math.PI/2,3*Math.PI/2);ctx.closePath()
}
function oval(inset,col,fill=true){
 a.save();a.translate(track.width/2,track.height/2);a.scale(px,pz)
 stadium(a,inset);a.fillStyle=a.strokeStyle=col;a.lineWidth=.105
 fill?a.fill():a.stroke();a.restore()
}
function distanceToAxis(x,y){
 return Math.hypot(Math.max(0,Math.abs(x-1024)/px-tangent), (y-512)/pz)
}
// Northern half of the west curve. The outside is shaded paving,
// with a strip of green immediately beside the first painted edge.
a.save()
a.translate(1024,512);a.scale(px,pz)
const bendShade=a.createRadialGradient(-tangent,0,radius,-tangent,0,radius+9)
for(const [stop,tone] of [[0,'#7d815b'],[.12,'#85845e'],[.16,'#817e69'],[.35,'#888377'],[1,'#888377']])
 bendShade.addColorStop(stop,tone)
a.fillStyle=bendShade;a.fillRect(-fieldW/2,-radius,radius,radius)
a.restore()
oval(0,'#ac5050')
oval(trackBand,'#918576')
a.fillStyle='#ac5050'
a.fillRect(sx0,1024-trackBand*pz,sx1-sx0,trackBand*pz)
let grain=137
function noise(){return (grain=grain*16807%2147483647)/2147483647}
for(let i=0;i<60000;i++){
 const x=noise()*2048,y=noise()*1024
 if(distanceToAxis(x,y)<radius-trackBand){
 a.fillStyle=i%2?'#b39d84a0':'#70775280';a.fillRect(x,y,4,3)
 }}
a.save()
a.translate(1024,512);a.scale(px,pz);stadium(a,trackBand);a.clip()
for(let i=0;i<410;i++){
 const x=noise()*78-39,y=noise()*30-15,r=.25+noise()*2.3
 const g=a.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,i%3?'#e3c9ad65':'#62705160');g.addColorStop(1,'#aa996000')
 a.fillStyle=g;a.fillRect(x-r,y-r,2*r,2*r)
}
// Thin grass fringe along the inside bend, fading into worn earth.
for(let i=0;i<6;i++){
 a.strokeStyle='#65764c26';a.lineWidth=.4+i*.24;a.stroke()
}
a.restore()
// 121318 0–17 and 140832 158–174: a continuous playing surface
// follows the inside of the east bend, including the back-to-back goals.
a.save()
a.translate(1024,512);a.scale(px,pz);stadium(a,trackBand);a.clip()
// 140832 #158: west apron extends beyond the end of the blue lines.
const westApron=-18.74-fieldX
a.fillStyle='#91b689';a.fillRect(westApron,-radius,fieldW,fieldD)
a.beginPath();a.rect(westApron,-radius,fieldW,fieldD);a.clip()
// Broad, irregular patches of wear on the green surfacing.
for(const [x,z,size] of [[-2.69,12.43,1.3],[14.6,1.12,1.5],[-1.08,6.06,.75],[-10.63,-.23,.64],[3.26,17.41,.82]]){
 for(let j=0;j<11;j++){
  const u=x-fieldX+size*Math.sin(5*j)*.72,v=z-fieldZ+size*Math.sin(2*j)*.46,r=size*(.32+.06*(j%5))
  const wear=a.createRadialGradient(u,v,0,u,v,r)
  wear.addColorStop(0,'#473f4352');wear.addColorStop(1,'#65555400')
  a.fillStyle=wear;a.fillRect(u-r,v-r,2*r,2*r)
 }
}
a.restore()
a.strokeStyle='#fbf3da';a.lineWidth=2
const goals=[]

for(const cx of courtCenters){
 const split=cx===courtCenters[2]
 for(const s of [-1,1]){
 const cy=split?512+s*shortGap*pz:512+s*courtHalf*pz
 const dir=split?s:-s
 a.save();a.translate(cx,cy);a.scale((split?.8:1)*sideHalf*px/170,dir)
 const length=split?210:courtHalf*pz

 a.fillStyle='#b95861';a.fillRect(-56,0,112,131)
 a.strokeRect(-170,0,340,length);a.strokeRect(-56,0,112,131)
 function arc(y,r,start,end){a.beginPath();a.arc(0,y,r,start,end);a.stroke()}
 arc(131,41,0,Math.PI*2);arc(36,150,0,Math.PI)
 for(const sign of [-1,1])a.strokeRect(sign*150,0,.5,36)
 if(!split){a.fillRect(-40,length,80,1);arc(length,41,Math.PI,Math.PI*2)}
 a.restore()
 const bx=fieldX+(cx-1024)*fieldW/2048,bz=fieldZ+(cy-512)*fieldD/1024
 goals.push({bx,bz,dir,split})
 }
 if(!split){a.fillStyle='#b95861';a.beginPath();a.arc(cx,512,40,0,Math.PI*2);a.fill();a.beginPath();a.moveTo(cx-sideHalf*px,512);a.lineTo(cx+sideHalf*px,512);a.stroke()}
}
// Yellow volleyball rectangle and blue auxiliary markings on the west court.
a.save();a.translate(courtCenters[0],512);a.scale(px,pz)
a.lineWidth=.052;a.strokeStyle='#f2db83'
a.strokeRect(-4.5,-8.1,9,16.2)
for(const z of [-3,0,3]){a.beginPath();a.moveTo(-4.5,z);a.lineTo(4.5,z);a.stroke()}
a.strokeStyle='#507992';a.lineWidth=.04
a.strokeRect(-5.24,-10.74,10.48,21.48)
a.restore()
// 121318 14–18 and 140832 158. Flush circular patch outside the
// southwest corner of the green surface. Its intended use is unknown.
a.save()
const patchX=-20.68,patchZ=20.13
a.translate(1024+(patchX-fieldX)*px,512+(patchZ-fieldZ)*pz)
a.scale(px,pz);a.beginPath();a.arc(0,0,1.13,0,2*Math.PI)
a.fillStyle='#817f7b';a.fill()
a.strokeStyle='#454447';a.lineWidth=.075;a.stroke()
a.strokeStyle='#cdc8bf';a.lineWidth=.026;a.setLineDash([.12,.18])
a.beginPath();a.arc(0,0,.85,0,Math.PI*2);a.stroke();a.setLineDash([])
a.strokeStyle='#eae4d4';a.lineWidth=.055
a.beginPath();a.moveTo(-.97,.56);a.lineTo(.97,-.56);a.stroke()
a.restore()
// Small sideline markers and a weathered surface within the court.
for(let i=0;i<95000;i++){
 const x=noise()*2048,y=noise()*1024
 if(distanceToAxis(x,y)<radius-.08||(x>sx0&&x<sx1&&y>1024-trackBand*pz)){
 a.fillStyle=i%2?'#ffffff12':'#00000014';a.fillRect(x,y,2,2)
 }}
// Drain covers follow the inside edge and are not a seventh lane.
const inner=radius-trackBand+.18
a.save();a.translate(1024,512);a.scale(px,pz)
a.fillStyle='#98948c'
for(const side of [-1,1]){
 for(let u=-tangent+1;u<tangent;u+=3.1)a.fillRect(u-.29,side*inner-.13,.58,.26)
 for(let j=0;j<15;j++){
  const angle=(j+.5)*Math.PI/15-Math.PI/2
  a.save();a.translate(side*(tangent+Math.cos(angle)*inner),Math.sin(angle)*inner)
  a.rotate(side*angle);a.fillRect(-.13,-.29,.26,.58)
  a.fillStyle='#45494a'
  for(let n=-3;n<=3;n++)a.fillRect(-.105,n*.074,.21,.042)
  a.restore()
 }
}
a.restore()
for(let i=0;i<=laneCount;i++){
 const offset=outerMargin+i*laneWidth
 oval(offset,'#fff2dc',false)
 a.fillStyle='#fff2dc';a.fillRect(sx0,1024-(offset+.0525)*pz,sx1-sx0,.105*pz)
}
for(const x of [sx0+1,sx1-4])a.fillRect(x,1024-(trackBand-.38)*pz,2.5,laneWidth*laneCount*pz)
const tex=new T.CanvasTexture(track);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
import {courtEquipment} from './court-equipment.js'
courtEquipment(goals,fieldZ,drop,box,block,scene)
box(patchX-.91,.37-drop,patchZ-1.51,.052,.74,.052,0x57504a)
box(patchX-.91,.055-drop,patchZ-1.51,.27,.1,.27,white)
block(patchX-.91,patchZ-1.51,.08,.08)
const field=new T.Mesh(new T.PlaneGeometry(fieldW,fieldD),new T.MeshStandardMaterial({map:tex,alphaTest:.5}))
field.rotation.x=-Math.PI/2;field.position.set(fieldX,.018-drop,fieldZ);field.receiveShadow=true;scene.add(field)
// Landings and treads share their geometry with the walking surface.
const terraces=[]
function terrace(x,z,w,d,h,color){
 box(x,h/2,z,w,h,d,color)
 terraces.push([x,z,w/2,d/2,h])
}
siwei(box,block,scene,grade)
function elevation(x,z){
 const passage=linkHeight(x,z)
 if(passage!==null)return passage
 const entryY=siweiHeight(x,z)
 if(entryY)return entryY
 const base=grade(x,z)
 if(x>=-68&&x<=-10&&z>=47.42&&z<=53.18)return pavingHeight(x)
 if(x<=-43.6&&x>=-66&&z>53.18&&z<=55.48||x< -66&&x>=-79&&z>=54.39&&z<=56.61||x< -78.9&&x>=-80.35&&z>=48.72&&z<=56.6)return .07
 if(base<0){
  if(x>=stairLeft&&x<=stairRight&&z>=foot&&z<headZ)return -drop+lip+stepRise*Math.max(0,1+Math.floor((z-stepStart)/stepRun))
  return base
 }
 let h=plazaHeight(x,z)
 for(const [cx,cz,w,d,y] of terraces)if(Math.abs(x-cx)<=w&&Math.abs(z-cz)<=d)h=Math.max(h,y)
 return h
}
box(stairX,-drop+.013,foot-.14,stairW,.026,.25,metal)
for(let i=0;i<86;i++)box(stairLeft+.05+i*.1,-drop+.028,foot-.14,.042,.008,.19,0x34373c)
box(stairX,-drop+lip/2,foot+.29,stairW,lip,.58,stone)
for(let i=0;i<stairCount;i++){
 const h=lip+stepRise*(i+1),z=stepStart+(i+.5)*stepRun
 box(stairX,h/2-drop,z,stairW,h,stepRun,0x918c85)
 box(stairX,h-drop+.005,z-.13,stairW,.011,.045,0xccc8bf)
}
deckBox(6,-.065,(headZ+34.8)/2,21.6,.13,34.8-headZ,0xb2aba2)
// Keep the top landing continuous across the exposed return.
box(7.25,.072,31.34,1.88,.144,.24,0x9c9990)
block(7.25,31.34,1.88,.24)
for(let i=0;i<6;i++)deckBox(6,.003,headZ+i*.6,21.6,.007,.015,0x857c72)
for(let i=0;i<28;i++)deckBox(.45+i*.6,.003,(headZ+34.8)/2,.014,.007,34.8-headZ,0x857c72)
// Low purple-inlaid retaining wall ends at the first stair, not across it.
const wallLeft=-10,wallW=stairLeft-wallLeft,wallMid=(wallLeft+stairLeft)/2
deckBox(wallMid,-drop/2,29.94,wallW,drop,2.60,stone)
box(wallMid,.07,28.95,wallW,.14,.62,0xb5aca1)
// 162344 01:20 and 162700 00:14. Returned coping and inset purple tile.
box(stairLeft-.13,.07,30.13,.26,.14,2.68,stone)
for(let j=0;j<5;j++)box(stairLeft-.016,-.49,29.1+j*.51,.035,1.01,.498,0xaaa496)
for(let j=0;j<3;j++)box(stairLeft-.011,-.23-j*.255,30.07,.04,.012,2.56,0x817d77)
for(let j=0;j<9;j++)box(stairLeft-.4-j*.18,.076,29.23,.174,.154,.42,0xb1ada3)
box(stairX,.008,headZ+.035,stairW,.014,.095,0xe8ad25)
for(let i=0;i<stairCount;i++)for(const d of [.03,.065]){
 box(stairX,lip+stepRise*(i+1)-drop+.003,stepStart+i*stepRun+d,stairW,.006,.012,0x726f6a)
}
block(wallMid,29.94,wallW,2.60)
for(let j=0;j<8;j++)box(stairLeft-1.18-j*2.08,-.6,28.62,1.34,.2,.045,0x573755)
// The library faces south-west. Coordinates along the facade and out towards the court.
const L=Math.SQRT1_2,libraryX=43.25,libraryZ=-24.25
const plazaSurface=[]
function localPoint(u,v){return [libraryX+(u-v)*L,libraryZ+(u+v)*L]}
// The two fourth-floor corridors cut obliquely through the library corner.
// The generic axis-aligned subtraction cannot handle these rotated boxes.
function localBox(u,y,v,w,h,d,color,tilt=0){
 const bottom=y-h/2,top=y+h/2
 if(!tilt&&top>12.45&&bottom<15.24){
  if(bottom<12.45)libraryPart(u,(bottom+12.45)/2,v,w,12.45-bottom,d,color)
  if(top>15.24)libraryPart(u,(top+15.24)/2,v,w,top-15.24,d,color)
  const low=Math.max(12.45,bottom),high=Math.min(15.24,top)
  // z=libraryZ+(u+v)*L, x=libraryX+(u-v)*L
  const north=(-27.68-libraryZ)/L-v-d/2
  const south=(-25.45-libraryZ)/L-v+d/2
  const west=(46.04-libraryX)/L+v-d/2
  for(const [a,b] of [[u-w/2,Math.min(north,u+w/2)],[Math.max(u-w/2,south),Math.min(west,u+w/2)]]){
   if(b>a)libraryPart((a+b)/2,(low+high)/2,v,b-a,high-low,d,color)
  }
  return
 }
 libraryPart(u,y,v,w,h,d,color,tilt)
}
function libraryPart(u,y,v,w,h,d,color,tilt=0){
 const [x,z]=localPoint(u,v)
 const geom=finish.kind(color,w,h,d,cube)
 const item=box(x,y,z,w,h,d,color,geom)
 if(color===yellow)item[1].multiplyScalar(1.65)
 const mat=item[0]
 mat.makeRotationY(-Math.PI/4).multiply(new T.Matrix4().makeRotationX(tilt))
 mat.scale(new T.Vector3(w,h,d)).setPosition(x,y,z)
}
function localBlock(u,v,w,d){
 const [x,z]=localPoint(u,v)
 walls.push([x,z,w/2+.34,d/2+.34,true])
}
function localStep(v,w,d,h,color){
 localBox(0,h/2,v,w,h,d,color)
 plazaSurface.push([v,w/2,d/2,h])
}
function plazaHeight(x,z){
 const u=(x-libraryX+z-libraryZ)*L,v=(z-libraryZ-x+libraryX)*L
 let h=0
 for(const [c,w,d,t] of plazaSurface)if(Math.abs(u)<=w&&Math.abs(v-c)<=d)h=Math.max(h,t)
 return h
}
const yellow=0xffb515,trim18=0xdddacf,rail18=0x8f9694
// Close the original rectangular corner with a diagonal entry and recessed glazing.
localBox(0,7.4,-.25,12.6,14.8,.48,0xdad7c9)
localBlock(0,-.5,12.5,1.16)
localBox(0,2.25,.09,5.1,2.45,.19,yellow)
localBox(0,2.03,.205,3.64,1.87,.065,glass)
for(const u of [-1.8,-.9,0,.9,1.8])localBox(u,2.04,.262,.052,1.86,.06,trim18)
for(const y of [1.2,2.66,2.94])localBox(0,y,.27,3.65,.05,.06,white)
for(const s of [-1,1]){
 localBox(s*.11,1.98,.323,.038,.48,.06,metal)
 localBox(s*2.53,2.28,.24,.16,2.49,.49,yellow)
 localBox(s*3.54,2.07,.05,1.22,1.99,.11,0x594d46)
 localBox(s*3.54,2.38,.15,.98,.74,.07,glass)
 localBox(s*4.34,1.83,.17,.36,3.65,.47,cream)
}
localBox(0,3.19,.245,5.18,.49,.26,yellow)
// Transoms, wall tile trims and recessed lights above the door.
for(const s of [-1,1]){
 localBox(s*2.04,2.03,.215,.38,1.85,.085,0x4d5b60)
 for(let i=0;i<6;i++)localBox(s*2.04,1.45+i*.2,.27,.32,.025,.02,white)
 localBox(s*2.92,2.12,.17,.24,.42,.08,0x8b2923)
 localBox(s*2.92,2.12,.22,.14,.065,.02,white)
}
for(let i=-2;i<=2;i++)localBox(i*1.83,3.31,1.06,.7,.055,.13,0xfffbe3)
const sign18=document.createElement('canvas');sign18.width=1024;sign18.height=128
const letters18=sign18.getContext('2d')
letters18.fillStyle='#fffce8';letters18.font='600 82px Georgia,serif';letters18.textAlign='center'
letters18.fillText('Y O U R   L I B R A R Y',512,92,982)
const signMap=new T.CanvasTexture(sign18);signMap.colorSpace=T.SRGBColorSpace
const sign18Mesh=new T.Mesh(new T.PlaneGeometry(3.56,.43),new T.MeshBasicMaterial({map:signMap,transparent:true}))
sign18Mesh.rotation.y=-Math.PI/4
sign18Mesh.position.set(libraryX-.39*L,3.2,libraryZ+.39*L);scene.add(sign18Mesh)
for(let k=1;k<=4;k++){
 const y=k*3.7
 localBox(0,y-.15,.84,11.8,.3,2.02,cream)
 localBox(0,y-.36,1.7,11.85,.13,.22,stone)
 if(k===4)break
 localBox(0,y+1.93,.07,8,1.65,.14,glass)
 for(let j=-5;j<=5;j++)localBox(j*.79,y+1.93,.16,.06,1.68,.06,white)
 localBox(0,y+.44,1.75,10.52,.9,.19,0xdad7c9)
 for(let j=0;j<3;j++)localBox(0,y+.94+j*.14,1.76,10.5,.04,.052,rail18)
 for(let j=-6;j<=6;j++)localBox(j*.84,y+1.05,1.76,.046,.46,.06,metal)
 for(const s of [-1,1]){
  localBox(s*4.81,y+.47,1.7,.34,.96,.26,light)
  localBox(s*4.33,y-.19,.88,.23,.49,1.82,light)
 }
 for(const u of [-3.8,3.8])localBox(u,y+1.84,.42,.28,3.68,.37,cream)
}
// Wrap the steps around both wings, with the same rise on the diagonal.
const rise18=.125, tread18=.33,landing18=1.125
for(let j=0;j<9;j++){
 const off=(8.5-j)*tread18,h=(j+1)*rise18
 terrace(8.7,-26.5+off,65.4,tread18+.001,h,0x8f8a81)
 terrace(47-off,2.1,tread18+.001,48.2,h,0x928e85)
 const v=1.5+off,w=9.7-.82*v
 localStep(v,w,tread18+.003,h+.004,0xb2aba2)
 localBox(0,h+.009,v+.128,w,.011,.044,0xddd6c8)
 box(8.7,h+.005,-26.36+off,65.4,.012,.04,trim18)
 box(46.86-off,h+.005,2.1,.04,.012,48.2,trim18)
}
localStep(.75,10.55,1.51,landing18+.004,0xb2aba2)
terrace(10,-27.62,68,2.27,landing18,stone)
terrace(47.84,1,1.68,51,landing18,stone)
for(const u of [-1.55,1.55]){
 for(let j=0;j<4;j++)localBox(u,1.57-j*.375,1.45+j*.99,.056,.98,.056,rail18)
 for(const y of [1.45,1.7,1.95])localBox(u,y-.54,2.93,.057,.057,3.35,rail18,Math.atan(rise18/tread18))
 localBlock(u,2.9,.06,3.1)
}
for(const x of [21,37.35]){
 for(let j=0;j<4;j++)box(x,.51+j*.36,-23.61-j*.96,.057,.97,.057,rail18)
 for(const y of [.45,.72,.96]){
  const [rail]=box(x,0,0,.055,.055,3.25,rail18)
  rail.makeRotationX(.355).scale(new T.Vector3(.055,.055,3.25)).setPosition(x,y+.565,-25.07)
 }
 block(x,-25.07,.06,3.07)
}
for(const z of [-11,3,17]){
 for(let j=0;j<4;j++)box(44.12+j*.96,.51+j*.36,z,.057,.97,.057,rail18)
 for(const y of [.45,.72,.96])slopingRun(44.06,47.1,y,y+1.13,z,.054,.054,rail18)
 block(45.58,z,3.08,.06)
}
// Timber pergola parallel to the east wing, clear of the curved track.
const wood=0x674932
for(const x of [39.25,42.5]){
 box(x,3.08,-12,.19,.26,8.4,wood)
 for(const z of [-16,-12,-8]){
  box(x,1.52,z,.17,3.04,.17,wood);block(x,z,.17,.17)
  box(x,.16,z,.29,.32,.29,metal)
 }
}
for(let j=0;j<21;j++)box(40.88,3.28,-16.35+j*.435,4.07,.16,.105,0x795b3b)
for(const z of [-14,-10]){
 box(42.12,.47,z,.57,.12,2.84,wood)
 for(const side of [-1,1])box(42.12,.21,z+side*1.1,.41,.42,.24,metal)
 block(42.12,z,.57,2.84)
}
for(const x of [-18,-3.15,16,29]){
 box(x,.55,-24.8,2.5,1.1,1.25,light)
 box(x,1.34,-24.8,2.35,.49,1.13,0x538235)
 block(x,-24.8,2.5,1.25)
}
let seed=31
function rand(){return (seed=seed*16807%2147483647)/2147483647}
const plantingBeds=new T.CylinderGeometry(.69,.72,.065,24)
const edging=new T.TorusGeometry(.71,.047,6,28).rotateX(Math.PI/2)
function root(x,z){
 box(x,.023,z,1,1,1,0x584739,plantingBeds)
 box(x,.062,z,1,1,1,0x978e7e,edging)
 for(let i=0;i<5;i++){
  const a=1.257*i+x
  limb(new T.Vector3(x+.54*Math.sin(a),.05,z+.54*Math.cos(a)),new T.Vector3(x,.45,z),.2)
 }
}
const foliage=[]
batches.set(finish.sprig,foliage)
function crown(x,y,z,radius,minX=-Infinity){
 for(let j=0;j<9;j++){
  const angle=j*2.4+rand()*.68,up=rand()*1.8-.75,spread=.62*radius
  const size=radius*(1.15+rand()*.66)
  const mat=new T.Matrix4().makeRotationFromEuler(new T.Euler(-up,angle,rand()*3,'YXZ'))
  mat.scale(new T.Vector3(size,size*.85,1))
  // Clip the spread against the outer face of the white tiled gallery.
  // Include the rotated plane half-width so corners stay outside as well.
  const halfX=(Math.abs(mat.elements[0])+Math.abs(mat.elements[4]))*.5
  mat.setPosition(Math.max(minX+halfX,x+Math.sin(angle)*spread),y+up*spread*.84,z+Math.cos(angle)*spread)
  foliage.push([mat,new T.Color([0x618057,0x91ad66,0x447252,0x799856][j%4]).multiplyScalar(.9+up*.28)])
 }
}
function tree(x,z){
 const tall=4.7+rand()*2.6
 block(x,z,.5,.5);root(x,z)
 const fork=new T.Vector3(x+.26,tall*.48,z-.14)
 limb(new T.Vector3(x,0,z),fork,.56)
 for(let i=0;i<10;i++){
  const a=i*2.4,dist=i<7?1.6+rand()*.82:rand()*1.12
  const end=new T.Vector3(x+dist*Math.cos(a),tall+rand()*1.4-dist*.57,z+dist*Math.sin(a))
  const mid=fork.clone().lerp(end,.57);mid.y-=.48
  limb(fork,mid,.23);limb(mid,end,.13)
  crown(end.x,end.y,end.z,1.32+rand()*.75)
 }
}
for(let i=0;i<8*12*5;i++)rand()
// High, pruned crowns along the east court. Preserve the random sequence elsewhere.
const branch=new T.CylinderGeometry(.32,.5,1,8)
function limb(a,b,d){
 const v=b.clone().sub(a)
 const m=new T.Matrix4().compose(a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize()),new T.Vector3(d,v.length(),d))
 if(!batches.has(branch))batches.set(branch,[])
 batches.get(branch).push([m,new T.Color(0x685346)])
}
const savedSeed=seed
for(const [x,z] of [...[-3,5,12,19].map(z=>[43,z]),...[-29,-20,-12,0,9,18,26,32].map(x=>[x,-22])]){
 const h=(z===-22?8.8:9.6)+rand()*2.55
 block(x,z,.62,.62);root(x,z)
 limb(new T.Vector3(x,0,z),new T.Vector3(x,6,z),.64)
 for(let j=0;j<6;j++){
 const a=j*2.4+x*.6,v=new T.Vector3(x+Math.cos(a)*(1.3+rand()*1.6),h+rand()*2.1,z+Math.sin(a)*2.1)
 const split=new T.Vector3(x+(v.x-x)*.52,6.9+rand(),z+(v.z-z)*.53)
 limb(new T.Vector3(x,4+rand()*2,z),split,.31)
 limb(split,v,.22)
 const tip=v.clone().add(new T.Vector3(1.48*Math.sin(a),-1.15,-1.48*Math.cos(a)))
 limb(split,tip,.124);crown(tip.x,tip.y,tip.z,z===-22?1.52:1.06)
 crown(v.x,v.y,v.z,(z===-22?2.26:1.75)+rand()*.68)
 }
}
// Open central axis to the library, with a smaller flowering tree by the pergola.
root(37.6,-13.85);block(37.6,-13.85,.42,.42)
limb(new T.Vector3(37.6,0,-13.85),new T.Vector3(37.7,3.6,-13.85),.31)
for(let j=0;j<8;j++){
 const u=37.7+1.42*Math.cos(j*2.4),v=-13.85+Math.sin(j*2.4)*1.3,h=4.4+rand()*1.55
 limb(new T.Vector3(37.7,2.45,-13.85),new T.Vector3(u,h,v),.11)
 crown(u,h,v,1.23)
}
// Round crowns flanking the Siwei entrance, 140832 frames 149–155.
for(const [x,z,h] of [[-44.3,-22.5,8.6],[-31,-20.42,7.4]]){
 tree(x,z)
 for(let i=0;i<7;i++){
  const a=i*2.4,tip=new T.Vector3(x+1.52*Math.sin(a),h+Math.sin(3*a),z+1.47*Math.cos(a))
  limb(new T.Vector3(x,3,z),tip,.21)
  crown(tip.x,tip.y,tip.z,2.04)
 }
}
const galleryTreeLimit=westShift-53.78
// Foreground tree beside the western bend, outside the lane envelope.
{
 const x=-48.15,z=17.2
 block(x,z,.46,.46)
 limb(new T.Vector3(x,grade(x,z),z),new T.Vector3(x,4,z),.48)
 for(let i=0;i<12;i++){
  const tip=new T.Vector3(x+Math.cos(i*2.4)*1.86,5.01+Math.sin(i*1.7),z+Math.sin(i*2.4)*1.7)
  tip.x=Math.max(tip.x,galleryTreeLimit+.16)
  limb(new T.Vector3(x,3,z),tip,.18)
  crown(tip.x,tip.y,tip.z,2.05,galleryTreeLimit)
 }
}
// Foreground canopy between the roller shutters and the lane start.
{
 const x=-47.49,z=22.7,base=grade(x,z)
 block(x,z,.42,.42)
 limb(new T.Vector3(x,base,z),new T.Vector3(x,2.35,z),.32)
 for(let i=0;i<11;i++){
  const dir=i*2.4,tip=new T.Vector3(x+1.23*Math.cos(dir),3.08+Math.sin(i*1.67),z+1.6*Math.sin(dir))
  tip.x=Math.max(tip.x,galleryTreeLimit+.16)
  limb(new T.Vector3(x,1.12,z),tip,.115)
  crown(tip.x,tip.y,tip.z,1.6,galleryTreeLimit)
 }
 crown(x,base+.72,z,.7)
}
// 121318 #6 and 140832 #158: two lower rounded canopies in front
// of the pergola. Keep their trunks outside the outer lane.
for(const [x,z] of [[29,-15.4],[34.4,-12.5]]){
 const y=grade(x,z)
 block(x,z,.36,.36)
 limb(new T.Vector3(x,y,z),new T.Vector3(x,y+2.5,z),.28)
 for(let j=0;j<10;j++){
  const tip=new T.Vector3(x+1.7*Math.cos(j*2.4),y+2.85+Math.sin(j*1.7)*.63,z+1.67*Math.sin(j*2.4))
  limb(new T.Vector3(x,y+1.38,z),tip,.098)
  crown(tip.x,tip.y,tip.z,1.84)
 }
 crown(x,y+4.33,z,1.86)
}
import {northApron} from './north-apron.js'
northApron(scene,grade,box,block,limb,crown)
seed=savedSeed
for(let i=0;i<4*12*5;i++)rand()
// Three parking levels in the 114 handbook. The two bays follow the 115 schematic.
const parking=[[-4.35,8.7],[12.6,15.8]]
for(const [z,d] of parking){
 block(74,z,7,d)
 if(z>0)for(let j=0;j<3;j++)box(77,8.16,z+(j-1)*5.6,6.2,.16,5.43,0xe2e5d6)
 for(let j=0;j<=3;j++){
  const y=j*2.65
  box(74,y+.12,z,7.35,.24,d+.25,j===3?0x899a8b:0xbdbbb1)
  if(j===3)continue
  for(const x of [70.6,77.4]){
   for(let i=-2;i<=2;i++)box(x,y+1.4,z+i*(d-.26)/4,.22,2.65,.22,0x586a68)
   for(let i=0;i<5;i++)box(x,y+.4+i*.19,z,.09,.06,d,0xb9c3bd)
  }
  for(const side of [-1,1])box(74,y+.68,z+side*d/2,7,.94,.16,0xb5b8af)
 }
}
for(let i=-51;i<50;i+=9){if(i< -11&&i%3===0&&Math.abs(i+24)>5&&Math.abs(i-39)>5&&Math.abs(i-9)>5)tree(73,i);if(Math.abs(i-5)>6&&i<35)tree(-76,i)}
import {streetWalk,pavingHeight,westStreetFacade} from './walk-details.js'
streetWalk(box,block)
for(let i=-60;i<60;i+=10)if(Math.abs(i)>15)tree(i,i<=-50?56.49:55)
const streetSeed=seed
for(let i=-65;i< -14;i+=10){
 tree(i,i< -50?56.82:i===-45?57.2:55.3)
 for(let j=0;j<7;j++)if(Math.abs(i+j*.84+46.1)>3)crown(i+j*.84,.64,56.5,.63)
}
seed=streetSeed
import {southwest,westOutlook} from './southwest.js'
southwest(box,block)
westOutlook(box)
// Wide shade canopy and aerial roots on the southwest pedestrian corner.
for(const [u,v] of [[-71.65,58.65],[-81.9,50],[-81.85,38.6]]){
 root(u,v);block(u,v,.68,.68)
 const foot=new T.Vector3(u,0,v),fork=new T.Vector3(u-.12,3.4,v)
 limb(foot,fork,.95)
 for(let i=0;i<13;i++){
  const a=i*2.4, dx=Math.cos(a), dz=Math.sin(a)
  const joint=new T.Vector3(u+dx*2,4.4+rand(),v+dz*2)
  const tip=new T.Vector3(u+dx*4.3,5.7+rand()*2,v+dz*4.3)
  limb(fork,joint,.36);limb(joint,tip,.18)
  crown(tip.x,tip.y,tip.z,2.45)
  crown(joint.x,joint.y+1.6,joint.z,2)
  for(let j=0;j<5;j++){
   const t=joint.clone().lerp(tip,j*.08)
   limb(t,t.clone().add(new T.Vector3(.07,-.45-rand()*1.92,.04)),.021+rand()*.022)
  }
 }
}
// Street corner reference: aerial roots, striped pole, curb and round traffic mirror.
for(let i=0;i<22;i++)box(-84.94,.067,61.5-i, .17,.13,.984,0xbdbab0)
for(let i=0;i<19;i++)box(-84.5+i,.067,61.94,.984,.13,.17,0xbdbab0)
const pole=new T.CylinderGeometry(.052,.065,3.9,12)
box(-81.55,1.95,49.64,1,1,1,0x737871,pole)
for(const [radius,depth,col] of [[.49,.12,0x984a36],[.439,.14,0x859ba1]]){
 const disk=new T.CylinderGeometry(radius,radius,depth,40).rotateZ(1.46).rotateY(.4)
 box(-81.55,3.34,49.64,1,1,1,col,disk)
}
block(-81.55,49.64,.14,.14)
box(-84.54,1.95,59,1,1,1,0x878884,pole)
const band=new T.CylinderGeometry(.069,.069,.21,10)
for(let i=0;i<9;i++)box(-84.54,.37+i*.21,59,1,1,1,i%2?0x343332:0xe6b142,band)
block(-84.54,59,.14,.14)
// Public street viewpoints, estimated spacing
for(const side of [-1,1]){
 box(side*90,-.026,0,18,.05,162,0x646464)
 box(side*90,.003,3,.1,.01,154,0xe4c78b)
 box(side*81,1,side<0?-11.25:0,.32,2,side<0?93.5:116,side===1?0xbcae90:0xaaa69d)
 block(side*81,0,.32,116)
}
for(let i=-56;i<58;i+=4){
 box(81.18,1,i,.1,2.1,.3,light)
 if(i+4>58)break
 for(const v of [.37,1.64])box(81.19,v,i+2,.1,.11,3.42,light)
 for(const u of [.3,3.7])box(81.19,1,i+u,.1,1.34,.11,light)
}
box(0,-.025,-71,162,.045,18,0x636362)
box(0,.002,-71,162,.009,.1,0xe4c78b)
box(-48,1,-59,65,2,.35,0xaaa69d);block(-48,-59,65,.35)
import {garage,garageFree} from './garage.js'
let deck=0,active=null
const routeHint=document.querySelector('#routeHint')
const views=[
 ['操場朝北 · 信義樓',11,-6,0,.27],
 ['操場朝西 · 雁翔樓',-18,6,Math.PI/2,.16],
 ['操場朝東 · 仁愛樓',4,6,-Math.PI/2,.12],
 ['操場朝南 · 忠孝樓與司令臺',6,-4,Math.PI,.16],
 ['永福路 · 雁翔樓',-95,5,-Math.PI/2,.31],
 ['五妃街 · 四維樓',-46,-76,Math.PI,.21],
 ['五妃街 · 教資中心',11,-76,Math.PI,.21],
 ['忠義路 · 東北角',96,-27,Math.PI/2,.22],
 ['忠義路 · 仁愛樓',96,9,Math.PI/2,.16],
 ['忠義路 · 科實樓',96,39,Math.PI/2,.2],
 ['司令臺 · 正面',7,17,Math.PI-.25,.32],
 ['穿堂 · 朝操場',9.25,44,0,.01],
 ['仁愛樓 · 斜看走廊',31,18,-.88,.19],
 ['校慶影片 · 高處俯看',40,-21,Math.PI-.55,-.18,14],
 ['校門內 · 穿堂入口',-2.5,55.8,.02,.2],
 ['跑道 · 司令臺側面',17,24,1.97,.085],
 ['操場 · 仁愛樓正面',16,1,-Math.PI/2,.155],
 ['穿堂 · 回望校門',5,36,Math.PI,.05],
 ['司令臺 · 跑道斜看磚塔',10,19,2.28,.19],
 ['穿堂中央 · 朝操場',gate+2,39,0,-.055],
 ['仁愛樓 · 全景',-6,2,-Math.PI/2,.12,5],
 ['南側跑道 · 仁愛樓與信義樓',-10,26,-1.03,.105],
 ['東南角 · 屋頂群',93,66,.78,-.62,52],
 ['忠孝樓 · 屋頂與塔樓',-16,-5,Math.PI+.38,-.36,36],
 ['信義樓 · 屋頂',-2,4,-.13,-.43,35],
 ['仁愛樓東側 · 機踏車停車棚',66,19,-.45,.15],
 ['五妃街上空 · 信義樓與後棟',-10,-78,-2.5,-.59,38],
 ['信義樓 · 西段斜廊',-5.95,-9,0,.18],
 ['東北角 · 轉角連廊',28,-12,-.89,.04,6],
 ['東南角 · 沿街棚頂',93,73,.77,-.57,27],
 ['健康路口 · 東南角校名',85,70,.65,.45],
 ['健康路 · 忠孝樓格柵',10,68,.51,.46],
 ['圖書館 · 黃色入口',34.76,-15.76,-Math.PI/4,.135],
 ['圖書館 · 階梯廣場',34.6,-21.9,-1.54,.04,3.55],
 ['圖書館 · 花架下',40.74,-9.3,-.15,.09],
 ['圖書館 · 回望操場',42.58,-23.58,2.38,-.08],
 ['操場 · 跑道與球場',-2,7.72,0,-Math.PI/2,62],
 ['南側直道 · 朝西',36,25,Math.PI/2,-.14,5.8],
 ['東彎 · 俯看分道',12,-8,-2.32,-.86,28],
 ['西彎 · 俯看分道',-14,-8,2.32,-.86,28],
 ['健康路 · 西南角石椅',-72.5,61.65,.87,.08],
 ['永福路 · 車庫外觀',-89,46,-1.05,.17],
 ['B1 · 機車區（局部示意）',-28,13,-1.54,-.15,0,1],
 ['B2 · 汽車區（局部示意）',-12,6,-1.54,.08,0,2],
 ['健康路側 · B1 走上四樓',2.72,1.45,0,.14,0,1],
 ['健康路側 · 三樓看操場',-28.4,wings.west.aisle,-.72,-.33,9.05,0,true],
 ['健康路側 · 四樓沿廊',-29.5,wings.west.aisle,-1.39,-.14,12.75,0,true],
 ['二樓 · 洗手臺與走廊',-26,wings.west.aisle,-1.46,-.07,5.35,0,true],
 ['四樓 · 紫色連橋往電梯',10.6,bridgeZ,Math.PI/2,-.08,12.75,0,true],
 ['三樓 · 電梯前平台',coreX,coreZ+1.9,0,-.2,9.05,0,true],
 ['二樓 · 東棟往操場',23,wings.east.aisle,.56,-.22,5.35,0,true],
 ['B1 · 電梯與樓梯入口',0,4,.065,.03,0,1],
 ['四樓 · 教資中心往仁愛樓（起點推估）',12.78,-35.22,2.94,-.17,14.1,0,true],
 ['四樓 · 仁愛樓南行',47.12,-16.4,Math.PI+.28,-.09,12.75,0,true],
 ['四樓 · 東南短階（推估）',47.12,24.35,Math.PI,-.34,12.75,0,true],
 ['一樓 · 校門看電梯',-3.56,55,0,.06],
 ['忠孝樓 · 西棟沿街看進深',-88,52,-1.2,-.46,28],
 ['忠孝樓 · 東棟沿街看進深',5,59.6,-.91,-.53,30],
 ['健康路 · 東棟設備平台',14,56,-.44,.14,10],
 ['四樓 · 從電梯左側下三樓',coreX-2.72,coreZ+1.45,0,-.5,12.75,0,true],
 ['穿堂出口 · 下階往操場',9.25,33.2,0,-.52],
 ['四樓 · 橋上右看操場',7,bridgeZ,.45,-.27,12.75,0,true],
 ['穿堂 · 公告板與橋右側',2.1,32,-2.34,.32],
 ['一樓 · B1 梯口看公告板',-.84,coreZ+1.45,-1.02,-.12],
 ['穿堂 · 回看公告板與操場',3.89,44.85,-.56,-.16],
 ['校門往內 · 公告板正面',5.92,53,0,.035],
 ['影片對照 · 穿堂往公告板',-.91,coreZ+1.44,-1.35,-.14],
 ['影片對照 · 二樓橋頭',-2.56,coreZ+.65,-1.74,-.27,5.35,0,true],
 ['影片對照 · 四樓過橋',11,bridgeZ,1.47,-.25,12.75,0,true],
 ['16:27 · 跑道回望穿堂',18.55,18.74,2.391,-.02],
 ['16:27 · 黃線與公告板背面',10.6,29.5,2.4,.12],
 ['16:40 · 四樓過橋看東棟',-1,bridgeZ,-1.56,-.08,12.75,0,true],
 ['04:18 · 五樓露天連橋',-3.31,36.88,-1.268,-.17,16.45,0,true],
 ['04:21 · 五樓電梯與樓梯',coreX,37.24,0,-.09,16.45,0,true],
 ['03:33 · 四樓有頂連橋',-3.55,36.09,-1.68,-.13,12.75,0,true],
 ['四樓 · 東棟梁柱與線槽',18.2,33.17,-1.49,-.04,12.75,0,true],
 ['四樓 · 西棟梁柱與線槽',-11.3,33.28,1.42,.07,12.75,0,true],
 ['三樓 · 連橋鋼梁與燈具',3.55,bridgeZ,-1.53,.61,9.05,0,true],
 ['四樓 00:03 · 梯口橫梁與矮牆',-4.18,36.46,-1.649,-.172,12.75,0,true],
 ['四樓 00:13 · 東端門檻',4.49,38.47,-1.657,-.039,12.75,0,true],
 ['四樓 01:44 · 回看電梯廳',4.8,38.32,1.283,-.16,12.75,0,true],
 ['00:54 · 飲水機旁左轉',40.62,33.41,-1.42,-.21,12.75,0,true],
 ['00:56 · 東棟上行短階',43.48,33.94,-.49,-.17,12.75,0,true],
 ['01:01 · 平臺右轉看高差',44.97,29.54,-1.12,-.35,12.75,0,true],
 ['01:05 · 仁愛樓沿廊',47.08,27.74,-.04,-.16,12.75,0,true],
 ['16:23 · 橋底仰視',9.58,31.65,2.56,1.09],
 ['16:27 · 電梯與方孔牆',-5.36,38.07,-.49,-.1],
 ['16:28 · 西棟紅磚路',-16,50.3,1.57,-.15],
 ['16:28 · B1 機車柱列',-39,13,-1.57,-.19,0,1],
 ['16:28 · B2 回望上層車位',-9,6,-1.72,.12,0,2],
 ['16:33 · 警衛室上方 · 二樓開放平台',-7.42,36.48,3.02,-.24,5.35,0,true],
 ['16:33 · 三樓閱報區',-10.36,36.18,1.65,-.14,9.05,0,true],
 ['16:33 · 三樓展板與橋口',-6.13,37.88,-1.58,-.11,9.05,0,true],
 ['16:40 · 東廊花盆及水槽',32.25,33.45,-1.58,-.15,12.75,0,true],
 ['16:40 · 轉角折返',45.58,29.02,2.15,-.19,12.75,0,true],
 ['02:57 · B1 左下右上',-.83,5.3,0,-.07,0,1],
 ['02:59 · B1 看西側亮口',-2.44,5.67,1.57,-.26,0,1],
 ['03:19 · B2 回看電梯',.56,4.76,-.12,-.02,0,2],
 ['03:21 · B2 西向車道',-.44,6,1.55,-.02,0,2],
 ['03:33 · B2 東向車道',4.6,6,-1.69,.12,0,2],
 ['01:27 · 沿圍牆往永福路',-73,55.6,Math.PI/2,-.12],
 ['01:35 · B1 機車坡道入口',-79.36,47.8,-Math.PI/2,-.22],
 ['01:40 · B1 橫向排水溝',-65-coreX,13,-Math.PI/2,-.28,0,1],
 ['01:43 · B1 左看汽車道',-56,13,-.89,-.37,0,1],
 ['永福路 · 車輛出入口',-89,45,-1.32,.085],
 ['汽車坡道 · 往 B2',-83,42.22,-Math.PI/2,-.17],
 ['B2 · 上坡回永福路',-38,7.42,Math.PI/2,.09,0,2],
 ['三樓 · 出電梯看房間',coreX,35.69,3.02,-.11,9.05,0,true],
 ['02:08 · 三樓房門往連橋',-7.64,37.61,-1.89,-.105,9.05,0,true],
 ['健康路 · 校名與上層立面',-5,72,0,.31],
 ['校門 · 仰看三樓與橋頭',6,56,.45,.52],
 ['操場 · 回看連橋與方孔牆',14.7,9.4,2.82,.29],
 ['02:06 · 三樓櫃台與影印機',-11.33,36.45,-1.97,-.15,9.05,0,true],
 ['03:12 · 四樓拉簾門與高窗',-4.94,35.78,3.14,-.23,12.75,0,true],
 ['03:55 · 五樓展示櫃與開放平台',-5.74,35.23,3.1,-.36,16.45,0,true],
 ['04:15 · 五樓俯看健康路',-4.9,39.65,3.06,-.22,16.45,0,true],
 ['健康路 · 對照校門外觀',.12,77.59,.203,.082],
 ['五樓 · 展示櫃旁轉向西廊',-6.25,35.57,1.87,-.18,16.45,0,true],
 ['校門 · 仰看東棟轉角',0,48,-1.16,.64],
 ['校門 · 東棟橋下',0,48,-1.16,.13],
 ['二樓 · 東橋頭門口',5,37.8,-1.55,-.08,5.35,0,true],
 ['三樓 · 東橋頭往校門',14.55,38.05,3.14,-.24,9.05,0,true],
 ['四樓 · 橋口看轉角花盆',12.06,38.27,-2.21,-.26,12.75,0,true],
 ['四樓 · 校門側回看橋口',14.55,42.94,.33,-.22,12.75,0,true],
 ['五樓 · 露天橋往東端',6,37.94,-1.57,-.08,16.45,0,true],
 ['五樓 · 東端短平台',12.33,39.92,.2,-.22,16.45,0,true],
 ['三樓 · 拖把槽旁看西彎道',wings.west.right-6*westShift-1.65,32.09,-.46,-.32,9.05,0,true],
 ['永福路端 · 二樓面向櫃牆（右白磚梯、左方孔牆梯）',westShift-55,33.26,1.57,-.12,5.35,0,true],
 ['永福路端 · 二樓操場側白磚梯',westShift-57.44,30,1.57,-.06,5.35,0,true],
 ['永福路端 · 三樓健康路側方孔牆梯',westShift-58.2,36.52+southRunOffset,1.57,-.43,9.05,0,true],
 ['永福路端 · 二樓木地板望白磚通道',westShift-55.25,33.26,0,-.14,5.35,0,true],
 ['西彎道 · 四維樓',-38.55,-8,0,.26],
 ['永福路端 · 二樓白磚通道入口',westShift-55.36,29.95,0,-.11,5.35,0,true]]
import {subtractBoxes,openings,eastDeck,eastFree,eastRise} from './east-route.js'
import {ramps,rampAt,rampY,entryFree,entranceGeometry} from './vehicle-entry.js'
import {linkCut,recessCut,arcadeCut,linkHeight,linkFree,westLink} from './west-link.js'
const portalCuts=[
 [-82,-59.8,-.38,3.1,37.8,43.8],
 [-82,-61.56,-.38,3.12,46.24,49.15],
 [-78.5,-61.56,-1.92,.55,49.15,50.12],
 [-80.78,-61.56,-3.11,3.37,45.78,46.47],
 [-80.6,-78.6,-.01,2.9,49.1,56.6],
 [-80.6,-66,.01,2.9,54.25,56.65]
]
openings(batches,[cube,...Array.from(finish.mats.keys()).filter(g=>g!==finish.sprig)],portalCuts)
entranceGeometry(scene,box,block)
// The ground crossing also cuts the upper enclosure of the B2 ramp.
subtractBoxes(batches,[cube,...Array.from(finish.mats.keys()).filter(g=>g!==finish.sprig)],[linkCut,recessCut,arcadeCut])
westLink(box,grade)
eastDeck(box)
import {hallCollision} from './hall-collision.js'
const hitsHall=hallCollision(batches,[cube,...Array.from(finish.mats.keys()).filter(g=>g!==finish.sprig)],floorY)
for(let i=foliage.length-1;i>=0;i--){
 const m=foliage[i][0].elements
 if(m[12]>11&&m[12]<48&&m[13]>11.7&&m[14]>-28&&m[14]<-25.2){foliage.splice(i,1);continue}
 if(m[12]>44&&m[13]>10&&m[14]>-28&&m[14]<29&&m[12]<49)foliage.splice(i,1)
}
const picker=document.querySelector('select')
// Preserve the saved numeric view IDs while putting the new route first.
for(const i of [109,110,111,107,108,100,101,102,103,104,105,106,95,96,97,98,99,85,86,87,88,89,90,91,92,93,94,81,82,83,84,78,79,80,74,75,76,77,72,73,66,67,68,44,52,53,54,55,...views.keys()].filter((v,i,a)=>a.indexOf(v)===i))picker.add(new Option(views[i][0],i))
picker.onchange=()=>{
 const [title,a,b,c,d,h,level=0,upper=false]=views[+picker.value]
 deck=level?-level:upper?Math.round((h-1.65)/3.7):0
 active=null
 lookout=upper?0:h||0
 x=level?coreX+a:a;z=level?coreZ+b:b;yaw=c;pitch=d
 if(topView)toggle()
 input.home()
 picker.selectedIndex=0;picker.blur()
}
for(const u of [-18,-3.15,16,29])for(let i=-2;i<=2;i++)crown(u+i*.46,1.53,-24.8,.47)
finish.bakeContacts(walls)
let windows
for(const [g,items] of batches){
 const m=new T.InstancedMesh(g,finish.mats.get(g)||new T.MeshStandardMaterial(),items.length)
 if(g===finish.pane)windows=m
 items.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color)})
 m.castShadow=m.receiveShadow=true;scene.add(m)
}
finish.capture(r,scene,windows,westShift)
const mode=document.querySelector('#mode'),map=document.querySelector('#map').getContext('2d')
let lookout=0,x=gate,z=77,yaw=0,pitch=.27,topView=false,keys={}
const overhead=new T.OrthographicCamera(-1,1,1,-1,.1,500)
const labels=document.querySelector('#names')
const tags=[...roofs.map(([name,l,t,b,e,n])=>[name,X((l+b)/2),n*3.7,Z((t+e)/2)]),['機踏車停車棚',74,8,7],['圖書館入口',30,1,-17]].map(([name,u,h,v])=>{
 const tag=document.createElement('span')
 tag.textContent=name;tag.className='tag';document.body.append(tag)
 return [tag,new T.Vector3(u,h,v)]
})
labels.onclick=()=>{const off=document.body.classList.toggle('noNames');labels.textContent=off?'顯示樓名':'隱藏樓名'}
const angle=document.querySelector('#angle')
let tilted=false
angle.onclick=()=>{tilted=!tilted;angle.textContent=tilted?'切換正俯視':'切換斜視'}
function toggle(){topView=!topView;input.switchMode();document.body.classList.toggle('air',topView);mode.textContent=topView?'回到步行':'鳥瞰'}
mode.onclick=toggle
document.querySelectorAll('footer button:not(#mode)').forEach((b,i)=>b.onclick=()=>{
 deck=0;active=null;lookout=0;[x,z,yaw,pitch]=[[gate,77,0,.27],[-2,26,0,.04],[0,-15,0,.25],[36,4,-Math.PI/2,.23]][i]
 if(topView)toggle()
 input.home()
})
onkeydown=e=>{if(e.target===picker)return;keys[e.code]=true;if(e.code==='KeyM'&&!e.repeat)toggle()}
onkeyup=e=>keys[e.code]=false
onblur=()=>{keys={}}
import {controls} from './gestures.js'
const input=controls(r.domElement,()=>({active:topView,tilted}),(dx,dy)=>{
 yaw-=dx*.005/cam.zoom
 pitch=T.MathUtils.clamp(pitch-dy*.005/cam.zoom,-1.3,1.3)
},factor=>{
 cam.zoom=T.MathUtils.clamp(cam.zoom*factor,1,4)
 cam.updateProjectionMatrix()
 return cam.zoom
})
const nav=input.view
const game=cockroachGame(scene,cam,r.domElement,()=>({x,z,yaw}),()=>{if(topView)toggle()})
function free(u,v){
 const west=westMove(deck,x-westShift,z,u-westShift,v)
 if(west!==null)return !!west
 const a=u-coreX,d=coreZ-v
 if(active!==null)return !!stairStep(deck,active,a,d)
 if(Math.abs(a)<3.82&&d>=0&&d<4.84){
  return z>coreZ&&d<.1&&!!stairStep(deck,null,a,d)
 }
 const crossing=deck===0?linkFree(u,v):null
 if(crossing!==null)return crossing
 if(deck<=0&&u< -42){
  const r=rampAt(u,v)
  if(r&&(deck===r.level||deck===0&&x<=r.start+.08))return true
  const entry=entryFree(deck,u,v)
  if(entry!==null)return entry
 }
 if(deck<0)return garageFree(deck,a,-d)
 if(deck>0&&hitsHall(deck,u,v))return false
 if(deck===3&&Math.abs(Math.abs(a)-1.43)<.53&&d>-.74&&d<0)return false
 if(deck===3&&eastFree(u,v))return true
 if(deck>0)return galleryFree(u,v,wings,deck)||Math.abs(a)<3.45&&d<0&&d> -1.85
 if(Math.abs(a)<3.45&&d<0&&d> -1.85)return true
 if(lowGallery(u,v))return false
 return Math.abs(u)<98&&v>-79&&v<81&&!walls.some(([i,j,w,d,diag])=>diag?Math.abs((u-i+v-j)*L)<w&&Math.abs((v-j-u+i)*L)<d:Math.abs(u-i)<w&&Math.abs(v-j)<d)}
function move(u,v){
 if(!free(u,v))return
 deck=westMove(deck,x-westShift,z,u-westShift,v)??deck
 if(active!==null||v<=coreZ&&z>coreZ&&Math.abs(u-coreX)<3.82){
  const next=stairStep(deck,active,u-coreX,coreZ-v)
  if(!next)return
  deck=next.deck;active=next.active
 }
 if(active===null&&deck<=0){
  const r=rampAt(u,v)
  if(deck===0&&r&&x<=r.start+.08)deck=r.level
  else if(deck<0&&u<ramps[-deck-1].start)deck=0
 }
 x=u;z=v
}
function walkHeight(){
 const localX=x-westShift
 if((localX< -56||deck===2&&inTableBay(localX,z)||deck===1&&localX< -53.3&&z<31.06)&&(deck===1||deck===2))return westY(deck,localX,z)
 if(active!==null)return tread(active,x-coreX,coreZ-z)
 if(deck<0){
  const ramp=ramps[-deck-1]
  if(x<ramp.end)return rampY(ramp,x)
 }
 if(deck===3)return floorY(3)+eastRise(x,z)
 return deck===-2?-6.2:deck===0?elevation(x,z):floorY(deck)
}
let last=performance.now(),previousFrame
function frame(now){
 const dt=Math.max(0,Math.min(.075,(now-last)/1000));last=now
 const f=nav.forward+Number(!!(keys.KeyW||keys.ArrowUp))-Number(!!(keys.KeyS||keys.ArrowDown)),s=nav.right+Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft))
 const speed=dt*(keys.ShiftLeft||keys.ShiftRight?10:4.8)/Math.max(1,Math.hypot(f,s))
 const dx=speed*(s*Math.cos(yaw)-f*Math.sin(yaw)),dz=speed*(-f*Math.cos(yaw)-s*Math.sin(yaw))
 const state=[deck,active,x,z,yaw,pitch,lookout,topView,tilted,nav.x,nav.z,nav.zoom,cam.zoom,innerWidth,innerHeight].join(',')
 if((topView||(!f&&!s))&&state===previousFrame){requestAnimationFrame(frame);return}
 previousFrame=state
 if(!topView){const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.075))
 for(let i=0;i<steps;i++){move(x+dx/steps,z);move(x,z+dz/steps)}
 if(f||s)lookout=0;cam.position.set(x,lookout||1.65+walkHeight(),z);cam.rotation.set(pitch,yaw,0,'YXZ')}
 else{
  const unit=input.scale()
  const w=innerWidth*unit/2,h=innerHeight*unit/2
  Object.assign(overhead,{left:-w,right:w,top:h,bottom:-h})
  overhead.position.set(nav.x,160,nav.z+(tilted?79:0))
  overhead.rotation.set(tilted?-Math.atan2(160,79):-Math.PI/2,0,0)
  overhead.updateProjectionMatrix()
  overhead.updateMatrixWorld()
  for(const [tag,pt] of tags){
   const q=pt.clone().project(overhead)
   tag.style.left=(1+q.x)*50+'%'
   tag.style.top=(1-q.y)*50+'%'
  }
 }
 map.setTransform(.9,0,0,.9,104,80);map.clearRect(-116,-90,232,180)
 map.fillStyle='#93b89d';for(const [,l,t,b,e] of roofs)map.fillRect(X(l),Z(t),(b-l)*scale,(e-t)*scale)
 for(const [l,t,b,e] of covers)map.fillRect(X(l),Z(t),(b-l)*scale,(e-t)*scale)
 map.fillRect(68,50.4,9.9,9.7)
 map.fillRect(X(465)-3,Z(90),6,1.6)
 map.fillStyle='#ffc447';map.beginPath();map.moveTo(39,-28.7);map.lineTo(48,-28.7);map.lineTo(48,-19.7);map.fill()
 map.fillStyle='#93b89d'
 map.fillRect(X(601),Z(281),43*scale,82*scale)
 for(const [cz,d] of parking)map.fillRect(70.5,cz-d/2,7,d)
 map.strokeStyle='#eda482';map.save();map.translate(fieldX,fieldZ);map.fillStyle=map.strokeStyle;map.fillRect(straightWest-fieldX,radius-trackBand,straightEast-straightWest,trackBand);map.lineWidth=trackBand;stadium(map,trackBand/2);map.stroke();map.restore()
 map.strokeStyle='#b7e6cc';map.lineWidth=.7
 for(const cx of courtCenters){
  const u=fieldX+(cx-1024)*fieldW/2048
  if(cx===courtCenters[2]){for(const side of [-1,1])map.strokeRect(u-.8*sideHalf,fieldZ+side*shortGap,1.6*sideHalf,side*210/pz)}
  else map.strokeRect(u-sideHalf,fieldZ-courtHalf,2*sideHalf,2*courtHalf)
 }
 map.fillStyle='white';map.textAlign='center';map.font='10px sans-serif'
 for(const [name,u,v] of [['操場',-30,9],['校門',2,62],['信義樓',4,-30],['仁愛樓',55,5],['圖書館',33,-16],['北 ↑',68,-54]])map.fillText(name,u,v)
 const near=Math.abs(x-coreX)<5&&Math.abs(z-coreZ)<6
 const floor=deck===-2?'B2':floorName(deck)
 routeHint.hidden=topView||(!near&&deck===0)
 routeHint.textContent=active!==null?
  floorName(active)+' ↔ '+floorName(active+1)+'　'+(z<coreZ-2.93?
    (Math.abs(x-coreX)<1.36?'中段階梯 · 往西上樓，往東下樓':x>coreX?'往西轉彎上樓 · 往南下樓':'往南上樓 · 往東轉彎下樓'):
    (x>coreX?'往北上階':'往南上階')):
  floor+'　'+(near?(deck===4?'五樓 · 左側下樓':deck===3?'右上五樓 · 左下三樓':deck===-2?'面向電梯，右側上 B1':deck===-1?'左下 B2 · 右上 1F':'面向電梯，右上左下'):deck<0?'地下停車區':'沿廊可走往連橋')
 if(x-westShift< -56&&(deck===1||deck===2))routeHint.textContent=(z<32.16?'操場側白磚梯':z>34.52?'健康路側方孔牆梯':'永福路端 · 往北白磚梯，往南方孔牆梯')+'　2F ↔ 3F · 位置推估'
 if(deck<0&&active===null){
  const aisle=coreZ+(deck===-1?13:6)
  const ramp=ramps[-deck-1]
  if(x<ramp.end)routeHint.textContent=floor+'　往西上坡至永福路 · 往東下坡至停車區'
  map.beginPath();map.moveTo(coreX,coreZ);map.lineTo(coreX,aisle)
  map.moveTo(-81,aisle);map.lineTo(coreX+15,aisle)
  map.strokeStyle='#ffdd74';map.lineWidth=2;map.stroke()
 }
 if(deck===2&&active===null&&x>office.end&&z>office.wall)
  routeHint.textContent=x>office.screenBack-2?'3F　方孔牆側 · 接點待確認，請原路折返':'3F　健康路側 · 格柵後通行範圍為推估'
 if(deck===3&&active===null&&z<30)routeHint.textContent=z>25?'4F　東南轉角 · 高差推估':x>45?'4F　仁愛樓 · 操場在西側':z< -30?'4F　教資中心往南 · 接點推估':'4F　北側連廊往東'
 if(deck===3&&active===null){
  map.beginPath()
  for(const [u,v] of [[coreX,coreZ+1.45],[coreX,bridgeZ],[13,bridgeZ],[13,wings.east.aisle],[44.94,wings.east.aisle],[44.94,29.37],[47.12,29.37],[47.12,-26.58],[12.88,-26.58],[12.88,-50.58]])map.lineTo(u,v)
  map.strokeStyle='#ffdd74';map.lineWidth=2.3;map.stroke()
 }
 map.translate(x,z);map.rotate(-yaw);map.beginPath();map.moveTo(0,-8);map.lineTo(-5,5);map.lineTo(5,5);map.closePath();map.fillStyle='#ffda55';map.fill()
 r.render(scene,topView?overhead:cam)
 game.update(now)
 if(r.shadowMap.autoUpdate)r.shadowMap.autoUpdate=false
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
