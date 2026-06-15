export const dailyQuotes: string[] = [
  "Small steps every day lead to big results.",
  "Your health is an investment, not an expense.",
  "Progress, not perfection.",
  "Take care of your body. It is the only place you have to live.",
  "One healthy choice at a time.",
  "Success is the sum of small efforts repeated daily.",
  "Every workout counts.",
  "Consistency beats intensity.",
  "A healthy lifestyle is a lifelong journey.",
  "Discipline is choosing what you want most.",
  "Sleep is the best meditation.",
  "Drink water before you feel thirsty.",
  "Your future self will thank you.",
  "Small habits create big changes.",
  "Focus on progress, not perfection.",
  "Health is wealth.",
  "Take the stairs whenever possible.",
  "Movement is medicine.",
  "Make time for your wellness.",
  "A walk is a workout.",
  "The body achieves what the mind believes.",
  "Rest is part of growth.",
  "Eat food that fuels your goals.",
  "One day or day one. You decide.",
  "Good health starts with good habits.",
  "Every healthy choice matters.",
  "You are stronger than you think.",
  "Hydration powers performance.",
  "Mental health matters too.",
  "Be patient with your progress.",
  "Strong body, strong mind.",
  "Healthy habits compound over time.",
  "Take care of yourself first.",
  "Wellness is a daily practice.",
  "Keep showing up.",
  "Small improvements add up.",
  "Your health is your responsibility.",
  "Recovery is productive.",
  "Stay active, stay healthy.",
  "Consistency creates confidence.",
  "Fitness is not a destination.",
  "Choose growth every day.",
  "Prioritize your wellbeing.",
  "A little progress each day adds up.",
  "The best project is yourself.",
  "Healthy choices become healthy habits.",
  "Take a deep breath and continue.",
  "Start where you are.",
  "Do what you can today.",
  "Every day is a new opportunity."
];

export const getQuoteOfTheDay = (): string => {
  const today = new Date();
  const start = new Date(today.getFullYear(), 0, 0);

  const diff = today.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;

  const dayOfYear = Math.floor(diff / oneDay);
  
  return dailyQuotes[(dayOfYear - 1) % dailyQuotes.length];
};