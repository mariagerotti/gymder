import './style.css';

// SVG Icons Library
const Icons = {
  dumbbell: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/><path d="M6.25 12 12 6.25"/><path d="m11.75 17.75 5.75-5.75"/><path d="m11 13 1.5-1.5"/></svg>`,
  calendar: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  clock: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  user: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  settings: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,
  trash: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  plus: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/></svg>`,
  lock: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  phone: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  logout: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
  barchart: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/></svg>`,
  alertCircle: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`,
  chevronRight: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`
};

// Helper: Format date in Pt-BR (ISO to friendly text)
function getFriendlyDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const weekday = date.toLocaleDateString('pt-BR', { weekday: 'long' });
  const dayMonth = date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
  return `${weekday.charAt(0).toUpperCase() + weekday.slice(1)}, ${dayMonth}`;
}

function getFriendlyWeekdayShort(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '').toUpperCase();
}

function getFriendlyDayNum(dateStr) {
  return dateStr.split('-')[2];
}

function getFriendlyMonthShort(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '').toUpperCase();
}

// Generate an array of dates starting from today up to 14 days
function getUpcomingDates(daysCount = 14) {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < daysCount; i++) {
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + i);
    const yyyy = nextDate.getFullYear();
    const mm = String(nextDate.getMonth() + 1).padStart(2, '0');
    const dd = String(nextDate.getDate()).padStart(2, '0');
    dates.push(`${yyyy}-${mm}-${dd}`);
  }
  return dates;
}

// Global Application State
let state = {
  currentScreen: 'landing', // 'landing' | 'client_portal' | 'trainer_login' | 'trainer_portal'
  clientActiveTab: 'book',  // 'book' | 'my_bookings'
  trainerActiveTab: 'agenda', // 'agenda' | 'availability' | 'stats'
  selectedDate: getUpcomingDates()[0], // Default is today
  clientPhoneFilter: localStorage.getItem('gymder_client_phone') || '',
  passcodeDigits: '',
  
  // Trainer availability settings (0: Sunday, 1: Monday, ... 6: Saturday)
  trainerSettings: {
    1: ['07:00', '08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
    2: ['07:00', '08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
    3: ['07:00', '08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
    4: ['07:00', '08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
    5: ['07:00', '08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
    6: ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00'],
    0: [] // Sunday rest
  },
  
  // Bookings list
  bookings: [],
  // Blocked slots
  blockedSlots: []
};

// Seed Mock Data in Local Storage
function seedData() {
  const savedData = localStorage.getItem('gymder_db');
  if (savedData) {
    try {
      const db = JSON.parse(savedData);
      state.bookings = db.bookings || [];
      state.blockedSlots = db.blockedSlots || [];
      state.trainerSettings = db.trainerSettings || state.trainerSettings;
      return;
    } catch (e) {
      console.error("Error reading database", e);
    }
  }

  // Generate mock data for the first time
  const dates = getUpcomingDates();
  
  // Sample bookings
  state.bookings = [
    {
      id: 'mock-1',
      clientName: 'João Rezende',
      clientPhone: '(48) 99122-3344',
      date: dates[0], // Today
      time: '08:00',
      classType: 'Funcional',
      notes: 'Focar em fortalecimento do joelho pós-lesão.',
      status: 'confirmed'
    },
    {
      id: 'mock-2',
      clientName: 'Maria Eduarda',
      clientPhone: '(48) 99888-7766',
      date: dates[0], // Today
      time: '18:00',
      classType: 'Pilates',
      notes: 'Gestante (20 semanas).',
      status: 'confirmed'
    },
    {
      id: 'mock-3',
      clientName: 'Felipe Amorim',
      clientPhone: '(48) 99555-4433',
      date: dates[1], // Tomorrow
      time: '15:00',
      classType: 'Musculação',
      notes: 'Hipertrofia de membros superiores.',
      status: 'confirmed'
    },
    {
      id: 'mock-4',
      clientName: 'Renata Santos',
      clientPhone: '(48) 99111-2222',
      date: dates[2], // Day 3
      time: '09:00',
      classType: 'Crossfit',
      notes: 'Condicionamento cardiovascular.',
      status: 'confirmed'
    },
    {
      id: 'mock-5',
      clientName: 'Rodrigo Mota',
      clientPhone: '(48) 99666-5544',
      date: dates[2], // Day 3
      time: '17:00',
      classType: 'HIIT',
      notes: 'Perda de peso.',
      status: 'pending'
    },
    {
      id: 'mock-6',
      clientName: 'Juliana Alves',
      clientPhone: '(48) 99333-2211',
      date: dates[3], // Day 4
      time: '10:00',
      classType: 'Funcional',
      notes: 'Melhora de postura.',
      status: 'confirmed'
    }
  ];

  // Sample blocked slots
  state.blockedSlots = [
    { date: dates[0], time: '14:00', reason: 'Consulta Médica' },
    { date: dates[1], time: '09:00', reason: 'Fisioterapia' },
    { date: dates[4], time: '11:00', reason: 'Manutenção de Equipamentos' }
  ];

  saveDB();
}

// Save state to Local Storage
function saveDB() {
  localStorage.setItem('gymder_db', JSON.stringify({
    bookings: state.bookings,
    blockedSlots: state.blockedSlots,
    trainerSettings: state.trainerSettings
  }));
}

// System Toast Notification
function showToast(title, message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = Icons.check;
  if (type === 'error') icon = Icons.alertCircle;
  if (type === 'info') icon = Icons.clock;

  toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close">&times;</button>
  `;

  container.appendChild(toast);

  // Close button functionality
  toast.querySelector('.toast-close').onclick = () => {
    toast.style.animation = 'fadeIn 0.2s reverse forwards';
    setTimeout(() => toast.remove(), 200);
  };

  // Auto remove
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = 'fadeIn 0.2s reverse forwards';
      setTimeout(() => toast.remove(), 200);
    }
  }, 4000);
}

// Router/Screen Manager
function setScreen(screenName) {
  state.currentScreen = screenName;
  renderApp();
}

function setClientTab(tabName) {
  state.clientActiveTab = tabName;
  renderApp();
}

function setTrainerTab(tabName) {
  state.trainerActiveTab = tabName;
  renderApp();
}

// Main Render Function
function renderApp() {
  const app = document.getElementById('app');
  app.innerHTML = ''; // Clear application

  if (state.currentScreen === 'landing') {
    renderLanding(app);
  } else if (state.currentScreen === 'client_portal') {
    renderClientPortal(app);
  } else if (state.currentScreen === 'trainer_login') {
    renderTrainerLogin(app);
  } else if (state.currentScreen === 'trainer_portal') {
    renderTrainerPortal(app);
  }
}

// ----------------- SCREEN 1: LANDING -----------------
function renderLanding(container) {
  container.className = 'animate-fade';
  const html = `
    <div class="landing-container">
      <header class="landing-header">
        <div class="logo-container">
          <svg class="logo-icon" viewBox="0 0 24 24">
            <path d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm6 3c-1.66 0-3 1.34-3 3 0 1.09.58 2.04 1.46 2.57L9 16.5A1.5 1.5 0 0 0 10.5 18h3a1.5 1.5 0 0 0 1.5-1.5l-1.46-4.93c.88-.53 1.46-1.48 1.46-2.57 0-1.66-1.34-3-3-3z"/>
          </svg>
          <span class="logo-text">Gymder</span>
        </div>
        <p class="landing-subtitle">O agendamento de aulas perfeito para você e seu Personal Trainer, sem burocracia ou perda de tempo.</p>
      </header>

      <div class="profile-cards">
        <!-- Client Profile -->
        <div class="glass-card profile-card card-client" id="select-client">
          <div class="profile-icon-wrapper">
            <div class="profile-icon">${Icons.dumbbell}</div>
          </div>
          <h3>Sou Cliente</h3>
          <p>Consulte os horários disponíveis na agenda do seu Personal Trainer, agende seus treinos ou cancele de forma prática.</p>
          <span class="profile-badge">Acessar</span>
        </div>

        <!-- Trainer Profile -->
        <div class="glass-card profile-card card-trainer" id="select-trainer">
          <div class="profile-icon-wrapper">
            <div class="profile-icon">${Icons.user}</div>
          </div>
          <h3>Sou Personal Trainer</h3>
          <p>Organize sua grade horária semanal, gerencie disponibilidades, administre os agendamentos dos alunos e analise estatísticas.</p>
          <span class="profile-badge">Gerenciar</span>
        </div>
      </div>
    </div>
  `;
  container.innerHTML = html;

  // Add click events
  document.getElementById('select-client').onclick = () => setScreen('client_portal');
  document.getElementById('select-trainer').onclick = () => setScreen('trainer_login');
}

