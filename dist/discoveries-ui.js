// Keep the user's open entries and keyboard focus while years advance.
const milestoneRows = Discoveries.catalog.map(discovery => {
  const card = document.createElement('details');
  const title = document.createElement('summary');
  const status = document.createElement('p');
  const reference = document.createElement('p');
  reference.textContent = 'Around ' + date(discovery.year) + ' · ' + discovery.note;
  const effect = document.createElement('p');
  effect.textContent = '+' + Math.round(discovery.bonus * 100) + '% ' + discovery.kind.toLowerCase();
  const source = document.createElement('a');
  source.href = discovery.source;
  source.target = '_blank';
  source.rel = 'noopener noreferrer';
  source.textContent = 'Historical source';
  card.append(title, status, reference, effect, source);
  $('milestoneList').append(card);
  return { discovery, card, title, status };
});

function renderDiscoveries() {
  const civilization = world.civs[Number($('discoveryCiv').value) || 0];
  const next = Discoveries.next(civilization);
  const count = Object.keys(civilization.discoveries).length;
  $('discoveryCount').textContent = count + ' of ' + milestoneRows.length + ' known';
  if (!civilization.pop) {
    $('researchNext').textContent = 'Archived discoveries';
  } else if (next) {
    const progress = Math.min(100, Math.floor(civilization.research / Discoveries.cost(civilization) * 100));
    $('researchNext').textContent = 'Researching ' + next.name + ' · ' + progress + '%';
  } else {
    $('researchNext').textContent = 'All milestones discovered';
  }
  for (const { discovery, card, title, status } of milestoneRows) {
    const known = civilization.discoveries[discovery.id];
    const researching = civilization.pop > 0 && next === discovery;
    const state = known ? 'known' : researching ? 'researching' : 'locked';
    card.className = 'milestone ' + state;
    title.textContent = (known ? '✓ ' : '') + discovery.name;
    status.textContent = known
      ? (known.inherited ? 'Inherited · ' : known.from !== undefined ? 'Adopted from ' + world.civs[known.from].name + ' · ' : 'Discovered · ') + date(known.year)
      : researching ? 'Research in progress' : 'Undiscovered';
  }
}
$('discoveryCiv').onchange = renderDiscoveries;
setupEarthMap();
renderDiscoveries();
