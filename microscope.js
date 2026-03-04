/* =============================================
   GLOBE — microscope.js
   Interactive cell biology & microscopy
   ============================================= */
'use strict';

/* ── CELL DATA ── */
const CELLS = [
     {
          id: 'neuron', icon: '🧠', label: 'Neuron',
          name: 'Neuron (Nerve Cell)', latin: 'Neurona',
          color: 'rgba(124,106,240,0.15)', border: 'rgba(124,106,240,0.4)',
          desc: 'The fundamental unit of the nervous system. Neurons transmit electrical signals called action potentials across a network that spans your entire body. A single neuron can have thousands of connections to other neurons via synapses.',
          meta: [
               { label: 'Size', val: '4–100 µm body' },
               { label: 'Axon Length', val: 'Up to 1 m' },
               { label: 'Signal Speed', val: '0.5–120 m/s' },
               { label: 'Count in Brain', val: '~86 billion' }
          ],
          tags: ['Nervous System', 'Electrochemical', 'Post-mitotic', 'Excitable']
     },
     {
          id: 'rbc', icon: '🩸', label: 'Red Blood Cell',
          name: 'Erythrocyte', latin: 'Erythrocyta',
          color: 'rgba(230,57,70,0.12)', border: 'rgba(230,57,70,0.35)',
          desc: 'Biconcave disc-shaped cells that carry oxygen from the lungs to every tissue in the body. They contain haemoglobin — the iron-rich protein that binds oxygen. Uniquely, mature red blood cells have no nucleus, maximising their haemoglobin capacity.',
          meta: [
               { label: 'Size', val: '6–8 µm' },
               { label: 'Lifespan', val: '~120 days' },
               { label: 'Count', val: '5 million/µL blood' },
               { label: 'O₂ molecules', val: '~1 billion per cell' }
          ],
          tags: ['Circulatory', 'Anucleate', 'Haemoglobin', 'Biconcave']
     },
     {
          id: 'muscle', icon: '💪', label: 'Muscle Cell',
          name: 'Myocyte (Muscle Fibre)', latin: 'Myocyta',
          color: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.35)',
          desc: 'Highly specialised cells built for contraction. Skeletal muscle fibres are unusually large, multi-nucleated cells containing thousands of contractile units called sarcomeres. The sliding of actin and myosin filaments within sarcomeres generates force.',
          meta: [
               { label: 'Width', val: '10–100 µm' },
               { label: 'Length', val: 'Up to 30 cm' },
               { label: 'Nuclei', val: 'Hundreds (multinucleated)' },
               { label: 'Power', val: '~0.3 W per kg' }
          ],
          tags: ['Skeletal', 'Multinucleated', 'Actin/Myosin', 'Contractile']
     },
     {
          id: 'epithelial', icon: '🧱', label: 'Epithelial Cell',
          name: 'Epithelial Cell', latin: 'Cellula epithelialis',
          color: 'rgba(38,222,129,0.1)', border: 'rgba(38,222,129,0.3)',
          desc: 'The "bricks" of the body — epithelial cells form sheets that line surfaces, cavities and organs. They act as barriers, selective filters, and secretory units. Skin, gut lining, and kidney tubules are all epithelial tissues.',
          meta: [
               { label: 'Size', val: '10–30 µm' },
               { label: 'Turnover', val: 'Days to weeks' },
               { label: 'Arrangement', val: 'Sheets/layers' },
               { label: 'Types', val: 'Squamous, cuboidal, columnar' }
          ],
          tags: ['Barrier', 'Secretory', 'Tight Junctions', 'High Turnover']
     },
     {
          id: 'immune', icon: '🛡️', label: 'White Blood Cell',
          name: 'Leukocyte', latin: 'Leukocyta',
          color: 'rgba(0,212,200,0.1)', border: 'rgba(0,212,200,0.28)',
          desc: 'The soldiers of the immune system. Leukocytes patrol the bloodstream and tissues looking for pathogens, foreign cells, and cellular debris. They include neutrophils, lymphocytes (T and B cells), monocytes, and natural killer cells.',
          meta: [
               { label: 'Size', val: '7–21 µm' },
               { label: 'Lifespan', val: 'Hours to years' },
               { label: 'Count', val: '4,000–11,000/µL blood' },
               { label: 'Types', val: '5 main, many subtypes' }
          ],
          tags: ['Immune', 'Phagocytosis', 'Adaptive', 'Innate']
     },
     {
          id: 'stem', icon: '✨', label: 'Stem Cell',
          name: 'Pluripotent Stem Cell', latin: 'Cellula stirpis pluripotens',
          color: 'rgba(168,85,247,0.1)', border: 'rgba(168,85,247,0.3)',
          desc: 'Unspecialised cells with the remarkable ability to self-renew and differentiate into virtually any cell type. Embryonic stem cells are pluripotent. Induced pluripotent stem cells (iPSCs) can be created from adult cells by reprogramming, holding huge medical promise.',
          meta: [
               { label: 'Size', val: '8–12 µm' },
               { label: 'Division', val: 'Symmetric & asymmetric' },
               { label: 'Potential', val: '200+ cell types' },
               { label: 'Source', val: 'Embryo, bone marrow, iPSC' }
          ],
          tags: ['Pluripotent', 'Self-renewal', 'Differentiation', 'iPSC']
     }
];

