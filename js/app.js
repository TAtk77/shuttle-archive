// 1. Grab the elements we need from the page
const missionList = document.getElementById('mission-list');
const searchInput = document.getElementById('search');
const orbiterFilter = document.getElementById('orbiter-filter');
const resultCount = document.getElementById('result-count');

// 2. A place to keep ALL missions (filters never change this)
let allMissions = [];

// 3. Load the data, sort it, build the dropdown, show everything
async function loadMissions() {
  const response = await fetch('data/missions.json');
  allMissions = await response.json();
  allMissions.sort((a, b) => a.launchDate.localeCompare(b.launchDate));
  buildOrbiterOptions();
  renderMissions(allMissions);
}

// 4. Fill the dropdown with each orbiter that appears in the data
function buildOrbiterOptions() {
  const orbiters = [...new Set(allMissions.map(m => m.orbiter))].sort();
  orbiters.forEach(name => {
    orbiterFilter.innerHTML += `<option value="${name}">${name}</option>`;
  });
}

// 5. Check BOTH filters and show the missions that pass
function applyFilters() {
  const term = searchInput.value.toLowerCase();
  const orbiter = orbiterFilter.value;

  const filtered = allMissions.filter(m => {
    const matchesSearch = [m.id, m.orbiter, m.highlights, ...m.crew]
      .join(' ')
      .toLowerCase()
      .includes(term);
    const matchesOrbiter = orbiter === '' || m.orbiter === orbiter;
    return matchesSearch && matchesOrbiter;
  });

  renderMissions(filtered);
}

// 6. Show a list of missions (whatever list we're given)
function renderMissions(missions) {
  resultCount.textContent = `Showing ${missions.length} of ${allMissions.length} missions`;
  missionList.innerHTML = missions.length
    ? missions.map(renderMission).join('')
    : '<p class="no-results">No missions match your search.</p>';
}

// 7. Turn ONE mission into a card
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

// 8. Either control changing triggers the same filter function
searchInput.addEventListener('input', applyFilters);
orbiterFilter.addEventListener('change', applyFilters);

// 9. Kick it all off
loadMissions();