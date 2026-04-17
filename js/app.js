// ============================================================
// APP.JS — Lógica principal da aplicação
// ============================================================

// ── ESTADO ──────────────────────────────────────────────────
const STATE = {
  dateType: 'specific',
  chosenDate: '',
  chosenFood: null,
  chosenLocation: null,
  chosenRestaurant: null,
};

let restaurants = [];

// ── INICIALIZAÇÃO ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadRestaurants();
  buildFoodGrid();
  buildLocationList();
  bindDateTypeRadios();
  bindNavButtons();
  setTodayDate();
});

function setTodayDate() {
  const d = document.getElementById('chosen-date');
  if (d) {
    const today = new Date().toISOString().split('T')[0];
    d.value = today;
    STATE.chosenDate = today;
  }
}

// ── NAVEGAÇÃO ────────────────────────────────────────────────
function bindNavButtons() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.section;
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.section').forEach(s => {
        s.classList.remove('active');
        s.classList.add('hidden');
      });
      const sec = document.getElementById(`section-${target}`);
      sec.classList.remove('hidden');
      sec.classList.add('active');
      if (target === 'restaurantes') {
        renderRestaurants();
        populateFilterSelects();
      }
    });
  });
}

// ── DATA ─────────────────────────────────────────────────────
function bindDateTypeRadios() {
  document.querySelectorAll('input[name="date-type"]').forEach(radio => {
    radio.addEventListener('change', () => {
      STATE.dateType = radio.value;
      if (radio.value === 'specific') {
        document.getElementById('date-specific-input').classList.remove('hidden');
        document.getElementById('date-weekend-info').classList.add('hidden');
      } else {
        document.getElementById('date-specific-input').classList.add('hidden');
        document.getElementById('date-weekend-info').classList.remove('hidden');
      }
    });
  });
  document.getElementById('chosen-date').addEventListener('change', e => {
    STATE.chosenDate = e.target.value;
  });
}

// ── WIZARD STEPS ─────────────────────────────────────────────
function goToStep(n) {
  // Validações
  if (n === 2) {
    if (STATE.dateType === 'specific' && !STATE.chosenDate) {
      showToast('📅 Escolhe um dia primeiro!'); return;
    }
  }
  if (n === 4) {
    buildResultCard();
  }
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  const next = document.querySelector(`.step[data-step="${n}"]`);
  if (next) next.classList.add('active');
}

// ── FOOD GRID ────────────────────────────────────────────────
function buildFoodGrid() {
  const grid = document.getElementById('food-grid');
  grid.innerHTML = '';
  FOOD_TYPES.forEach(ft => {
    const div = document.createElement('div');
    div.className = 'food-card' + (STATE.chosenFood === ft.id ? ' selected' : '');
    div.dataset.id = ft.id;
    div.innerHTML = `<span class="food-emoji">${ft.emoji}</span><span class="food-label">${ft.label}</span>`;
    div.addEventListener('click', () => selectFood(ft.id));
    grid.appendChild(div);
  });

  // Populate type filter for restaurants
  const sel = document.getElementById('rest-type');
  if (sel) {
    sel.innerHTML = '<option value="">Seleciona...</option>';
    FOOD_TYPES.forEach(ft => {
      const opt = document.createElement('option');
      opt.value = ft.id; opt.textContent = `${ft.emoji} ${ft.label}`;
      sel.appendChild(opt);
    });
  }
}

function selectFood(id) {
  STATE.chosenFood = id;
  document.querySelectorAll('.food-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.id === id);
  });
}

function randomFood() {
  const idx = Math.floor(Math.random() * FOOD_TYPES.length);
  selectFood(FOOD_TYPES[idx].id);
  showToast(`${FOOD_TYPES[idx].emoji} ${FOOD_TYPES[idx].label} escolhido!`);
}

// ── LOCATION LIST ─────────────────────────────────────────────
function getUniqueLocations() {
  const locs = [...new Set(restaurants.map(r => r.location.split(',')[0].trim()))];
  return locs.sort();
}

