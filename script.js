// CRT power-on
(function(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const b = document.querySelector(".crt-boot");
    if (b) b.remove();
    return;
  }
  document.body.classList.add("booting");
  setTimeout(() => {
    document.body.classList.remove("booting");
    const b = document.querySelector(".crt-boot");
    if (b) b.remove();
  }, 750);
})();

// Render links from links.json
fetch("links.json")
  .then(r => r.json())
  .then(links => {
    const ul = document.getElementById("links");
    ul.innerHTML = links.map(l => `
      <li><a href="${l.url}" rel="noopener noreferrer">
        <span class="lbl"><span class="flash" aria-hidden="true"></span>▸ [${l.label}]</span>
        <span class="hd">${l.handle}</span>
      </a></li>
    `).join("");
    wireHover();
  });

// Stable hover cursor (no layout shift)
function wireHover(){
  const chars = ["|","/","—","\\"];
  document.querySelectorAll(".links a").forEach(a => {
    let i = 0, timer = null;
    const flash = a.querySelector(".flash");
    const start = () => {
      flash.textContent = chars[0]; i = 0;
      timer = setInterval(() => { flash.textContent = chars[i = (i+1) % 4]; }, 130);
    };
    const stop = () => { clearInterval(timer); flash.textContent = ""; };
    a.addEventListener("mouseenter", start);
    a.addEventListener("mouseleave", stop);
    a.addEventListener("focus", start);
    a.addEventListener("blur", stop);
  });
}

// Typewriter cycling for the whoami output
(function(){
  const el = document.getElementById("typer");
  if (!el) return;
  const lines = [
    "sudo make home",
    "sudo apt install home.stack",
    "kill -3 $(pgrep google)",
    "kill -13 $(pgrep alexa)",
    "kill -9 $(pgrep siri)",
    "systemctl enable home.stack",
    'git commit -m "fixed the lights"',
    "git push origin home",
    "git blame thermostat.yaml",
    'git revert "let google in"',
    "git clone home",
    "merge conflict in living_room.yaml",
    "127.0.0.1 is where the heart is",
    "# TODO: touch grass",
    "npm uninstall google-home"
  ];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { el.textContent = lines[0]; return; }

  // Shuffled queue so each line shows once before repeats, no immediate repeats across cycles
  let queue = [];
  function refill(){
    const last = queue.length ? queue[queue.length-1] : el.textContent;
    queue = lines.slice().sort(() => Math.random() - 0.5);
    if (queue[0] === last && queue.length > 1) {
      [queue[0], queue[1]] = [queue[1], queue[0]];
    }
  }
  refill();

  const rand = (min, max) => min + Math.random() * (max - min);
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  async function typeLine(text){
    // Type forward with jittered delays + occasional micro-pauses
    for (let i = 0; i < text.length; i++){
      el.textContent = text.slice(0, i + 1);
      let delay = rand(55, 130);
      // tiny chance of a longer "thinking" pause
      if (Math.random() < 0.04) delay += rand(180, 420);
      // slight pause after spaces and punctuation
      if (/[ ,.\-_]/.test(text[i])) delay += rand(20, 80);
      await sleep(delay);
    }
  }

  async function deleteLine(){
    const text = el.textContent;
    for (let i = text.length; i > 0; i--){
      el.textContent = text.slice(0, i - 1);
      await sleep(rand(25, 60));
    }
  }

  async function loop(){
    while (true){
      if (!queue.length) refill();
      const line = queue.shift();
      await typeLine(line);
      await sleep(rand(1400, 2600)); // hold the finished line
      await deleteLine();
      await sleep(rand(250, 600));   // brief blink before next
    }
  }
  loop();
})();

// Randomised VHS roll bars
(function(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const style = document.createElement("style");
  style.textContent = `@keyframes vhsRollJS{0%{top:110vh}100%{top:-20vh}}`;
  document.head.appendChild(style);
  function spawn(){
    const el = document.createElement("div");
    const big = Math.random() < .55;
    el.className = "roll " + (big ? "big" : "thin");
    const dur = (big ? 5 : 2.2) + Math.random() * 3.5;
    el.style.animation = `vhsRollJS ${dur}s linear forwards`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000 + 100);
    setTimeout(spawn, 1500 + Math.random() * 5500);
  }
  setTimeout(spawn, 800);
})();
