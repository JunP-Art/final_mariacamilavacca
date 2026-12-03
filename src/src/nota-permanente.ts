import * as ecs from '@8thwall/ecs'

const URL_DESTINO = 'https://www.udenar.edu.co/ocara/admisiones/'
let card: HTMLDivElement | null = null

const crearCard = (): HTMLDivElement => {
  if (card) return card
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
  titulo.textContent = 'Inscríbete aquí'
  titulo.style.font = '600 16px/1.3 system-ui, sans-serif'
  titulo.style.marginBottom = '8px'
  el.appendChild(titulo)

  const link = document.createElement('a')
  link.href = URL_DESTINO
  link.textContent = URL_DESTINO
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.style.color = '#9db8ff'
  link.style.wordBreak = 'break-all'
  link.style.textDecoration = 'underline'
  link.style.pointerEvents = 'auto'
  el.appendChild(link)

  document.body.appendChild(el)
  card = el
  return el
}

ecs.registerComponent({
  name: 'nota-permanente',
  add: () => {
    crearCard()
  },
  remove: () => {
    if (card) {
      card.remove()
      card = null
    }
  },
})
