const contents = document.querySelector('#contents')
const menu = document.querySelector('#menu')
const links = [...contents.querySelectorAll('a')]
const chapters = links.map(link => document.querySelector(link.hash))
const bar = document.querySelector('.bar')
const narrow = matchMedia('(max-width: 1000px)')

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  contents.classList.toggle('open', open)
}

function indicateChapter() {
  const offset = bar.offsetHeight + 80
  const atBottom = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1
  const active = atBottom ? chapters.length - 1 : Math.max(0, chapters.findLastIndex(section => section.getBoundingClientRect().top <= offset))
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}

function openLinkedAnswer() {
  const target = document.getElementById(location.hash.slice(1))
  if (target instanceof HTMLDetailsElement) {
    target.open = true
    target.scrollIntoView()
  }
}

menu.hidden = false
document.documentElement.classList.add('enhanced')
menu.addEventListener('click', () => setMenu(!contents.classList.contains('open')))
document.addEventListener('click', e => {
  if (!menu.contains(e.target) && (e.target.closest('a') || !contents.contains(e.target))) setMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && contents.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
narrow.addEventListener('change', () => setMenu(false))
window.addEventListener('hashchange', openLinkedAnswer)
window.addEventListener('scroll', indicateChapter, { passive:true })
window.addEventListener('resize', indicateChapter)
const folded = new Set()
window.addEventListener('beforeprint', () => {
  for (const item of document.querySelectorAll('details:not([open])')) {
    folded.add(item)
    item.open = true
  }
})
window.addEventListener('afterprint', () => {
  for (const item of folded) item.open = false
  folded.clear()
})
openLinkedAnswer()
indicateChapter()