// ----------------- SCREEN 2: TRAINER LOGIN -----------------
function renderTrainerLogin(container) {
  container.className = 'animate-fade';
  state.passcodeDigits = '';

  const html = `
    <div class="login-container glass-card">
      <div style="display: flex; justify-content: flex-start; margin-bottom: 12px;">
        <button class="btn btn-secondary btn-icon" id="login-back">${Icons.arrowLeft}</button>
      </div>
      <div class="login-icon-box">
        ${Icons.lock}
      </div>
      <h2>Área Restrita</h2>
      <p style="color: var(--text-sub); margin-top: 8px;">Insira a senha de acesso do Personal Trainer</p>
      
      <div class="passcode-field">
        <div class="passcode-dot" id="dot-0"></div>
        <div class="passcode-dot" id="dot-1"></div>
        <div class="passcode-dot" id="dot-2"></div>
        <div class="passcode-dot" id="dot-3"></div>
      </div>

      <div class="passcode-keyboard">
        <div class="keyboard-key num-key">1</div>
        <div class="keyboard-key num-key">2</div>
        <div class="keyboard-key num-key">3</div>
        <div class="keyboard-key num-key">4</div>
        <div class="keyboard-key num-key">5</div>
        <div class="keyboard-key num-key">6</div>
        <div class="keyboard-key num-key">7</div>
        <div class="keyboard-key num-key">8</div>
        <div class="keyboard-key num-key">9</div>
        <div class="keyboard-key delete-key" style="font-size: 0.9rem;">Limpar</div>
        <div class="keyboard-key num-key">0</div>
        <div class="keyboard-key demo-key" style="font-size: 0.8rem; color: var(--color-secondary);">Dica</div>
      </div>
    </div>
  `;
  container.innerHTML = html;

  document.getElementById('login-back').onclick = () => setScreen('landing');

  const updateDots = () => {
    for (let i = 0; i < 4; i++) {
      const dot = document.getElementById(`dot-${i}`);
      if (i < state.passcodeDigits.length) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    }
  };

  const checkPasscode = () => {
    if (state.passcodeDigits === '1234') {
      showToast('Acesso Autorizado', 'Bem-vindo ao painel do Gymder!', 'success');
      setTimeout(() => setScreen('trainer_portal'), 500);
    } else {
      // Shakes dots indicating error
      showToast('Acesso Negado', 'Senha incorreta. Tente novamente!', 'error');
      const dots = document.querySelectorAll('.passcode-dot');
      dots.forEach(dot => {
        dot.classList.add('error');
      });
      setTimeout(() => {
        dots.forEach(dot => {
          dot.classList.remove('error');
        });
        state.passcodeDigits = '';
        updateDots();
      }, 800);
    }
  };

  // Keyboard clicks
  const numKeys = container.querySelectorAll('.num-key');
  numKeys.forEach(key => {
    key.onclick = () => {
      if (state.passcodeDigits.length < 4) {
        state.passcodeDigits += key.innerText.trim();
        updateDots();
        if (state.passcodeDigits.length === 4) {
          setTimeout(checkPasscode, 150);
        }
      }
    };
  });

  container.querySelector('.delete-key').onclick = () => {
    state.passcodeDigits = '';
    updateDots();
  };

  container.querySelector('.demo-key').onclick = () => {
    showToast('Senha de Acesso', 'A senha padrão para demonstração é: 1234', 'info');
  };
}

// ----------------- SCREEN 3: CLIENT PORTAL -----------------
function renderClientPortal(container) {
  container.className = 'portal-layout animate-fade';

  // Base Portal HTML structure with Tabs
  const headerHtml = `
    <header class="navbar">
      <div class="nav-brand" id="client-nav-brand">
        <span class="nav-logo-text">Gymder</span>
      </div>
      <div class="nav-user">
        <div class="nav-user-info">
          <div class="nav-user-name">Aluno Visitante</div>
          <div class="nav-user-role">Agendamentos</div>
        </div>
        <div class="nav-user-avatar">${Icons.dumbbell}</div>
        <button class="btn btn-secondary btn-icon" id="client-logout" title="Sair do Portal">${Icons.logout}</button>
      </div>
    </header>

    <div class="portal-tabs">
      <div class="portal-tab ${state.clientActiveTab === 'book' ? 'active' : ''}" id="tab-client-book">
        ${Icons.calendar} Agendar Aula
      </div>
      <div class="portal-tab ${state.clientActiveTab === 'my_bookings' ? 'active' : ''}" id="tab-client-my">
        ${Icons.clock} Minhas Aulas
      </div>
    </div>

    <main class="portal-content" id="client-portal-main"></main>
  `;
  container.innerHTML = headerHtml;

  // Header handlers
  document.getElementById('client-nav-brand').onclick = () => setScreen('landing');
  document.getElementById('client-logout').onclick = () => setScreen('landing');

  // Tab switching handlers
  document.getElementById('tab-client-book').onclick = () => setClientTab('book');
  document.getElementById('tab-client-my').onclick = () => setClientTab('my_bookings');

  // Load correct tab panel content
  const tabContentContainer = document.getElementById('client-portal-main');
  if (state.clientActiveTab === 'book') {
    renderClientBookTab(tabContentContainer);
  } else {
    renderClientMyBookingsTab(tabContentContainer);
  }
}

