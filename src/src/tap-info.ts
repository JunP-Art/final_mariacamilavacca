import * as ecs from '@8thwall/ecs'

const TEXTOS: Record<string, string> = {
  Recurso_3: 'Aprenderás los fundamentos del diseño, la comunicación visual, el dibujo y la fotografía. Comenzarás a explorar cómo transformar tus ideas en imágenes y mensajes.',
  Recurso_4: 'Descubrirás cómo las formas, los colores y las estructuras de la naturaleza pueden inspirar proyectos creativos. Fortalecerás tus habilidades de dibujo, fotografía y diseño digital.',
}

const cards: Record<string, HTMLDivElement> = {}

const crear = (key: string): HTMLDivElement => {
  let el = cards[key]
  if (!el) {
    el = document.createElement('div')
    el.style.position = 'fixed'
    el.style.left = '50%'
    el.style.transform = 'translateX(-50%)'
    el.style.bottom = '24px'
    el.style.zIndex = '2147483000'
    el.style.maxWidth = '320px'
    el.style.padding = '12px 16px'
    el.style.borderRadius = '14px'
    el.style.background = 'rgba(20,16,32,0.94)'
    el.style.color = '#ffffff'
    el.style.font = '14px/1.45 system-ui, sans-serif'
    el.style.boxShadow = '0 8px 24px rgba(0,0,0,0.55)'
    el.style.border = '1px solid rgba(255,255,255,0.22)'
    el.style.textAlign = 'center'
    el.style.pointerEvents = 'none'
    el.style.whiteSpace = 'normal'
    el.style.transition = 'opacity 0.18s'
    el.style.opacity = '0'
    el.style.visibility = 'hidden'
    document.body.appendChild(el)
    cards[key] = el
  }
  return el
}

const mostrar = (key: string, texto: string) => {
  if (!key) return
  const el = crear(key)
  el.textContent = texto || TEXTOS[key] || key
  el.style.opacity = '1'
  el.style.visibility = 'visible'
}

const ocultar = (key: string) => {
  const el = cards[key]
  if (!el) return
  el.style.opacity = '0'
  el.style.visibility = 'hidden'
}

const leerNombre = (ev: any): string => {
  const d = ev && (ev.data || ev.detail || ev)
  if (!d) return ''
  return d.name || d.targetName || d.imageTargetName || ''
}

ecs.registerComponent({
  name: 'tap-info',
  schema: {
    target: ecs.string,
    text: ecs.string,
  },
  schemaDefaults: {
    target: '',
    text: '',
  },
  add: (world, component) => {
    const data: any = (component && (component as any).data) || {}
    const key: string = data.target || ''
    const texto: string = data.text || TEXTOS[key] || ''
    if (!key) return
    crear(key)
    const onFound = (ev: any) => {
      const n = leerNombre(ev)
      if (!n || n === key) mostrar(key, texto)
    }
    const onLost = (ev: any) => {
      const n = leerNombre(ev)
      if (!n || n === key) ocultar(key)
    }
    window.addEventListener('reality.imagefound', onFound)
    window.addEventListener('xrimagefound', onFound)
    window.addEventListener('reality.imagefound:' + key, onFound)
    window.addEventListener('reality.imagelost', onLost)
    window.addEventListener('xrimagelost', onLost)
    window.addEventListener('reality.imagelost:' + key, onLost)
    const eventos: any = (world as any).events
    if (eventos && eventos.addListener) {
      try {
        eventos.addListener((component as any).eid, 'reality.imagefound', onFound)
        eventos.addListener((component as any).eid, 'reality.imagelost', onLost)
      } catch (e) {
        console.log('tap-info listeners no disponibles')
      }
    }
  },
  remove: () => {
    const claves = Object.keys(cards)
    let i = 0
    while (i < claves.length) {
      ocultar(claves[i])
      i += 1
    }
  },
})
