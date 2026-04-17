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

// Dados iniciais de exemplo
const INITIAL_RESTAURANTS = [
  {
    id: 'r1',
    name: 'Tasca do Chico',
    type: 'petiscos',
    location: 'Lisboa, Bairro Alto',
    link: 'https://maps.google.com',
    category: 'fomos',
    notes: 'Petiscos deliciosos, especialmente o chouriço assado!',
  },
  {
    id: 'r2',
    name: 'Sushi Place Ribeira',
    type: 'sushi',
    location: 'Porto, Ribeira',
    link: '',
    category: 'queremos',
    notes: 'Recomendado por amigos, dicen que o omakase é incrível.',
  },
  {
    id: 'r3',
    name: 'Burger & Love',
    type: 'burgers',
    location: 'Lisboa, Príncipe Real',
    link: 'https://maps.google.com',
    category: 'fomos',
    notes: 'O smash burger de cogumelos é para repetir.',
  },
  {
    id: 'r4',
    name: 'La Piazza',
    type: 'italiano',
    location: 'Cascais',
    link: '',
    category: 'queremos',
    notes: '',
  },
];