// CLIENT TAB 1: Booking list & Calendar
function renderClientBookTab(container) {
  const dates = getUpcomingDates();
  
  // If selectedDate isn't in upcoming dates, reset to today
  if (!dates.includes(state.selectedDate)) {
    state.selectedDate = dates[0];
  }

  // Get active date parameters
  const dateFriendly = getFriendlyDate(state.selectedDate);

  let html = `
    <div class="section-title-bar">
      <div>
        <h2 class="section-title">${Icons.calendar} Escolha o Dia e Horário</h2>
        <p class="section-desc">Consulte a disponibilidade do Personal e reserve sua aula.</p>
      </div>
    </div>

    <!-- 1. DATE SELECTOR (Consultar Horário) -->
    <div class="date-selector-container">
      <div class="date-scroll-wrapper">
  `;

  // Draw 10 days scrollbar
  dates.slice(0, 10).forEach(d => {
    const isActive = state.selectedDate === d;
    html += `
      <div class="date-card ${isActive ? 'active' : ''}" data-date="${d}">
        <span class="date-card-weekday">${getFriendlyWeekdayShort(d)}</span>
        <span class="date-card-day">${getFriendlyDayNum(d)}</span>
        <span class="date-card-month">${getFriendlyMonthShort(d)}</span>
      </div>
    `;
  });

  html += `
      </div>
      <!-- Date Picker for custom dates -->
      <div class="date-picker-btn" title="Outra data">
        <div style="font-size: 0.75rem; font-weight: 700; margin-bottom: 2px;">MAIS</div>
        ${Icons.calendar}
        <input type="date" id="client-custom-date" min="${dates[0]}" max="${dates[dates.length - 1]}" value="${state.selectedDate}">
      </div>
    </div>

    <div class="glass-card animate-scale" style="margin-bottom: 20px;">
      <h3 style="margin-bottom: 20px; font-size: 1.2rem; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; display: flex; align-items: center; justify-content: space-between;">
        <span>Disponibilidade para ${dateFriendly}</span>
        <span style="font-size: 0.8rem; font-weight: normal; color: var(--text-muted);">Clique num horário livre para agendar</span>
      </h3>
  `;

  // Draw time slots grouped by period
  const dateObj = new Date(state.selectedDate + 'T00:00:00');
  const dayOfWeek = dateObj.getDay();
  const availableHours = state.trainerSettings[dayOfWeek] || [];

  if (availableHours.length === 0) {
    html += `
      <div style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
        ${Icons.alertCircle}
        <p style="margin-top: 10px; font-weight: 600;">O Personal Trainer não trabalha aos domingos.</p>
        <p style="font-size: 0.85rem; margin-top: 4px;">Por favor, selecione outro dia da semana.</p>
      </div>
    </div>`;
    container.innerHTML = html;
    setupBookTabEvents(container);
    return;
  }

  // Periods filter
  const periods = [
    { name: 'Manhã (07:00 - 11:59)', key: 'morning', hours: availableHours.filter(h => h < '12:00'), icon: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.93 17.07 12 13.14"/><path d="M19 12a7 7 0 0 0-14 0"/><path d="M2 12h2"/><path d="M20 20H4"/></svg>` },
    { name: 'Tarde (12:00 - 17:59)', key: 'afternoon', hours: availableHours.filter(h => h >= '12:00' && h < '18:00'), icon: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>` },
    { name: 'Noite (18:00 - 22:00)', key: 'evening', hours: availableHours.filter(h => h >= '18:00'), icon: `<svg xmlns="http://www.w3.org/2000/svg" class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>` }
  ];

  periods.forEach(p => {
    if (p.hours.length > 0) {
      html += `
        <div class="slots-time-section">
          <div class="time-section-heading">${p.icon} ${p.name}</div>
          <div class="slots-grid">
      `;

      p.hours.forEach(time => {
        // Check slot status
        const isBooked = state.bookings.some(b => b.date === state.selectedDate && b.time === time && b.status !== 'cancelled');
        const isBlocked = state.blockedSlots.some(s => s.date === state.selectedDate && s.time === time);
        
        let status = 'free';
        if (isBooked) status = 'booked';
        else if (isBlocked) status = 'blocked';

        html += `
          <div class="slot-card ${status}" data-time="${time}" data-status="${status}">
            ${time}
          </div>
        `;
      });

      html += `
          </div>
        </div>
      `;
    }
  });

  html += `
    </div>
    
    <!-- Modal para Realizar Agendamento -->
    <div class="modal-overlay" id="booking-modal">
      <div class="modal-container glass-card">
        <div class="modal-header">
          <h2 style="display: flex; align-items: center; gap: 8px;">${Icons.dumbbell} Agendar Aula</h2>
          <button class="modal-close" id="close-booking-modal" style="font-size: 1.8rem;">&times;</button>
        </div>
        <div class="modal-body" id="booking-modal-body">
          <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); padding: 12px; border-radius: 12px; margin-bottom: 20px; display: flex; gap: 16px;">
            <div>
              <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Data Selecionada</div>
              <div style="font-weight: 700;" id="modal-date-text">Quarta, 24 de Junho</div>
            </div>
            <div style="border-left: 1px solid var(--border-color); padding-left: 16px;">
              <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Horário</div>
              <div style="font-weight: 700; color: var(--color-primary);" id="modal-time-text">08:00</div>
            </div>
          </div>

          <form id="booking-form">
            <div class="form-group">
              <label class="form-label" for="client-name">Seu Nome Completo *</label>
              <input type="text" class="form-control" id="client-name" required placeholder="Ex: Roberto Carlos">
            </div>
            
            <div class="form-group">
              <label class="form-label" for="client-phone">Seu Telefone / WhatsApp *</label>
              <input type="tel" class="form-control" id="client-phone" required placeholder="Ex: (48) 99999-9999">
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block; margin-top: 4px;">Usado para consultar e cancelar seus agendamentos futuramente.</span>
            </div>

            <div class="form-group">
              <label class="form-label" for="class-type">Modalidade do Treino *</label>
              <select class="form-control" id="class-type" required>
                <option value="Musculação">Musculação</option>
                <option value="Funcional" selected>Treino Funcional</option>
                <option value="Crossfit">Crossfit</option>
                <option value="Pilates">Pilates</option>
                <option value="HIIT">HIIT (Cardio Alta Intensidade)</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="client-notes">Observações ou Metas do Dia (Opcional)</label>
              <textarea class="form-control" id="client-notes" rows="2" placeholder="Ex: Focar em pernas ou avisar sobre dores físicas..."></textarea>
            </div>
            
            <div style="margin-top: 24px; display: flex; gap: 12px; justify-content: flex-end;">
              <button type="button" class="btn btn-secondary" id="cancel-booking-form">Cancelar</button>
              <button type="submit" class="btn btn-primary">Confirmar Agendamento</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = html;
  setupBookTabEvents(container);
}

// SETUP EVENTS FOR BOOKING TAB
function setupBookTabEvents(container) {
  // Date selection cards
  const dateCards = container.querySelectorAll('.date-card');
  dateCards.forEach(card => {
    card.onclick = () => {
      state.selectedDate = card.getAttribute('data-date');
      renderClientBookTab(container);
    };
  });

  // Date picker input
  const datePicker = container.querySelector('#client-custom-date');
  if (datePicker) {
    datePicker.onchange = (e) => {
      state.selectedDate = e.target.value;
      renderClientBookTab(container);
    };
  }

  // Time slots click
  const slotCards = container.querySelectorAll('.slot-card.free');
  const modal = document.getElementById('booking-modal');
  let selectedTime = '';

  slotCards.forEach(slot => {
    slot.onclick = () => {
      selectedTime = slot.getAttribute('data-time');
      document.getElementById('modal-date-text').innerText = getFriendlyDate(state.selectedDate);
      document.getElementById('modal-time-text').innerText = selectedTime;
      
      // Auto-fill phone if client booked before
      const savedPhone = localStorage.getItem('gymder_client_phone') || '';
      const savedName = localStorage.getItem('gymder_client_name') || '';
      if (savedPhone) document.getElementById('client-phone').value = savedPhone;
      if (savedName) document.getElementById('client-name').value = savedName;

      modal.classList.add('open');
    };
  });

  // Modal actions
  const closeModal = () => modal.classList.remove('open');
  document.getElementById('close-booking-modal').onclick = closeModal;
  document.getElementById('cancel-booking-form').onclick = closeModal;

  // Close modal when clicking background
  modal.onclick = (e) => {
    if (e.target === modal) closeModal();
  };

  // Submit Booking Form (Realizar Agendamento)
  const form = document.getElementById('booking-form');
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();
      
      const name = document.getElementById('client-name').value.trim();
      const phone = document.getElementById('client-phone').value.trim();
      const classType = document.getElementById('class-type').value;
      const notes = document.getElementById('client-notes').value.trim();

      if (!name || !phone) {
        showToast('Erro de validação', 'Nome e telefone são obrigatórios.', 'error');
        return;
      }

      // Save client details for future autocomplete
      localStorage.setItem('gymder_client_phone', phone);
      localStorage.setItem('gymder_client_name', name);
      state.clientPhoneFilter = phone; // Autofill filter in My Bookings

      // Save booking in state
      const newBooking = {
        id: 'booking-' + Date.now(),
        clientName: name,
        clientPhone: phone,
        date: state.selectedDate,
        time: selectedTime,
        classType: classType,
        notes: notes,
        status: 'confirmed' // default is confirmed in client self-service
      };

      state.bookings.push(newBooking);
      saveDB();

      // Modal body show success animation
      const modalBody = document.getElementById('booking-modal-body');
      modalBody.innerHTML = `
        <div class="success-animation">
          <div class="checkmark-circle">
            <svg viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="4">
              <path stroke-linecap="round" stroke-linejoin="round" d="m14 27 8 8 16-16" />
            </svg>
          </div>
          <h3 style="margin-bottom: 8px;">Agendamento Realizado!</h3>
          <p style="color: var(--text-sub); font-size: 0.9rem;">Sua aula de <strong>${classType}</strong> está reservada para o dia <strong>${getFriendlyDate(state.selectedDate)} às ${selectedTime}</strong>.</p>
          <p style="color: var(--text-muted); font-size: 0.8rem; margin-top: 14px;">Você já pode visualizar ou cancelar esta aula na aba "Minhas Aulas".</p>
        </div>
      `;

      showToast('Sucesso!', 'Seu treino foi agendado com sucesso!', 'success');

      // Refresh view and close modal after delay
      setTimeout(() => {
        closeModal();
        renderClientBookTab(container);
      }, 2500);
    };
  }
}

