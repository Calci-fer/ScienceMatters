/* =============================================
   GLOBE — volcano.js
   Interactive volcanology simulator
   ============================================= */
'use strict';

/* ── VOLCANO TYPES ── */
const VOLCANO_TYPES = [
     {
          icon: '🌄', name: 'Shield Volcano', cls: 'amber',
          profile: [{ text: 'Low Danger', cls: 'danger-low' }, { text: 'Broad & Flat', cls: 'shape' }],
          desc: 'Formed by low-viscosity basaltic lava that flows easily and travels great distances. Shield volcanoes have gentle slopes and produce effusive (flowing) eruptions rather than explosive ones. Mauna Loa is the largest on Earth.',
          examples: 'e.g. Mauna Loa (Hawaii), Olympus Mons (Mars)'
     },
     {
          icon: '🏔️', name: 'Stratovolcano (Composite)', cls: 'red',
          profile: [{ text: 'High Danger', cls: 'danger-high' }, { text: 'Steep Cone', cls: 'shape' }],
          desc: 'The classic pointed volcano. Built from alternating layers of lava, ash, and pyroclastic material. High-viscosity magma traps gas, leading to explosive Plinian eruptions. Responsible for the most deadly volcanic disasters.',
          examples: 'e.g. Mount Vesuvius, Mount Fuji, Mount St. Helens'
     },
     {
          icon: '🌁', name: 'Cinder Cone', cls: 'orange',
          profile: [{ text: 'Medium Danger', cls: 'danger-med' }, { text: 'Small & Steep', cls: 'shape' }],
          desc: 'The simplest type — a steep-sided hill of volcanic fragments ejected from a single vent. They rarely exceed 300 metres tall, erupt violently for short periods, then go dormant. Often found on the sides of larger volcanoes.',
          examples: 'e.g. Parícutin (Mexico), Sunset Crater (USA)'
     },
     {
          icon: '🕳️', name: 'Caldera Volcano', cls: 'muted',
          profile: [{ text: 'Extreme Danger', cls: 'danger-high' }, { text: 'Collapsed Basin', cls: 'shape' }],
          desc: 'Formed when a magma chamber empties catastrophically and the overlying land collapses. Calderas can be tens of kilometres wide. Supervolcanoes like Yellowstone are caldera systems with catastrophic eruption potential.',
          examples: 'e.g. Yellowstone, Campi Flegrei (Italy), Toba (Indonesia)'
     }
];

/* ── ERUPTION TYPES ── */
const ERUPTION_TYPES = [
     { v: 1, name: 'Hawaiian', desc: 'Gentle, effusive lava flows. Low viscosity allows gas to escape freely — relatively calm with spectacular lava fountains.', vei: 'VEI: 0–1', tempC: 1200, plumeKm: 1, danger: 'Low' },
     { v: 2, name: 'Strombolian / Vulcanian', desc: 'Moderate explosions bursting through a thick lava plug every few minutes. Ejects incandescent bombs and ash clouds.', vei: 'VEI: 2–3', tempC: 1050, plumeKm: 5, danger: 'Moderate' },
     { v: 3, name: 'Plinian', desc: 'Catastrophic column of gas and ash shoots 2–50 km into the stratosphere. Generates pyroclastic flows reaching 400+ km/h.', vei: 'VEI: 4–8', tempC: 800, plumeKm: 35, danger: 'Extreme' }
];

/* ── ANATOMY ── */
const ANATOMY = [
     { icon: '🔥', name: 'Magma Chamber', desc: 'A large underground reservoir of molten rock beneath the volcano. Pressure builds here until an eruption is triggered.' },
     { icon: '🕳️', name: 'Central Vent', desc: 'The main channel through which magma travels from the chamber to the surface. May be one or many vents.' },
     { icon: '🌋', name: 'Crater', desc: 'The bowl-shaped depression at the summit formed by eruptions. Can hold lava lakes between eruptions.' },
     { icon: '💨', name: 'Fumarole', desc: 'Openings in the volcanic surface where volcanic gases (sulfur dioxide, CO₂, water vapour) escape continuously.' },
     { icon: '🪨', name: 'Pyroclastic Flow', desc: 'A fast-moving avalanche of hot gas, ash and rock fragments. Can reach 700°C and 400 km/h — the deadliest volcanic hazard.' },
     { icon: '🌊', name: 'Lava Flow', desc: 'Streams of molten rock that pour from vents and move downslope. Basaltic flows can travel over 10 km from the vent.' },
     { icon: '📉', name: 'Flanks / Slopes', desc: 'The sides of the volcano, built up from successive lava flows and ash deposits over thousands of years.' },
     { icon: '🌫️', name: 'Ash Plume', desc: 'A column of fine volcanic particles ejected into the atmosphere. Can circle the globe and cool global temperatures.' }
];