/* ── SCALE DATA ── */
const SCALE_ITEMS = [
     { icon: '⚛️', name: 'Atom', size: '0.1 nm', nm: 0.1, desc: 'The fundamental unit of matter. A hydrogen atom is ~0.1 nanometres wide — you could line up 10 million of them across a single millimetre.' },
     { icon: '🧬', name: 'DNA Double Helix', size: '2 nm wide', nm: 2, desc: 'The molecule of life. DNA\'s double helix is 2 nm in diameter. A single human cell contains ~2 metres of DNA tightly coiled into chromosomes.' },
     { icon: '🦠', name: 'Virus', size: '20–300 nm', nm: 100, desc: 'Viruses are the smallest biological entities — 20 to 300 nm, below the resolution of light microscopes. Electron microscopes reveal them in stunning detail.' },
     { icon: '🔵', name: 'Ribosome', size: '~25 nm', nm: 25, desc: 'Molecular machines that translate RNA into protein. Every cell contains thousands of ribosomes — they are the factories of life.' },
     { icon: '🧫', name: 'Bacterium', size: '1–10 µm', nm: 3000, desc: 'Prokaryotic single-celled organisms. The average bacterium is ~2 µm — just visible under a light microscope at maximum magnification.' },
     { icon: '🫧', name: 'Red Blood Cell', size: '~7 µm', nm: 7000, desc: 'Human red blood cells are about 7 µm — the workhorse reference scale in microscopy. About 10 can fit across a single strand of hair.' },
     { icon: '🧠', name: 'Neuron Cell Body', size: '10–100 µm', nm: 40000, desc: 'Neuron cell bodies range from 10 to 100 µm. Their axons, however, can extend up to a metre long — spanning the entire spinal cord.' },
     { icon: '🥚', name: 'Human Egg Cell', size: '~100 µm', nm: 100000, desc: 'The human oocyte at ~100 µm is the largest cell in the human body, and the only one visible to the naked eye (just barely).' },
     { icon: '🔮', name: 'Grain of Sand', size: '~500 µm', nm: 500000, desc: 'At half a millimetre, a grain of fine sand is about 50× the width of a red blood cell and 5 million times larger than a hydrogen atom.' },
     { icon: '🧍', name: 'Human', size: '~1.7 m', nm: 1.7e9, desc: 'At 1.7 metres tall, a human is about 10 billion times larger than a hydrogen atom — a scale that microscopes allow us to bridge completely.' }
];

