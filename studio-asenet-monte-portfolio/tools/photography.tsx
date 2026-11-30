import {useEffect, useMemo, useRef, useState} from 'react'
import type {ChangeEvent, DragEvent} from 'react'
import {useClient} from 'sanity'
import {Camera, Images, Upload, GripVertical, ArrowLeft, ArrowRight, Trash2, RefreshCw, Check, AlertCircle} from 'lucide-react'
import {heroSeed, archiveSeed} from './photographySeed'
import '../styles/photography.css'

type Section = 'hero' | 'archive'
type Frame = {key: string; alt: string; url: string; asset?: string; file?: File}
type Collections = Record<Section, Frame[]>
type Stored = {_rev: string; hero: StoredFrame[]; archive: StoredFrame[]}
type StoredFrame = {_key: string; alt: string; asset: string; url: string}
const ID = 'photographyPage'
const QUERY = `*[_id == "photographyPage"][0]{_rev,hero[]{_key,alt,"asset":asset._ref,"url":asset->url},archive[]{_key,alt,"asset":asset._ref,"url":asset->url}}`
const initial = (): Collections => ({hero: heroSeed.map(x => ({...x})), archive: archiveSeed.map(x => ({...x}))})
const fromStored = (items: StoredFrame[]): Frame[] => items.map(x => ({key:x._key,alt:x.alt || '',url:x.url,asset:x.asset}))
const validFile = (f: File) => ['image/jpeg','image/png','image/webp','image/avif'].includes(f.type) && f.size <= 20*1024*1024

