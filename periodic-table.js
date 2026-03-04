/* =============================================
   GLOBE — periodic-table.js
   ============================================= */
'use strict';

const PT = PERIODIC_TABLE;

/* ── Category colours → CSS custom props ── */
const CAT_COLORS = {
     'alkali-metal': { bg: 'rgba(255,107,107,0.18)', glow: '#FF6B6B', text: '#ff8f8f' },
     'alkaline-earth': { bg: 'rgba(255,159, 67,0.18)', glow: '#FF9F43', text: '#ffb366' },
     'transition-metal': { bg: 'rgba(247,183, 49,0.15)', glow: '#F7B731', text: '#f9c931' },
     'post-transition': { bg: 'rgba( 38,222,129,0.15)', glow: '#26de81', text: '#3ee898' },
     'metalloid': { bg: 'rgba( 43,203,186,0.15)', glow: '#2bcbba', text: '#3fdfd0' },
     'nonmetal': { bg: 'rgba( 69,170,242,0.18)', glow: '#45aaf2', text: '#6dbff5' },
     'halogen': { bg: 'rgba(165, 94,234,0.18)', glow: '#a55eea', text: '#bf86f5' },
     'noble-gas': { bg: 'rgba(252, 92,101,0.15)', glow: '#fc5c65', text: '#fd8088' },
     'lanthanide': { bg: 'rgba(253,150, 68,0.15)', glow: '#fd9644', text: '#fdb06a' },
     'actinide': { bg: 'rgba(119,140,163,0.18)', glow: '#778ca3', text: '#9ab0c4' },
};

/* ── Periodic table grid layout ──
   Each row is an array of [atomicNumber_or_null, column_override_or_null]
   null = empty cell  */
function buildGridLayout() {
     // Standard 18-column periodic table. We'll map each element to [period, group].
     const pos = {}; // z -> {row, col}

     // Period 1
     pos[1] = { r: 1, c: 1 }; pos[2] = { r: 1, c: 18 };
     // Period 2
     pos[3] = { r: 2, c: 1 }; pos[4] = { r: 2, c: 2 };
     pos[5] = { r: 2, c: 13 }; pos[6] = { r: 2, c: 14 }; pos[7] = { r: 2, c: 15 }; pos[8] = { r: 2, c: 16 }; pos[9] = { r: 2, c: 17 }; pos[10] = { r: 2, c: 18 };
     // Period 3
     pos[11] = { r: 3, c: 1 }; pos[12] = { r: 3, c: 2 };
     pos[13] = { r: 3, c: 13 }; pos[14] = { r: 3, c: 14 }; pos[15] = { r: 3, c: 15 }; pos[16] = { r: 3, c: 16 }; pos[17] = { r: 3, c: 17 }; pos[18] = { r: 3, c: 18 };
     // Period 4
     let c = 1;
     for (let z = 19; z <= 36; z++) { pos[z] = { r: 4, c: c++ }; }
     // Period 5
     c = 1;
     for (let z = 37; z <= 54; z++) { pos[z] = { r: 5, c: c++ }; }
     // Period 6 (with lanthanide placeholder at 57)
     pos[55] = { r: 6, c: 1 }; pos[56] = { r: 6, c: 2 };
     pos[57] = { r: 6, c: 3 }; // La shown in main table
     // Hf-Rn: cols 4-18
     c = 4;
     for (let z = 72; z <= 86; z++) { pos[z] = { r: 6, c: c++ }; }
     // Period 7
     pos[87] = { r: 7, c: 1 }; pos[88] = { r: 7, c: 2 };
     pos[89] = { r: 7, c: 3 }; // Ac shown in main table
     c = 4;
     for (let z = 104; z <= 118; z++) { pos[z] = { r: 7, c: c++ }; }
     // Lanthanides (Ce-Lu): row 9, cols 4-17
     c = 4;
     for (let z = 58; z <= 71; z++) { pos[z] = { r: 9, c: c++ }; }
     // Actinides (Th-Lr): row 10, cols 4-17
     c = 4;
     for (let z = 90; z <= 103; z++) { pos[z] = { r: 10, c: c++ }; }

     return pos;
}

