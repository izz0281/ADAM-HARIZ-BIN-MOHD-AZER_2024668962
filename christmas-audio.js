document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById("christmasCampaignAudio");
  const button = document.getElementById("christmasAudioToggle");
  const help = document.getElementById("christmasAudioHelp");
  if (!audio || !button) return;

  audio.loop = true;
  audio.volume = 1;
  const setState = (playing) => {
    button.setAttribute("aria-pressed", String(playing));
    button.setAttribute("aria-label", playing ? "Pause Christmas music" : "Play Christmas music");
    button.innerHTML = playing ? "Ⅱ <span>Pause Christmas music</span>" : "♫ <span>Play Christmas music</span>";
    if (help) help.textContent = playing ? "Now playing: Alex Morgan – Merry Christmas." : "Press Play to listen. The supplied Alex Morgan audio clip will repeat.";
  };

  button.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        audio.muted = false;
        audio.currentTime = audio.ended ? 0 : audio.currentTime;
        await audio.play();
        setState(true);
      } catch (error) {
        setState(false);
        if (help) help.textContent = "Music could not start. Check that the audio file is present and your device volume is on, then press Play again.";
      }
    } else {
      audio.pause();
      setState(false);
    }
  });
  audio.addEventListener("play", () => setState(true));
  audio.addEventListener("pause", () => setState(false));
  audio.addEventListener("error", () => {
    if (help) help.textContent = "Audio file error: make sure assets/alex-morgan-merry-christmas.mp3 is in the assets folder.";
    setState(false);
  });
});
