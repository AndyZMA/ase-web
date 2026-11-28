import {useState,useRef} from 'react';
import type {Photo} from '../content/portfolio';
import Lightbox from './Lightbox';
export default function Carousel({photos}:{photos:Photo[]}) {
 const [position,setPosition]=useState(0); const [selected,setSelected]=useState<Photo|null>(null); const start=useRef(0);
 const move=(delta:number)=>setPosition(p=>(p+delta+photos.length)%photos.length);
 if(!photos.length)return null;
 return <><div className="strip" onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{const delta=e.changedTouches[0].clientX-start.current;if(Math.abs(delta)>35)move(delta<0?1:-1);}}>{Array.from({length:Math.min(3,photos.length)},(_,i)=>{const photo=photos[(position+i)%photos.length];return <button key={photo.id} onClick={()=>setSelected(photo)} aria-label={`Ampliar ${photo.alt}`}><img src={photo.src} alt={photo.alt}/></button>;})}</div><div className="controls"><span aria-live="polite">SELECTED FRAMES / {String(position+1).padStart(2,'0')} — {String(photos.length).padStart(2,'0')}</span><div><button aria-label="Anterior" onClick={()=>move(-1)}>←</button> <button aria-label="Siguiente" onClick={()=>move(1)}>→</button></div></div><Lightbox photo={selected} onClose={()=>setSelected(null)}/></>;
}