const GRID_POS = buildGridLayout();

/* ── Build legend ── */
function buildLegend() {
     const el = document.getElementById('ptLegend');
     if (!el) return;
     el.innerHTML = Object.entries(PT.categories).map(([key, cat]) => {
          const cc = CAT_COLORS[key] || {};
          return `<div class="legend-item">
      <div class="legend-swatch" style="background:${cc.bg || '#333'};border:1px solid ${cc.glow || '#666'};"></div>
      <span>${cat.label}</span>
    </div>`;
     }).join('');
}

/* ── Build filter chips ── */
let activeFilter = 'all';
function buildFilterChips() {
     const el = document.getElementById('filterChips');
     if (!el) return;
     const allChip = `<button class="filter-chip active" data-cat="all">All (118)</button>`;
     const chips = Object.entries(PT.categories).map(([key, cat]) => {
          const count = PT.elements.filter(e => e.cat === key).length;
          const cc = CAT_COLORS[key] || {};
          return `<button class="filter-chip" data-cat="${key}" style="--chip-color:${cc.glow}">${cat.emoji} ${cat.label} (${count})</button>`;
     }).join('');
     el.innerHTML = allChip + chips;
     el.querySelectorAll('.filter-chip').forEach(btn => {
          btn.addEventListener('click', () => {
               el.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
               btn.classList.add('active');
               if (btn.dataset.cat !== 'all') {
                    btn.style.background = `${CAT_COLORS[btn.dataset.cat]?.bg || 'rgba(255,255,255,0.08)'}`;
                    btn.style.borderColor = CAT_COLORS[btn.dataset.cat]?.glow || '#fff';
                    btn.style.color = CAT_COLORS[btn.dataset.cat]?.text || '#fff';
               } else {
                    btn.style.background = '';
                    btn.style.borderColor = '';
                    btn.style.color = '';
               }
               activeFilter = btn.dataset.cat;
               applyFilterSearch();
          });
     });
}

/* ── Render main periodic grid ── */
function renderPeriodicGrid() {
     const grid = document.getElementById('periodicGrid');
     if (!grid) return;

     // 10 rows × 18 cols
     const cells = {}; // "r-c" -> element
     PT.elements.forEach(el => {
          const p = GRID_POS[el.z];
          if (p) cells[`${p.r}-${p.c}`] = el;
     });

     let html = '';
     for (let r = 1; r <= 10; r++) {
          for (let c = 1; c <= 18; c++) {
               const key = `${r}-${c}`;
               const el = cells[key];

               // Gap row between period 7 and lanthanides
               if (r === 8) {
                    if (c === 1) {
                         // blank gap row
                         for (let gc = 1; gc <= 18; gc++) {
                              html += `<div class="el-spacer" style="height:8px;"></div>`;
                         }
                    }
                    continue; // skip further processing for row 8
               }

               // Series labels
               if (r === 9 && c === 3) {
                    html += `<div class="el-series-label" style="grid-row:9;grid-column:3;font-size:.55rem;color:#fd9644;">57–71<br/>Lanthan.</div>`;
                    continue;
               }
               if (r === 10 && c === 3) {
                    html += `<div class="el-series-label" style="grid-row:10;grid-column:3;font-size:.55rem;color:#778ca3;">89–103<br/>Actinid.</div>`;
                    continue;
               }

               if (el) {
                    const cc = CAT_COLORS[el.cat] || { bg: 'rgba(30,40,55,0.8)', glow: '#555', text: '#aaa' };
                    html += `<div class="el-cell" data-z="${el.z}"
          style="--cell-bg:${cc.bg};--cell-glow:${cc.glow}40;color:${cc.text};grid-row:${r > 8 ? r - 1 : r};grid-column:${c};"
          title="${el.name}">
          <div class="c-z">${el.z}</div>
          <div class="c-sym">${el.sym}</div>
          <div class="c-name">${el.name.length > 9 ? el.name.slice(0, 8) + '…' : el.name}</div>
          <div class="c-mass">${parseFloat(el.mass).toFixed(1)}</div>
        </div>`;
               } else {
                    html += `<div class="el-spacer" style="grid-row:${r > 8 ? r - 1 : r};grid-column:${c};"></div>`;
               }
          }
     }
     grid.innerHTML = html;

     grid.querySelectorAll('.el-cell').forEach(cell => {
          cell.addEventListener('click', () => {
               const z = parseInt(cell.dataset.z);
               const el = PT.elements.find(e => e.z === z);
               if (el) openElementModal(el);
          });
     });
}

