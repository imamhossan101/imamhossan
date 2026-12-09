//home page
function findEvent(sections, words) {
  for (const section of sections) {
    for (const item of section.items) {
      const text = `${section.title} ${item.text}`.toLowerCase();
      for (const word of words) {
        if (text.includes(word)) return item.text;
      }
    }
  }
  return "None listed.";
}

function loadYear(year, card) {
  const link = document.getElementById(`link-${card}`);
  const list = document.getElementById(`list-${card}`);
  if (!link || !list) return;

  link.textContent = year;
  link.href = `details.html?year=${year}`;
  list.innerHTML = "";

  fetch(`https://slashyear.com/api/year/${year}.json`)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      const s = data.sections;
      list.innerHTML = `
        <li class="list-group-item"><strong>Science:</strong> ${findEvent(s, ["science", "discover", "invent", "nobel", "space", "patent"])}</li>
        <li class="list-group-item"><strong>War:</strong> ${findEvent(s, ["war", "conflict", "battle", "treaty", "army", "military"])}</li>
        <li class="list-group-item"><strong>Culture:</strong> ${findEvent(s, ["culture", "art", "music", "film", "movie", "book", "novel", "sport", "olympic"])}</li>
      `;
    });
}

function loadRandomYears() {
  for (let i = 1; i <= 3; i++) {
    loadYear(Math.floor(Math.random() * 126) + 1900, i);
  }
}

if (document.getElementById("link-1")) {
  loadYear(1900, 1);
  loadYear(1950, 2);
  loadYear(2000, 3);
}

//all years button
const allYears = document.getElementById("all-years");
if (allYears) {
  let html = "";
  for (let year = 1900; year <= 2025; year++) {
    html += `<a id="${year}" href="details.html?year=${year}" class="btn btn-outline-dark btn-md">${year}</a>`;
  }
  allYears.innerHTML = html;
}

//details page
const container = document.getElementById("sections-container");
if (container) {
  const params = new URLSearchParams(window.location.search);
  const year = params.get("year") || "2000";

  fetch(`https://slashyear.com/api/year/${year}.json`)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      document.getElementById("year-label").textContent = data.label;
      document.getElementById("year-lead").textContent = data.lead;

      const sectionBox = document.getElementById("section-box");
      const eventRow = document.getElementById("event-row");

      for (const section of data.sections) {
        const newSection = sectionBox.content.cloneNode(true);
        newSection.querySelector("h2").textContent = section.title;
        const list = newSection.querySelector("ul");

        for (const item of section.items) {
          const newEvent = eventRow.content.cloneNode(true);
          newEvent.querySelector("span").textContent = item.text;
          newEvent.querySelector("a").href = item.cite.url;
          list.appendChild(newEvent);
        }

        container.appendChild(newSection);
      }
    });
}
