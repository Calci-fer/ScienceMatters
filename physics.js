/* =============================================
   GLOBE — physics.js
   Interactive Conservation of Mechanical Energy
   ============================================= */
'use strict';

const g_const = 9.81;

/* ── Real-World Examples ── */
const EXAMPLES = [
     {
          icon: '🎢',
          title: 'Roller Coaster',
          desc: 'At the top of the first hill, the coaster has maximum PE. As it descends, PE converts to KE — the coaster speeds up. On the next ascent, KE converts back to PE.',
          flow: ['PE (top)', '→', 'KE (bottom)', '→', 'PE (next hill)']
     },
     {
          icon: '🏹',
          title: 'Bow & Arrow',
          desc: 'Drawing the bowstring stores elastic PE in the bent bow. When released, all that stored energy instantly converts to KE of the arrow — sending it flying at high speed.',
          flow: ['Elastic PE', '→', 'KE (arrow)']
     },
     {
          icon: '🌊',
          title: 'Hydroelectric Dam',
          desc: 'Water at height has gravitational PE. As it falls through turbines, PE converts to KE, which spins generators converting KE into electrical energy.',
          flow: ['Gravitational PE', '→', 'KE (water)', '→', 'Electrical']
     },
     {
          icon: '🎿',
          title: 'Skiing',
          desc: 'A skier at the top of a slope has maximum PE. As they descend (neglecting friction), all PE converts to KE — they accelerate. The mountain is a natural energy converter.',
          flow: ['PE (summit)', '→', 'KE (base)']
     },
     {
          icon: '⛽',
          title: 'Pendulum Clock',
          desc: 'A clock pendulum continuously exchanges KE (at the bottom of swing) with PE (at the top). Its constant period is the basis of mechanical timekeeping.',
          flow: ['KE (bottom)', '↔', 'PE (top)']
     },
     {
          icon: '🚀',
          title: 'Orbital Mechanics',
          desc: 'Satellites at periapsis (closest approach) move fastest (max KE, min PE). At apoapsis (farthest point) they slow down (min KE, max PE). Total energy is conserved.',
          flow: ['KE (periapsis)', '↔', 'PE (apoapsis)']
     },
];

function renderExamples() {
     const grid = document.getElementById('examplesGrid');
     if (!grid) return;
     grid.innerHTML = EXAMPLES.map(ex => `
    <div class="example-card">
      <div class="ex-icon">${ex.icon}</div>
      <h3>${ex.title}</h3>
      <p>${ex.desc}</p>
      <div class="ex-energy-flow">
        ${ex.flow.map((part, i) => {
          if (part === '→' || part === '↔') return `<span class="ex-arrow">${part}</span>`;
          const cls = part.startsWith('PE') ? 'ex-pe' : part.startsWith('KE') ? 'ex-ke' : 'ex-pe';
          return `<span class="ex-flow-badge ${cls}">${part}</span>`;
     }).join('')}
      </div>
    </div>
  `).join('');
}

