export function develop(host: HTMLElement, img: HTMLImageElement): () => void {
 if (!img.naturalWidth || matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
 const canvas=document.createElement('canvas');canvas.className='blood-bath';canvas.setAttribute('aria-hidden','true');host.append(canvas);
 const w=canvas.width=Math.min(600,Math.max(180,Math.round(host.clientWidth*1.5))),h=canvas.height=Math.round(w*img.naturalHeight/img.naturalWidth),ctx=canvas.getContext('2d');
 if (!ctx) { canvas.remove(); return () => {}; }
 const grain=document.createElement('canvas');grain.width=grain.height=128;const gc=grain.getContext('2d'); if (!gc) { canvas.remove(); return () => {}; } const gd=gc.createImageData(128,128);for(let i=0;i<gd.data.length;i+=4){let v=Math.random()*255;gd.data[i]=gd.data[i+1]=gd.data[i+2]=v;gd.data[i+3]=30;}gc.putImageData(gd,0,0);const pattern=ctx.createPattern(grain,'repeat');
 const drops=Array.from({length:17},(_,i)=>({x:(i*0.618033)%1,r:2+(i%5)*1.8,offset:12+(i*17)%65}));let start: number | undefined; let raf = 0;
 function frame(now: number){if(!ctx)return;if(!start)start=now;const p=Math.min(1,(now-start)/3400),t=p*5,base=-h*.32+p*h*1.68;
 const wave=(x: number)=>base+w*(.055*Math.sin(x/w*8+t*2)+.028*Math.sin(x/w*19-t*2.3)+.014*Math.sin(x/w*39+t));
 ctx.fillStyle='#d9cbbb';ctx.fillRect(0,0,w,h);ctx.save();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(w,0);for(let x=w;x>=0;x-=2)ctx.lineTo(x,wave(x)-w*.035);ctx.closePath();ctx.clip();ctx.drawImage(img,0,0,w,h);ctx.restore();
 const thickness=w*.25;ctx.beginPath();for(let x=0;x<=w;x+=2){let y=wave(x)-thickness*.55+Math.sin(x/w*12+t)*w*.02;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}for(let x=w;x>=0;x-=2)ctx.lineTo(x,wave(x)+thickness*(.65+.22*Math.sin(x/w*13-t)));ctx.closePath();const g=ctx.createLinearGradient(0,base-thickness,0,base+thickness);g.addColorStop(0,'rgba(78,0,13,0)');g.addColorStop(.25,'rgba(83,0,13,.7)');g.addColorStop(.46,'rgba(121,3,24,.96)');g.addColorStop(.66,'rgba(164,12,35,.98)');g.addColorStop(.85,'rgba(82,0,15,.94)');g.addColorStop(1,'rgba(111,0,20,.65)');ctx.fillStyle=g;ctx.fill();
 for(let j=0;j<3;j++){ctx.beginPath();for(let x=0;x<=w;x+=3){const y=wave(x)+thickness*(.08+j*.16)+Math.sin(x/w*17+t+j)*w*.012;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.strokeStyle=['rgba(255,177,168,.32)','rgba(250,115,116,.22)','rgba(49,0,8,.35)'][j];ctx.lineWidth=j===0?1.8:1;ctx.stroke();}
 for(const d of drops){let x=d.x*w,y=wave(x)+thickness*.72+d.offset*(.45+.55*Math.sin(p*Math.PI));ctx.beginPath();ctx.ellipse(x,y,d.r*w/400,d.r*1.7*w/400,0,0,Math.PI*2);ctx.fillStyle='rgba(105,0,20,.82)';ctx.fill();}
 if(pattern){ctx.fillStyle=pattern;ctx.fillRect(0,0,w,h);}if(p<1)raf = requestAnimationFrame(frame);else canvas.remove();}
 raf = requestAnimationFrame(frame);
 return () => { cancelAnimationFrame(raf); canvas.remove(); };
}