/* ── MICROSCOPE TYPES ── */
const SCOPE_TYPES = [
     {
          icon: '🔬', color: 'teal',
          name: 'Light Microscope', magnification: 'Up to 1,000×',
          desc: 'The classic microscope uses visible light and lenses. Resolution is limited by the wavelength of light (~200 nm), but they can image living cells in real time with colour and fluorescence.',
          uses: ['Living cells', 'Histology', 'Blood smears', 'Microbiology']
     },
     {
          icon: '⚡', color: 'purple',
          name: 'Electron Microscope (TEM)', magnification: 'Up to 1,000,000×',
          desc: 'Transmission Electron Microscopy fires electrons through ultra-thin samples. Wavelengths of ~0.001 nm enable atomic-level resolution, revealing virus particles, ribosomes and protein complexes.',
          uses: ['Virus structure', 'Organelle detail', 'Materials science', 'Protein complexes']
     },
     {
          icon: '🌐', color: 'green',
          name: 'Scanning Electron (SEM)', magnification: 'Up to 500,000×',
          desc: 'Scans a focused electron beam across the surface of a sample to produce detailed 3D-like images. Ideal for revealing surface topography of cells, insects, and nano-materials.',
          uses: ['Cell surfaces', 'Insect anatomy', 'Nano-materials', 'Forensics']
     },
     {
          icon: '💡', color: 'amber',
          name: 'Confocal Microscope', magnification: 'Up to 2,000×',
          desc: 'Uses laser illumination and spatial pinholes to eliminate out-of-focus light. Enables optical sectioning — capturing sharp 2D slices that can be reconstructed into 3D volumes of living tissue.',
          uses: ['3D cell imaging', 'Fluorescence', 'Live tissue', 'Neuroscience']
     }
];

/* ── ORGANELLES ── */
const ORGANELLES = [
     { icon: '🧩', name: 'Nucleus', desc: 'Control centre of the cell. Houses DNA organised into chromosomes and directs gene expression via mRNA transcription.', analogy: 'The cell\'s headquarters & library' },
     { icon: '⚡', name: 'Mitochondria', desc: 'Produce ATP through oxidative phosphorylation. Have their own DNA — evidence they originated as ancient bacterial endosymbionts.', analogy: 'The cell\'s power plant' },
     { icon: '🏭', name: 'Endoplasmic Reticulum', desc: 'Rough ER (studded with ribosomes) synthesises and folds proteins. Smooth ER produces lipids and detoxifies chemicals.', analogy: 'The factory floor & assembly line' },
     { icon: '📦', name: 'Golgi Apparatus', desc: 'Processes and packages proteins from the ER, adding sugars and labels. Sorts molecules for secretion or organelle delivery.', analogy: 'The post office & packaging centre' },
     { icon: '🗑️', name: 'Lysosome', desc: 'Membrane-bound organelles packed with digestive enzymes. Breaks down waste material, cellular debris and foreign invaders.', analogy: 'The recycling plant & waste disposal' },
     { icon: '🔩', name: 'Ribosome', desc: 'Molecular machines that translate messenger RNA into proteins. Found free in the cytoplasm or attached to rough ER.', analogy: 'The 3D printer making proteins' },
     { icon: '🌐', name: 'Cell Membrane', desc: 'A phospholipid bilayer that controls what enters and exits the cell. Contains protein channels, receptors, and anchors.', analogy: 'The security fence & gateway' },
     { icon: '🏗️', name: 'Cytoskeleton', desc: 'A network of microtubules, actin filaments and intermediate filaments that give the cell its shape and enable movement.', analogy: 'The scaffolding & internal roads' },
     { icon: '💧', name: 'Vacuole', desc: 'Storage organelles for water, nutrients, or waste. Plant cells have one large central vacuole for structural support.', analogy: 'Storage tank & water tower' }
];

