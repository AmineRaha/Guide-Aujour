(() => {
  const bar = document.querySelector('#note-search')
  if (!bar) return

  const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  const groups = []
  for (const heading of bar.parentElement.querySelectorAll('h2')) {
    const group = document.createElement('details')
    group.className = 'year-group'
    group.id = heading.id
    group.open = groups.length === 0
    const summary = document.createElement('summary')
    const count = document.createElement('span')
    summary.append(heading.textContent, count)
    group.append(summary)
    heading.replaceWith(group)
    const entries = []
    while (group.nextElementSibling?.matches('h3')) {
      const title = group.nextElementSibling
      const description = title.nextElementSibling
      const button = title.querySelector('a')
      const [number, name] = button.textContent.split(' — ')
      const card = document.createElement('section')
      card.className = 'note-card'
      const ref = document.createElement('span')
      ref.textContent = number
      button.setAttribute('aria-label', 'Ouvrir le PDF dans un nouvel onglet — ' + name)
      button.textContent = 'PDF'
      title.replaceChildren(ref, name)
      card.append(title, description, button)
      group.append(card)
      entries.push({card, text: normalize(number + ' ' + name + ' ' + description.textContent)})
    }
    groups.push({group, count, entries, unit: /^\d{4}$/.test(group.id) ? 'note' : 'document'})
  }

  bar.innerHTML = '<input type="search" aria-label="Rechercher dans les notes" placeholder="Numéro, titre ou mot-clé…"><span role="status"></span>'
  const input = bar.firstChild
  let filtering = false
  function filter() {
    const query = normalize(input.value)
    const terms = query.split(' ')
    let total = 0
    for (const item of groups) {
      const {group, count, entries, unit} = item
      if (!filtering && query) item.previous = group.open
      let matches = 0
      for (const entry of entries) {
        entry.card.hidden = !terms.every(term => entry.text.includes(term))
        if (!entry.card.hidden) matches++
      }
      group.hidden = !matches
      if (query) group.open = !!matches
      else if (filtering) group.open = item.previous
      count.textContent = matches + ' ' + unit + (matches > 1 ? 's' : '')
      total += matches
    }
    filtering = !!query
    bar.lastChild.textContent = total ? total + (total === 1 ? ' document' : ' documents') : 'Aucun résultat'
  }
  function reveal() {
    const target = document.getElementById(location.hash.slice(1))
    const group = target?.closest('.year-group')
    if (!group) return
    input.value = ''
    filter()
    group.open = true
    target.scrollIntoView()
  }
  input.addEventListener('input', filter)
  window.addEventListener('hashchange', reveal)
  filter()
  reveal()
})()