function buildLocationList(forceLocation) {
  const list = document.getElementById('location-list');
  if (!list) return;
  list.innerHTML = '';
  const locs = getUniqueLocations();

  if (!locs.length) {
    list.innerHTML = '<p style="color:var(--text-muted);font-size:.88rem;padding:10px">Sem restaurantes ainda. Adiciona alguns! 🍴</p>';
    return;
  }

  locs.forEach(loc => {
    const count = restaurants.filter(r => r.location.split(',')[0].trim() === loc).length;
    const div = document.createElement('div');
    div.className = 'location-item' + (STATE.chosenLocation === loc ? ' selected' : '');
    div.innerHTML = `📍 ${loc} <span class="location-count">${count} restaurante${count !== 1 ? 's' : ''}</span>`;
    div.addEventListener('click', () => selectLocation(loc));
    list.appendChild(div);
  });
}

function selectLocation(loc) {
  STATE.chosenLocation = loc;
  document.querySelectorAll('.location-item').forEach(el => {
    el.classList.toggle('selected', el.textContent.includes(loc));
  });
}

function randomLocation() {
  const locs = getUniqueLocations();
  if (!locs.length) { showToast('Adiciona restaurantes primeiro!'); return; }
  const loc = locs[Math.floor(Math.random() * locs.length)];
  selectLocation(loc);
  showToast(`📍 ${loc} escolhido!`);
}

// ── RESULT ───────────────────────────────────────────────────
function buildResultCard() {
  const area = document.getElementById('result-area');
  const filtered = getFilteredForResult();

  if (!filtered.length) {
    area.innerHTML = `<div class="result-empty">
      😕 Não encontrámos restaurantes com esses filtros.<br>
      <small>Tenta mudar o tipo de comida ou localização.</small>
    </div>`;
    STATE.chosenRestaurant = null;
    return;
  }

  // Pick one (random among filtered)
  const rest = filtered[Math.floor(Math.random() * filtered.length)];
  STATE.chosenRestaurant = rest;
  renderResultCard(rest);
}

function getFilteredForResult() {
  let list = [...restaurants];
  if (STATE.chosenFood && STATE.chosenFood !== 'diferente') {
    list = list.filter(r => r.type === STATE.chosenFood);
    if (!list.length) list = [...restaurants]; // fallback
  }
  if (STATE.chosenLocation) {
    const filtered = list.filter(r => r.location.includes(STATE.chosenLocation));
    if (filtered.length) list = filtered;
  }
  return list;
}

function renderResultCard(rest) {
  const area = document.getElementById('result-area');
  const ft = FOOD_TYPES.find(f => f.id === rest.type) || { emoji: '🍽️', label: rest.type };
  const dateStr = formatDateDisplay();
  area.innerHTML = `
    <div class="result-card">
      <div style="font-size:2rem">${ft.emoji}</div>
      <div class="result-restaurant-name">${rest.name}</div>
      <div class="result-meta">
        <span>📍 ${rest.location}</span>
        <span>${ft.emoji} ${ft.label}</span>
        ${dateStr ? `<span>📅 ${dateStr}</span>` : ''}
      </div>
      ${rest.category === 'queremos' ? '<div style="margin-top:10px;font-size:.8rem;color:var(--rose)">🌟 Ainda não foram — vai ser a primeira vez!</div>' : ''}
      ${rest.link ? `<a class="result-link" href="${rest.link}" target="_blank">📍 Ver no Maps</a>` : ''}
    </div>`;
}

function fullRandom() {
  // Random food
  const rFood = FOOD_TYPES[Math.floor(Math.random() * FOOD_TYPES.length)];
  selectFood(rFood.id);
  // Random location
  const locs = getUniqueLocations();
  if (locs.length) selectLocation(locs[Math.floor(Math.random() * locs.length)]);
  // Random restaurant
  buildResultCard();
  showToast('🎲 Tudo sorteado!');
}

function formatDateDisplay() {
  if (STATE.dateType === 'weekend') return 'Fim de semana';
  if (STATE.chosenDate) {
    const d = new Date(STATE.chosenDate + 'T12:00:00');
    return d.toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' });
  }
  return '';
}

// ── CONFIRM ──────────────────────────────────────────────────
function confirmChoice() {
  if (!STATE.chosenRestaurant) { showToast('Escolhe um restaurante!'); return; }
  const rest = STATE.chosenRestaurant;
  const ft = FOOD_TYPES.find(f => f.id === rest.type) || { emoji: '🍽️', label: rest.type };
  const dateStr = formatDateDisplay();

  document.getElementById('modal-content').innerHTML = `
    <strong>${rest.name}</strong>
    <p>${ft.emoji} ${ft.label} · 📍 ${rest.location}</p>
    ${dateStr ? `<p>📅 ${dateStr}</p>` : ''}`;

  const phrase = ROMANTIC_PHRASES[Math.floor(Math.random() * ROMANTIC_PHRASES.length)];
  document.getElementById('modal-phrase').textContent = phrase;

  const overlay = document.getElementById('confirm-modal');
  overlay.classList.remove('hidden');
  launchConfetti();
}

