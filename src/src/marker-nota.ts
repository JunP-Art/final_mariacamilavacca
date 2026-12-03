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

const cards: Record<number, HTMLDivElement> = {}

const crearCard = (key: string): HTMLDivElement => {
  const nota: Nota = NOTAS[key] || { etiqueta: 'Nota', texto: '', url: '' }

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

  const titulo = document.createElement('div')
  titulo.textContent = nota.etiqueta
  titulo.style.font = '600 15px/1.3 system-ui, sans-serif'
  titulo.style.marginBottom = '6px'
  el.appendChild(titulo)

  const cuerpo = document.createElement('div')
  cuerpo.textContent = nota.texto
  cuerpo.style.marginBottom = nota.url ? '10px' : '0'
  el.appendChild(cuerpo)

  if (nota.url) {
    const link = document.createElement('a')
    link.href = nota.url
    link.textContent = 'Ver más'
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.style.color = '#a78bfa'
    link.style.textDecoration = 'underline'
    el.appendChild(link)
  }

  document.body.appendChild(el)
  return el
}

ecs.registerComponent({
  name: 'marker-nota',
  schema: {
    marcador: ecs.string,
  },
  schemaDefaults: {
    marcador: 'Recurso_3',
  },
  add: (world, component) => {
    const eid = component.eid
    const datos = component.schema as unknown as { marcador: string }
    const key = String((datos && datos.marcador) || 'Recurso_3')
    const previa = cards[eid]
    if (previa) {
      previa.remove()
    }
    cards[eid] = crearCard(key)
  },
  remove: (world, component) => {
    const eid = component.eid
    const el = cards[eid]
    if (el) {
      el.remove()
      delete cards[eid]
    }
  },
})
