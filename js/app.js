// 1. Grab the elements we need from the page
const missionList = document.getElementById('mission-list');
const searchInput = document.getElementById('search');
const resultCount = document.getElementById('result-count');

// 2. A place to keep ALL missions (search never changes this)
let allMissions = [];

// 3. Load the data, sort it by date, show it
async function loadMissions() {
  const response = await fetch('data/missions.json');
  allMissions = await response.json();
  allMissions.sort((a, b) => a.launchDate.localeCompare(b.launchDate));
  renderMissions(allMissions);
}

// 4. Show a list of missions (whatever list we're given)
function renderMissions(missions) {
  resultCount.textContent = `Showing ${missions.length} of ${allMissions.length} missions`;
  missionList.innerHTML = missions.length
    ? missions.map(renderMission).join('')
    : '<p class="no-results">No missions match your search.</p>';
}

// 5. Turn ONE mission into a card
function renderMission(mission) {
  const lost = mission.landingDate === null;

  return `
    <article class="mission-card ${lost ? 'memorial' : ''}">
      <h2>${mission.id}</h2>
      <p class="orbiter">${mission.orbiter}</p>
      <p>Launched: ${mission.launchDate} · Pad ${mission.launchPad}</p>
      <p>${lost ? 'Crew lost' : `Landed: ${mission.landingDate} · ${mission.landingSite}`}</p>
      <p>Crew (${mission.crew.length}): ${mission.crew.join(', ')}</p>
      <p class="highlights">${mission.highlights}</p>
    </article>
  `;
}

// 6. Every time you type in the search box, filter and re-show
searchInput.addEventListener('input', () => {
  const term = searchInput.value.toLowerCase();
  const filtered = allMissions.filter(m =>
    [m.id, m.orbiter, m.highlights, ...m.crew]
      .join(' ')
      .toLowerCase()
      .includes(term)
  );
  renderMissions(filtered);
});

// 7. Kick it all off
loadMissions();