/* ═══════════════════════════════════
   FREE-FALL SIMULATOR
═══════════════════════════════════ */
const canvas = document.getElementById('simCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

let simMass = 2.0;
let simH0 = 20;
let simG = 9.81;
let simRunning = false;
let simT = 0;
let simRAF = null;
let simLastTime = null;

function simPE(h) { return simMass * simG * h; }
function simKE(h) { return simMass * simG * (simH0 - h); }
function simVel(h) { return Math.sqrt(2 * simG * Math.max(0, simH0 - h)); }

function simDraw(h) {
     if (!ctx) return;
     const W = canvas.width, H = canvas.height;
     ctx.clearRect(0, 0, W, H);

     // Background gradient
     const grad = ctx.createLinearGradient(0, 0, 0, H);
     grad.addColorStop(0, '#050a14');
     grad.addColorStop(1, '#08101e');
     ctx.fillStyle = grad;
     ctx.fillRect(0, 0, W, H);

     // Grid lines
     ctx.strokeStyle = 'rgba(255,255,255,0.04)';
     ctx.lineWidth = 1;
     for (let i = 0; i <= 5; i++) {
          const y = (i / 5) * H;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
     }

     // Ground
     ctx.fillStyle = '#1a3a2a';
     ctx.fillRect(0, H - 30, W, 30);
     ctx.fillStyle = '#2a5a3a';
     ctx.fillRect(0, H - 30, W, 4);

     // Height markers
     ctx.font = '10px Inter, sans-serif';
     ctx.fillStyle = 'rgba(255,255,255,0.3)';
     ctx.textAlign = 'left';
     for (let hh = 0; hh <= simH0; hh += Math.round(simH0 / 4)) {
          const py = H - 30 - (hh / simH0) * (H - 40);
          ctx.fillText(`${hh}m`, 6, py + 4);
          ctx.strokeStyle = 'rgba(255,255,255,0.05)';
          ctx.setLineDash([3, 4]);
          ctx.beginPath(); ctx.moveTo(30, py); ctx.lineTo(W, py); ctx.stroke();
          ctx.setLineDash([]);
     }

     // Energy bar (right side)
     const barX = W - 44, barW = 18;
     const totalE = simPE(simH0);
     const ke = simKE(h);
     const pe = simPE(h);

     // PE portion
     const peH = (pe / totalE) * (H - 50);
     ctx.fillStyle = 'rgba(59,130,246,0.3)';
     ctx.fillRect(barX, H - 30 - peH, barW, peH);
     // KE portion
     const keH = (ke / totalE) * (H - 50);
     ctx.fillStyle = 'rgba(245,158,11,0.4)';
     ctx.fillRect(barX, H - 30 - peH - keH, barW, keH);
     // outline
     ctx.strokeStyle = 'rgba(255,255,255,0.1)';
     ctx.strokeRect(barX, 20, barW, H - 50);
     ctx.fillStyle = 'rgba(255,255,255,0.4)';
     ctx.textAlign = 'center';
     ctx.font = '8px Inter';
     ctx.fillText('E', barX + barW / 2, 16);

     // Ball
     const ballY = H - 30 - (h / simH0) * (H - 40);
     const ballX = W / 2 - 22;
     const ballR = 14;

     // Glow
     const glw = ctx.createRadialGradient(ballX, ballY, 0, ballX, ballY, ballR * 2.5);
     glw.addColorStop(0, 'rgba(124,106,240,0.4)');
     glw.addColorStop(1, 'transparent');
     ctx.fillStyle = glw;
     ctx.beginPath();
     ctx.arc(ballX, ballY, ballR * 2.5, 0, Math.PI * 2);
     ctx.fill();

     // Ball body
     const ballGrad = ctx.createRadialGradient(ballX - 4, ballY - 4, 1, ballX, ballY, ballR);
     ballGrad.addColorStop(0, '#a78bfa');
     ballGrad.addColorStop(1, '#5b21b6');
     ctx.fillStyle = ballGrad;
     ctx.beginPath();
     ctx.arc(ballX, ballY, ballR, 0, Math.PI * 2);
     ctx.fill();

     // Velocity vector
     if (simRunning && h > 0.1) {
          const vel = simVel(h);
          const arrowLen = Math.min(vel * 2, 55);
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(ballX, ballY + ballR);
          ctx.lineTo(ballX, ballY + ballR + arrowLen);
          ctx.stroke();
          // arrowhead
          ctx.beginPath();
          ctx.moveTo(ballX - 5, ballY + ballR + arrowLen - 8);
          ctx.lineTo(ballX, ballY + ballR + arrowLen);
          ctx.lineTo(ballX + 5, ballY + ballR + arrowLen - 8);
          ctx.stroke();
     }

     // Labels
     ctx.fillStyle = 'rgba(245,158,11,0.8)';
     ctx.font = 'bold 10px Outfit, sans-serif';
     ctx.textAlign = 'left';
     ctx.fillText('KE', barX - 26, H - 30 - peH - keH / 2 + 4);
     ctx.fillStyle = 'rgba(59,130,246,0.8)';
     ctx.fillText('PE', barX - 26, H - 30 - peH / 2 + 4);
}

function updateReadout(h) {
     const ke = simKE(h);
     const pe = simPE(h);
     const total = simPE(simH0);
     document.getElementById('keValue').textContent = ke.toFixed(1) + ' J';
     document.getElementById('peValue').textContent = pe.toFixed(1) + ' J';
     document.getElementById('totalValue').textContent = total.toFixed(1) + ' J';
     document.getElementById('keBar').style.width = (total > 0 ? (ke / total) * 100 : 0) + '%';
     document.getElementById('peBar').style.width = (total > 0 ? (pe / total) * 100 : 0) + '%';
     document.getElementById('statHeight').textContent = h.toFixed(1) + ' m';
     document.getElementById('statVelocity').textContent = simVel(h).toFixed(1) + ' m/s';
     document.getElementById('statTime').textContent = simT.toFixed(2) + ' s';
}

function simFrame(ts) {
     if (!simLastTime) simLastTime = ts;
     const dt = Math.min((ts - simLastTime) / 1000, 0.05);
     simLastTime = ts;
     simT += dt;
     const h = Math.max(0, simH0 - 0.5 * simG * simT * simT);
     simDraw(h);
     updateReadout(h);
     if (h > 0.05) {
          simRAF = requestAnimationFrame(simFrame);
     } else {
          simRunning = false;
          simDraw(0);
          updateReadout(0);
          document.getElementById('statHeight').textContent = '0.0 m';
          document.getElementById('statVelocity').textContent = simVel(0.001).toFixed(1) + ' m/s';
     }
}

function startSim() {
     if (simRAF) cancelAnimationFrame(simRAF);
     simT = 0; simLastTime = null; simRunning = true;
     simRAF = requestAnimationFrame(simFrame);
}

function resetSim() {
     if (simRAF) cancelAnimationFrame(simRAF);
     simRunning = false; simT = 0; simLastTime = null;
     simDraw(simH0);
     updateReadout(simH0);
}

function initSimControls() {
     const massSlider = document.getElementById('massSlider');
     const heightSlider = document.getElementById('heightSlider');
     const gravSlider = document.getElementById('gravitySlider');

     massSlider?.addEventListener('input', () => {
          simMass = parseFloat(massSlider.value);
          document.getElementById('massVal').textContent = simMass.toFixed(1);
          if (!simRunning) { simDraw(simH0); updateReadout(simH0); }
     });

     heightSlider?.addEventListener('input', () => {
          simH0 = parseInt(heightSlider.value);
          document.getElementById('heightVal').textContent = simH0;
          if (!simRunning) { simDraw(simH0); updateReadout(simH0); }
     });

     gravSlider?.addEventListener('input', () => {
          simG = parseFloat(gravSlider.value);
          document.getElementById('gravityVal').textContent = simG.toFixed(2);
          if (!simRunning) { simDraw(simH0); updateReadout(simH0); }
     });

     document.querySelectorAll('.gp-btn').forEach(btn => {
          btn.addEventListener('click', () => {
               simG = parseFloat(btn.dataset.g);
               gravSlider.value = simG;
               document.getElementById('gravityVal').textContent = simG.toFixed(2);
               document.querySelectorAll('.gp-btn').forEach(b => b.classList.remove('active'));
               btn.classList.add('active');
               if (!simRunning) { simDraw(simH0); updateReadout(simH0); }
          });
     });

     document.getElementById('btnDrop')?.addEventListener('click', startSim);
     document.getElementById('btnReset')?.addEventListener('click', resetSim);
}

/* ═══════════════════════════════════
   PENDULUM
═══════════════════════════════════ */
const pendCanvas = document.getElementById('pendulumCanvas');
const pendCtx = pendCanvas ? pendCanvas.getContext('2d') : null;

let pendAngle0 = 45 * Math.PI / 180;
let pendLen = 1.5;
let pendMass = 1.0;
let pendRunning = false;
let pendRAF = null;
let pendTheta = pendAngle0;
let pendOmega = 0;
let pendLastTime = null;
const PEND_G = 9.81;

function pendDraw(theta) {
     if (!pendCtx) return;
     const W = pendCanvas.width, H = pendCanvas.height;
     pendCtx.clearRect(0, 0, W, H);
     const bg = pendCtx.createLinearGradient(0, 0, 0, H);
     bg.addColorStop(0, '#050a14'); bg.addColorStop(1, '#08101e');
     pendCtx.fillStyle = bg;
     pendCtx.fillRect(0, 0, W, H);

     const px = W / 2, py = 48;
     const scale = Math.min(W, H - 60) / (pendLen * 2.3 + 0.5);
     const bx = px + Math.sin(theta) * pendLen * scale;
     const by = py + Math.cos(theta) * pendLen * scale;

     // Pivot
     pendCtx.fillStyle = '#aaa';
     pendCtx.beginPath(); pendCtx.arc(px, py, 5, 0, Math.PI * 2); pendCtx.fill();

     // Angle arc
     pendCtx.strokeStyle = 'rgba(124,106,240,0.2)';
     pendCtx.lineWidth = 1;
     pendCtx.setLineDash([3, 4]);
     pendCtx.beginPath(); pendCtx.moveTo(px, py); pendCtx.lineTo(px, py + pendLen * scale); pendCtx.stroke();
     pendCtx.setLineDash([]);

     // String
     const strGrad = pendCtx.createLinearGradient(px, py, bx, by);
     strGrad.addColorStop(0, '#6366f1');
     strGrad.addColorStop(1, '#a78bfa');
     pendCtx.strokeStyle = strGrad;
     pendCtx.lineWidth = 2.5;
     pendCtx.beginPath(); pendCtx.moveTo(px, py); pendCtx.lineTo(bx, by); pendCtx.stroke();

     // Glow
     const gGlw = pendCtx.createRadialGradient(bx, by, 0, bx, by, 30);
     gGlw.addColorStop(0, 'rgba(124,106,240,0.35)'); gGlw.addColorStop(1, 'transparent');
     pendCtx.fillStyle = gGlw;
     pendCtx.beginPath(); pendCtx.arc(bx, by, 30, 0, Math.PI * 2); pendCtx.fill();

     // Bob
     const bobGrad = pendCtx.createRadialGradient(bx - 5, by - 5, 1, bx, by, 16);
     bobGrad.addColorStop(0, '#a78bfa'); bobGrad.addColorStop(1, '#5b21b6');
     pendCtx.fillStyle = bobGrad;
     pendCtx.beginPath(); pendCtx.arc(bx, by, 16, 0, Math.PI * 2); pendCtx.fill();

     // KE / PE display inside canvas
     const h = pendLen * (1 - Math.cos(theta));
     const h0 = pendLen * (1 - Math.cos(pendAngle0));
     const totalE = pendMass * PEND_G * h0;
     const pe = pendMass * PEND_G * h;
     const ke = Math.max(0, totalE - pe);
     const pct = totalE > 0 ? (ke / totalE) * 100 : 0;

     // Update UI bars
     document.getElementById('pendKeBar').style.width = pct + '%';
     document.getElementById('pendPeBar').style.width = (100 - pct) + '%';
     document.getElementById('pendKeVal').textContent = ke.toFixed(2) + ' J';
     document.getElementById('pendPeVal').textContent = pe.toFixed(2) + ' J';
     document.getElementById('pendTotal').textContent = totalE.toFixed(2) + ' J';

     // Velocity label near bob
     const v = Math.sqrt(2 * PEND_G * Math.max(0, h0 - h));
     pendCtx.fillStyle = 'rgba(255,255,255,0.55)';
     pendCtx.font = '11px Outfit, sans-serif';
     pendCtx.textAlign = 'center';
     pendCtx.fillText(`v = ${v.toFixed(1)} m/s`, bx, by + 30);
}

function pendStep(ts) {
     if (!pendLastTime) pendLastTime = ts;
     const dt = Math.min((ts - pendLastTime) / 1000, 0.03);
     pendLastTime = ts;
     // Simple pendulum ODE: dω/dt = -(g/L)sin(θ)
     pendOmega += -(PEND_G / pendLen) * Math.sin(pendTheta) * dt;
     pendTheta += pendOmega * dt;
     pendDraw(pendTheta);
     if (pendRunning) pendRAF = requestAnimationFrame(pendStep);
}

function startPendulum() {
     if (pendRAF) cancelAnimationFrame(pendRAF);
     pendTheta = pendAngle0;
     pendOmega = 0;
     pendLastTime = null;
     pendRunning = true;
     pendRAF = requestAnimationFrame(pendStep);
}

function resetPendulum() {
     if (pendRAF) cancelAnimationFrame(pendRAF);
     pendRunning = false;
     pendTheta = pendAngle0;
     pendOmega = 0;
     document.getElementById('pendKeBar').style.width = '0%';
     document.getElementById('pendPeBar').style.width = '100%';
     pendDraw(pendAngle0);
}

function initPendulumControls() {
     const angleSlider = document.getElementById('pendAngle');
     const lenSlider = document.getElementById('pendLength');
     const massSlider = document.getElementById('pendMassSlider');

     angleSlider?.addEventListener('input', () => {
          pendAngle0 = parseFloat(angleSlider.value) * Math.PI / 180;
          document.getElementById('pendAngleVal').textContent = angleSlider.value;
          if (!pendRunning) { pendTheta = pendAngle0; pendDraw(pendAngle0); }
     });
     lenSlider?.addEventListener('input', () => {
          pendLen = parseFloat(lenSlider.value);
          document.getElementById('pendLengthVal').textContent = pendLen.toFixed(1);
          if (!pendRunning) pendDraw(pendTheta);
     });
     massSlider?.addEventListener('input', () => {
          pendMass = parseFloat(massSlider.value);
          document.getElementById('pendMassVal').textContent = pendMass.toFixed(1);
          if (!pendRunning) pendDraw(pendTheta);
     });

     document.getElementById('pendStart')?.addEventListener('click', startPendulum);
     document.getElementById('pendStop')?.addEventListener('click', resetPendulum);
}

/* ── Hero animated balls ── */
function buildHeroBg() {
     const wrap = document.getElementById('phHeroBg');
     if (!wrap) return;
     for (let i = 0; i < 20; i++) {
          const d = document.createElement('div');
          const size = Math.random() * 6 + 2;
          const xp = Math.random() * 100, yp = Math.random() * 100;
          const dur = (Math.random() * 6 + 3).toFixed(1);
          const del = (Math.random() * 8).toFixed(1);
          d.style.cssText = `
      position:absolute;border-radius:50%;
      left:${xp}%;top:${yp}%;
      width:${size}px;height:${size}px;
      background:rgba(124,106,240,${Math.random() * 0.3 + 0.05});
      animation:twinkle ${dur}s ${del}s ease-in-out infinite;
    `;
          wrap.appendChild(d);
     }
}

/* ── Hamburger ── */
document.getElementById('hamburger')?.addEventListener('click', () => {
     document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobileMenu() {
     document.getElementById('mobileMenu').classList.remove('open');
}
window.closeMobileMenu = closeMobileMenu;

/* ── Navbar scroll ── */
window.addEventListener('scroll', () => {
     const nav = document.getElementById('phNav');
     if (nav) nav.style.background = window.scrollY > 40 ? 'rgba(4,8,15,0.97)' : 'rgba(4,8,15,0.88)';
}, { passive: true });

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
     buildHeroBg();
     renderExamples();
     initSimControls();
     initPendulumControls();
     // Draw initial states
     simDraw(simH0);
     updateReadout(simH0);
     pendDraw(pendAngle0);
});
