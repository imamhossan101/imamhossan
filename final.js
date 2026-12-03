function loadYear(year, cardNum) {
  const linkEl = document.getElementById("link-" + cardNum);
  const listEl = document.getElementById("list-" + cardNum);

  linkEl.textContent = year;
  linkEl.href = "https://slashyear.com/" + year;
  listEl.innerHTML = "";

  fetch("https://slashyear.com/api/year/" + year + ".json")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      let items = [];
      if (Array.isArray(data.entries)) {
        items = data.entries;
      } else if (Array.isArray(data.sections)) {
        data.sections.forEach(function (section) {
          items = items.concat(section.entries || section.items || []);
        });
      }

      const science = items.find(function (item) {
        const text = (item && item.text ? item.text : "").toLowerCase();
        return text.includes("science") || text.includes("discover");
      });

      const war = items.find(function (item) {
        const text = (item && item.text ? item.text : "").toLowerCase();
        return text.includes("war") || text.includes("battle");
      });

      listEl.innerHTML =
        '<li class="list-group-item flex-fill"><strong>Science:</strong> ' +
        (science ? science.text : "None listed.") +
        "</li>" +
        '<li class="list-group-item flex-fill"><strong>War:</strong> ' +
        (war ? war.text : "None listed.") +
        "</li>";
    });
}

function getRandomYear() {
  return Math.floor(Math.random() * (2026 - 1800 + 1)) + 1800;
}

function loadRandomYears() {
  loadYear(getRandomYear(), 1);
  loadYear(getRandomYear(), 2);
  loadYear(getRandomYear(), 3);
}

loadYear(1900, 1);
loadYear(1950, 2);
loadYear(2000, 3);

const allYearsEl = document.getElementById("all-years");
for (let year = 1900; year <= 2026; year++) {
  allYearsEl.innerHTML +=
    '<a href="https://slashyear.com/' +
    year +
    '" target="_blank" class="btn btn-outline-dark btn-sm">' +
    year +
    "</a>";
}