/* ── TIMELINE ── */
const TIMELINE = [
     { year: '1665', title: 'First Observation of Cells', by: 'Robert Hooke', desc: 'Using a compound microscope he built himself, Hooke observed cork under magnification and described the honeycomb-like chambers as "cells" — the first use of the term.' },
     { year: '1674', title: 'Discovery of Microbes', by: 'Antonie van Leeuwenhoek', desc: 'Leeuwenhoek ground lenses to extraordinary quality (~270×) and became the first person to observe and describe bacteria & protozoa — he called them "animalcules".' },
     { year: '1838–1839', title: 'Cell Theory', by: 'Schleiden & Schwann', desc: 'Matthias Schleiden and Theodor Schwann proposed the Cell Theory: all living organisms are composed of cells, and the cell is the fundamental unit of life.' },
     { year: '1882', title: 'Staining Bacteria', by: 'Robert Koch', desc: 'Koch and colleagues developed staining techniques to differentiate bacteria. This enabled identification of the tuberculosis bacillus, revolutionising microbiology.' },
     { year: '1931', title: 'Electron Microscope Invented', by: 'Ernst Ruska & Max Knoll', desc: 'The first electron microscope achieved far greater resolution than light microscopes — enabling visualisation of viruses, cellular organelles and molecular structures.' },
     { year: '1953', title: 'DNA Double Helix Imaged', by: 'Franklin, Watson & Crick', desc: 'Rosalind Franklin\'s X-ray crystallography images (Photo 51) provided critical data for Watson & Crick to determine the double helix structure of DNA.' },
     { year: '2014', title: 'Nobel Prize: Super-resolution Microscopy', by: 'Hell, Betzig & Moerner', desc: 'Breaking the diffraction limit of light, super-resolution techniques (STED, PALM/STORM) allow imaging of single molecules inside living cells below 20 nm.' }
];

/* ═══════════════════════
   RENDER FUNCTIONS
═══════════════════════ */

function renderCellExplorer() {
     const tabsEl = document.getElementById('cellTabs');
     const detailEl = document.getElementById('cellDetail');
     if (!tabsEl || !detailEl) return;

     tabsEl.innerHTML = CELLS.map((c, i) => `
    <button class="cell-tab${i === 0 ? ' active' : ''}" data-idx="${i}">
      ${c.icon} ${c.label}
    </button>
  `).join('');

     function showCell(idx) {
          const c = CELLS[idx];
          detailEl.innerHTML = `
      <div class="cell-visual" style="background:${c.color};border:2px solid ${c.border};">${c.icon}</div>
      <div>
        <div class="cell-info-name">${c.name}</div>
        <div class="cell-info-latin">${c.latin}</div>
        <div class="cell-info-desc">${c.desc}</div>
        <div class="cell-meta-grid">
          ${c.meta.map(m => `<div class="cmeta"><div class="cmeta-label">${m.label}</div><div class="cmeta-val">${m.val}</div></div>`).join('')}
        </div>
        <div class="cell-tags">${c.tags.map(t => `<span class="cell-tag">${t}</span>`).join('')}</div>
      </div>
    `;
          document.querySelectorAll('.cell-tab').forEach((btn, i) => btn.classList.toggle('active', i === idx));
     }

     showCell(0);
     tabsEl.addEventListener('click', e => {
          const btn = e.target.closest('.cell-tab');
          if (btn) showCell(parseInt(btn.dataset.idx));
     });
}