function closeModal() {
  document.getElementById('confirm-modal').classList.add('hidden');
}

// ── CONFETTI ─────────────────────────────────────────────────
function launchConfetti() {
  const container = document.getElementById('modal-confetti');
  container.innerHTML = '';
  const colors = ['#e8636a','#f2a4a8','#f5a623','#5cb85c','#5bc0de','#d4a7f7'];
  for (let i = 0; i < 40; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.cssText = `
      left: ${Math.random()*100}%;
      top: ${Math.random()*40 - 10}%;
      background: ${colors[Math.floor(Math.random()*colors.length)]};
      --tx: ${(Math.random()-0.5)*200}px;
      animation-delay: ${Math.random()*0.8}s;
      width: ${4 + Math.random()*8}px;
      height: ${4 + Math.random()*8}px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};`;
    container.appendChild(el);
  }
}

// ── RESTAURANTS CRUD ─────────────────────────────────────────
function loadRestaurants() {
  try {
    const stored = localStorage.getItem('ondevamos_restaurants');
    restaurants = stored ? JSON.parse(stored) : [...INITIAL_RESTAURANTS];
  } catch {
    restaurants = [...INITIAL_RESTAURANTS];
  }
}

function saveRestaurants() {
  localStorage.setItem('ondevamos_restaurants', JSON.stringify(restaurants));
}

function genId() {
  return 'r' + Date.now() + Math.random().toString(36).slice(2, 6);
}

function openAddModal(editId) {
  const form = document.getElementById('restaurant-form');
  form.reset();
  document.getElementById('edit-id').value = '';
  document.getElementById('add-modal-title').textContent = 'Novo Restaurante 🍽️';

  // populate type select
  const sel = document.getElementById('rest-type');
  sel.innerHTML = '<option value="">Seleciona...</option>';
  FOOD_TYPES.forEach(ft => {
    const opt = document.createElement('option');
    opt.value = ft.id; opt.textContent = `${ft.emoji} ${ft.label}`;
    sel.appendChild(opt);
  });

  if (editId) {
    const rest = restaurants.find(r => r.id === editId);
    if (rest) {
      document.getElementById('add-modal-title').textContent = 'Editar Restaurante ✏️';
      document.getElementById('edit-id').value = rest.id;
      document.getElementById('rest-name').value = rest.name;
      document.getElementById('rest-type').value = rest.type;
      document.getElementById('rest-location').value = rest.location;
      document.getElementById('rest-link').value = rest.link || '';
      document.getElementById('rest-notes').value = rest.notes || '';
      const catRadio = document.querySelector(`input[name="rest-category"][value="${rest.category}"]`);
      if (catRadio) catRadio.checked = true;
    }
  }

  document.getElementById('add-modal').classList.remove('hidden');
}

function closeAddModal() {
  document.getElementById('add-modal').classList.add('hidden');
}

function saveRestaurant(e) {
  e.preventDefault();
  const id = document.getElementById('edit-id').value;
  const catEl = document.querySelector('input[name="rest-category"]:checked');

  const data = {
    id: id || genId(),
    name: document.getElementById('rest-name').value.trim(),
    type: document.getElementById('rest-type').value,
    location: document.getElementById('rest-location').value.trim(),
    link: document.getElementById('rest-link').value.trim(),
    category: catEl ? catEl.value : 'queremos',
    notes: document.getElementById('rest-notes').value.trim(),
  };

  if (id) {
    const idx = restaurants.findIndex(r => r.id === id);
    if (idx !== -1) restaurants[idx] = data;
    showToast('✅ Restaurante atualizado!');
  } else {
    restaurants.push(data);
    showToast('🎉 Restaurante adicionado!');
  }

  saveRestaurants();
  closeAddModal();
  renderRestaurants();
  populateFilterSelects();
  buildLocationList();
}

