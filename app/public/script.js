const list = document.getElementById('todoList');
const form = document.getElementById('todoForm');
const input = document.getElementById('todoInput');

async function loadTodos() {
  const res = await fetch('/api/todos');
  const todos = await res.json();
  list.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.textContent = todo.title;
    if (todo.done) li.classList.add('done');
    li.onclick = async () => {
      await fetch(`/api/todos/${todo.id}`, { method: 'PATCH' });
      loadTodos();
    };
    list.appendChild(li);
  });
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: input.value })
  });
  input.value = '';
  loadTodos();
});

loadTodos();
