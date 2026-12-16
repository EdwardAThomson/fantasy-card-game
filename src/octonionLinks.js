// Links to Octonion's shared newsletter sign-up and feedback form on octonion.io.
// `where` says which screen a link was on, so the feedback results can be split by it.
const GAME = 'fantasy-card-game';
const HOST = typeof window !== 'undefined' && window.location?.hostname
  ? window.location.hostname
  : 'fantasy-card-game.vercel.app';

export const newsletterUrl = (where) =>
  `https://octonion.io/newsletter?from=${GAME}-${where}`;

export const feedbackUrl = (where) =>
  `https://octonion.io/feedback?game=${GAME}&from=${encodeURIComponent(HOST)}&where=${where}`;
