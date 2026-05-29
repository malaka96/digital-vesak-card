const openButton = document.getElementById('openButton');
const audioButton = document.getElementById('audioButton');
const vesakCard = document.getElementById('vesakCard');
const vesakAudio = document.getElementById('vesakAudio');

let cardOpened = false;
let audioPlaying = false;

function updateAudioButton() {
  if (!vesakAudio || vesakAudio.error) {
    audioButton.textContent = '🔇 Audio unavailable';
    audioButton.disabled = true;
    audioButton.classList.add('opacity-50', 'cursor-not-allowed');
    return;
  }

  audioButton.textContent = audioPlaying ? '🔊 Pause Vesak Music' : '🔊 Play Vesak Music';
  audioButton.setAttribute('aria-pressed', audioPlaying);
}

function updateCardState() {
  vesakCard.classList.toggle('open', cardOpened);
  openButton.textContent = cardOpened ? '✨ Close Vesak Card' : '✨ Open Vesak Card';
  openButton.setAttribute('aria-expanded', cardOpened);
}

openButton.addEventListener('click', () => {
  cardOpened = !cardOpened;
  updateCardState();
});

audioButton.addEventListener('click', () => {
  if (!vesakAudio) {
    return;
  }

  if (audioPlaying) {
    vesakAudio.pause();
  } else {
    vesakAudio.play().catch(() => {
      audioButton.textContent = '🔊 Tap to enable sound';
    });
  }
});

vesakAudio.addEventListener('play', () => {
  audioPlaying = true;
  updateAudioButton();
});

vesakAudio.addEventListener('pause', () => {
  audioPlaying = false;
  updateAudioButton();
});

vesakAudio.addEventListener('ended', () => {
  audioPlaying = false;
  vesakAudio.currentTime = 0;
  updateAudioButton();
});

vesakAudio.addEventListener('error', () => {
  updateAudioButton();
});

window.addEventListener('DOMContentLoaded', () => {
  updateCardState();
  updateAudioButton();
});