/* ── Filter + search logic ── */
let currentSearch = '';

function applyFilterSearch() {
     const q = currentSearch.trim().toLowerCase();
     const cells = document.querySelectorAll('.el-cell');
     let matched = [];

     PT.elements.forEach(el => {
          const matchCat = activeFilter === 'all' || el.cat === activeFilter;
          const matchSearch = !q ||
               el.name.toLowerCase().includes(q) ||
               el.sym.toLowerCase().includes(q) ||
               String(el.z).includes(q) ||
               el.cat.includes(q) ||
               (el.state || '').toLowerCase().includes(q) ||
               (el.discovered || '').toLowerCase().includes(q);
          if (matchCat && matchSearch) matched.push(el);
     });

     // Dim/highlight grid cells
     cells.forEach(cell => {
          const z = parseInt(cell.dataset.z);
          const found = matched.some(e => e.z === z);
          cell.classList.toggle('dimmed', !found);
          cell.classList.toggle('highlighted', found && (q !== '' || activeFilter !== 'all'));
     });

     // Show list view if search is active
     const listSection = document.getElementById('elementsListSection');
     const listGrid = document.getElementById('elementsListGrid');
     const listTitle = document.getElementById('listTitle');

     if (q || activeFilter !== 'all') {
          listSection.style.display = '';
          const catName = activeFilter !== 'all' ? PT.categories[activeFilter]?.label : '';
          listTitle.textContent = q
               ? `Results for "${q}" (${matched.length})`
               : `${catName} — ${matched.length} element${matched.length !== 1 ? 's' : ''}`;
          listGrid.innerHTML = matched.map(el => renderListCard(el)).join('');
          listGrid.querySelectorAll('.el-list-card').forEach(card => {
               card.addEventListener('click', () => {
                    const z = parseInt(card.dataset.z);
                    const el = PT.elements.find(e => e.z === z);
                    if (el) openElementModal(el);
               });
          });
     } else {
          listSection.style.display = 'none';
     }
}

function renderListCard(el) {
     const cc = CAT_COLORS[el.cat] || { bg: '#1a2533', glow: '#555', text: '#aaa' };
     return `<div class="el-list-card" data-z="${el.z}">
    <div class="el-list-sym-box" style="background:${cc.bg};border:1px solid ${cc.glow}40;">
      <span class="lz" style="color:${cc.text}">${el.z}</span>
      <span class="lsym" style="color:${cc.text}">${el.sym}</span>
    </div>
    <div class="el-list-info">
      <div class="el-list-name">${el.name}</div>
      <div class="el-list-cat" style="color:${cc.text}">${PT.categories[el.cat]?.label || el.cat}</div>
      <div class="el-list-mass">Mass: ${el.mass} u &nbsp;|&nbsp; ${el.state}</div>
    </div>
  </div>`;
}

/* ── Search input ── */
function initSearch() {
     const input = document.getElementById('ptSearch');
     const clear = document.getElementById('ptSearchClear');
     if (!input) return;

     let timer;
     input.addEventListener('input', () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
               currentSearch = input.value;
               clear.classList.toggle('visible', currentSearch.length > 0);
               applyFilterSearch();
          }, 200);
     });
     clear.addEventListener('click', () => {
          input.value = '';
          currentSearch = '';
          clear.classList.remove('visible');
          applyFilterSearch();
     });
}

/* ── Element modal ── */
const elModal = document.getElementById('elModal');
const elModalClose = document.getElementById('elModalClose');

