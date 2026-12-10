const STORAGE_KEY = "elevi";

let students = [];

const form = document.getElementById("addElev");
const list = document.getElementById("studentList");
const errorBox = document.getElementById("error");
const countEl = document.getElementById("count");
const searchInput = document.getElementById("search");
const deleteAllBtn = document.getElementById("deleteAll");

function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function loadStudents() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function createCard(student) {
  const col = document.createElement("div");
  col.className = "col-12 col-md-6 col-lg-4";

  const card = document.createElement("div");
  card.className = "card student-card h-100 shadow-sm";
  col.appendChild(card);

  const body = document.createElement("div");
  body.className = "card-body d-flex flex-column";
  card.appendChild(body);

  const header = document.createElement("div");
  header.className = "d-flex align-items-center gap-3 mb-3";
  body.appendChild(header);

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = student.fullname.charAt(0).toUpperCase();
  header.appendChild(avatar);

  const title = document.createElement("h5");
  title.className = "card-title mb-0";
  title.textContent = student.fullname;
  header.appendChild(title);

  const info = document.createElement("ul");
  info.className = "list-unstyled mb-3";
  [
    ["Vârstă", student.age],
    ["Grupă/clasă", student.group],
  ].forEach(([label, value]) => {
    const li = document.createElement("li");
    li.textContent = label + ": " + value;
    info.appendChild(li);
  });
  const emailLi = document.createElement("li");
  emailLi.className = "email";
  emailLi.textContent = "E-mail: " + student.email;
  info.appendChild(emailLi);
  body.appendChild(info);

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-outline-danger btn-sm mt-auto align-self-start";
  deleteBtn.textContent = "Șterge";
  deleteBtn.addEventListener("click", () => deleteStudent(student.id));
  body.appendChild(deleteBtn);

  return col;
}

function renderStudents() {
  list.innerHTML = "";
  countEl.textContent = students.length;

  if (students.length === 0) {
    const msg = document.createElement("p");
    msg.className = "text-muted";
    msg.textContent = "Nu există elevi înregistrați";
    list.appendChild(msg);
    return;
  }

  const query = searchInput.value.trim().toLowerCase();
  const visible = students.filter((s) => s.fullname.toLowerCase().includes(query));

  if (visible.length === 0) {
    const msg = document.createElement("p");
    msg.className = "text-muted";
    msg.textContent = "Niciun elev nu corespunde căutării";
    list.appendChild(msg);
    return;
  }

  visible.forEach((student) => list.appendChild(createCard(student)));
}

function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove("d-none");
}

function clearError() {
  errorBox.textContent = "";
  errorBox.classList.add("d-none");
}

function validate(fullname, ageText, group, email) {
  if (!fullname || !ageText || !group || !email) {
    return "Completați toate câmpurile!";
  }
  const age = Number(ageText);
  if (!Number.isFinite(age) || age <= 0) {
    return "Vârsta trebuie să fie un număr pozitiv!";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Introduceți o adresă de e-mail validă!";
  }
  return null;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const fullname = document.getElementById("fullname").value.trim();
  const ageText = document.getElementById("age").value.trim();
  const group = document.getElementById("group").value.trim();
  const email = document.getElementById("email").value.trim();

  const problem = validate(fullname, ageText, group, email);
  if (problem) {
    showError(problem);
    return;
  }

  students.push({
    id: Date.now(),
    fullname: fullname,
    age: Number(ageText),
    group: group,
    email: email,
  });

  saveStudents();
  clearError();
  form.reset();
  renderStudents();
});

function deleteStudent(id) {
  students = students.filter((s) => s.id !== id);
  saveStudents();
  renderStudents();
}

deleteAllBtn.addEventListener("click", () => {
  if (students.length === 0) return;
  if (confirm("Sigur doriți să ștergeți toți elevii?")) {
    students = [];
    saveStudents();
    renderStudents();
  }
});

searchInput.addEventListener("input", renderStudents);

students = loadStudents();
renderStudents();