import { useEffect, useRef } from 'react';
import type { Photo } from '../content/portfolio';
export default function Lightbox({photo,onClose}:{photo:Photo|null;onClose:()=>void}) {
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const d=ref.current;if(photo && d && !d.open)d.showModal();else if(!photo && d?.open)d.close();},[photo]);
 return <dialog ref={ref} onClose={onClose} onClick={e=>{if(e.target===e.currentTarget)onClose();}} aria-label="Fotografía ampliada"><button className="round-btn" onClick={onClose} aria-label="Cerrar">×</button>{photo && <img src={photo.src} alt={photo.alt}/>}</dialog>;
}