function openElementModal(el) {
     const cc = CAT_COLORS[el.cat] || { bg: '#1a2533', glow: '#00d4ff', text: '#6dbff5' };
     const card = document.getElementById('elModalCard');
     card.style.setProperty('--modal-glow', cc.glow + '30');
     card.style.setProperty('--header-bg1', cc.bg);
     card.style.setProperty('--header-bg2', 'rgba(20,30,45,0.5)');

     document.getElementById('elSymbolBox').style.background = cc.bg;
     document.getElementById('elSymbolBox').style.borderColor = cc.glow + '60';
     document.getElementById('elZ').textContent = el.z;
     document.getElementById('elSym').textContent = el.sym;
     document.getElementById('elSym').style.color = cc.text;
     document.getElementById('elMass').textContent = el.mass + ' u';

     const badge = document.getElementById('elCatBadge');
     badge.textContent = PT.categories[el.cat]?.label || el.cat;
     badge.style.background = cc.bg;
     badge.style.color = cc.text;
     badge.style.borderColor = cc.glow + '40';
     badge.style.border = `1px solid ${cc.glow}40`;

     document.getElementById('elName').textContent = el.name;

     document.getElementById('elQuickStats').innerHTML = [
          { icon: '🔢', label: 'Atomic No.', value: el.z },
          { icon: '⚖️', label: 'Atomic Mass', value: el.mass + ' u' },
          { icon: '🌡️', label: 'State @25°C', value: el.state },
          { icon: '📅', label: 'Period', value: el.period },
          { icon: '📐', label: 'Group', value: el.group || '— (f-block)' },
     ].map(q => `<span class="el-qstat">${q.icon} ${q.label}: <strong>${q.value}</strong></span>`).join('');

     document.getElementById('elModalBody').innerHTML = `
    <div class="el-section">
      <div class="el-section-title">📖 Overview</div>
      <div class="el-section-content">${el.desc}</div>
    </div>
    <div class="el-section">
      <div class="el-section-title">🏭 Uses & Applications</div>
      <div class="el-section-content">${el.uses}</div>
    </div>
    <div class="el-section">
      <div class="el-section-title">🔬 Discovery</div>
      <div class="el-section-content">${el.discovered}</div>
    </div>
    <div class="el-section">
      <div class="el-fun-fact">${el.fun}</div>
    </div>
  `;

     elModal.classList.add('open');
     document.body.style.overflow = 'hidden';
}

function closeElementModal() {
     elModal.classList.remove('open');
     document.body.style.overflow = '';
}

elModalClose.addEventListener('click', closeElementModal);
elModal.addEventListener('click', e => { if (e.target === elModal) closeElementModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeElementModal(); });

/* ── Hero particles ── */
function buildParticles() {
     const wrap = document.getElementById('ptParticles');
     if (!wrap) return;
     const syms = ['H', 'He', 'C', 'N', 'O', 'Au', 'Fe', 'Na', 'Ca', 'Si', 'Ag', 'Cu'];
     for (let i = 0; i < 28; i++) {
          const d = document.createElement('div');
          d.className = 'p-dot';
          const size = Math.random() * 28 + 8;
          const sym = syms[Math.floor(Math.random() * syms.length)];
          d.style.cssText = `
      left:${Math.random() * 100}%;top:${Math.random() * 100}%;
      width:${size}px;height:${size}px;
      font-size:${size * 0.5}px;line-height:${size}px;text-align:center;
      color:rgba(0,212,255,${Math.random() * 0.25 + 0.05});
      --dur:${(Math.random() * 4 + 2).toFixed(1)}s;
      --del:${(Math.random() * 5).toFixed(1)}s;
    `;
          d.textContent = sym;
          wrap.appendChild(d);
     }
}

/* ── Hamburger ── */
document.getElementById('hamburger').addEventListener('click', () => {
     document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobileMenu() {
     document.getElementById('mobileMenu').classList.remove('open');
}
window.closeMobileMenu = closeMobileMenu;

/* ── Navbar scroll ── */
window.addEventListener('scroll', () => {
     document.getElementById('ptNav').style.background =
          window.scrollY > 40 ? 'rgba(5,10,15,0.97)' : 'rgba(5,10,15,0.88)';
}, { passive: true });

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
     buildParticles();
     buildLegend();
     buildFilterChips();
     renderPeriodicGrid();
     initSearch();
});
