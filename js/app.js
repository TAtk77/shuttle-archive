async function loadMissions() {
  const response = await fetch('data/missions.json');
  const missions = await response.json();
  console.log(missions);
}

loadMissions();