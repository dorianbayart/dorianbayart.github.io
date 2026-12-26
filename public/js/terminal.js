const profile = JSON.parse(document.getElementById('profile').textContent)
const screen = document.getElementById('screen')
const log = document.getElementById('log')
const form = document.getElementById('prompt')
const cli = document.getElementById('cli')
const chips = document.getElementById('chips')

const line = (...parts) => {
  const p = document.createElement('p')
  p.append(...parts)
  return p
}
const link = (url, label = url) => Object.assign(document.createElement('a'), { href: url, textContent: label })
const strong = text => Object.assign(document.createElement('b'), { textContent: text })
const go = url => {
  location.href = url
  return [line('opening ', link(url))]
}

// Each command returns the lines to print.
const commands = {
  help: () => [
    line(`Commands: ${Object.keys(commands).join(', ')}`),
    line('To open a project: open <name>, for example open brasseur'),
  ],
  whoami: () => [line(strong(profile.name)), line(`${profile.role} in ${profile.location}`), ...profile.bio.map(text => line(text))],
  pwd: () => [line(profile.path)],
  'git log': () => [...profile.career, ...profile.education].flatMap(job => [
    line(strong(job.from), ` ${job.role} at ${job.company}${job.client ? `, for ${job.client}` : ''}`),
    ...(job.summary ? [Object.assign(line(job.summary), { className: 'indent' })] : []),
  ]),
  'ls projects': () => profile.projects.flatMap(p => [line(link(p.url, p.id)), Object.assign(line(p.summary), { className: 'indent' })]),
  'cat skills': () => [...profile.skills.map(s => line(strong(s.name), `: ${s.items.join(', ')}`)), line(strong('Spoken'), `: ${profile.spoken.join(', ')}`)],
  contact: () => profile.links.map(l => line(link(l.url, l.name))),
  'man dorian': () => go('/man/'),
  'open cv': () => go('/cv/'),
  clear: () => {
    log.replaceChildren()
    return null
  },
}

const history = []
let cursor = 0

function run(raw) {
  const input = raw.trim().replace(/\s+/g, ' ')
  if (!input) return
  cursor = history.push(input)

  const name = input.toLowerCase().replace(/ --oneline$/, '')
  const project = profile.projects.find(p => name === `open ${p.id}`)
  const output = Object.hasOwn(commands, name) ? commands[name]()
    : project ? go(project.url)
    : [line(`${input.split(' ')[0]}: command not found. Try help.`)]
  if (!output) return

  const out = document.createElement('div')
  out.className = 'out'
  out.append(...output)
  log.append(Object.assign(line(`$ ${input}`), { className: 'cmd' }), out)
  screen.scrollTop = screen.scrollHeight
}

form.hidden = false
form.addEventListener('submit', event => {
  event.preventDefault()
  run(cli.value)
  cli.value = ''
})
cli.addEventListener('keydown', event => {
  const step = { ArrowUp: -1, ArrowDown: 1 }[event.key]
  if (!step) return
  event.preventDefault()
  cursor = Math.min(history.length, Math.max(0, cursor + step))
  cli.value = history[cursor] ?? ''
})
chips.append(...Object.keys(commands).map(name => {
  const button = Object.assign(document.createElement('button'), { type: 'button', textContent: name })
  button.addEventListener('click', () => run(name))
  return button
}))
