import * as ecs from '@8thwall/ecs'

type Nota = { etiqueta: string; texto: string; url: string }

const NOTAS: Record<string, Nota> = {
  Recurso_3: {
    etiqueta: 'Diseño y comunicación visual',
    texto: 'Aprenderás los fundamentos del diseño, la comunicación visual, el dibujo y la fotografía. Comenzarás a explorar cómo transformar tus ideas en imágenes y mensajes.',
    url: '',
  },
  Recurso_4: {
    etiqueta: 'Naturaleza e inspiración',
    texto: 'Descubrirás cómo las formas, los colores y las estructuras de la naturaleza pueden inspirar proyectos creativos. Fortalecerás tus habilidades de dibujo, fotografía y diseño digital.',
    url: '',
  },
}

const cards: Record<string, HTMLDivElement> = {}
const estados: Record<string, boolean> = {}

const crearCard = (key: string, nota: Nota): HTMLDivElement => {
  const existente = cards[key]
  if (existente) return existente

  const el = document.createElement('div')
  el.style.position = 'fixed'
  el.style.left = '50%'
  el.style.transform = 'translateX(-50%)'
  el.style.bottom = '24px'
  el.style.zIndex = '2147483000'
  el.style.maxWidth = '320px'
  el.style.padding = '14px 16px'
  el.style.borderRadius = '14px'
  el.style.background = 'rgba(20,16,32,0.94)'
  el.style.color = '#ffffff'
  el.style.font = '14px/1.45 system-ui, sans-serif'
  el.style.boxShadow = '0 8px 24px rgba(0,0,0,0.55)'
  el.style.border = '1px solid rgba(255,255,255,0.22)'
  el.style.textAlign = 'center'
  el.style.pointerEvents = 'auto'
  el.style.display = 'none'

  const titulo = document.createElement('div')
  titulo.textContent = nota.etiqueta
  titulo.style.font = '600 16px/1.3 system-ui, sans-serif'
  titulo.style.marginBottom = '8px'
  el.appendChild(titulo)

  if (nota.texto) {
    const desc = document.createElement('div')
    desc.textContent = nota.texto
    desc.style.opacity = '0.9'
    el.appendChild(desc)
  }

  if (nota.url) {
    const link = document.createElement('a')
    link.href = nota.url
    link.textContent = nota.url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.style.display = 'inline-block'
    link.style.marginTop = '10px'
    link.style.color = '#b79bff'
    link.style.wordBreak = 'break-all'
    el.appendChild(link)
  }

  document.body.appendChild(el)
  cards[key] = el
  return el
}

const notaDesdeComponente = (schema: any): Nota => {
  const etiqueta = (schema && schema.etiqueta) || 'Marcador detectado'
  const texto = (schema && schema.texto) || ''
  const url = (schema && schema.url) || ''
  if (texto || url) return { etiqueta, texto, url }
  const guardada = NOTAS[etiqueta]
  if (guardada) return guardada
  const primeraClave = Object.keys(NOTAS)[0]
  const base = primeraClave ? NOTAS[primeraClave] : null
  return { etiqueta, texto: base ? base.texto : '', url }
}

const tieneComponente = (world: any, eid: any, nombre: string): boolean => {
  try {
    const comp = (ecs as any)[nombre]
    if (comp && typeof comp.has === 'function') return comp.has(world, eid) === true
  } catch {
    return false
  }
  return false
}

const estaOculto = (world: any, eid: any): boolean =>
  tieneComponente(world, eid, 'Disabled') || tieneComponente(world, eid, 'Hidden')

ecs.registerComponent({
  name: 'marker-nota',
  schema: {
    etiqueta: ecs.string,
    texto: ecs.string,
    url: ecs.string,
  },
  schemaDefaults: {
    etiqueta: '',
    texto: '',
    url: '',
  },
  add: (world, component) => {
    const key = String(component.eid)
    const nota = notaDesdeComponente(component.schema)
    crearCard(key, nota)
    estados[key] = false
  },
  tick: (world, component) => {
    const key = String(component.eid)
    const el = cards[key]
    if (!el) return
    const visible = !estaOculto(world, component.eid)
    if (estados[key] === visible) return
    estados[key] = visible
    el.style.display = visible ? 'block' : 'none'
  },
  remove: (world, component) => {
    const key = String(component.eid)
    const el = cards[key]
    if (el && el.parentNode) el.parentNode.removeChild(el)
    delete cards[key]
    delete estados[key]
  },
})