// CLIENT TAB 2: My Bookings & Cancel agendamento
function renderClientMyBookingsTab(container) {
  let html = `
    <div class="section-title-bar">
      <div>
        <h2 class="section-title">${Icons.clock} Gerenciar Minhas Aulas</h2>
        <p class="section-desc">Consulte seus horários marcados ou solicite o cancelamento de uma aula.</p>
      </div>
    </div>

    <div class="glass-card" style="margin-bottom: 30px; max-width: 500px;">
      <div class="form-group" style="margin-bottom: 0;">
        <label class="form-label" for="search-phone">Informe seu Telefone cadastrado:</label>
        <div style="display: flex; gap: 10px;">
          <input type="tel" class="form-control" id="search-phone" value="${state.clientPhoneFilter}" placeholder="Ex: (48) 99999-9999">
          <button class="btn btn-primary" id="btn-search-phone">Buscar</button>
        </div>
      </div>
    </div>

    <div id="my-bookings-results"></div>
  `;

  container.innerHTML = html;

  const resultsDiv = document.getElementById('my-bookings-results');

  const displayBookings = () => {
    const phoneInput = document.getElementById('search-phone').value.trim();
    if (!phoneInput) {
      resultsDiv.innerHTML = `
        <div style="text-align: center; padding: 40px; border: 1px dashed var(--border-color); border-radius: 16px; color: var(--text-muted);">
          ${Icons.phone}
          <p style="margin-top: 12px; font-weight: 600;">Digite seu telefone no campo acima para buscar suas aulas.</p>
        </div>
      `;
      return;
    }

    // Save phone query to state/local
    state.clientPhoneFilter = phoneInput;
    localStorage.setItem('gymder_client_phone', phoneInput);

    // Filter bookings matching telephone
    const normalizedQuery = phoneInput.replace(/\D/g, '');
    const clientBookings = state.bookings.filter(b => {
      const normalizedPhone = b.clientPhone.replace(/\D/g, '');
      return normalizedPhone.includes(normalizedQuery) || b.clientPhone.includes(phoneInput);
    }).sort((a, b) => {
      // Sort: date asc, time asc
      return (a.date + ' ' + a.time).localeCompare(b.date + ' ' + b.time);
    });

    if (clientBookings.length === 0) {
      resultsDiv.innerHTML = `
        <div class="glass-card" style="text-align: center; padding: 40px; color: var(--text-sub);">
          ${Icons.alertCircle}
          <p style="margin-top: 12px; font-weight: 600; font-size: 1.1rem;">Nenhum agendamento ativo encontrado.</p>
          <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 4px;">Certifique-se de usar o mesmo telefone informado na hora do agendamento.</p>
        </div>
      `;
      return;
    }

    let listHtml = `<div class="bookings-list">`;
    clientBookings.forEach(booking => {
      const isPast = new Date(booking.date + 'T' + booking.time) < new Date();
      let statusClass = booking.status;
      if (isPast && booking.status === 'confirmed') statusClass = 'completed';

      let statusLabel = 'Confirmado';
      if (booking.status === 'pending') statusLabel = 'Aguardando Confirmação';
      else if (booking.status === 'cancelled') statusLabel = 'Cancelado';
      else if (isPast || booking.status === 'completed') statusLabel = 'Realizado';

      listHtml += `
        <div class="glass-card booking-item-card ${booking.status === 'cancelled' ? 'cancelled' : ''} ${statusClass === 'completed' ? 'completed' : ''} animate-scale">
          <div>
            <div class="booking-item-header">
              <div class="booking-item-datetime">
                <span class="booking-item-date">${getFriendlyDate(booking.date)}</span>
                <span class="booking-item-time">${booking.time}</span>
              </div>
              <span class="booking-item-status status-${statusClass}">${statusLabel}</span>
            </div>

            <div class="booking-item-details">
              <div class="booking-detail-row">
                ${Icons.dumbbell}
                <span class="booking-detail-label">Treino:</span>
                <span class="booking-detail-val" style="color: var(--color-primary); font-weight: 700;">${booking.classType}</span>
              </div>
              <div class="booking-detail-row">
                ${Icons.user}
                <span class="booking-detail-label">Aluno:</span>
                <span class="booking-detail-val">${booking.clientName}</span>
              </div>
              ${booking.notes ? `
                <div class="booking-detail-row" style="align-items: flex-start;">
                  <svg xmlns="http://www.w3.org/2000/svg" class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
                  <span class="booking-detail-label">Obs:</span>
                  <span class="booking-detail-val" style="font-size: 0.85rem; font-style: italic; color: var(--text-sub);">${booking.notes}</span>
                </div>
              ` : ''}
            </div>
          </div>

          ${(booking.status === 'confirmed' || booking.status === 'pending') && !isPast ? `
            <div class="booking-item-actions">
              <button class="btn btn-danger btn-cancel-booking" data-id="${booking.id}">
                ${Icons.trash} Cancelar Agendamento
              </button>
            </div>
          ` : ''}
        </div>
      `;
    });
    listHtml += `</div>`;
    resultsDiv.innerHTML = listHtml;

    // Hook up individual booking cancel actions
    const cancelBtns = resultsDiv.querySelectorAll('.btn-cancel-booking');
    cancelBtns.forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        openCancelConfirmationModal(id, displayBookings);
      };
    });
  };

  // Button clicks search
  document.getElementById('btn-search-phone').onclick = displayBookings;
  document.getElementById('search-phone').onkeypress = (e) => {
    if (e.key === 'Enter') displayBookings();
  };

  // Auto trigger search if we already have filtered phone saved
  if (state.clientPhoneFilter) {
    displayBookings();
  } else {
    resultsDiv.innerHTML = `
      <div style="text-align: center; padding: 40px; border: 1px dashed var(--border-color); border-radius: 16px; color: var(--text-muted);">
        ${Icons.phone}
        <p style="margin-top: 12px; font-weight: 600;">Digite seu telefone no campo acima para buscar suas aulas.</p>
      </div>
    `;
  }
}

// CLIENT USE CASE: Cancelar Agendamento
function openCancelConfirmationModal(bookingId, onCancelSuccess) {
  // Find booking
  const booking = state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  // Modal template
  const modalDiv = document.createElement('div');
  modalDiv.className = 'modal-overlay open';
  modalDiv.id = 'cancel-confirm-modal';
  modalDiv.innerHTML = `
    <div class="modal-container glass-card animate-scale" style="max-width: 420px;">
      <div class="modal-header">
        <h3 style="display: flex; align-items: center; gap: 8px; color: var(--color-danger);">${Icons.alertCircle} Cancelar Aula?</h3>
        <button class="modal-close" id="close-cancel-modal" style="font-size: 1.8rem;">&times;</button>
      </div>
      <div class="modal-body">
        <p style="line-height: 1.6; margin-bottom: 12px;">Tem certeza que deseja cancelar o agendamento de <strong>${booking.classType}</strong> marcado para o dia:</p>
        <div style="background: rgba(231, 76, 60, 0.05); border: 1px solid rgba(231, 76, 60, 0.2); padding: 12px; border-radius: 12px; text-align: center; font-weight: 700; margin-bottom: 12px;">
          ${getFriendlyDate(booking.date)} às ${booking.time}
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted);">Esta ação não pode ser desfeita. O horário ficará imediatamente livre para que outros clientes possam agendar.</p>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" id="btn-cancel-abort">Manter Aula</button>
        <button class="btn btn-danger" id="btn-cancel-confirm">Sim, Cancelar Aula</button>
      </div>
    </div>
  `;
  document.body.appendChild(modalDiv);

  const closeModal = () => {
    modalDiv.classList.remove('open');
    setTimeout(() => modalDiv.remove(), 300);
  };

  document.getElementById('close-cancel-modal').onclick = closeModal;
  document.getElementById('btn-cancel-abort').onclick = closeModal;
  modalDiv.onclick = (e) => {
    if (e.target === modalDiv) closeModal();
  };

  document.getElementById('btn-cancel-confirm').onclick = () => {
    // Cancel the booking in storage
    booking.status = 'cancelled';
    saveDB();
    showToast('Aula Cancelada', 'O agendamento foi cancelado e o horário liberado.', 'success');
    closeModal();
    onCancelSuccess(); // Reload parent screen search listings
  };
}

// ----------------- SCREEN 4: TRAINER PORTAL -----------------
function renderTrainerPortal(container) {
  container.className = 'portal-layout animate-fade';

  const html = `
    <header class="navbar">
      <div class="nav-brand" id="trainer-nav-brand">
        <span class="nav-logo-text" style="background: linear-gradient(135deg, var(--color-secondary), var(--color-accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Gymder Pro</span>
      </div>
      <div class="nav-user">
        <div class="nav-user-info">
          <div class="nav-user-name">Personal Trainer</div>
          <div class="nav-user-role">Administrador</div>
        </div>
        <div class="nav-user-avatar trainer">${Icons.user}</div>
        <button class="btn btn-secondary btn-icon" id="trainer-logout" title="Sair do Painel">${Icons.logout}</button>
      </div>
    </header>

    <div class="portal-tabs trainer-tabs">
      <div class="portal-tab ${state.trainerActiveTab === 'agenda' ? 'active' : ''}" id="tab-trainer-agenda">
        ${Icons.calendar} Agenda Diária
      </div>
      <div class="portal-tab ${state.trainerActiveTab === 'availability' ? 'active' : ''}" id="tab-trainer-avail">
        ${Icons.settings} Gerenciar Disponibilidade
      </div>
      <div class="portal-tab ${state.trainerActiveTab === 'stats' ? 'active' : ''}" id="tab-trainer-stats">
        ${Icons.barchart} Estatísticas
      </div>
    </div>

    <main class="portal-content" id="trainer-portal-main"></main>
  `;
  container.innerHTML = html;

  document.getElementById('trainer-nav-brand').onclick = () => setScreen('landing');
  document.getElementById('trainer-logout').onclick = () => setScreen('landing');

  document.getElementById('tab-trainer-agenda').onclick = () => setTrainerTab('agenda');
  document.getElementById('tab-trainer-avail').onclick = () => setTrainerTab('availability');
  document.getElementById('tab-trainer-stats').onclick = () => setTrainerTab('stats');

  const contentDiv = document.getElementById('trainer-portal-main');
  if (state.trainerActiveTab === 'agenda') {
    renderTrainerAgendaTab(contentDiv);
  } else if (state.trainerActiveTab === 'availability') {
    renderTrainerAvailTab(contentDiv);
  } else {
    renderTrainerStatsTab(contentDiv);
  }
}

