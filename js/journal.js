// Observation journal kept in this browser's localStorage.
const $ = id => document.getElementById(id);
const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
let entries = read('nw-journal') || [];

function render() {
  const list = $('entries');
  list.textContent = '';
  if (!entries.length) list.innerHTML = '<li class="dim">No observations yet. Add your first one above.</li>';
  entries.forEach((e, i) => {
    const li = document.createElement('li'), text = document.createElement('span'), del = document.createElement('button');
    text.textContent = `${e.date} · ${e.object}${e.notes ? ': ' + e.notes : ''}`;
    del.textContent = 'Delete';
    del.onclick = () => { entries.splice(i, 1); write('nw-journal', entries); render(); };
    li.append(text, del);
    list.append(li);
  });
}

export function initJournal() {
  const fields = ['j-object', 'j-date', 'j-notes'], draft = read('nw-draft') || {};
  fields.forEach(id => {
    if (draft[id]) $(id).value = draft[id];
    $(id).addEventListener('input', () => write('nw-draft', Object.fromEntries(fields.map(f => [f, $(f).value]))));
  });
  $('journalform').addEventListener('submit', event => {
    event.preventDefault();
    entries.unshift({ object: $('j-object').value.trim(), date: $('j-date').value, notes: $('j-notes').value.trim() });
    const saved = write('nw-journal', entries);
    $('j-status').textContent = saved ? 'Saved in this browser.' : 'This browser blocked saving, so the entry will be lost on reload.';
    $('j-object').value = $('j-notes').value = '';
    write('nw-draft', {});
    render();
  });
  render();
}
