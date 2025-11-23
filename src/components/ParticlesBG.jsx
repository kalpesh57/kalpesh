import { useEffect } from "react";

export default function ParticlesBG(){
  useEffect(()=>{
    const canvas = document.createElement("canvas");
    canvas.id = "bg-canvas";
    canvas.style.position = "fixed";
    canvas.style.left = 0;
    canvas.style.top = 0;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.zIndex = -1;
    canvas.style.pointerEvents = "none";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let w = canvas.width = innerWidth;
    let h = canvas.height = innerHeight;

    const rnd = (a,b) => Math.random()*(b-a)+a;
    const particles = [];
    const count = Math.round((w*h)/90000);
    for(let i=0;i<count;i++){
      particles.push({
        x: Math.random()*w,
        y: Math.random()*h,
        r: rnd(6,30),
        vx: rnd(-0.25,0.25),
        vy: rnd(-0.15,0.15),
        hue: rnd(200,320),
        a: rnd(0.03,0.14)
      });
    }

    function draw(){
      ctx.clearRect(0,0,w,h);
      for(const p of particles){
        p.x += p.vx; p.y += p.vy;
        if(p.x < -100) p.x = w + 100;
        if(p.x > w + 100) p.x = -100;
        if(p.y < -100) p.y = h + 100;
        if(p.y > h + 100) p.y = -100;

        const g = ctx.createRadialGradient(p.x,p.y,p.r*0.1,p.x,p.y,p.r);
        g.addColorStop(0, `hsla(${p.hue},80%,60%,${p.a})`);
        g.addColorStop(1, `hsla(${p.hue+20},70%,40%,0)`);
        ctx.beginPath(); ctx.fillStyle = g; ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    function onResize(){ w = canvas.width = innerWidth; h = canvas.height = innerHeight; }
    window.addEventListener("resize", onResize);
    draw();
    return ()=>{ window.removeEventListener("resize", onResize); canvas.remove(); };
  },[]);
  return null;
}
