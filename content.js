
(() => {
  if (document.getElementById("gb-assistant")) return;

  let running = false;
  let seconds = 0;
  let level = 43;
  let exp = 0;
  let timer;

  const app = document.createElement("div");
  app.id = "gb-assistant";

  app.style.cssText = `
    position:fixed;top:80px;right:15px;
    width:250px;padding:15px;
    background:#171923;color:white;
    border:2px solid #36a3ff;
    border-radius:12px;z-index:999999;
    font-family:Arial;
  `;

  app.innerHTML = `
    <h3>⚔ GB ASSISTANT</h3>
    <p>Status: <b id="gb-status">STOPPED</b></p>
    <p>Level: <input id="gb-level" type="number" value="43"></p>
    <p>EXP: <input id="gb-exp" type="number" value="0"></p>
    <p>Coins: ∞ (SIMULATED)</p>
    <p>Gems: ∞ (SIMULATED)</p>
    <p>Time: <span id="gb-time">0</span>s</p>
    <button id="gb-start">START</button>
    <button id="gb-stop">STOP</button>
    <p id="gb-tip">Ready to track progress.</p>
    <button id="gb-close">CLOSE</button>
  `;

  document.body.appendChild(app);

  const $ = id => document.getElementById(id);

  $("gb-start").onclick = () => {
    if (running) return;
    running = true;
    $("gb-status").textContent = "RUNNING";

    timer = setInterval(() => {
      seconds++;
      $("gb-time").textContent = seconds;
      level = Number($("gb-level").value) || 1;
      exp = Number($("gb-exp").value) || 0;
      $("gb-tip").textContent =
        "Progress tracking is active.";
    }, 1000);
  };

  $("gb-stop").onclick = () => {
    running = false;
    clearInterval(timer);
    $("gb-status").textContent = "STOPPED";
  };

  $("gb-close").onclick = () => {
    clearInterval(timer);
    app.remove();
  };
})();
