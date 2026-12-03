// The hero editor: the quick fix adds the missing element to scopedElements, as the plugin does.
const fix = document.getElementById('demo-fix');
const label = document.getElementById('demo-fix-label');
const message = document.getElementById('demo-message');
const problem = document.getElementById('demo-problem');
const missing = document.getElementById('demo-missing');
const inserted = [document.getElementById('demo-import'), document.getElementById('demo-entry')];

const unsolvedMessage = message.innerHTML;
let solved = false;

fix.addEventListener('click', () => {
  solved = !solved;
  for (const line of inserted) {
    line.hidden = !solved;
    line.classList.remove('flash');
    if (solved) {
      void line.offsetWidth; // restart the highlight
      line.classList.add('flash');
    }
  }
  missing.classList.toggle('missing', !solved);
  problem.classList.toggle('solved', solved);
  message.innerHTML = solved
    ? 'Added <code>\'my-icon\': MyIcon</code> to <code>scopedElements</code> and imported it'
    : unsolvedMessage;
  label.textContent = solved ? 'Undo' : "Add 'my-icon' to scopedElements";
});
