// ============================================================
// DATA.JS — Tipos de comida e dados iniciais de restaurantes
// ============================================================

const FOOD_TYPES = [
  { id: 'carne',      label: 'Carne',       emoji: '🥩' },
  { id: 'sushi',      label: 'Sushi',        emoji: '🍣' },
  { id: 'burgers',    label: 'Hambúrgueres', emoji: '🍔' },
  { id: 'italiano',   label: 'Italiano',     emoji: '🍝' },
  //{ id: 'pizza',      label: 'Pizza',        emoji: '🍕' },
  //{ id: 'frutos-mar', label: 'Frutos do Mar',emoji: '🦞' },
  { id: 'vegetariano',label: 'Vegetariano',  emoji: '🥗' },
  //{ id: 'tailandes',  label: 'Tailandês',    emoji: '🍜' },
  //{ id: 'mexicano',   label: 'Mexicano',     emoji: '🌮' },
  //{ id: 'indiano',    label: 'Indiano',      emoji: '🍛' },
  { id: 'petiscos',   label: 'Petiscos',     emoji: '🧆' },
  { id: 'diferente',  label: 'Algo diferente!', emoji: '🎲' },
];

// Frases românticas para o modal de confirmação
const ROMANTIC_PHRASES = [
  "Prometemos não discutir sobre quem come os últimos petiscos. 🤞",
  "Porque a melhor companhia é o que faz qualquer refeição especial. ❤️",
  "Aventura gastronómica aceite! Boa apetite, par perfeito. ✨",
  "A fome é igual, o amor é maior. Divirtam-se! 🥂",
  "Uma boa refeição começa com boa companhia — e isso já têm. 🫶",
  "Que seja incrível. E se não for, a culpa é do app. 😇",
  "Saúde, amor e comida boa. Mais não se pede! 🥰",
  "Prontos para criar mais uma memória juntos? 🌟",
];

// Restaurantes
const INITIAL_RESTAURANTS = [
  { id: 'r1',  name: 'Mar Até Cá',        type: 'petiscos',  location: 'Setúbal',      link: 'https://share.google/YIqyzDfpCBrOrEeMG', category: 'fomos', notes: '' },
  { id: 'r2',  name: 'La Picanha',         type: 'carne',     location: 'Setúbal',      link: 'https://share.google/hBwzdMkqNN316zgMR', category: 'fomos', notes: '' },
  { id: 'r3',  name: 'Oficina da Carne',   type: 'carne',     location: 'Almada',       link: 'https://share.google/as9tAvGoo5ZYk42IY', category: 'fomos', notes: '' },
  { id: 'r4',  name: 'NIKKO',              type: 'sushi',     location: 'Montijo',      link: 'https://share.google/iubQhA2k1iXQIJmV7', category: 'fomos', notes: '' },
  { id: 'r5',  name: '2Burger',            type: 'burgers',   location: 'Montijo',      link: 'https://share.google/qcyRqSMAhozbbUUrt', category: 'fomos', notes: '' },
  { id: 'r6',  name: 'La Cantina',         type: 'carne',     location: 'Montijo',      link: 'https://share.google/d5N3s5AV25e3uQM5N', category: 'fomos', notes: '' },
  { id: 'r7',  name: 'Chinês VN',          type: 'diferente', location: 'Vendas Novas', link: 'https://share.google/SEDUCrpbi97EGClCq', category: 'fomos', notes: '' },
  { id: 'r8',  name: 'Han Table Barbecue', type: 'diferente', location: 'Setúbal',      link: 'https://share.google/PQ4rsVCV758Y6VkSQ', category: 'fomos', notes: '' },
  { id: 'r9',  name: "Château d'Itália",   type: 'italiano',  location: 'Vendas Novas', link: 'https://share.google/ZEA5hMiu70ZABaqeA', category: 'fomos', notes: '' },
  { id: 'r10', name: 'Italian Republic',   type: 'italiano',  location: 'Almada',       link: 'https://share.google/rEp6IrjaNmWN9pdKr', category: 'fomos', notes: '' },
  { id: 'r11', name: 'Sabores do Campo',   type: 'carne',     location: 'Pegões',       link: 'https://share.google/9lby7iTHSWUmDo0OG', category: 'fomos', notes: '' },
  { id: 'r12', name: 'Cantinho',           type: 'carne',     location: 'Pegões',       link: 'https://share.google/FMYFfmQeZYbCfPcfk', category: 'fomos', notes: '' },
];

