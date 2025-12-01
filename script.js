const form = document.getElementById("studentForm");
const tableBody = document.getElementById("tableBody");
const submitBtn = document.getElementById("submitBtn");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

// Validation Patterns

const namePattern = /^[A-Za-z\s]+$/;
const idPattern = /^\d+$/;
const contactPattern = /^\d{10,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Expose the functions to the windows

window.editStudent = editStudent;
window.deleteStudent = deleteStudent;

// Initial Render

displayStudents();

// Displaying the Students

function displayStudents() {
  tableBody.innerHTML = "";

  if (students.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="5">No students registered yet.</td></tr>`;
    return;
  }

  students.forEach((stu, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${escapeHtml(stu.name)}</td>
      <td>${escapeHtml(stu.id)}</td>
      <td>${escapeHtml(stu.email)}</td>
      <td>${escapeHtml(stu.contact)}</td>
      <td>
        <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

// Escaping certain characters
function escapeHtml(text) {
  if (!text) return "";
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Edit function

function editStudent(index) {
  const s = students[index];
  document.getElementById("studentName").value = s.name;
  document.getElementById("studentId").value = s.id;
  document.getElementById("studentEmail").value = s.email;
  document.getElementById("studentContact").value = s.contact;

  submitBtn.textContent = "Update Student";

  editIndex = index;
}

// Delete function

function deleteStudent(index) {
  const confirmed = confirm("Are you sure you want to delete this student ?");
  if (!confirmed) return;

  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}
