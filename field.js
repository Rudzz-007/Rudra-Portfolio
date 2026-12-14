(()=>{
 const layer=document.getElementById('field'),g=layer.getContext('2d',{alpha:false})
 const {sin,cos,exp,abs,PI}=Math
 let w,h,px=0,py=0,x=0,y=0,t=0,last=-100,depth=0,redraw=true,still=false,burst=-10,origin=0
 const dust=Array.from({length:260},()=>[Math.random()*24-12,Math.random()*14-7,Math.random()*16,Math.random()])
 function fit(){
  w=innerWidth;h=innerHeight
  const scale=Math.min(devicePixelRatio,1.5,2400/w)
  layer.width=w*scale;layer.height=h*scale;g.setTransform(scale,0,0,scale,0,0);redraw=true
 }
 addEventListener('resize',fit)
 function move(e){px=e.clientX/w-.5;py=e.clientY/h-.5}
 addEventListener('pointermove',move,{passive:true})
 addEventListener('pointerdown',e=>{move(e);if(!paused){burst=t;origin=px*6}},{passive:true})
 function frame(now){
  requestAnimationFrame(frame)
  if(!redraw&&still===paused&&(paused||now-last<31))return
  const dt=Math.min(.06,(now-last)/1000);last=now;redraw=false;still=paused
  if(!paused){
   t+=dt;x+=(px-x)*.075;y+=(py-y)*.075
   depth+=(scrollY/h*2.4-depth)*.09
  }
  const travel=t*.38+depth,eye=w*(.5-x*.07),horizon=h*(.49-y*.08+.045*sin(travel*.44)),f=Math.min(w*.84,h*1.15)
  const sky=g.createRadialGradient(eye,horizon,0,eye,horizon,Math.max(w,h)*.65)
  sky.addColorStop(0,'#142018');sky.addColorStop(.52,'#090f0e');sky.addColorStop(1,'#040607')
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  for(const [a,b,c,k] of dust){
   const z=1+((c-travel%16+16)%16),u=eye+(a-x*.9)*f/z,v=horizon+(b-y*.7)*f/z
   if(u<0||u>w||v<0||v>h)continue
   g.globalAlpha=(.25+.45*k+.12*sin(t*2+c*3))*Math.min(1,z-1,(17-z)*.5)
   g.fillStyle=k>.72?'#bdff52':'#aecac3'
   g.beginPath();g.arc(u,v,.42+3*k/z,0,PI*2);g.fill()
  }
  g.globalAlpha=1
  const gap=.102,shift=travel%gap,steps=w<720?78:138,age=t-burst
  for(let i=155;i>=0;i--){
   const z=1.02+i*gap-shift,world=z+travel,scale=f/z
   const fade=Math.min(1,(17-z)*.36,(z-.9)*1.5)
   let peak=0
   g.beginPath()
   for(let j=-1;j<=steps+1;j++){
    const u=w*j/steps,a=(u-eye)/scale+x*.64,edge=abs(u/w-.5)*2
    const wave=.54*sin(a*1.45+world*.72+t*.29)+.3*cos(a*2.2-world*.43)+.16*sin(a*3.6+world*1.14)
    const ridge=(.32+edge*edge*1.07)*(.79+wave*.66)
    let height=1.64-ridge+.18*sin(world*.52+a)
    if(age<2.2)height-=.38*(1-age/2.2)*exp(-((Math.hypot(a-origin,z-3)-age*5)**2)*3)
    const v=horizon+scale*height
    peak=Math.max(peak,ridge)
    g.lineTo(u,v)
   }
   g.lineTo(w+30,h+20);g.lineTo(-30,h+20);g.closePath()
   g.fillStyle='#070c0b';g.fill()
   const light=(.5+.5*cos(world*1.6-t*1.8))**5
   g.lineWidth=.55+1.3/z
   g.strokeStyle='rgba(166,244,84,'+fade*(.08+.21*light+.044*peak)+')';g.stroke()
  }
  const shade=g.createLinearGradient(0,0,0,h)
  shade.addColorStop(0,'#03050670');shade.addColorStop(.5,'#03050600');shade.addColorStop(1,'#03050699')
  g.fillStyle=shade;g.fillRect(0,0,w,h)
 }
 fit();requestAnimationFrame(frame)
})()