/* ── FAMOUS ERUPTIONS ── */
const ERUPTIONS = [
     {
          location: 'Italy', name: 'Mount Vesuvius', year: '79 AD',
          desc: 'The catastrophic eruption that buried Pompeii and Herculaneum under metres of ash and pumice, preserving them for 1,700 years until rediscovery.',
          stats: ['VEI 5', 'Plinian', '~2,000 killed (est.)']
     },
     {
          location: 'Indonesia', name: 'Tambora', year: '1815',
          desc: 'The largest eruption in recorded history. Ejected so much ash it blocked sunlight globally — causing the "Year Without a Summer" in 1816, devastating harvests worldwide.',
          stats: ['VEI 7', '71,000+ killed', '-0.4–0.7°C global cooling']
     },
     {
          location: 'Indonesia', name: 'Krakatoa', year: '1883',
          desc: 'The explosion was heard 4,800 km away in Australia. Generated a tsunami 30 m tall that devastated coastlines. The ash cooled global temperatures for 5 years.',
          stats: ['VEI 6', '36,000+ killed', 'Heard across 1/8th of Earth']
     },
     {
          location: 'USA', name: 'Mount St. Helens', year: '1980',
          desc: 'A massive lateral blast flattened 600 km² of forest instantly. The lateral eruption removed 400 metres of the summit in seconds and remains the deadliest US volcanic event.',
          stats: ['VEI 5', '57 killed', 'Lateral blast 300 km/h']
     },
     {
          location: 'Philippines', name: 'Mount Pinatubo', year: '1991',
          desc: 'The second-largest 20th-century eruption. The eruption column reached 40 km. It ejected enough sulfur dioxide to lower global temperatures by 0.5°C for two years.',
          stats: ['VEI 6', '~800 killed', '0.5°C global cooling']
     },
     {
          location: 'Iceland', name: 'Eyjafjallajökull', year: '2010',
          desc: 'A relatively small eruption with globally disproportionate impact — volcanic ash caused 100,000+ flight cancellations across Europe over 6 days, exposing aviation vulnerability.',
          stats: ['VEI 4', 'No deaths', '107,000 flights cancelled']
     }
];

/* ── TECTONICS ── */
const TECTONICS = [
     {
          icon: '🔽', name: 'Subduction Zones',
          desc: 'Where one tectonic plate dives beneath another, the subducting plate melts and generates rich, gas-charged magma that rises to form explosive stratovolcanoes. The "Ring of Fire" encircling the Pacific is the prime example.',
          examples: '75% of Earth\'s volcanoes — Mount Fuji, Cascade Range, Andes'
     },
     {
          icon: '↔️', name: 'Mid-Ocean Ridges',
          desc: 'Where plates move apart, magma wells up to fill the gap, forming underwater volcanic mountain ranges. This is seafloor spreading — 80% of Earth\'s volcanic output happens here, mostly unseen.',
          examples: 'Mid-Atlantic Ridge, East Pacific Rise'
     },
     {
          icon: '🔥', name: 'Hot Spots',
          desc: 'Fixed plumes of superhot mantle material that punch through the crust regardless of plate boundaries. As the plate moves over a hot spot, a chain of volcanic islands forms — like pearls on a string.',
          examples: 'Hawaiian Islands, Yellowstone, Galápagos'
     },
     {
          icon: '↕️', name: 'Rift Zones',
          desc: 'Where continents are being pulled apart by diverging plates. The East African Rift is slowly splitting Africa, with active volcanoes like Mount Kilimanjaro, Mount Kenya and Nyiragongo along the rift.',
          examples: 'East African Rift, Iceland, Rio Grande Rift'
     }
];