function renderScaleExplorer() {
     const slider = document.getElementById('scaleSlider');
     const markersEl = document.getElementById('scaleMarkers');
     const barsEl = document.getElementById('scaleBars');
     if (!slider) return;

     if (markersEl) {
          markersEl.innerHTML = SCALE_ITEMS.map((s, i) => `
      <span class="smarker${i === 0 ? ' active' : ''}" data-idx="${i}">${s.icon} ${s.name}</span>
    `).join('');
          markersEl.addEventListener('click', e => {
               const m = e.target.closest('.smarker');
               if (m) { slider.value = m.dataset.idx; updateScale(parseInt(m.dataset.idx)); }
          });
     }

     if (barsEl) {
          const maxLog = Math.log10(SCALE_ITEMS[SCALE_ITEMS.length - 1].nm);
          const minLog = Math.log10(SCALE_ITEMS[0].nm);
          barsEl.innerHTML = SCALE_ITEMS.map(s => {
               const pct = ((Math.log10(s.nm) - minLog) / (maxLog - minLog)) * 100;
               return `
        <div class="sbar-row">
          <span class="sbar-label">${s.icon} ${s.name}</span>
          <div class="sbar-track"><div class="sbar-fill" style="width:${Math.max(2, pct)}%"></div></div>
          <span class="sbar-size">${s.size}</span>
        </div>
      `;
          }).join('');
     }

     function updateScale(idx) {
          const s = SCALE_ITEMS[idx];
          document.getElementById('scaleIcon').textContent = s.icon;
          document.getElementById('scaleName').textContent = s.name;
          document.getElementById('scaleSize').textContent = s.size;
          document.getElementById('scaleDesc').textContent = s.desc;
          document.querySelectorAll('.smarker').forEach((m, i) => m.classList.toggle('active', i === idx));
     }

     slider.addEventListener('input', () => updateScale(parseInt(slider.value)));
     updateScale(0);
}

function renderScopeTypes() {
     const grid = document.getElementById('typesGrid');
     if (!grid) return;
     grid.innerHTML = SCOPE_TYPES.map(t => `
    <div class="type-card" data-color="${t.color}">
      <div class="type-icon">${t.icon}</div>
      <div class="type-name">${t.name}</div>
      <div class="type-magnification">${t.magnification}</div>
      <p class="type-desc">${t.desc}</p>
      <div class="type-uses">${t.uses.map(u => `<span class="type-use">${u}</span>`).join('')}</div>
    </div>
  `).join('');
}

function renderOrganelles() {
     const grid = document.getElementById('organellesGrid');
     if (!grid) return;
     grid.innerHTML = ORGANELLES.map(o => `
    <div class="org-card">
      <div class="org-icon">${o.icon}</div>
      <div>
        <div class="org-name">${o.name}</div>
        <p class="org-desc">${o.desc}</p>
        <div class="org-analogy">"${o.analogy}"</div>
      </div>
    </div>
  `).join('');
}

function renderTimeline() {
     const tl = document.getElementById('timeline');
     if (!tl) return;
     tl.innerHTML = TIMELINE.map(t => `
    <div class="tl-item">
      <div class="tl-dot"></div>
      <div class="tl-content">
        <div class="tl-year">${t.year}</div>
        <div class="tl-title">${t.title}</div>
        <div class="tl-by">by ${t.by}</div>
        <div class="tl-desc">${t.desc}</div>
      </div>
    </div>
  `).join('');
}

/* ── Hero particle background ── */
function buildHeroBg() {
     const wrap = document.getElementById('mcHeroBg');
     if (!wrap) return;
     for (let i = 0; i < 28; i++) {
          const d = document.createElement('div');
          const size = Math.random() * 5 + 1.5;
          const xp = Math.random() * 100, yp = Math.random() * 100;
          const dur = (Math.random() * 5 + 2).toFixed(1);
          const del = (Math.random() * 8).toFixed(1);
          d.style.cssText = `
      position:absolute;border-radius:50%;
      left:${xp}%;top:${yp}%;
      width:${size}px;height:${size}px;
      background:rgba(0,212,200,${Math.random() * 0.3 + 0.04});
      animation:bounce ${dur}s ${del}s ease-in-out infinite;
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
     const nav = document.getElementById('mcNav');
     if (nav) nav.style.background = window.scrollY > 40 ? 'rgba(3,10,15,0.97)' : 'rgba(3,10,15,0.88)';
}, { passive: true });

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
     buildHeroBg();
     renderCellExplorer();
     renderScaleExplorer();
     renderScopeTypes();
     renderOrganelles();
     renderTimeline();
});
