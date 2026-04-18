const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const resultsDiv = document.getElementById("results");
const favoritesList = document.getElementById("favorites");

// Load favorites from localStorage
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function renderFavorites() {
  favoritesList.innerHTML = "";
  favorites.forEach(word => {
    const li = document.createElement("li");
    li.textContent = word;
    li.classList.add("saved");
    favoritesList.appendChild(li);
  });
}

async function fetchWord(word) {
  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    if (!response.ok) throw new Error("Word not found");
    const data = await response.json();
    displayResults(data[0], word);
  } catch (error) {
    resultsDiv.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

function displayResults(entry, word) {
  const { word: term, phonetics, meanings } = entry;
  resultsDiv.innerHTML = `
    <h2>${term}</h2>
    <p><strong>Pronunciation:</strong> ${phonetics[0]?.text || "N/A"}</p>
    ${meanings.map(m => `
      <div>
        <p><strong>${m.partOfSpeech}</strong>: ${m.definitions[0].definition}</p>
        <p><em>Example:</em> ${m.definitions[0].example || "N/A"}</p>
        <p><em>Synonyms:</em> ${m.synonyms.join(", ") || "None"}</p>
      </div>
    `).join("")}
    <button onclick="saveFavorite('${word}')">Save to Favorites</button>
  `;
}

function saveFavorite(word) {
  if (!favorites.includes(word)) {
    favorites.push(word);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    renderFavorites();
  }
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const word = input.value.trim();
  if (word) fetchWord(word);
});

renderFavorites();
