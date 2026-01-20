const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playNote(freq) {
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = freq;

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();
  gainNode.gain.setValueAtTime(1, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + 1
  );

  oscillator.stop(audioContext.currentTime + 1);
}

document.querySelectorAll(".key").forEach(key => {
  key.addEventListener("click", () => {
    const freq = key.dataset.note;
    playNote(freq);
  });
});