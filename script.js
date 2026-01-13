/* ======================
   NETWORK BACKGROUND
====================== */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
resize();
window.onresize = resize;

let points = [];
const POINTS = 90;

function resize(){
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}

for(let i=0;i<POINTS;i++){
  points.push({
    x: Math.random()*innerWidth,
    y: Math.random()*innerHeight,
    vx: (Math.random()-.5)*0.4,
    vy: (Math.random()-.5)*0.4
  });
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  points.forEach(p=>{
    p.x += p.vx;
    p.y += p.vy;

    if(p.x<0||p.x>canvas.width) p.vx*=-1;
    if(p.y<0||p.y>canvas.height) p.vy*=-1;

    ctx.beginPath();
    ctx.arc(p.x,p.y,2,0,Math.PI*2);
    ctx.fillStyle="#9bb0ff";
    ctx.fill();
  });

  for(let i=0;i<POINTS;i++){
    for(let j=i+1;j<POINTS;j++){
      let dx = points[i].x - points[j].x;
      let dy = points[i].y - points[j].y;
      let dist = Math.sqrt(dx*dx + dy*dy);

      if(dist < 120){
        ctx.strokeStyle = `rgba(155,176,255,${1-dist/120})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(points[i].x,points[i].y);
        ctx.lineTo(points[j].x,points[j].y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animate);
}
animate();

/* ======================
   MODAL DATA
====================== */
const data = {
  about: `
    <h2>Professional Profile</h2>
    <p>
      I am a motivated and detail-oriented professional seeking opportunities
      in a progressive organization where I can contribute my technical skills,
      enhance my expertise, and grow within a challenging environment.
    </p>
  `,
  education: `
    <h2>Education</h2>
    <p><b>Matric</b> — BISE DG Khan (2019)</p>
    <p><b>Intermediate (Pre-Engineering)</b> — BISE DG Khan (2021)</p>
  `,
  skills: `
    <h2>Core Skills</h2>
    <ul>
      <li>Data Analysis & Reporting</li>
      <li>MS Office & Office Automation</li>
      <li>Internet Research</li>
      <li>Professional Communication</li>
      <li>Windows OS Management</li>
    </ul>
  `,
  contact: `
    <h2>Contact Information</h2>
    <p>Email: engr.mmudasir799@gmail.com</p>
    <p>Phone: +92-325-1495070</p>
    <p>Location: Muzaffargarh, Punjab</p>
  `
};

const modal = document.getElementById("modal");
const body = document.getElementById("modal-body");

document.querySelectorAll(".top-buttons button").forEach(btn=>{
  btn.onclick = ()=>{
    body.innerHTML = data[btn.dataset.target];
    modal.style.display="flex";
  };
});

document.querySelector(".close").onclick = ()=>{
  modal.style.display="none";
};

window.onclick = e=>{
  if(e.target===modal) modal.style.display="none";
};
