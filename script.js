const main = document.querySelector('main');
const shakeBtn = document.getElementById('shakeBtn');
const lightToggle = document.getElementById('lightToggle');
const lightLevel = document.getElementById('lightLevel');
const musicToggle = document.getElementById('musicToggle');
const sfxToggle = document.getElementById('sfxToggle');
const sensitivity = document.getElementById('sensitivity');
const hudMeta = document.getElementById('hudMeta');

const updateHud = () => {
  const music = musicToggle.checked ? 'On' : 'Off';
  const sfx = sfxToggle.checked ? 'On' : 'Off';
  hudMeta.textContent = `Music: ${music} | SFX: ${sfx} | Sensitivity: ${sensitivity.value}`;
};

shakeBtn.addEventListener('click', () => {
  main.classList.remove('shake');
  void main.offsetWidth;
  main.classList.add('shake');
});

lightToggle.addEventListener('click', () => {
  document.body.classList.toggle('lights-off');
  const lightsOn = !document.body.classList.contains('lights-off');
  lightLevel.textContent = `Lighting: ${lightsOn ? 'Active' : 'Low Power'}`;
});

[musicToggle, sfxToggle, sensitivity].forEach((control) => {
  control.addEventListener('input', updateHud);
});

updateHud();
