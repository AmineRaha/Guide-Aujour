const progress = document.createElement('div');
progress.id = 'reading';
document.body.append(progress);
function updateProgress(){
  const span = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (span > 0 ? 100 * scrollY / span : 0) + '%';
}
addEventListener('scroll', updateProgress, {passive:true});
addEventListener('resize', updateProgress);
updateProgress();
document.querySelectorAll('article table').forEach(table => {
  const headers = table.querySelectorAll('thead th');
  headers.forEach((header, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = header.textContent + ' ↕';
    button.title = 'Trier par ' + header.textContent;
    header.replaceChildren(button);
    button.onclick = () => {
      const asc = header.getAttribute('aria-sort') !== 'ascending';
      headers.forEach(h => h.removeAttribute('aria-sort'));
      header.setAttribute('aria-sort', asc ? 'ascending' : 'descending');
      const body = table.tBodies[0];
      const value = row => row.cells[i].textContent.trim().replace('−','-');
      const compare = (a,b) => Number.isFinite(+a) && Number.isFinite(+b) ? +a - +b : a.localeCompare(b,'fr',{numeric:true});
      body.append(...Array.from(body.rows).sort((a,b) => (asc ? 1 : -1)*compare(value(a),value(b))));
    };
  });
});
