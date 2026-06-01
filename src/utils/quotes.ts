export const INSPIRATION_QUOTES = [
  'She believed she could, so she did.',
  'Your only limit is you.',
  'Bloom where you are planted.',
  'Small progress is still progress.',
  'You are stronger than you think.',
  'Dream big, work hard, stay focused.',
  'Every day is a fresh start.',
  'Be the energy you want to attract.',
  'Grace upon grace.',
  'You are worthy of beautiful things.',
  'Stars can\'t shine without darkness.',
  'Create a life you love.',
  'Soft heart, strong mind.',
  'Your vibe attracts your tribe.',
  'Trust the timing of your life.',
];

export function dailyQuote(): string {
  const day = new Date().getDate();
  return INSPIRATION_QUOTES[day % INSPIRATION_QUOTES.length];
}

export function randomQuote(): string {
  return INSPIRATION_QUOTES[Math.floor(Math.random() * INSPIRATION_QUOTES.length)];
}
