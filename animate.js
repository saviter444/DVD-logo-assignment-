const logo = document.getElementById("logo");

let x = 100;
let y = 100;

let dx = 4;
let dy = 4;

const themes = [

  {
    bg: "linear-gradient(135deg,#00d4ff,#0066ff,#001eff)",
    glow: "rgba(0,212,255,0.9)"
  },

  {
    bg: "linear-gradient(135deg,#ff3b3b,#ff0080,#8000ff)",
    glow: "rgba(255,0,128,0.9)"
  },

  {
    bg: "linear-gradient(135deg,#00ff88,#00cc66,#00994d)",
    glow: "rgba(0,255,136,0.9)"
  },

  {
    bg: "linear-gradient(135deg,#ffd93b,#ff8800,#ff4400)",
    glow: "rgba(255,170,0,0.9)"
  },

  {
    bg: "linear-gradient(135deg,#ffffff,#bbbbbb,#666666)",
    glow: "rgba(255,255,255,0.9)"
  }

];

let currentTheme = 0;

function changeTheme(){

  currentTheme =
    (currentTheme + 1) % themes.length;

  const selected = themes[currentTheme];

  logo.style.background = selected.bg;

  logo.style.boxShadow = `
    0 0 5px ${selected.glow},
    0 0 13px ${selected.glow},
    0 0 25px ${selected.glow},
    0 0 40px ${selected.glow}
  `;
}

function animate(){

  const maxX =
    window.innerWidth - logo.offsetWidth;

  const maxY =
    window.innerHeight - logo.offsetHeight;

  x += dx;
  y += dy;

  let bounced = false;

  if(x <= 0 || x >= maxX){

    dx *= -1;

    x = Math.max(0, Math.min(x, maxX));

    bounced = true;
  }

  if(y <= 0 || y >= maxY){

    dy *= -1;

    y = Math.max(0, Math.min(y, maxY));

    bounced = true;
  }

  if(bounced){
    changeTheme();
  }

  logo.style.transform =
    `translate(${x}px, ${y}px)`;

  requestAnimationFrame(animate);
}

animate();