// TRAINER TAB 1: Visualizar agenda & Administrar agendamento
function renderTrainerAgendaTab(container) {
  const dates = getUpcomingDates();
  
  // Quick check that selectedDate is defined
  if (!state.selectedDate) state.selectedDate = dates[0];
  
  const dateFriendly = getFriendlyDate(state.selectedDate);
  const dateObj = new Date(state.selectedDate + 'T00:00:00');
  const dayOfWeek = dateObj.getDay();
  
  // Available slots configured for this day of week
  const standardHours = state.trainerSettings[dayOfWeek] || [];

  // Get active bookings and blocked slots for this date
  const dayBookings = state.bookings.filter(b => b.date === state.selectedDate && b.status !== 'cancelled');
  const dayBlocked = state.blockedSlots.filter(s => s.date === state.selectedDate);

  // Generate complete chronological timeline (all standard slots + any custom scheduled bookings)
  const timelineHours = Array.from(new Set([
    ...standardHours, 
    ...dayBookings.map(b => b.time),
    ...dayBlocked.map(b => b.time)
  ])).sort();

  // HTML stats widgets
  let html = `
    <!-- Top Stats Ribbon -->
    <div class="dashboard-grid">
      <div class="glass-card stat-card">
        <div class="stat-icon-box">${Icons.calendar}</div>
        <div>
          <div class="stat-label">Aulas Hoje</div>
          <div class="stat-value">${state.bookings.filter(b => b.date === dates[0] && b.status === 'confirmed').length}</div>
        </div>
      </div>
      <div class="glass-card stat-card">
        <div class="stat-icon-box">${Icons.clock}</div>
        <div>
          <div class="stat-label">Total Agendado (Geral)</div>
          <div class="stat-value">${state.bookings.filter(b => b.status === 'confirmed').length}</div>
        </div>
      </div>
      <div class="glass-card stat-card">
        <div class="stat-icon-box">${Icons.alertCircle}</div>
        <div>
          <div class="stat-label">Pendentes</div>
          <div class="stat-value">${state.bookings.filter(b => b.status === 'pending').length}</div>
        </div>
      </div>
      <div class="glass-card stat-card">
        <div class="stat-icon-box">${Icons.dumbbell}</div>
        <div>
          <div class="stat-label">Bloqueios Ativos</div>
          <div class="stat-value">${state.blockedSlots.length}</div>
        </div>
      </div>
    </div>

    <!-- Agenda View Controls -->
    <div class="agenda-controls-bar">
      <div>
        <h2 style="font-size: 1.5rem; display: flex; align-items: center; gap: 8px;">
          ${Icons.calendar} Agenda do Dia: <span style="color: var(--color-secondary); font-weight: 800;">${dateFriendly}</span>
        </h2>
        <p class="section-desc">Monitore, confirme, altere ou cancele as sessões marcadas pelos alunos.</p>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <input type="date" class="form-control" id="trainer-agenda-datepicker" value="${state.selectedDate}" style="width: auto;">
        <button class="btn btn-primary" id="btn-manual-booking">
          ${Icons.plus} Novo Agendamento
        </button>
      </div>
    </div>

    <div class="glass-card animate-scale">
  `;

  if (timelineHours.length === 0) {
    html += `
      <div style="text-align: center; padding: 50px 20px; color: var(--text-muted);">
        ${Icons.alertCircle}
        <p style="margin-top: 10px; font-weight: 600;">Sem horários configurados para este dia.</p>
        <p style="font-size: 0.85rem; margin-top: 4px;">Clique em "Gerenciar Disponibilidade" para cadastrar horários para este dia da semana.</p>
      </div>
    `;
  } else {
    html += `<div class="agenda-timeline">`;
    
    timelineHours.forEach(time => {
      const booking = dayBookings.find(b => b.time === time);
      const isBlocked = dayBlocked.find(s => s.time === time);

      html += `
        <div class="agenda-row">
          <div class="agenda-time-label">${Icons.clock} ${time}</div>
      `;

      if (booking) {
        // Booked slot UI
        let statusBadge = '';
        if (booking.status === 'pending') {
          statusBadge = `<span class="booking-item-status status-pending">Pendente</span>`;
        } else {
          statusBadge = `<span class="booking-item-status status-confirmed">Confirmado</span>`;
        }

        html += `
          <div class="agenda-slot-content booked-slot animate-scale">
            <div class="agenda-slot-info">
              <span class="agenda-slot-type-badge">${booking.classType}</span>
              <div class="agenda-slot-client">
                <span class="agenda-slot-client-name">${booking.clientName}</span>
                <span class="agenda-slot-client-phone">${Icons.phone} ${booking.clientPhone}</span>
                ${booking.notes ? `<span style="font-size: 0.8rem; color: var(--text-sub); margin-top: 4px; font-style: italic;">Obs: "${booking.notes}"</span>` : ''}
              </div>
            </div>
            
            <div class="agenda-slot-actions">
              ${booking.status === 'pending' ? `
                <button class="btn btn-secondary btn-confirm-booking" data-id="${booking.id}" style="padding: 6px 12px; font-size: 0.8rem; color: var(--color-success); border-color: rgba(46,204,113,0.3);">
                  ${Icons.check} Confirmar
                </button>
              ` : ''}
              <button class="btn btn-secondary btn-edit-booking" data-id="${booking.id}" style="padding: 6px 12px; font-size: 0.8rem;">
                Remarcar
              </button>
              <button class="btn btn-danger btn-cancel-booking-trainer" data-id="${booking.id}" style="padding: 6px 12px; font-size: 0.8rem;">
                Cancelar
              </button>
            </div>
          </div>
        `;
      } else if (isBlocked) {
        // Blocked slot UI
        html += `
          <div class="agenda-slot-content blocked-slot">
            <div class="agenda-slot-info">
              <span style="font-weight: 700; color: var(--color-danger); text-transform: uppercase; font-size: 0.8rem; display: flex; align-items: center; gap: 6px;">
                ${Icons.lock} Bloqueado
              </span>
              <span style="color: var(--text-sub); font-size: 0.9rem;">Razão: ${isBlocked.reason || 'Bloqueio Manual'}</span>
            </div>
            <div class="agenda-slot-actions">
              <button class="btn btn-secondary btn-unblock-slot" data-time="${time}" style="padding: 6px 12px; font-size: 0.8rem; color: var(--color-secondary); border-color: rgba(0,243,255,0.2);">
                Desbloquear
              </button>
            </div>
          </div>
        `;
      } else {
        // Empty free slot UI
        html += `
          <div class="agenda-slot-content empty btn-add-manual-here" data-time="${time}">
            <div style="font-size: 0.9rem; font-style: italic;">Horário Livre - Clique para agendar ou bloquear</div>
            <button class="btn btn-secondary btn-block-slot-here" data-time="${time}" style="padding: 6px 12px; font-size: 0.8rem; margin-left: auto;">
              ${Icons.lock} Bloquear
            </button>
          </div>
        `;
      }

      html += `</div>`; // Close row
    });

    html += `</div>`; // Close timeline
  }

  html += `
    </div>

    <!-- Modal Novo Agendamento (Manual) / Remarcar -->
    <div class="modal-overlay" id="trainer-action-modal">
      <div class="modal-container glass-card">
        <div class="modal-header">
          <h2 id="trainer-modal-title">Novo Agendamento</h2>
          <button class="modal-close" id="close-trainer-modal" style="font-size: 1.8rem;">&times;</button>
        </div>
        <div class="modal-body">
          <form id="trainer-action-form">
            <input type="hidden" id="edit-booking-id" value="">
            
            <div class="form-group">
              <label class="form-label" for="manual-date">Data</label>
              <input type="date" class="form-control" id="manual-date" required value="${state.selectedDate}">
            </div>

            <div class="form-group">
              <label class="form-label" for="manual-time">Horário</label>
              <input type="text" class="form-control" id="manual-time" required placeholder="Ex: 08:00">
            </div>

            <div class="form-group">
              <label class="form-label" for="manual-name">Nome do Aluno</label>
              <input type="text" class="form-control" id="manual-name" required placeholder="Ex: Lucas Silva">
            </div>

            <div class="form-group">
              <label class="form-label" for="manual-phone">Telefone de Contato</label>
              <input type="tel" class="form-control" id="manual-phone" required placeholder="Ex: (48) 99999-9999">
            </div>

            <div class="form-group">
              <label class="form-label" for="manual-type">Modalidade</label>
              <select class="form-control" id="manual-type" required>
                <option value="Musculação">Musculação</option>
                <option value="Funcional">Funcional</option>
                <option value="Crossfit">Crossfit</option>
                <option value="Pilates">Pilates</option>
                <option value="HIIT">HIIT</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="manual-notes">Observações do Treinador</label>
              <textarea class="form-control" id="manual-notes" rows="2" placeholder="Observações, restrições médicas, objetivos..."></textarea>
            </div>

            <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 24px;">
              <button type="button" class="btn btn-secondary" id="btn-close-trainer-form">Cancelar</button>
              <button type="submit" class="btn btn-primary" style="background-color: var(--color-secondary); color: #000; box-shadow: 0 4px 14px rgba(0, 243, 255, 0.3);" id="trainer-form-submit-btn">Salvar</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Modal Bloqueio Horário -->
    <div class="modal-overlay" id="block-reason-modal">
      <div class="modal-container glass-card" style="max-width: 400px;">
        <div class="modal-header">
          <h3>${Icons.lock} Bloquear Horário</h3>
          <button class="modal-close" id="close-block-modal" style="font-size: 1.8rem;">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label" for="block-reason-input">Motivo do Bloqueio</label>
            <input type="text" class="form-control" id="block-reason-input" placeholder="Ex: Compromisso pessoal, recesso..." value="Compromisso Pessoal">
          </div>
          <div style="display: flex; gap: 12px; justify-content: flex-end;">
            <button class="btn btn-secondary" id="btn-close-block-form">Cancelar</button>
            <button class="btn btn-danger" id="btn-confirm-block-here">Confirmar Bloqueio</button>
          </div>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = html;

  // Set up date selector change
  const datepicker = document.getElementById('trainer-agenda-datepicker');
  datepicker.onchange = (e) => {
    state.selectedDate = e.target.value;
    renderTrainerAgendaTab(container);
  };

  // Set up modal elements
  const actionModal = document.getElementById('trainer-action-modal');
  const closeActionModal = () => actionModal.classList.remove('open');
  document.getElementById('close-trainer-modal').onclick = closeActionModal;
  document.getElementById('btn-close-trainer-form').onclick = closeActionModal;

  // Opening ADD modal manually
  document.getElementById('btn-manual-booking').onclick = () => {
    document.getElementById('trainer-modal-title').innerText = 'Novo Agendamento';
    document.getElementById('edit-booking-id').value = '';
    document.getElementById('manual-date').value = state.selectedDate;
    document.getElementById('manual-time').value = '';
    document.getElementById('manual-name').value = '';
    document.getElementById('manual-phone').value = '';
    document.getElementById('manual-notes').value = '';
    actionModal.classList.add('open');
  };

  // Opening ADD modal by clicking free slot
  const freeSlots = container.querySelectorAll('.agenda-slot-content.empty');
  freeSlots.forEach(slot => {
    slot.onclick = (e) => {
      // Prevent triggering if clicked the block button
      if (e.target.closest('.btn-block-slot-here')) return;

      const time = slot.getAttribute('data-time');
      document.getElementById('trainer-modal-title').innerText = 'Novo Agendamento';
      document.getElementById('edit-booking-id').value = '';
      document.getElementById('manual-date').value = state.selectedDate;
      document.getElementById('manual-time').value = time;
      document.getElementById('manual-name').value = '';
      document.getElementById('manual-phone').value = '';
      document.getElementById('manual-notes').value = '';
      actionModal.classList.add('open');
    };
  });

  // CONFIRM BOOKING Action (Pending -> Confirmed)
  const confirmBtns = container.querySelectorAll('.btn-confirm-booking');
  confirmBtns.forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-id');
      const b = state.bookings.find(x => x.id === id);
      if (b) {
        b.status = 'confirmed';
        saveDB();
        showToast('Sucesso', `Agendamento de ${b.clientName} confirmado!`, 'success');
        renderTrainerAgendaTab(container);
      }
    };
  });

  // EDIT BOOKING Action (Reschedule)
  const editBtns = container.querySelectorAll('.btn-edit-booking');
  editBtns.forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-id');
      const b = state.bookings.find(x => x.id === id);
      if (b) {
        document.getElementById('trainer-modal-title').innerText = 'Remarcar / Editar Aula';
        document.getElementById('edit-booking-id').value = b.id;
        document.getElementById('manual-date').value = b.date;
        document.getElementById('manual-time').value = b.time;
        document.getElementById('manual-name').value = b.clientName;
        document.getElementById('manual-phone').value = b.clientPhone;
        document.getElementById('manual-type').value = b.classType;
        document.getElementById('manual-notes').value = b.notes || '';
        actionModal.classList.add('open');
      }
    };
  });

  // CANCEL BOOKING Action (Trainer removes/cancels client booking)
  const cancelBtns = container.querySelectorAll('.btn-cancel-booking-trainer');
  cancelBtns.forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-id');
      const b = state.bookings.find(x => x.id === id);
      if (b) {
        if (confirm(`Deseja realmente cancelar a aula de ${b.clientName}?`)) {
          b.status = 'cancelled';
          saveDB();
          showToast('Aula Cancelada', `O agendamento de ${b.clientName} foi cancelado.`, 'success');
          renderTrainerAgendaTab(container);
        }
      }
    };
  });

  // BLOCK SLOT Action
  const blockModal = document.getElementById('block-reason-modal');
  const closeBlockModal = () => blockModal.classList.remove('open');
  document.getElementById('close-block-modal').onclick = closeBlockModal;
  document.getElementById('btn-close-block-form').onclick = closeBlockModal;
  
  let timeToBlock = '';
  const blockBtns = container.querySelectorAll('.btn-block-slot-here');
  blockBtns.forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation(); // Avoid triggering open add modal
      timeToBlock = btn.getAttribute('data-time');
      blockModal.classList.add('open');
    };
  });

  document.getElementById('btn-confirm-block-here').onclick = () => {
    const reason = document.getElementById('block-reason-input').value.trim() || 'Bloqueio Manual';
    
    // Add block
    state.blockedSlots.push({
      date: state.selectedDate,
      time: timeToBlock,
      reason: reason
    });
    saveDB();
    showToast('Horário Bloqueado', `O horário das ${timeToBlock} foi bloqueado.`, 'info');
    closeBlockModal();
    renderTrainerAgendaTab(container);
  };

  // UNBLOCK SLOT Action
  const unblockBtns = container.querySelectorAll('.btn-unblock-slot');
  unblockBtns.forEach(btn => {
    btn.onclick = () => {
      const time = btn.getAttribute('data-time');
      state.blockedSlots = state.blockedSlots.filter(s => !(s.date === state.selectedDate && s.time === time));
      saveDB();
      showToast('Horário Desbloqueado', `O horário das ${time} está disponível novamente.`, 'success');
      renderTrainerAgendaTab(container);
    };
  });

  // SUBMIT TRAINER ACTION FORM (Add manual / Edit)
  document.getElementById('trainer-action-form').onsubmit = (e) => {
    e.preventDefault();
    
    const id = document.getElementById('edit-booking-id').value;
    const date = document.getElementById('manual-date').value;
    const time = document.getElementById('manual-time').value.trim();
    const name = document.getElementById('manual-name').value.trim();
    const phone = document.getElementById('manual-phone').value.trim();
    const type = document.getElementById('manual-type').value;
    const notes = document.getElementById('manual-notes').value.trim();

    // Validations
    if (!date || !time || !name || !phone) {
      showToast('Erro de validação', 'Preencha todos os campos obrigatórios.', 'error');
      return;
    }

    // Check overlaps
    const overlapBooking = state.bookings.find(b => b.date === date && b.time === time && b.status !== 'cancelled' && b.id !== id);
    const overlapBlocked = state.blockedSlots.find(s => s.date === date && s.time === time);

    if (overlapBooking) {
      showToast('Horário Ocupado', `Este horário já está agendado por ${overlapBooking.clientName}!`, 'error');
      return;
    }
    if (overlapBlocked) {
      showToast('Horário Bloqueado', `Este horário está bloqueado: ${overlapBlocked.reason}! Remova o bloqueio primeiro.`, 'error');
      return;
    }

    if (id) {
      // Edit mode
      const b = state.bookings.find(x => x.id === id);
      if (b) {
        b.date = date;
        b.time = time;
        b.clientName = name;
        b.clientPhone = phone;
        b.classType = type;
        b.notes = notes;
        showToast('Sucesso', 'Agendamento atualizado com sucesso!', 'success');
      }
    } else {
      // Create mode
      state.bookings.push({
        id: 'booking-' + Date.now(),
        clientName: name,
        clientPhone: phone,
        date: date,
        time: time,
        classType: type,
        notes: notes,
        status: 'confirmed'
      });
      showToast('Sucesso', 'Novo agendamento realizado!', 'success');
    }

    saveDB();
    closeActionModal();
    renderTrainerAgendaTab(container);
  };
}

// TRAINER TAB 2: Gerenciar disponibilidade
function renderTrainerAvailTab(container) {
  let html = `
    <div class="section-title-bar">
      <div>
        <h2 class="section-title">${Icons.settings} Configurar Grade de Horários</h2>
        <p class="section-desc">Defina sua disponibilidade padrão semanal ou adicione bloqueios permanentes por data.</p>
      </div>
    </div>

    <div class="block-dates-container">
      <!-- Standard Weekly Hours -->
      <div class="glass-card" style="grid-column: span 1;">
        <h3 style="margin-bottom: 20px; color: var(--color-secondary); display: flex; align-items: center; gap: 8px;">
          ${Icons.calendar} Grade Semanal Padrão
        </h3>
        
        <div class="availability-week-grid">
  `;

  // Draw config cards for Mon to Sat (1 to 6)
  const weekdays = [
    { num: 1, name: 'Segunda-feira' },
    { num: 2, name: 'Terça-feira' },
    { num: 3, name: 'Quarta-feira' },
    { num: 4, name: 'Quinta-feira' },
    { num: 5, name: 'Sexta-feira' },
    { num: 6, name: 'Sábado' }
  ];

  weekdays.forEach(day => {
    const hours = state.trainerSettings[day.num] || [];
    const isDayActive = hours.length > 0;

    html += `
      <div class="day-config-card" style="padding: 12px 16px; border: 1px solid var(--border-color); border-radius: 12px; background: #ffffff; box-shadow: var(--shadow-sm);">
        <div class="day-header-col">
          <label class="day-toggle-switch">
            <input type="checkbox" class="day-active-checkbox" data-day="${day.num}" ${isDayActive ? 'checked' : ''}>
            <span class="toggle-slider"></span>
          </label>
          <span class="day-name-label">${day.name}</span>
        </div>
        
        <div class="day-hours-chips" id="hours-container-${day.num}">
    `;

    if (isDayActive) {
      hours.forEach(h => {
        html += `
          <span class="hour-chip active" data-day="${day.num}" data-hour="${h}">
            ${h}
            <span class="hour-chip-remove" title="Remover">&times;</span>
          </span>
        `;
      });
      html += `
        <button class="add-hour-btn" data-day="${day.num}">+ Horário</button>
      `;
    } else {
      html += `<span style="color: var(--text-muted); font-size: 0.85rem; font-style: italic; padding-top: 4px;">Fechado / Sem expedientes</span>`;
    }

    html += `
        </div>
      </div>
    `;
  });

  html += `
        </div>
      </div>

      <!-- Specific Blocked Dates manager (Gerenciar disponibilidade) -->
      <div class="glass-card" style="grid-column: span 1; height: fit-content;">
        <h3 style="margin-bottom: 20px; color: var(--color-accent); display: flex; align-items: center; gap: 8px;">
          ${Icons.lock} Bloquear Datas Específicas
        </h3>
        <p class="section-desc" style="margin-bottom: 20px;">Use esta ferramenta para bloquear folgas, recessos, feriados ou horários específicos fora da grade comum.</p>
        
        <form id="add-block-date-form" style="border-bottom: 1px solid var(--border-color); padding-bottom: 20px; margin-bottom: 20px;">
          <div class="form-group">
            <label class="form-label">Data a bloquear</label>
            <input type="date" class="form-control" id="block-date-input" required>
          </div>
          
          <div class="form-group">
            <label class="form-label">Horário (Opcional - deixe vazio para o dia todo)</label>
            <input type="text" class="form-control" id="block-time-input" placeholder="Ex: 08:00 ou deixe em branco">
          </div>

          <div class="form-group">
            <label class="form-label">Motivo / Descrição</label>
            <input type="text" class="form-control" id="block-reason-input-global" required placeholder="Ex: Recesso médico, Feriado...">
          </div>

          <button type="submit" class="btn btn-primary" style="width: 100%; background-color: var(--color-accent); color: white; box-shadow: 0 4px 14px rgba(255, 0, 127, 0.2);">
            Bloquear Período
          </button>
        </form>

        <h4 style="margin-bottom: 12px; font-size: 1rem; color: var(--text-sub);">Bloqueios Cadastrados</h4>
        <div id="blocked-dates-list" style="max-height: 250px; overflow-y: auto;">
          <!-- Loaded dynamically -->
        </div>
      </div>
    </div>
  `;

  container.innerHTML = html;
  
  // Set up actions
  setupAvailTabEvents(container);
  renderBlockedDatesList();
}

function renderBlockedDatesList() {
  const container = document.getElementById('blocked-dates-list');
  if (!container) return;

  if (state.blockedSlots.length === 0) {
    container.innerHTML = `<div style="font-size: 0.85rem; color: var(--text-muted); font-style: italic; text-align: center; padding: 20px;">Nenhum bloqueio cadastrado.</div>`;
    return;
  }

  // Sort slots by date, time
  const sorted = [...state.blockedSlots].sort((a,b) => (a.date+' '+a.time).localeCompare(b.date+' '+b.time));

  let html = '';
  sorted.forEach((slot, index) => {
    html += `
      <div class="blocked-date-item animate-scale">
        <div>
          <div style="font-weight: 700; font-size: 0.9rem;">${getFriendlyDate(slot.date)}</div>
          <div style="font-size: 0.8rem; color: var(--text-sub);">
            ${slot.time ? `Horário: ${slot.time}` : 'Dia Todo'} &bull; Motivo: ${slot.reason}
          </div>
        </div>
        <button class="btn btn-danger btn-remove-block-global" data-index="${index}" style="padding: 6px 10px; font-size: 0.75rem;">
          Excluir
        </button>
      </div>
    `;
  });
  container.innerHTML = html;

  // Add delete events
  const delBtns = container.querySelectorAll('.btn-remove-block-global');
  delBtns.forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.getAttribute('data-index'));
      // Remove it
      state.blockedSlots.splice(idx, 1);
      saveDB();
      showToast('Bloqueio Removido', 'O horário foi desbloqueado com sucesso.', 'success');
      renderBlockedDatesList();
    };
  });
}

function setupAvailTabEvents(container) {
  // Day Active Toggles
  const activeCheckboxes = container.querySelectorAll('.day-active-checkbox');
  activeCheckboxes.forEach(checkbox => {
    checkbox.onchange = (e) => {
      const day = parseInt(checkbox.getAttribute('data-day'));
      if (checkbox.checked) {
        // Set standard hours
        state.trainerSettings[day] = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
      } else {
        state.trainerSettings[day] = [];
      }
      saveDB();
      showToast('Gravação salva', 'Grau de disponibilidade semanal atualizado.', 'success');
      renderTrainerAvailTab(container);
    };
  });

  // Remove individual hour chips
  const removeHours = container.querySelectorAll('.hour-chip-remove');
  removeHours.forEach(removeBtn => {
    removeBtn.onclick = (e) => {
      e.stopPropagation();
      const chip = removeBtn.closest('.hour-chip');
      const day = parseInt(chip.getAttribute('data-day'));
      const hour = chip.getAttribute('data-hour');

      state.trainerSettings[day] = state.trainerSettings[day].filter(h => h !== hour);
      saveDB();
      showToast('Horário removido', `O horário das ${hour} foi retirado da sua grade padrão.`, 'info');
      renderTrainerAvailTab(container);
    };
  });

  // Add individual hour button clicked
  const addButtons = container.querySelectorAll('.add-hour-btn');
  addButtons.forEach(btn => {
    btn.onclick = () => {
      const day = parseInt(btn.getAttribute('data-day'));
      const newHour = prompt("Qual o horário a adicionar? (Formato HH:MM, ex: 13:00 ou 21:00)");
      if (!newHour) return;

      // Basic pattern validation
      const timePattern = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
      if (!timePattern.test(newHour)) {
        showToast('Formato Inválido', 'Insira o horário no formato correto (HH:MM). Ex: 08:30 ou 16:00', 'error');
        return;
      }

      // Check duplicates
      if (state.trainerSettings[day].includes(newHour)) {
        showToast('Duplicata', 'Este horário já está cadastrado para este dia da semana.', 'error');
        return;
      }

      state.trainerSettings[day].push(newHour);
      state.trainerSettings[day].sort(); // Keep sorted
      saveDB();
      showToast('Horário Cadastrado', `O horário das ${newHour} foi cadastrado!`, 'success');
      renderTrainerAvailTab(container);
    };
  });

  // Submit blocked date form
  const blockForm = document.getElementById('add-block-date-form');
  if (blockForm) {
    blockForm.onsubmit = (e) => {
      e.preventDefault();
      
      const date = document.getElementById('block-date-input').value;
      const time = document.getElementById('block-time-input').value.trim();
      const reason = document.getElementById('block-reason-input-global').value.trim();

      if (!date || !reason) return;

      if (time) {
        const timePattern = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
        if (!timePattern.test(time)) {
          showToast('Formato Inválido', 'Insira o horário no formato correto (HH:MM) ou deixe em branco.', 'error');
          return;
        }
        state.blockedSlots.push({ date, time, reason });
      } else {
        // Block entire day (pull all trainer standard slots for that day and block them)
        const dateObj = new Date(date + 'T00:00:00');
        const dayOfWeek = dateObj.getDay();
        const standardSlots = state.trainerSettings[dayOfWeek] || [];
        
        if (standardSlots.length === 0) {
          showToast('Aviso', 'Este dia já não possui horários comuns cadastrados.', 'info');
        }

        standardSlots.forEach(t => {
          // If not blocked already, block it
          if (!state.blockedSlots.some(s => s.date === date && s.time === t)) {
            state.blockedSlots.push({ date, time: t, reason: reason });
          }
        });

        // Add a general day tracker block if standardSlots is empty
        if (standardSlots.length === 0) {
          state.blockedSlots.push({ date, time: '', reason: reason });
        }
      }

      saveDB();
      showToast('Bloqueio Ativado', 'Bloqueio de data cadastrado.', 'success');
      
      // Clear inputs
      document.getElementById('block-time-input').value = '';
      document.getElementById('block-reason-input-global').value = '';
      
      renderBlockedDatesList();
    };
  }
}

// TRAINER TAB 3: Estatísticas
function renderTrainerStatsTab(container) {
  // Calculations
  const totalBooked = state.bookings.filter(b => b.status === 'confirmed' || b.status === 'completed').length;
  const totalCancelled = state.bookings.filter(b => b.status === 'cancelled').length;
  const totalPending = state.bookings.filter(b => b.status === 'pending').length;
  const uniqueClients = new Set(state.bookings.map(b => b.clientPhone)).size;

  // Class types counts
  const classesStats = {
    'Musculação': 0,
    'Funcional': 0,
    'Crossfit': 0,
    'Pilates': 0,
    'HIIT': 0
  };
  state.bookings.forEach(b => {
    if (b.status !== 'cancelled' && classesStats[b.classType] !== undefined) {
      classesStats[b.classType]++;
    }
  });

  const maxCount = Math.max(...Object.values(classesStats), 1);

  // Top active clients list
  const clientRankMap = {};
  state.bookings.forEach(b => {
    if (b.status !== 'cancelled') {
      if (!clientRankMap[b.clientName]) {
        clientRankMap[b.clientName] = { phone: b.clientPhone, count: 0 };
      }
      clientRankMap[b.clientName].count++;
    }
  });

  const sortedClients = Object.entries(clientRankMap)
    .map(([name, obj]) => ({ name, ...obj }))
    .sort((a,b) => b.count - a.count)
    .slice(0, 5);

  let html = `
    <div class="section-title-bar">
      <div>
        <h2 class="section-title">${Icons.barchart} Desempenho e Estatísticas</h2>
        <p class="section-desc">Acompanhe métricas de ocupação de agenda, alunos ativos e treinos mais buscados.</p>
      </div>
    </div>

    <!-- Metrics Row -->
    <div class="dashboard-grid">
      <div class="glass-card stat-card" style="box-shadow: none;">
        <div class="stat-icon-box" style="color: var(--color-primary); background: rgba(173,255,47,0.05);">${Icons.check}</div>
        <div>
          <div class="stat-label">Aulas Agendadas / Feitas</div>
          <div class="stat-value">${totalBooked}</div>
        </div>
      </div>
      <div class="glass-card stat-card" style="box-shadow: none;">
        <div class="stat-icon-box" style="color: var(--color-secondary); background: rgba(0,243,255,0.05);">${Icons.user}</div>
        <div>
          <div class="stat-label">Alunos Únicos</div>
          <div class="stat-value">${uniqueClients}</div>
        </div>
      </div>
      <div class="glass-card stat-card" style="box-shadow: none;">
        <div class="stat-icon-box" style="color: var(--color-warning); background: rgba(241,196,15,0.05);">${Icons.alertCircle}</div>
        <div>
          <div class="stat-label">Taxa de Cancelamento</div>
          <div class="stat-value">
            ${totalBooked + totalCancelled > 0 ? Math.round((totalCancelled / (totalBooked + totalCancelled)) * 100) : 0}%
          </div>
        </div>
      </div>
      <div class="glass-card stat-card" style="box-shadow: none;">
        <div class="stat-icon-box" style="color: var(--color-accent); background: rgba(255,0,127,0.05);">${Icons.clock}</div>
        <div>
          <div class="stat-label">Pendentes Aprovação</div>
          <div class="stat-value">${totalPending}</div>
        </div>
      </div>
    </div>

    <!-- Charts Grid -->
    <div class="block-dates-container">
      
      <!-- Class Popularity Chart -->
      <div class="glass-card">
        <h3 style="margin-bottom: 24px; color: var(--color-secondary); display: flex; align-items: center; gap: 8px;">
          ${Icons.dumbbell} Modalidades mais Procuradas
        </h3>
        
        <div style="display: flex; flex-direction: column; gap: 16px;">
  `;

  Object.entries(classesStats).forEach(([className, count]) => {
    const percentage = Math.round((count / maxCount) * 100);
    html += `
      <div>
        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 6px; font-weight: 600;">
          <span>${className}</span>
          <span style="color: var(--color-secondary);">${count} treinos</span>
        </div>
        <div style="height: 10px; background: #161824; border-radius: 5px; overflow: hidden; border: 1px solid var(--border-color);">
          <div style="width: ${percentage}%; height: 100%; background: linear-gradient(90deg, var(--color-secondary), var(--color-primary)); border-radius: 5px; transition: var(--transition-smooth);"></div>
        </div>
      </div>
    `;
  });

  html += `
        </div>
      </div>

      <!-- Top Active Clients List -->
      <div class="glass-card">
        <h3 style="margin-bottom: 20px; color: var(--color-primary); display: flex; align-items: center; gap: 8px;">
          ${Icons.user} Ranking de Alunos Frequentes
        </h3>
        
        <div style="display: flex; flex-direction: column; gap: 12px;">
  `;

  if (sortedClients.length === 0) {
    html += `<div style="font-size: 0.85rem; color: var(--text-muted); font-style: italic; text-align: center; padding: 40px 0;">Nenhum aluno com agendamentos ativos na base de dados.</div>`;
  } else {
    sortedClients.forEach((client, idx) => {
      html += `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; background: rgba(255,255,255,0.01); border: 1px solid var(--border-color); border-radius: 12px; transition: var(--transition-smooth);" class="animate-scale">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="width: 32px; height: 32px; border-radius: 50%; background: rgba(173,255,47,0.08); border: 1.5px solid var(--border-color); color: var(--color-primary); font-weight: 800; display: flex; align-items: center; justify-content: center; font-size: 0.85rem;">
              #${idx+1}
            </div>
            <div>
              <div style="font-weight: 700; font-size: 0.95rem;">${client.name}</div>
              <div style="font-size: 0.8rem; color: var(--text-muted);">${client.phone}</div>
            </div>
          </div>
          <span style="font-weight: 700; font-size: 0.9rem; background: rgba(255,255,255,0.03); padding: 4px 10px; border-radius: 8px; border: 1px solid var(--border-color);">
            ${client.count} treinos
          </span>
        </div>
      `;
    });
  }

  html += `
        </div>
      </div>

    </div>
  `;

  container.innerHTML = html;
}

// ----------------- APP BOOTSTRAPPING -----------------
window.addEventListener('DOMContentLoaded', () => {
  seedData();
  renderApp();
});
