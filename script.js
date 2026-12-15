// Small celebratory fireworks on the final page. No libraries required.
(() => {
 const canvas=document.getElementById('fireworks');
 if(!canvas) return;
 const ctx=canvas.getContext('2d'); let w,h,particles=[];
 function resize(){w=canvas.width=innerWidth*devicePixelRatio;h=canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
 addEventListener('resize',resize);resize();
 function burst(){
  const x=Math.random()*innerWidth,y=Math.random()*innerHeight*.65;
  for(let i=0;i<42;i++){const a=Math.PI*2*i/42,s=1+Math.random()*3;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:55+Math.random()*25,hue:345+Math.random()*35})}
 }
 let frame=0;
 function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);if(frame++%42===0)burst();
  particles=particles.filter(p=>p.life-->0);
  for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;ctx.globalAlpha=Math.max(0,p.life/75);ctx.fillStyle=`hsl(${p.hue},100%,70%)`;ctx.beginPath();ctx.arc(p.x,p.y,2,0,Math.PI*2);ctx.fill()}
  ctx.globalAlpha=1;requestAnimationFrame(draw)}
 draw();
})();