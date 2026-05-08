const contestants = [
  {name:'Maya R.', status:'18/21 tests passing · leading'},
  {name:'Devon K.', status:'OAuth shortcut · high risk'},
  {name:'Iris T.', status:'UI polish sprint · crowd favorite'},
  {name:'Noah S.', status:'Agent loop recovery · 2 bugs left'}
];
const el = document.getElementById('contestants');
contestants.forEach(c => {
  const card = document.createElement('div');
  card.className = 'person';
  card.innerHTML = `<strong>${c.name}</strong><small>${c.status}</small>`;
  el.appendChild(card);
});
let votes = 3842;
document.querySelectorAll('[data-vote]').forEach(btn => btn.addEventListener('click', () => {
  votes += Math.floor(Math.random() * 42) + 8;
  document.getElementById('voteCount').textContent = votes.toLocaleString();
  btn.textContent = '✓ ' + btn.textContent.replace('✓ ', '');
}));
