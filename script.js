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

// Form functionality on clicking Submit Button
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Read and trim values
  const name = document.getElementById("studentName").value.trim();
  const id = document.getElementById("studentId").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const contact = document.getElementById("studentContact").value.trim();

  if (!name || !id || !email || !contact) {
    alert("All fields are required.");
    return;
  }

  // Validation Checks. It checks the name, id, email, contact field as per the requirements.

  if (!namePattern.test(name)) {
    alert("Name must contain only letters and spaces.");
    return;
  }

  if (!idPattern.test(id)) {
    alert(
      "Student ID must contain digits only (no letters or special characters)."
    );
    return;
  }

  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (!contactPattern.test(contact)) {
    alert("Contact number must be digits only and at least 10 digits long.");
    return;
  }

  // Check for any duplicate student id

  if (editIndex === null) {
    // If the student's id is already present, while adding student, then this alert appears
    const duplicate = students.some((s) => s.id === id);
    if (duplicate) {
      alert(
        "Student with this ID already exists. Use Edit to modify the records"
      );
      return;
    }
  } else {
    // If the index of the student is present inside students array during the editing phase, the alert is provided
    const duplicateIndex = students.findIndex(
      (s, idx) => s.id === id && idx !== editIndex
    );
    if (duplicateIndex !== -1) {
      alert("Another student with this ID already exists.");
      return;
    }
  }
  const studentObj = { name, id, email, contact };

  if (editIndex !== null) {
    students[editIndex] = studentObj;
    editIndex = null;
    submitBtn.textContent = "Add Student";
  } else {
    students.push(studentObj);
  }

  localStorage.setItem("students", JSON.stringify(students));
  form.reset();
  displayStudents();
});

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
