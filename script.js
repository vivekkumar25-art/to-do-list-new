
const input = document.getElementById("Input");
const button = document.getElementById("Addbtn");
const list = document.getElementById("List");

const notes = JSON.parse(localStorage.getItem("notes")) || [];
notes.forEach(note => addNote(note));

button.addEventListener("click", () => {
  if (input.value === "") return;

  addNote(input.value);
  notes.push(input.value);
  localStorage.setItem("notes", JSON.stringify(notes));

  input.value = "";
});

function addNote(text) {
  const li = document.createElement("li");
  li.textContent = text;

  li.addEventListener("click", () => {
    li.remove();
    const index = notes.indexOf(text);
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
  });

  list.appendChild(li);
}