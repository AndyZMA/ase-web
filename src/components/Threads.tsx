import {useEffect,useState} from 'react';
import type {RefObject} from 'react';
type Point={x:number;y:number};
export default function Threads({gallery}:{gallery:RefObject<HTMLDivElement|null>}) {const [geometry,setGeometry]=useState({w:1,h:1,paths:[] as string[]});
 useEffect(()=>{const el=gallery.current;if(!el)return;const draw=()=>{const w=el.clientWidth,h=el.clientHeight;const points=[...el.querySelectorAll<HTMLElement>('.photo')].map(c=>({x:c.offsetLeft+c.offsetWidth/2,y:c.offsetTop-13}));if(!points.length||!w||!h)return;const paths:string[]=[];const connect=(a:Point,b:Point)=>{const dx=b.x-a.x,dy=b.y-a.y;paths.push(`M ${a.x} ${a.y} C ${a.x+dx*.18} ${a.y+dy*.65+12}, ${b.x-dx*.24} ${b.y-dy*.25+15}, ${b.x} ${b.y}`);};connect({x:-w*.05,y:0},points[0]);for(let i=1;i<points.length;i++)connect(points[i-1],points[i]);if(points.length>3)connect(points[1],points[3]);connect(points[points.length-1],{x:w*1.04,y:h-8});setGeometry({w,h,paths});};const observer=new ResizeObserver(draw);observer.observe(el);el.querySelectorAll('.photo').forEach(c=>observer.observe(c));draw();return ()=>observer.disconnect();},[gallery]);
 return <svg className="archive-threads" aria-hidden="true" viewBox={`0 0 ${geometry.w} ${geometry.h}`}>{geometry.paths.map((d,i)=><g key={i}><path className="thread-shadow" d={d}/><path d={d}/></g>)}</svg>;
}
