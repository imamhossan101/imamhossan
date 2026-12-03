const loadYear = (year, card) => {
  const link = document.getElementById(`link-${card}`);
  const list = document.getElementById(`list-${card}`);

  link.textContent = year;
  link.href = `https://slashyear.com/${year}`;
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
    loadYear(Math.floor(Math.random() * 227) + 1800, i);
  }
};

[1900, 1950, 2000].forEach((year, i) => loadYear(year, i + 1));

const allYears = document.getElementById("all-years");
for (let year = 1900; year <= 2026; year++) {
  allYears.innerHTML += `<a href="https://slashyear.com/${year}" class="btn btn-outline-dark btn-sm">${year}</a>`;
}
