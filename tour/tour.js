// Fictional, memory-only teaching example. Real authorization stays on the server.
const byId = id => document.getElementById(id)
let assignee = ''
let completed = false

function render() {
  const viewer = byId('role').value
  const manager = viewer === 'Manager'
  const assigned = viewer === assignee
  byId('jay').hidden = byId('asha').hidden = !manager || completed
  byId('done').hidden = !assigned || completed
  byId('state').textContent = !manager && !assigned ? 'No tasks assigned to you.'
    : completed ? 'Completed by ' + assignee + ' · 1 of 1 done'
    : assigned ? 'Assigned to you · Ready to start'
    : assignee ? 'Assigned to ' + assignee + ' · Switch to ' + assignee + ' to finish.'
    : 'Unassigned · Choose one teammate.'
}
byId('role').onchange = render
for (const name of ['Jay','Asha']) {
  byId(name.toLowerCase()).onclick = () => {
    assignee = name
    render()
  }
}
byId('done').onclick = () => { completed = true; render() }
byId('reset').onclick = () => {
  assignee = ''
  completed = false
  byId('role').value = 'Manager'
  render()
}
render()
