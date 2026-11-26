async function loadMissions() {
  const response = await fetch('data/missions.json');
  const missions = await response.json();
  console.log(missions);
}

loadMissions();


const missionList = document.getElementById('mission-list');

async function loadMissions() {
  const response = await fetch('data/missions.json');
  const missions = await response.json();
  renderMissions(missions);
}

function renderMissions(missions) {
  missionList.innerHTML = missions.map(renderMission).join('');
}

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

loadMissions();