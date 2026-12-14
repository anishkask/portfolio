(() => {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  let context;
  document.addEventListener('click', event => {
    const control = event.target.closest('a, summary, button');
    if (!control) return;
    const notes = control.matches('summary')
      ? (control.parentElement.open ? [784, 523] : [523, 784])
      : (control.closest('nav') ? [659, 988] : [784, 1047]);
    context ??= new Audio();
    if (context.state === 'suspended') context.resume();
    notes.forEach((frequency, index) => {
      const start = context.currentTime + index * 0.055;
      const oscillator = context.createOscillator();
      const volume = context.createGain();
      oscillator.type = 'triangle';
      oscillator.frequency.value = frequency;
      volume.gain.setValueAtTime(0, start);
      volume.gain.linearRampToValueAtTime(0.085, start + 0.005);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.13);
      oscillator.connect(volume).connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.14);
    });
  });
})();
