// Everything is saved in your browser (localStorage), so it survives a refresh.
// If storage isn't available (some previews block it), the page still works; it just won't remember.
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

// Editable title
const title = document.getElementById('title');
title.textContent = load('title', title.textContent);
title.addEventListener('input', () => save('title', title.textContent));

// Counter
let count = load('count', 0);
const countEl = document.getElementById('count');
const renderCount = () => { countEl.textContent = count; save('count', count); };
document.getElementById('plus').onclick = () => { count++; renderCount(); };
document.getElementById('minus').onclick = () => { count--; renderCount(); };
renderCount();

// Theme
const accent = document.getElementById('accent');
accent.value = load('accent', accent.value);
const applyAccent = () => {
  document.documentElement.style.setProperty('--accent', accent.value);
  save('accent', accent.value);
};
accent.addEventListener('input', applyAccent);
applyAccent();
if (load('dark', false)) document.body.classList.add('dark');
document.getElementById('dark').onclick = () =>
  save('dark', document.body.classList.toggle('dark'));

// To-do list
let todos = load('todos', []);
const list = document.getElementById('todos');
const renderTodos = () => {
  list.innerHTML = '';
  todos.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = t.done ? 'done' : '';
    const span = document.createElement('span');
    span.textContent = t.text;
    const del = document.createElement('button');
    del.textContent = '✕';
    del.onclick = (e) => { e.stopPropagation(); todos.splice(i, 1); renderTodos(); };
    li.onclick = () => { t.done = !t.done; renderTodos(); };
    li.append(span, del);
    list.append(li);
  });
  save('todos', todos);
};
document.getElementById('todo-form').onsubmit = (e) => {
  e.preventDefault();
  const input = document.getElementById('todo-input');
  if (input.value.trim()) todos.push({ text: input.value.trim(), done: false });
  input.value = '';
  renderTodos();
};
renderTodos();

// Hamster hop
const hamster = document.getElementById('hamster');
const bubble = document.getElementById('bubble');
const hopsEl = document.getElementById('hops');
const sayings = [
  'Wheee!', 'Got any seeds?', 'I am very fast.', 'Cheeks: full.',
  'Boing!', 'Nap time soon.', 'Is that a carrot?', 'Again! Again!',
];
let hops = load('hops', 0);
hopsEl.textContent = hops;
hamster.onclick = () => {
  hops++;
  hopsEl.textContent = hops;
  save('hops', hops);
  bubble.textContent = sayings[Math.floor(Math.random() * sayings.length)];
  hamster.classList.remove('hop');
  void hamster.offsetWidth; // restart the animation
  hamster.classList.add('hop');
};
