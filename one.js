
function toggleColors() {
  document.getElementById("colors").classList.toggle("show");
}

function getTodayDate() {
  const today = new Date();
  return today.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function detectDirection(textarea) {
  const value = textarea.value.trim();
  if (!value) return;

  const isArabic = /[\u0600-\u06FF]/.test(value);
  textarea.style.direction = isArabic ? "rtl" : "ltr";
  textarea.style.textAlign = isArabic ? "right" : "left";
}


function saveNotes() {
  const notes = [];

  document.querySelectorAll(".note-card").forEach(card => {
    const textarea = card.querySelector("textarea");
    const dateEl = card.querySelector(".note-date");

    notes.push({
      text: textarea.value,
      color: textarea.style.background,
      date: dateEl ? dateEl.textContent : ""
    });
  });

  localStorage.setItem("myNotes", JSON.stringify(notes));
}

function filterNotes() {
  const searchInput = document.querySelector(".search-input");
  if (!searchInput) return;

  const query = searchInput.value.trim().toLowerCase();
  const cards = document.querySelectorAll(".note-card");

  cards.forEach(card => {
    const text = card.querySelector("textarea").value.toLowerCase();
    const date = card.querySelector(".note-date").textContent.toLowerCase();

    if (query === "") {
      card.style.display = "";
      return;
    }

    card.style.display = (text.includes(query) || date.includes(query)) ? "" : "none";
  });
}


function openNote(element) {
  const notesContainer = document.getElementById("notes-container");


  const card = document.createElement("div");
  card.classList.add("note-card");

 
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");

  const deleteImg = document.createElement("img");
  deleteImg.src = "images/close.png";
  deleteImg.alt = "Delete";
  deleteBtn.appendChild(deleteImg);

  deleteBtn.onclick = () => {
    if (confirm("هل أنت متأكد من الحذف!")) {
      card.remove();
      saveNotes();
      filterNotes();
    }
  };


  const note = document.createElement("textarea");
  note.classList.add("note");
  note.style.background = element.dataset.color;
  note.placeholder = "Write Here...";

  note.addEventListener("input", () => {
    detectDirection(note);
    saveNotes();
    filterNotes();
  });

 
  const date = document.createElement("div");
  date.classList.add("note-date");
  date.textContent = getTodayDate();

  
  card.appendChild(deleteBtn);
  card.appendChild(note);
  card.appendChild(date);

 
  notesContainer.prepend(card);
  note.focus();

 
  detectDirection(note);

  saveNotes();
  filterNotes();
}


window.addEventListener("load", () => {
  const notesContainer = document.getElementById("notes-container");
  const savedNotes = JSON.parse(localStorage.getItem("myNotes") || "[]");

  savedNotes.forEach(n => {
    const card = document.createElement("div");
    card.classList.add("note-card");

  
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");

    const deleteImg = document.createElement("img");
    deleteImg.src = "images/close.png";
    deleteImg.alt = "Delete";
    deleteBtn.appendChild(deleteImg);

    deleteBtn.onclick = () => {
      if (confirm("هل أنت متأكد من الحذف!")) {
        card.remove();
        saveNotes();
        filterNotes();
      }
    };

  
    const note = document.createElement("textarea");
    note.classList.add("note");
    note.style.background = n.color;
    note.value = n.text;

    note.addEventListener("input", () => {
      detectDirection(note);
      saveNotes();
      filterNotes();
    });

    
    const date = document.createElement("div");
    date.classList.add("note-date");
    date.textContent = n.date || getTodayDate();

    card.appendChild(deleteBtn);
    card.appendChild(note);
    card.appendChild(date);

    notesContainer.appendChild(card);

   
    detectDirection(note);
  });

  
  const searchInput = document.querySelector(".search-input");
  if (searchInput) {
    searchInput.addEventListener("input", filterNotes);
  }

  filterNotes();
});