export default function Photography() {
  const base = useClient({apiVersion: '2025-02-19'})
  const client = useMemo(() => base.withConfig({useCdn:false,perspective:'published'}), [base])
  const [data,setData] = useState<Collections>(initial)
  const [section,setSection] = useState<Section>('hero')
  const [revision,setRevision] = useState<string | null>(null)
  const [loading,setLoading] = useState(true)
  const [ready,setReady] = useState(false)
  const [saving,setSaving] = useState(false)
  const [dirty,setDirty] = useState(false)
  const [message,setMessage] = useState('')
  const [error,setError] = useState('')
  const [drag,setDrag] = useState<string | null>(null)
  const [target,setTarget] = useState<string | null>(null)
  const [over,setOver] = useState(false)
  const [progress,setProgress] = useState('')
  const [reload,setReload] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const objectUrls = useRef(new Set<string>())
  const items = data[section]
  const locked = loading || saving || !ready
  useEffect(() => {
    let active = true
    setLoading(true); setReady(false); setError('')
    client.fetch<Stored | null>(QUERY).then(doc => {
      if (!active) return
      if (doc) {
        setData({hero:fromStored(doc.hero || []),archive:fromStored(doc.archive || [])}); setRevision(doc._rev)
      } else {setData(initial());setRevision(null)}
      setDirty(false);setReady(true)
    }).catch(e => {if(active) setError(`No se pudo cargar el contenido: ${e.message}`)})
      .finally(() => {if(active) setLoading(false)})
    return () => {active=false}
  },[client,reload])
  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => {e.preventDefault(); e.returnValue = ''}
    window.addEventListener('beforeunload',warn)
    return () => window.removeEventListener('beforeunload',warn)
  },[dirty])
  useEffect(() => {const urls=objectUrls.current;return () => {urls.forEach(u=>URL.revokeObjectURL(u));urls.clear()}},[])
  function update(fn: (old: Frame[]) => Frame[]) {
    if (locked) return
    setData(old=>({...old,[section]:fn(old[section])}));setDirty(true);setMessage('');setError('')
  }
  function localFrame(file: File, key: string = crypto.randomUUID(), alt = ''): Frame {
    const url=URL.createObjectURL(file);objectUrls.current.add(url)
    return {key,alt,url,file}
  }
  function add(files: FileList | File[]) {
    const list=Array.from(files);const good=list.filter(validFile)
    if(good.length) update(old=>[...old,...good.map(f=>localFrame(f))])
    if(good.length!==list.length) setError('Solo JPG, PNG, WebP o AVIF de hasta 20 MB por imagen.')
  }
  function replace(key: string,e: ChangeEvent<HTMLInputElement>) {
    const f=e.target.files?.[0];e.target.value='';if(!f)return
    if(!validFile(f)){setError('Formato no compatible o archivo mayor de 20 MB.');return}
    update(old=>old.map(x=>x.key===key?localFrame(f,key,x.alt):x))
  }
  function move(key: string,to: number) {
    update(old=>{const from=old.findIndex(x=>x.key===key);if(from<0||to<0||to>=old.length||from===to)return old;const next=[...old];next.splice(to,0,next.splice(from,1)[0]);return next})
  }
  function dropCard(e: DragEvent,index: number) {
    if(!drag)return
    e.preventDefault();e.stopPropagation();move(drag,index);setDrag(null);setTarget(null)
  }
  async function publish() {
    console.log('[CMS] Solicitud de publicación', {locked, dirty, revision})
    if(locked || (!dirty && revision))return
    if(!data.hero.length || !data.archive.length){setError('Cada sección necesita al menos una fotografía.');return}
    if([...data.hero,...data.archive].some(x=>!x.alt.trim())){setError('Escribe un texto alternativo para todas las fotografías antes de publicar.');return}
    setSaving(true);setError('');setMessage('')
    try {
      console.log('[CMS] Configuración:', {projectId: client.config().projectId, dataset: client.config().dataset, documentId: ID})
      let count=0;const total=[...data.hero,...data.archive].filter(x=>!x.asset).length
      const uploaded: Collections={hero:[],archive:[]}
      for(const name of ['hero','archive'] as const){
        for(const x of data[name]){
          if(x.asset){uploaded[name].push(x);continue}
          setProgress(`Subiendo fotografía ${++count} de ${total}…`)
          let file=x.file
          if(!file){const response=await fetch(x.url);if(!response.ok)throw new Error('No se pudo leer una imagen inicial.');const blob=await response.blob();file=new File([blob],`${x.key}.${blob.type==='image/png'?'png':'jpg'}`,{type:blob.type})}
          console.log('[CMS] Subiendo fotografía:', name, x.key, file.name)
          const asset=await client.assets.upload('image',file,{filename:file.name})
          console.log('[CMS] Asset guardado:', asset._id)
          uploaded[name].push({key:x.key,alt:x.alt,url:asset.url,asset:asset._id})
        }
      }
      const fields=Object.fromEntries((['hero','archive'] as const).map(name=>[name,uploaded[name].map(x=>({_type:'image',_key:x.key,alt:x.alt.trim(),asset:{_type:'reference',_ref:x.asset}}))]))
      setProgress('Publicando las dos colecciones…')
      console.log('[CMS] Publicando documento:', ID, fields)
      const savedDocument = revision
        ? await client.patch(ID).ifRevisionId(revision).set(fields).commit({visibility:'sync'})
        : await client.create({_id:ID,_type:'photographyPage',...fields}, {visibility:'sync'})
      console.log('[CMS] Documento guardado:', savedDocument)
      setRevision(savedDocument._rev)
      setData(uploaded);setDirty(false);setMessage('Fotografías publicadas en Sanity. El sitio se actualizará con el siguiente despliegue de Netlify.')
      // Reload the current revision before permitting further writes.
      try {const doc=await client.fetch<Stored | null>(QUERY);if(!doc)throw new Error('Documento no encontrado');setRevision(doc._rev);setData({hero:fromStored(doc.hero),archive:fromStored(doc.archive)})}
      catch (e) {console.error('[CMS] Error de verificación:', e);setReady(false);setError('Se publicó el contenido, pero debes recargar el gestor antes de volver a editar.')}
      objectUrls.current.forEach(u=>URL.revokeObjectURL(u));objectUrls.current.clear()
    } catch(e) {console.error('[CMS] Error de publicación:', e);setError(`No se pudo publicar. Tus cambios siguen aquí. ${e instanceof Error?e.message:String(e)}. Si otra persona editó el documento, recarga antes de reintentar.`)}
    finally {setSaving(false);setProgress('')}
  }
  return <main className="pm">
    <header className="pm-header"><div><span className="pm-kicker">01 / EL CUARTO OSCURO</span><h1>Tu archivo <em>fotográfico.</em></h1><p>Selecciona, organiza y comparte tu mirada.</p></div><div className="pm-publish"><span>{loading?'Cargando…':dirty?'Cambios sin publicar':revision?'Contenido publicado':'Selección inicial'}</span><button className="pm-primary" disabled={locked||(!dirty&&!!revision)} onClick={publish}><Check size={18}/>{saving?'Publicando…':'Publicar cambios'}</button></div></header>
    <div className="pm-tabs" role="tablist" aria-label="Colecciones fotográficas">{(['hero','archive'] as const).map(name=><button key={name} role="tab" aria-selected={section===name} disabled={saving} onClick={()=>{setSection(name);setDrag(null);setTarget(null)}}>{name==='hero'?<Images size={20}/>:<Camera size={20}/>}<span>{name==='hero'?'Carrusel principal':'Archivo visual'}</span><small>{data[name].length}</small></button>)}</div>
    {error&&<div className="pm-notice pm-error" role="alert"><AlertCircle size={18}/><span>{error}</span>{!ready&&!loading&&<button onClick={()=>setReload(x=>x+1)}>Reintentar</button>}</div>}
    {message&&<div className="pm-notice" role="status"><Check size={18}/>{message}</div>}
    {progress&&<div className="pm-notice" role="status">{progress}</div>}
    {!loading&&ready&&<section className="pm-body" aria-label={section==='hero'?'Carrusel principal':'Archivo visual'}>
      <div className="pm-section-head"><div><span className="pm-kicker">{section==='hero'?'01 / PORTADA':'02 / REVELADO'}</span><h2>{section==='hero'?'La primera mirada.':'Lo que la luz deja atrás.'}</h2><p>{section==='hero'?'El orden de las imágenes define su aparición en el carrusel.':'Estas imágenes aparecen en la galería con el efecto de revelado.'}</p></div><button disabled={locked||!dirty} className="pm-secondary" onClick={()=>{if(window.confirm('¿Descartar los cambios sin publicar de ambas colecciones?')){setMessage('');setReload(x=>x+1)}}}>Descartar cambios</button></div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple hidden onChange={e=>{if(e.target.files)add(e.target.files);e.target.value=''}}/>
      <button className={`pm-drop ${over?'is-over':''}`} disabled={locked} onClick={()=>input.current?.click()} onDragOver={e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();setOver(true)}}} onDragLeave={()=>setOver(false)} onDrop={e=>{e.preventDefault();setOver(false);if(!locked)add(e.dataTransfer.files)}}><Upload size={28}/><strong>Arrastra tus fotografías aquí</strong><span>o haz clic para elegir archivos</span><small>JPG, PNG, WebP, AVIF · hasta 20 MB por imagen</small></button>
      <div className="pm-order"><span>{items.length} fotografías · arrastra para cambiar el orden</span><span>01 → {String(items.length).padStart(2,'0')}</span></div>
      <div className="pm-grid">{items.map((x,i)=><article key={x.key} className={`pm-frame ${drag===x.key?'is-dragging':''} ${target===x.key?'is-target':''}`} onDragOver={e=>{if(drag){e.preventDefault();e.dataTransfer.dropEffect='move';setTarget(x.key)}}} onDrop={e=>dropCard(e,i)}>
        <div className="pm-frame-top"><span>FRAME / {String(i+1).padStart(2,'0')}</span><span className="pm-grip" draggable={!locked} onDragStart={e=>{e.dataTransfer.setData('text/plain',x.key);e.dataTransfer.effectAllowed='move';setDrag(x.key)}} onDragEnd={()=>{setDrag(null);setTarget(null)}} title="Arrastrar para reordenar"><GripVertical size={20}/></span></div>
        <img src={x.url} alt={x.alt||'Vista previa de fotografía'} draggable={false}/>
        <div className="pm-frame-content"><label>Texto alternativo<input disabled={locked} value={x.alt} placeholder="Describe brevemente la imagen" onChange={e=>update(old=>old.map(y=>y.key===x.key?{...y,alt:e.target.value}:y))}/></label><div className="pm-actions"><button disabled={locked||i===0} onClick={()=>move(x.key,i-1)} aria-label={`Mover fotografía ${i+1} hacia atrás`} title="Mover antes"><ArrowLeft size={17}/></button><button disabled={locked||i===items.length-1} onClick={()=>move(x.key,i+1)} aria-label={`Mover fotografía ${i+1} hacia adelante`} title="Mover después"><ArrowRight size={17}/></button><label className={`pm-replace ${locked?'disabled':''}`} title="Reemplazar fotografía"><RefreshCw size={16}/><span>Reemplazar</span><input disabled={locked} type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={e=>replace(x.key,e)}/></label><button disabled={locked} title="Eliminar fotografía" aria-label={`Eliminar fotografía ${i+1}`} onClick={()=>{if(window.confirm('¿Quitar esta fotografía de la colección?'))update(old=>old.filter(y=>y.key!==x.key))}}><Trash2 size={17}/></button></div></div>
      </article>)}</div>
      {!items.length&&<p className="pm-empty">Todavía no hay fotografías. Agrega una para comenzar.</p>}
      <footer className="pm-footer">Los cambios de ambas pestañas se publican juntos. Las flechas también permiten reordenar sin arrastrar.</footer>
    </section>}
  </main>
}
