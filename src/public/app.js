const API = "/api/tasks";
const list = document.getElementById("list");
const input = document.getElementById("newTask");
const empty = document.getElementById("empty");
const summary = document.getElementById("summary");
const errBox = document.getElementById("error");
let tasks = [];
let filter = "all";

async function api(url = API, method = "GET", body) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Request failed");
  return res.status === 204 ? null : res.json();
}

function showError(msg) {
  errBox.textContent = msg;
  errBox.hidden = !msg;
}

async function refresh() {
  try {
    tasks = await api();
    showError("");
  } catch (e) {
    showError("Could not reach the server. Check that it is running.");
  }
  render();
}

function render() {
  const left = tasks.filter((t) => !t.done).length;
  summary.textContent = tasks.length ? `${left} of ${tasks.length} tasks left` : "Nothing planned yet";
  const shown = tasks.filter((t) => filter === "all" || (filter === "done" ? t.done : !t.done));
  list.innerHTML = "";
  empty.hidden = shown.length > 0;
  list.hidden = shown.length === 0;
  for (const t of shown) {
    const li = document.createElement("li");
    if (t.done) li.className = "done";

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.done;
    cb.setAttribute("aria-label", "Mark done");
    cb.onchange = () => update(t.id, { done: cb.checked });

    const title = document.createElement("span");
    title.className = "title";
    title.textContent = t.title;

    const edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.onclick = () => startEdit(li, t, title, edit);

    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "Delete";
    del.onclick = () => remove(t.id);

    li.append(cb, title, edit, del);
    list.appendChild(li);
  }
}

function startEdit(li, t, title, editBtn) {
  const field = document.createElement("input");
  field.type = "text";
  field.className = "edit";
  field.value = t.title;
  field.maxLength = 120;
  li.replaceChild(field, title);
  editBtn.textContent = "Save";
  field.focus();
  const commit = () => update(t.id, { title: field.value });
  editBtn.onclick = commit;
  field.onkeydown = (e) => {
    if (e.key === "Enter") commit();
    if (e.key === "Escape") render();
  };
}

async function add() {
  const title = input.value.trim();
  if (!title) return showError("Write a task title first.");
  try {
    await api(API, "POST", { title });
    input.value = "";
    await refresh();
  } catch (e) { showError(e.message); }
}

async function update(id, data) {
  try { await api(`${API}/${id}`, "PUT", data); await refresh(); }
  catch (e) { showError(e.message); }
}

async function remove(id) {
  try { await api(`${API}/${id}`, "DELETE"); await refresh(); }
  catch (e) { showError(e.message); }
}

document.getElementById("addBtn").onclick = add;
input.onkeydown = (e) => { if (e.key === "Enter") add(); };
document.querySelectorAll(".filters button").forEach((b) => {
  b.onclick = () => {
    filter = b.dataset.filter;
    document.querySelectorAll(".filters button").forEach((x) => x.classList.toggle("active", x === b));
    render();
  };
});

refresh();
