/* Shared JavaScript-only login for IMD318 demonstration.
   IMPORTANT: Front-end credentials are visible in source and are not secure authentication. */
(() => {
  const SHARED_USERNAME = "skintific";
  const SHARED_PASSWORD = "1212sale";
  const KEY = "skintificDemoLoggedIn";
  const overlay = document.createElement("div");
  overlay.className = "login-gate";
  overlay.id = "loginGate";
  overlay.innerHTML = `
    <form class="login-card" id="sharedLoginForm" autocomplete="on">
      <img src="assets/skintific-wordmark.svg" alt="SKINTIFIC" class="login-logo">
      <p class="login-eyebrow">IMD318 GROUP WEBSITE</p>
      <h1>Welcome back</h1>
      <p class="login-description">Please sign in to explore the SKINTIFIC Malaysia student website.</p>
      <label for="sharedUsername">Username</label>
      <input id="sharedUsername" name="username" type="text" autocomplete="username" required>
      <label for="sharedPassword">Password</label>
      <input id="sharedPassword" name="password" type="password" autocomplete="current-password" required>
      <p class="login-error" id="loginError" role="alert" aria-live="assertive"></p>
      <button class="login-submit" type="submit">LOG IN</button>
      <small>Shared demo access for all group members.</small>
    </form>`;
  document.body.prepend(overlay);

  const loggedIn = sessionStorage.getItem(KEY) === "yes";
  if (loggedIn) overlay.hidden = true;

  document.getElementById("sharedLoginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const user = document.getElementById("sharedUsername").value.trim();
    const pass = document.getElementById("sharedPassword").value;
    const error = document.getElementById("loginError");
    if (user === SHARED_USERNAME && pass === SHARED_PASSWORD) {
      sessionStorage.setItem(KEY, "yes");
      overlay.hidden = true;
      error.textContent = "";
      document.body.classList.remove("login-locked");
    } else {
      error.textContent = "Incorrect username or password. Please try again.";
      document.getElementById("sharedPassword").value = "";
      document.getElementById("sharedPassword").focus();
    }
  });

  const logout = document.getElementById("logoutBtn") || (() => {
    const button = document.createElement("button");
    button.id = "logoutBtn";
    button.className = "logout-floating";
    button.type = "button";
    button.textContent = "Log out";
    document.body.appendChild(button);
    return button;
  })();
  logout.addEventListener("click", () => {
    sessionStorage.removeItem(KEY);
    overlay.hidden = false;
    document.getElementById("sharedLoginForm").reset();
    document.getElementById("sharedUsername").focus();
    window.scrollTo({top: 0, behavior: "instant"});
  });

  document.body.classList.toggle("login-locked", !loggedIn);
})();


// Shared accessibility tools are available on every page.
if (!document.getElementById("accessibilityPanel")) {
  const panel = document.createElement("aside");
  panel.className = "accessibility-panel";
  panel.id = "accessibilityPanel";
  panel.setAttribute("aria-label","Accessibility options");
  panel.hidden = true;
  panel.innerHTML = `<strong>Accessibility options</strong>
    <button type="button" id="increaseText">Increase text size A+</button>
    <button type="button" id="decreaseText">Decrease text size A−</button>
    <button type="button" id="contrastToggle">High contrast</button>
    <button type="button" id="resetAccessibility">Reset display</button>
    <a href="https://www.nvaccess.org/download/" target="_blank" rel="noopener">Screen reader support (NVDA) ↗</a>`;
  document.body.appendChild(panel);
}
if (!document.getElementById("accessibilityToggle")) {
  const button=document.createElement("button");
  button.id="accessibilityToggle";button.className="accessibility-toggle";
  button.type="button";button.textContent="♿";
  button.setAttribute("aria-label","Open accessibility options");
  button.setAttribute("aria-expanded","false");
  button.setAttribute("aria-controls","accessibilityPanel");
  document.body.appendChild(button);
}
const aPanel=document.getElementById("accessibilityPanel");
const aToggle=document.getElementById("accessibilityToggle");
aToggle?.addEventListener("click",()=>{
 const open=aPanel.hidden;aPanel.hidden=!open;aToggle.setAttribute("aria-expanded",String(open));
});
let aScale=1;
const applyScale=()=>document.documentElement.style.setProperty("--accessibility-scale",String(aScale));
document.getElementById("increaseText")?.addEventListener("click",()=>{aScale=Math.min(1.3,aScale+.1);applyScale();});
document.getElementById("decreaseText")?.addEventListener("click",()=>{aScale=Math.max(.8,aScale-.1);applyScale();});
document.getElementById("contrastToggle")?.addEventListener("click",()=>document.body.classList.toggle("high-contrast"));
document.getElementById("resetAccessibility")?.addEventListener("click",()=>{aScale=1;applyScale();document.body.classList.remove("high-contrast");});


// Optional interface click sound, disabled by default; generated locally with Web Audio.
if (!document.getElementById("soundToggle")) {
  const soundButton=document.createElement("button");
  soundButton.id="soundToggle";soundButton.className="sound-floating";
  soundButton.type="button";soundButton.textContent="♫";
  soundButton.title="Turn interface sound on";
  soundButton.setAttribute("aria-label","Turn interface sound on");
  soundButton.setAttribute("aria-pressed","false");
  document.body.appendChild(soundButton);
}
let interfaceSoundEnabled=false;
let audioContext=null;
function playInterfaceTone(){
 if(!interfaceSoundEnabled)return;
 try{
  const AudioCtx=window.AudioContext||window.webkitAudioContext;
  if(!AudioCtx)return;
  audioContext=audioContext||new AudioCtx();
  if(audioContext.state==="suspended")audioContext.resume();
  const oscillator=audioContext.createOscillator();
  const gain=audioContext.createGain();
  oscillator.type="sine";oscillator.frequency.value=740;
  gain.gain.setValueAtTime(.0001,audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(.035,audioContext.currentTime+.008);
  gain.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+.07);
  oscillator.connect(gain);gain.connect(audioContext.destination);
  oscillator.start();oscillator.stop(audioContext.currentTime+.075);
 }catch(error){/* Audio is optional; the website remains fully usable without it. */}
}
document.getElementById("soundToggle")?.addEventListener("click",()=>{
 interfaceSoundEnabled=!interfaceSoundEnabled;
 const button=document.getElementById("soundToggle");
 button.setAttribute("aria-pressed",String(interfaceSoundEnabled));
 button.setAttribute("aria-label",interfaceSoundEnabled?"Turn interface sound off":"Turn interface sound on");
 button.title=interfaceSoundEnabled?"Turn interface sound off":"Turn interface sound on";
 button.classList.toggle("sound-enabled",interfaceSoundEnabled);
 if(interfaceSoundEnabled)playInterfaceTone();
});
document.addEventListener("click",event=>{
 if(!event.target.closest("#soundToggle"))playInterfaceTone();
},true);
