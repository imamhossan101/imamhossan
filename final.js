const loadYear = (year, card) => {
  const link = document.getElementById(`link-${card}`);
  const list = document.getElementById(`list-${card}`);
  if (!link || !list) return;

  link.textContent = year;
  link.href = `details.html?year=${year}`;
  list.innerHTML = "";

  fetch(`https://slashyear.com/api/year/${year}.json`)
    .then((res) => res.json())
    .then((data) => {
      const items = data.entries || data.items || [];

      if (data.sections) {
        data.sections.forEach((section) => {
          const heading = section.title || section.name || "";
          const entries = section.items || section.entries || [];
          entries.forEach((item) => items.push({ ...item, heading }));
        });
      }

      const findEvent = (words) => {
        const match = items.find((item) => {
          const text =
            `${item.text || item.title || ""} ${item.heading || ""} ${item.theme || ""} ${item.subject || ""}`.toLowerCase();
          return words.some((word) => text.includes(word));
        });
        return match ? match.text || match.title : "None listed.";
      };

      list.innerHTML = `
        <li class="list-group-item"><strong>Science:</strong> ${findEvent(["science", "discover", "invent", "nobel", "space", "patent"])}</li>
        <li class="list-group-item"><strong>War:</strong> ${findEvent(["war", "conflict", "battle", "treaty", "army", "military"])}</li>
        <li class="list-group-item"><strong>Culture:</strong> ${findEvent(["culture", "art", "music", "film", "movie", "book", "novel", "sport", "olympic"])}</li>
      `;
    });
};

const loadRandomYears = () => {
  for (let i = 1; i <= 3; i++) {
    loadYear(Math.floor(Math.random() * 127) + 1900, i);
  }
};

if (document.getElementById("link-1")) {
  [1900, 1950, 2000].forEach((year, i) => loadYear(year, i + 1));
}

//All years button

const allYears = document.getElementById("all-years");
if (allYears) {
  const btnClass = allYears.querySelector("a").className;
  let html = "";
  for (let year = 1901; year <= 2026; year++) {
    html += `<a id="${year}" href="details.html?year=${year}" class="${btnClass}">${year}</a>`;
  }
  allYears.innerHTML += html;
}

//Details page
const container = document.getElementById("sections-container");
if (container) {
  const params = new URLSearchParams(window.location.search);
  const selectedYear = params.get("year") || "2000";

  fetch(`https://slashyear.com/api/year/${selectedYear}.json`)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      document.getElementById("year-label").textContent = data.label;
      document.getElementById("year-lead").textContent = data.lead;

      const sectionBox = document.getElementById("section-box");
      const eventRow = document.getElementById("event-row");

      data.sections.forEach(function (section) {
        const newSection = sectionBox.content.cloneNode(true);
        newSection.querySelector("h2").textContent = section.title;

        const list = newSection.querySelector("ul");

        section.items.forEach(function (item) {
          const newEvent = eventRow.content.cloneNode(true);
          newEvent.querySelector("span").textContent = item.text;
          newEvent.querySelector("a").href = item.cite.url;

          list.appendChild(newEvent);
        });

        container.appendChild(newSection);
      });
    });
}