/* ═══════════════════════
   CANVAS SIMULATOR
═══════════════════════ */
const canvas = document.getElementById('volcanoCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

let erupting = false;
let particles = [];
let lavaFlows = [];
let simRAF = null;
let viscosity = 2;
let gasContent = 50;
let eruRate = 3;

function randomBetween(a, b) { return a + Math.random() * (b - a); }

function drawVolcano() {
     if (!ctx) return;
     const W = canvas.width, H = canvas.height;
     ctx.clearRect(0, 0, W, H);

     // Sky gradient
     const sky = ctx.createLinearGradient(0, 0, 0, H);
     sky.addColorStop(0, '#050505');
     sky.addColorStop(0.6, '#0d0500');
     sky.addColorStop(1, '#1a0800');
     ctx.fillStyle = sky;
     ctx.fillRect(0, 0, W, H);

     // Stars
     for (let i = 0; i < 40; i++) {
          const sx = (i * 97) % W, sy = (i * 61) % (H * 0.5);
          ctx.fillStyle = `rgba(255,255,255,${0.3 + (i % 3) * 0.2})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 0.8, 0, Math.PI * 2);
          ctx.fill();
     }

     // Ground / base
     ctx.fillStyle = '#1a0500';
     ctx.fillRect(0, H - 40, W, 40);
     ctx.fillStyle = '#2d0a00';
     ctx.fillRect(0, H - 40, W, 4);

     // Volcano mountain
     const baseY = H - 40;
     const peakX = W / 2, peakY = H * 0.28;
     const baseLeft = 0, baseRight = W;

     const volGrad = ctx.createLinearGradient(baseLeft, baseY, peakX, peakY);
     volGrad.addColorStop(0, '#2d1208');
     volGrad.addColorStop(0.5, '#3d1a0a');
     volGrad.addColorStop(1, '#1a0800');
     ctx.fillStyle = volGrad;
     ctx.beginPath();
     ctx.moveTo(baseLeft, baseY);
     ctx.lineTo(peakX - 60, peakY);
     ctx.lineTo(peakX + 60, peakY);
     ctx.lineTo(baseRight, baseY);
     ctx.closePath();
     ctx.fill();

     // Lava flows
     lavaFlows.forEach(f => {
          const lGrad = ctx.createLinearGradient(peakX, peakY, f.tx, f.ty);
          const alpha = f.life / f.maxLife;
          lGrad.addColorStop(0, `rgba(255,120,0,${alpha})`);
          lGrad.addColorStop(0.5, `rgba(200,40,0,${alpha * 0.8})`);
          lGrad.addColorStop(1, `rgba(80,10,0,${alpha * 0.3})`);
          ctx.strokeStyle = lGrad;
          ctx.lineWidth = 3 + f.width;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(peakX, peakY + 50);
          ctx.bezierCurveTo(peakX + f.cx, f.cy, f.cx2, f.cy2, f.tx, f.ty);
          ctx.stroke();
     });

     // Particles
     particles.forEach(p => {
          const alpha = p.life / p.maxLife;
          ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * alpha + 0.5, 0, Math.PI * 2);
          ctx.fill();
          // glow for bright particles
          if (p.g > 100) {
               const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.5);
               glow.addColorStop(0, `rgba(${p.r},${p.g},0,${alpha * 0.3})`);
               glow.addColorStop(1, 'transparent');
               ctx.fillStyle = glow;
               ctx.beginPath();
               ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
               ctx.fill();
          }
     });

     // Crater rim
     ctx.strokeStyle = '#3d1a0a';
     ctx.lineWidth = 4;
     ctx.beginPath();
     ctx.arc(peakX, peakY + 50, 62, Math.PI, 0);
     ctx.stroke();
}

function spawnParticles() {
     const W = canvas.width, H = canvas.height;
     const peakX = W / 2, peakY = H * 0.28 + 50;
     const count = eruRate * 3 + Math.round(gasContent / 10);
     for (let i = 0; i < count; i++) {
          const isAsh = viscosity > 1 && Math.random() < 0.4;
          const speed = randomBetween(1.5, 2 + gasContent / 20) * (4 - viscosity * 0.5);
          const angle = -Math.PI / 2 + randomBetween(-1, 1) * (0.3 + viscosity * 0.15);
          particles.push({
               x: peakX + randomBetween(-12, 12),
               y: peakY,
               vx: Math.cos(angle) * speed,
               vy: Math.sin(angle) * speed,
               size: isAsh ? randomBetween(2, 5) : randomBetween(4, 9),
               life: 1, maxLife: 1,
               gravity: isAsh ? 0.03 : 0.08 + viscosity * 0.01,
               r: isAsh ? 120 : 255,
               g: isAsh ? 100 : Math.round(randomBetween(50, 150)),
               b: isAsh ? 80 : 0
          });
     }
     // Lava flows for low viscosity
     if (viscosity <= 2 && Math.random() < 0.06) {
          const side = Math.random() < 0.5 ? -1 : 1;
          lavaFlows.push({
               cx: peakX + side * randomBetween(40, 90),
               cy: H * 0.5,
               cx2: randomBetween(40, W - 40),
               cy2: H * 0.75,
               tx: randomBetween(0, W),
               ty: H - 50,
               width: randomBetween(1, 3),
               life: 1, maxLife: 1
          });
     }
}

function updateParticles(dt) {
     const decay = 0.6 * dt;
     particles = particles.filter(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity;
          p.vx *= 0.99;
          p.life -= decay;
          return p.life > 0 && p.y < canvas.height;
     });
     lavaFlows = lavaFlows.filter(f => {
          f.life -= 0.008;
          return f.life > 0;
     });
}

let lastTs = null;
function simLoop(ts) {
     if (!lastTs) lastTs = ts;
     const dt = Math.min((ts - lastTs) / 16, 3);
     lastTs = ts;
     if (erupting) spawnParticles();
     updateParticles(dt);
     drawVolcano();
     simRAF = requestAnimationFrame(simLoop);
}

function startEruption() {
     erupting = true;
     if (!simRAF) simRAF = requestAnimationFrame(simLoop);
}

function resetSim() {
     erupting = false;
     particles = [];
     lavaFlows = [];
     lastTs = null;
     drawVolcano();
}

/* ═══════════════════════
   RENDER FUNCTIONS
═══════════════════════ */
function renderTypes() {
     const grid = document.getElementById('typesGrid');
     if (!grid) return;
     grid.innerHTML = VOLCANO_TYPES.map(t => `
    <div class="type-card ${t.cls}">
      <div class="type-icon">${t.icon}</div>
      <div class="type-name">${t.name}</div>
      <div class="type-profile">${t.profile.map(p => `<span class="type-badge ${p.cls}">${p.text}</span>`).join('')}</div>
      <p class="type-desc">${t.desc}</p>
      <div class="type-examples">${t.examples}</div>
    </div>
  `).join('');
}

function renderAnatomy() {
     const grid = document.getElementById('anatomyGrid');
     if (!grid) return;
     grid.innerHTML = ANATOMY.map(a => `
    <div class="anatomy-card">
      <div class="anatomy-icon">${a.icon}</div>
      <div>
        <div class="anatomy-name">${a.name}</div>
        <p class="anatomy-desc">${a.desc}</p>
      </div>
    </div>
  `).join('');
}

function renderEruptions() {
     const grid = document.getElementById('eruptionsGrid');
     if (!grid) return;
     grid.innerHTML = ERUPTIONS.map(e => `
    <div class="eruption-card">
      <div class="er-location">${e.location}</div>
      <div class="er-name">${e.name}</div>
      <div class="er-year">${e.year}</div>
      <p class="er-desc">${e.desc}</p>
      <div class="er-stats">${e.stats.map(s => `<span class="er-stat-badge">${s}</span>`).join('')}</div>
    </div>
  `).join('');
}

function renderTectonics() {
     const el = document.getElementById('tectonicCards');
     if (!el) return;
     el.innerHTML = TECTONICS.map(t => `
    <div class="tectonic-card">
      <div class="tectonic-icon">${t.icon}</div>
      <div class="tectonic-name">${t.name}</div>
      <p class="tectonic-desc">${t.desc}</p>
      <div class="tectonic-examples">📍 ${t.examples}</div>
    </div>
  `).join('');
}

function updateEruptionDisplay() {
     const et = ERUPTION_TYPES.find(e => e.v === viscosity) || ERUPTION_TYPES[1];
     const names = { 1: 'Low', 2: 'Medium', 3: 'High' };
     document.getElementById('viscosityLabel').textContent = names[viscosity] || 'Medium';
     document.getElementById('gasLabel').textContent = gasContent + '%';
     document.getElementById('rateLabel').textContent = ['Very Low', 'Low', 'Medium', 'High', 'Extreme'][eruRate - 1];
     document.getElementById('etdName').textContent = et.name;
     document.getElementById('etdDesc').textContent = et.desc;
     document.getElementById('etdVei').textContent = et.vei;
     const actualPlume = et.plumeKm + Math.round((gasContent - 50) / 10);
     document.getElementById('statTemp').textContent = et.tempC + '°C';
     document.getElementById('statPlume').textContent = Math.max(1, actualPlume) + ' km';
     document.getElementById('statDanger').textContent = et.danger;
}

function initControls() {
     const viscSlider = document.getElementById('viscositySlider');
     const gasSlider = document.getElementById('gasSlider');
     const rateSlider = document.getElementById('rateSlider');

     viscSlider?.addEventListener('input', () => {
          viscosity = parseInt(viscSlider.value);
          document.querySelectorAll('.preset-btn').forEach((b, i) => b.classList.toggle('active', i + 1 === viscosity));
          updateEruptionDisplay();
     });
     gasSlider?.addEventListener('input', () => {
          gasContent = parseInt(gasSlider.value);
          updateEruptionDisplay();
     });
     rateSlider?.addEventListener('input', () => {
          eruRate = parseInt(rateSlider.value);
          updateEruptionDisplay();
     });
     document.querySelectorAll('.preset-btn').forEach(btn => {
          btn.addEventListener('click', () => {
               viscosity = parseInt(btn.dataset.v);
               viscSlider.value = viscosity;
               document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
               btn.classList.add('active');
               updateEruptionDisplay();
          });
     });
     document.getElementById('btnErupt')?.addEventListener('click', startEruption);
     document.getElementById('btnReset')?.addEventListener('click', resetSim);
}

/* ── Hero particle background ── */
function buildHeroBg() {
     const wrap = document.getElementById('vcHeroBg');
     if (!wrap) return;
     for (let i = 0; i < 20; i++) {
          const d = document.createElement('div');
          const size = Math.random() * 4 + 1;
          d.style.cssText = `
      position:absolute;border-radius:50%;
      left:${Math.random() * 100}%;top:${Math.random() * 100}%;
      width:${size}px;height:${size}px;
      background:rgba(255,80,0,${Math.random() * 0.25 + 0.05});
      animation:eruption-pulse ${(Math.random() * 3 + 2).toFixed(1)}s ${(Math.random() * 5).toFixed(1)}s ease-in-out infinite;
    `;
          wrap.appendChild(d);
     }
}

/* ── PHILIPPINE VOLCANOES ── */
const PH_VOLCANOES = [
     {
          name: 'Mayon', island: 'Luzon', province: 'Albay',
          lat: 13.257, lon: 123.685, type: 'Stratovolcano',
          alertLevel: 2, status: 'active',
          lastEruption: '2023', dangerKm: 6,
          elevation: 2462,
          desc: 'The world\'s most perfect volcanic cone, famous for its near-perfect symmetry. Among the Philippines\' most active volcanoes with over 50 eruptions recorded since 1616.',
          facts: ['Most active in Philippines', '50+ historical eruptions', 'Perfect cone shape']
     },
     {
          name: 'Taal', island: 'Luzon', province: 'Batangas',
          lat: 14.002, lon: 120.993, type: 'Caldera / Stratovolcano',
          alertLevel: 1, status: 'active',
          lastEruption: '2022', dangerKm: 7,
          elevation: 311,
          desc: 'A complex volcanic system — an island volcano inside a lake inside a larger caldera. One of the world\'s smallest active volcanoes and most dangerous due to its proximity to Metro Manila.',
          facts: ['Volcano inside a lake', 'Phreatomagmatic eruptions', '33 km from Manila']
     },
     {
          name: 'Pinatubo', island: 'Luzon', province: 'Zambales / Pampanga / Tarlac',
          lat: 15.143, lon: 120.350, type: 'Stratovolcano',
          alertLevel: 0, status: 'restless',
          lastEruption: '1993', dangerKm: 40,
          elevation: 1486,
          desc: 'Site of the 2nd-largest 20th-century eruption in 1991 (VEI 6), which ejected 10 km³ of magma and lowered global temperatures by 0.5°C. The explosion reshaped the entire landscape.',
          facts: ['VEI 6 eruption in 1991', '0.5°C global cooling', 'Created massive crater lake']
     },
     {
          name: 'Kanlaon', island: 'Negros', province: 'Negros Occidental / Oriental',
          lat: 10.412, lon: 123.132, type: 'Stratovolcano',
          alertLevel: 2, status: 'active',
          lastEruption: '2024', dangerKm: 4,
          elevation: 2435,
          desc: 'The most active volcano in the Visayas region. Eruptions are often phreatic (steam-driven), producing ash clouds and ballistic projectiles. It last erupted in 2024.',
          facts: ['Most active in Visayas', 'Phreatic eruptions frequent', 'Near Bacolod & Dumaguete']
     },
     {
          name: 'Bulusan', island: 'Luzon', province: 'Sorsogon',
          lat: 12.769, lon: 124.056, type: 'Stratovolcano',
          alertLevel: 1, status: 'active',
          lastEruption: '2023', dangerKm: 4,
          elevation: 1565,
          desc: 'Known for frequent phreatic explosions and ash falls. Part of the Bicol Volcanic Arc. Despite its moderate size it is persistently active and monitored closely by PHIVOLCS.',
          facts: ['Frequent phreatic blasts', 'Bicol Volcanic Arc', 'Dense tropical forest flanks']
     },
     {
          name: 'Hibok-Hibok', island: 'Camiguin', province: 'Camiguin',
          lat: 9.204, lon: 124.673, type: 'Stratovolcano',
          alertLevel: 0, status: 'active',
          lastEruption: '1953', dangerKm: 6,
          elevation: 1332,
          desc: 'The catastrophic 1951 eruption killed about 500 people and destroyed several villages. Hot springs and fumaroles remain active today, attracting tourism to the island of Camiguin.',
          facts: ['1951 eruption killed 500', 'Active fumaroles & hot springs', 'Island of Volcanoes']
     },
     {
          name: 'Smith Volcano', island: 'Babuyan Islands', province: 'Cagayan',
          lat: 19.533, lon: 121.917, type: 'Stratovolcano',
          alertLevel: 0, status: 'active',
          lastEruption: '1924', dangerKm: 3,
          elevation: 688,
          desc: 'A remote island volcano in the Babuyan chain, part of the Luzon Volcanic Arc. Difficult to access but monitored by satellite. Notable for historic explosions in the early 20th century.',
          facts: ['Remote island volcano', 'Part of Babuyan chain', 'Last major eruption 1924']
     },
     {
          name: 'Parker', island: 'Mindanao', province: 'South Cotabato',
          lat: 6.107, lon: 124.892, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: '1641', dangerKm: 10,
          elevation: 1824,
          desc: 'Site of a massive eruption in 1641 that caused a "year without summer" effect in the region. The summit hosts a crater lake. Considered potentially active and monitored by PHIVOLCS.',
          facts: ['1641 mega-eruption', 'Summit crater lake', 'Near Lake Maughan']
     },
     {
          name: 'Camiguin de Babuyanes', island: 'Babuyan Islands', province: 'Cagayan',
          lat: 18.835, lon: 121.858, type: 'Stratovolcano',
          alertLevel: 0, status: 'active',
          lastEruption: '1952', dangerKm: 3,
          elevation: 712,
          desc: 'Part of the Babuyan Island chain north of Luzon. A symmetrical cone rising from the Pacific. Eruptions are periodic but the island is sparsely inhabited.',
          facts: ['Babuyan island chain', 'Sparsely inhabited island', 'Symmetrical cone']
     },
     {
          name: 'Apo', island: 'Mindanao', province: 'Davao / Cotabato',
          lat: 6.988, lon: 125.270, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: 'None recorded', dangerKm: 10,
          elevation: 2954,
          desc: 'The highest peak in the Philippines at 2,954 m. Classified as potentially active with fumarolic activity at the summit. A popular trekking destination and sacred to indigenous Bagobo people.',
          facts: ['Highest Philippine peak', 'Active fumaroles', 'Sacred Bagobo mountain']
     },
     {
          name: 'Banahaw', island: 'Luzon', province: 'Quezon / Laguna',
          lat: 14.068, lon: 121.489, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: '1843', dangerKm: 8,
          elevation: 2177,
          desc: 'Considered a holy mountain by many Filipinos. A complex volcano with multiple peaks. Fumarolic activity persists and PHIVOLCS monitors it as potentially active.',
          facts: ['Sacred Filipino mountain', 'Multiple peak complex', 'Fumarolic activity']
     },
     {
          name: 'Iriga', island: 'Luzon', province: 'Camarines Sur',
          lat: 13.457, lon: 123.459, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: 'None recorded', dangerKm: 5,
          elevation: 1196,
          desc: 'A potentially active volcano in the Bicol region. A massive debris avalanche modified its shape in prehistoric times. Monitored by PHIVOLCS as part of the Bicol Volcanic Arc.',
          facts: ['Bicol Volcanic Arc', 'Prehistoric debris avalanche', 'City of Iriga nearby']
     },
     {
          name: 'Isarog', island: 'Luzon', province: 'Camarines Sur',
          lat: 13.657, lon: 123.375, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: 'None recorded', dangerKm: 5,
          elevation: 1966,
          desc: 'A natural park and potentially active volcano in Bicol. Home to rich biodiversity including endemic species. No confirmed historical eruptions but classified as potentially active.',
          facts: ['National Park volcano', 'Rich endemic biodiversity', 'No historical eruptions']
     },
     {
          name: 'Malinao', island: 'Luzon', province: 'Albay',
          lat: 13.425, lon: 123.598, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: 'None recorded', dangerKm: 5,
          elevation: 1548,
          desc: 'A potentially active volcano in Albay province, near the more famous Mayon. Little studied but classified by PHIVOLCS as potentially active with some past hydrothermal activity.',
          facts: ['Near Mayon Volcano', 'Albay province', 'Hydrothermal activity']
     },
     {
          name: 'Kalatungan', island: 'Mindanao', province: 'Bukidnon',
          lat: 7.900, lon: 124.800, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: 'None recorded', dangerKm: 8,
          elevation: 2860,
          desc: 'Second highest peak in Mindanao and one of the ten highest in the Philippines. A potentially active volcano with summit fumaroles. Part of the MIMAROPA protected landscape.',
          facts: ['2nd highest in Mindanao', 'Protected landscape', 'Summit fumaroles']
     },
     {
          name: 'Musuan (Big Daddy)', island: 'Mindanao', province: 'Bukidnon',
          lat: 7.877, lon: 125.071, type: 'Cinder Cone / Maar',
          alertLevel: 0, status: 'potentially active',
          lastEruption: '1866', dangerKm: 4,
          elevation: 646,
          desc: 'A small but prominent scoria cone in Bukidnon. Local name "Big Daddy." Its last confirmed eruption was in 1866. Classified as potentially active with some hydrothermal manifestations.',
          facts: ['Scoria cone type', 'Local name Big Daddy', '1866 last eruption']
     },
     {
          name: 'Didicas', island: 'Babuyan Islands', province: 'Cagayan',
          lat: 19.078, lon: 122.200, type: 'Submarine / Stratovolcano',
          alertLevel: 0, status: 'active',
          lastEruption: '1969', dangerKm: 3,
          elevation: 244,
          desc: 'Emerged as a new island after a 1952 submarine eruption, then re-emerged in 1969. A young volcanic island in the Babuyan chain. Its shallow summit makes it susceptible to ocean erosion.',
          facts: ['Emerged 1952 from sea', 'Submarine eruption origins', 'Youngest Babuyan island']
     },
     {
          name: 'Cabalian', island: 'Leyte', province: 'Southern Leyte',
          lat: 10.285, lon: 125.216, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: 'None recorded', dangerKm: 4,
          elevation: 884,
          desc: 'A potentially active volcano on the southern tip of Leyte island. Hydrothermal activity, fumaroles and boiling springs are present. Monitored by PHIVOLCS.',
          facts: ['Southern Leyte island', 'Boiling springs present', 'Fumarolic activity']
     },
     {
          name: 'Biliran', island: 'Biliran', province: 'Biliran',
          lat: 11.519, lon: 124.525, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: 'None recorded', dangerKm: 5,
          elevation: 1301,
          desc: 'Located on Biliran Island in the Eastern Visayas. Hydrothermal areas are present and a geothermal power plant harnessed the volcanic heat. It remains potentially active.',
          facts: ['Geothermal energy source', 'Eastern Visayas island', 'Hot spring fields']
     },
     {
          name: 'Mahagnao', island: 'Leyte', province: 'Leyte',
          lat: 11.337, lon: 124.887, type: 'Maar / Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: 'None recorded', dangerKm: 4,
          elevation: 895,
          desc: 'A national park and potentially active volcano in Leyte. Notable for its crater lake, hot springs, mud pots, and acid pools. A popular ecotourism destination.',
          facts: ['Crater lake & mud pots', 'National Park status', 'Acid pool geothermal area']
     },
     {
          name: 'Ragang', island: 'Mindanao', province: 'Lanao del Sur / Cotabato',
          lat: 7.680, lon: 124.500, type: 'Stratovolcano',
          alertLevel: 0, status: 'active',
          lastEruption: '1916', dangerKm: 6,
          elevation: 2815,
          desc: 'One of the most active volcanoes in Mindanao. Located in a remote area of Mindanao. Historical eruptions recorded in the 20th century. Persistent fumarolic activity reported.',
          facts: ['Active Mindanao volcano', 'Remote location', 'Persistent fumaroles']
     },
     {
          name: 'Bud Dajo', island: 'Jolo', province: 'Sulu',
          lat: 5.998, lon: 121.064, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: 'None recorded', dangerKm: 3,
          elevation: 500,
          desc: 'A historically significant crater remnant on Jolo Island. Bud Dajo (Baha Dajo) was site of the 1906 Battle of Bud Dajo. The crater\'s rim still shows weak fumarolic activity.',
          facts: ['Historic battle site 1906', 'Jolo island crater', 'Weak fumarolic activity']
     },
     {
          name: 'Matutum', island: 'Mindanao', province: 'South Cotabato',
          lat: 6.377, lon: 125.088, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: 'None recorded', dangerKm: 6,
          elevation: 2286,
          desc: 'A potentially active stratovolcano near General Santos City. Considered sacred by the indigenous T\'boli and Blaan peoples. Rich biodiversity within its forested slopes.',
          facts: ['Sacred T\'boli mountain', 'Near General Santos City', 'Biodiverse rainforest slopes']
     },
     {
          name: 'Leonard Kniaseff', island: 'Mindanao', province: 'Davao del Sur',
          lat: 6.480, lon: 125.500, type: 'Stratovolcano',
          alertLevel: 0, status: 'potentially active',
          lastEruption: 'None recorded', dangerKm: 5,
          elevation: 1825,
          desc: 'A remote, largely unexplored potentially active volcano in Davao del Sur. Named after a Russian geologist. Part of the complex Davao Volcanic Arc in southern Mindanao.',
          facts: ['Named after Russian geologist', 'Largely unexplored', 'Davao Volcanic Arc']
     }
];

/* ── RENDER PHILIPPINE VOLCANOES ── */
function getAlertColor(level) {
     const colors = { 0: '#26de81', 1: '#f59e0b', 2: '#ff5e1a', 3: '#e63946', 4: '#9b2226', 5: '#6a0136' };
     return colors[level] || '#26de81';
}
function getStatusClass(status) {
     if (status === 'active') return 'ph-status-active';
     if (status === 'restless') return 'ph-status-restless';
     return 'ph-status-potential';
}
function getStatusLabel(status) {
     return status.charAt(0).toUpperCase() + status.slice(1);
}

let phFilter = 'all';
let phSearch = '';
let phSortBy = 'alert';

function renderPhilippineVolcanoes() {
     const grid = document.getElementById('phVolcanoGrid');
     if (!grid) return;
     let data = PH_VOLCANOES.filter(v => {
          const matchesFilter = phFilter === 'all' || v.status === phFilter || (phFilter === 'potentially active' && v.status === 'potentially active');
          const matchesSearch = phSearch === '' || v.name.toLowerCase().includes(phSearch) || v.province.toLowerCase().includes(phSearch) || v.island.toLowerCase().includes(phSearch);
          return matchesFilter && matchesSearch;
     });

     if (phSortBy === 'alert') data.sort((a, b) => b.alertLevel - a.alertLevel);
     else if (phSortBy === 'elevation') data.sort((a, b) => b.elevation - a.elevation);
     else if (phSortBy === 'name') data.sort((a, b) => a.name.localeCompare(b.name));

     document.getElementById('phVolcanoCount').textContent = `${data.length} volcano${data.length !== 1 ? 'es' : ''} shown`;

     if (data.length === 0) {
          grid.innerHTML = '<div class="ph-empty">No volcanoes match your search. Try clearing the filters.</div>';
          return;
     }

     grid.innerHTML = data.map(v => {
          const alertColor = getAlertColor(v.alertLevel);
          return `
     <div class="ph-card ${getStatusClass(v.status)}">
       <div class="ph-card-top" style="border-top-color:${alertColor}">
         <div class="ph-header">
           <div>
             <div class="ph-name">${v.name}</div>
             <div class="ph-location">🗺️ ${v.province} · ${v.island} Island</div>
           </div>
           <div class="ph-alert-badge" style="background:${alertColor}22;border-color:${alertColor}55;color:${alertColor}">
             <span class="ph-alert-dot" style="background:${alertColor}"></span>
             Alert ${v.alertLevel}
           </div>
         </div>
         <div class="ph-meta-row">
           <span class="ph-status-badge ${getStatusClass(v.status)}-badge">${getStatusLabel(v.status)}</span>
           <span class="ph-meta-tag">🏔️ ${v.elevation.toLocaleString()} m</span>
           <span class="ph-meta-tag">⚠️ ${v.dangerKm} km radius</span>
           <span class="ph-meta-tag">🔥 ${v.type}</span>
         </div>
       </div>
       <div class="ph-card-body">
         <p class="ph-desc">${v.desc}</p>
         <div class="ph-last-eruption">
           <span class="ph-er-label">Last Eruption</span>
           <span class="ph-er-value">${v.lastEruption}</span>
         </div>
         <div class="ph-facts">
           ${v.facts.map(f => `<span class="ph-fact-tag">• ${f}</span>`).join('')}
         </div>
       </div>
     </div>
     `;
     }).join('');
}

function initPhilippineVolcanoFilters() {
     document.querySelectorAll('.ph-filter-btn').forEach(btn => {
          btn.addEventListener('click', () => {
               document.querySelectorAll('.ph-filter-btn').forEach(b => b.classList.remove('active'));
               btn.classList.add('active');
               phFilter = btn.dataset.filter;
               renderPhilippineVolcanoes();
          });
     });
     document.getElementById('phSearch')?.addEventListener('input', e => {
          phSearch = e.target.value.toLowerCase().trim();
          renderPhilippineVolcanoes();
     });
     document.getElementById('phSort')?.addEventListener('change', e => {
          phSortBy = e.target.value;
          renderPhilippineVolcanoes();
     });
}

/* ── Nav ── */
document.getElementById('hamburger')?.addEventListener('click', () => {
     document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobileMenu() {
     document.getElementById('mobileMenu').classList.remove('open');
}
window.closeMobileMenu = closeMobileMenu;

window.addEventListener('scroll', () => {
     const nav = document.getElementById('vcNav');
     if (nav) nav.style.background = window.scrollY > 40 ? 'rgba(10,5,0,0.97)' : 'rgba(10,5,0,0.90)';
}, { passive: true });

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
     buildHeroBg();
     renderTypes();
     renderAnatomy();
     renderEruptions();
     renderTectonics();
     renderPhilippineVolcanoes();
     initPhilippineVolcanoFilters();
     initControls();
     updateEruptionDisplay();
     drawVolcano();
     // Start the loop idle so volcano is visible
     simRAF = requestAnimationFrame(simLoop);
});
