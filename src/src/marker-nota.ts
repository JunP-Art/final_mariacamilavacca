import * as ecs from '@8thwall/ecs'

const cards: Record<string, HTMLDivElement> = {}
const estados: Record<string, boolean> = {}
let ultimoChequeo = 0

const crearCard = (key: string, etiqueta: string, texto: string, url: string): HTMLDivElement => {
  let el = cards[key]
  if (el) return el

  el = document.createElement('div')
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
  el.style.display = 'none'

  const titulo = document.createElement('div')
  titulo.textContent = etiqueta
  titulo.style.font = '600 16px/1.3 system-ui, sans-serif'
  titulo.style.marginBottom = '8px'
  el.appendChild(titulo)

  if (texto && texto !== etiqueta) {
    const desc = document.createElement('div')
    desc.textContent = texto
    desc.style.marginBottom = '10px'
    desc.style.opacity = '0.85'
    el.appendChild(desc)
  }

  const link = document.createElement('a')
  link.href = url
  link.target = '_blank'
  link.rel = 'noopener'
  link.textContent = 'Ir a admisiones'
  link.style.display = 'inline-block'
  link.style.padding = '10px 16px'
  link.style.borderRadius = '10px'
  link.style.background = '#7c5cff'
  link.style.color = '#ffffff'
  link.style.textDecoration = 'none'
  link.style.font = '600 13px/1 system-ui, sans-serif'
  el.appendChild(link)

  document.body.appendChild(el)
  cards[key] = el
  estados[key] = false
  return el
}

const estaVisible = (world: any, eid: any): boolean => {
  try {
    const obj: any = ecs.Three.get(world, eid)
    const o3d: any = obj && obj.object3D
    if (!o3d) return false
    let o: any = o3d
    while (o) {
      if (o.visible === false) return false
      o = o.parent
    }
    return true
  } catch (e) {
    return false
  }
}

ecs.registerComponent({
  name: 'marker-nota',
  schema: {
    etiqueta: ecs.string,
    texto: ecs.string,
    url: ecs.string,
  },
  schemaDefaults: {
    etiqueta: 'Inscríbete aquí',
    texto: 'Inscríbete aquí',
    url: 'https://www.udenar.edu.co/ocara/admisiones/',
  },
  add: (world, component) => {
    const key = String(component.eid)
    crearCard(key, component.schema.etiqueta, component.schema.texto, component.schema.url)
  },
  tick: (world, component) => {
    const ahora = performance.now()
    if (ahora - ultimoChequeo < 150) return
    ultimoChequeo = ahora

    const key = String(component.eid)
    const el = cards[key]
    if (!el) return

    const visible = estaVisible(world, component.eid)
    if (visible !== estados[key]) {
      estados[key] = visible
      el.style.display = visible ? 'block' : 'none'
    }
  },
  remove: (world, component) => {
    const key = String(component.eid)
    const el = cards[key]
    if (el && el.parentNode) el.parentNode.removeChild(el)
    delete cards[key]
    delete estados[key]
  },
})