let pendingDeleteId = null;
function confirmDelete(id) {
  const rest = restaurants.find(r => r.id === id);
  if (!rest) return;
  pendingDeleteId = id;
  document.getElementById('delete-modal-name').textContent = `"${rest.name}" será removido para sempre.`;
  document.getElementById('delete-modal').classList.remove('hidden');
  document.getElementById('confirm-delete-btn').onclick = () => {
    restaurants = restaurants.filter(r => r.id !== pendingDeleteId);
    saveRestaurants();
    renderRestaurants();
    populateFilterSelects();
    buildLocationList();
    closeDeleteModal();
    showToast('🗑️ Restaurante removido.');
  };
}

function closeDeleteModal() {
  document.getElementById('delete-modal').classList.add('hidden');
  pendingDeleteId = null;
}

// ── RENDER RESTAURANTS ────────────────────────────────────────
function renderRestaurants() {
  const grid = document.getElementById('restaurants-grid');
  if (!grid) return;

  const catF  = document.getElementById('filter-category')?.value || '';
  const typeF = document.getElementById('filter-type')?.value || '';
  const locF  = document.getElementById('filter-location')?.value || '';

  let list = restaurants.filter(r => {
    if (catF  && r.category !== catF) return false;
    if (typeF && r.type !== typeF) return false;
    if (locF  && !r.location.includes(locF)) return false;
    return true;
  });

  grid.innerHTML = '';

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state">
      <div class="empty-icon">🍽️</div>
      <p>Ainda não há restaurantes aqui.<br>Adiciona o vosso favorito!</p>
    </div>`;
    return;
  }

  list.forEach(rest => {
    const ft = FOOD_TYPES.find(f => f.id === rest.type) || { emoji: '🍽️', label: rest.type };
    const catLabel = rest.category === 'fomos' ? '✅ Já fomos' : '🌟 Queremos ir';
    const catClass = rest.category === 'fomos' ? 'badge-fomos' : 'badge-queremos';

    const card = document.createElement('div');
    card.className = 'rest-card';
    card.innerHTML = `
      <span class="rest-category-badge ${catClass}">${catLabel}</span>
      <div class="rest-card-name">${rest.name}</div>
      <div class="rest-card-meta">
        <span>${ft.emoji} ${ft.label}</span>
        <span>📍 ${rest.location}</span>
      </div>
      ${rest.notes ? `<div class="rest-card-notes">"${rest.notes}"</div>` : ''}
      <div class="rest-card-actions">
        <button class="btn-card-edit" onclick="openAddModal('${rest.id}')">✏️ Editar</button>
        <button class="btn-card-delete" onclick="confirmDelete('${rest.id}')">🗑️ Apagar</button>
        ${rest.link ? `<button class="btn-card-maps" onclick="window.open('${rest.link}','_blank')">📍 Maps</button>` : ''}
      </div>`;
    grid.appendChild(card);
  });
}

function populateFilterSelects() {
  // Type filter
  const tf = document.getElementById('filter-type');
  if (tf) {
    const current = tf.value;
    tf.innerHTML = '<option value="">Todos</option>';
    const usedTypes = [...new Set(restaurants.map(r => r.type))];
    FOOD_TYPES.filter(f => usedTypes.includes(f.id)).forEach(ft => {
      const opt = document.createElement('option');
      opt.value = ft.id; opt.textContent = `${ft.emoji} ${ft.label}`;
      tf.appendChild(opt);
    });
    tf.value = current;
  }

  // Location filter
  const lf = document.getElementById('filter-location');
  if (lf) {
    const current = lf.value;
    lf.innerHTML = '<option value="">Todas</option>';
    const locs = [...new Set(restaurants.map(r => r.location.split(',')[0].trim()))].sort();
    locs.forEach(loc => {
      const opt = document.createElement('option');
      opt.value = loc; opt.textContent = loc;
      lf.appendChild(opt);
    });
    lf.value = current;
  }
}

function clearFilters() {
  document.getElementById('filter-category').value = '';
  document.getElementById('filter-type').value = '';
  document.getElementById('filter-location').value = '';
  renderRestaurants();
}

// ── EMAIL MODAL ──────────────────────────────────────────────
function openEmailShare() {
  closeModal();
  document.getElementById('email-modal').classList.remove('hidden');
}

function closeEmailModal() {
  document.getElementById('email-modal').classList.add('hidden');
}

// ── TOAST ────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 2800);
}

// Close modals on overlay click
document.addEventListener('click', e => {
  ['confirm-modal','email-modal','add-modal','delete-modal'].forEach(id => {
    const overlay = document.getElementById(id);
    if (overlay && e.target === overlay) {
      overlay.classList.add('hidden');
    }
  });
});
