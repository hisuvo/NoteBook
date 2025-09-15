const color = document.getElementById("color");
const createBtn = document.getElementById("createBtn");
const list = document.getElementById("list");

let topZIndex = 1;

createBtn.onclick = () => {
  let newNote = document.createElement("div");
  newNote.classList.add("note");
  newNote.innerHTML = `
    <span class="close">X</span>
    <textarea
    placeholder="Write contents..."
    rows="18"
    cols="30"
    ></textarea>
  `;
  newNote.style.borderColor = color.value;
  newNote.style.zIndex = ++topZIndex;
  list.appendChild(newNote);
};

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("close")) {
    event.target.parentElement.remove();
  }
});

let cursor = {
  x: null,
  y: null,
};

let note = {
  dom: null,
  x: null,
  y: null,
};

document.addEventListener("mousedown", (event) => {
  if (event.target.classList.contains("note")) {
    cursor = {
      x: event.clientX,
      y: event.clientY,
    };

    note = {
      dom: event.target,
      x: event.target.getBoundingClientRect().left,
      y: event.target.getBoundingClientRect().top,
    };
    note.dom.style.zIndex = ++topZIndex;
  }
});

document.addEventListener("mousemove", (event) => {
  if (note.dom === null) return;

  let currentCurson = {
    x: event.clientX,
    y: event.clientY,
  };

  let distance = {
    x: currentCurson.x - cursor.x,
    y: currentCurson.y - cursor.y,
  };

  note.dom.style.left = note.x + distance.x + "px";
  note.dom.style.top = note.y + distance.y + "px";
  note.dom.style.cursor = "garb";
});

document.addEventListener("mouseup", () => {
  if (note.dom === null) return;
  note.dom.style.cursor = "auto";
  note.dom = null;
});
