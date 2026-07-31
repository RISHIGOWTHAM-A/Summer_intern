export const ZODIAC_TRAITS: Record<string, { traits: string[]; ruling: string }> = {
  Capricorn: { traits: ["Disciplined", "Patient", "Ambitious"], ruling: "Saturn" },
  Aquarius: { traits: ["Independent", "Inventive", "Idealistic"], ruling: "Uranus" },
  Pisces: { traits: ["Intuitive", "Compassionate", "Artistic"], ruling: "Neptune" },
  Aries: { traits: ["Bold", "Energetic", "Direct"], ruling: "Mars" },
  Taurus: { traits: ["Grounded", "Reliable", "Patient"], ruling: "Venus" },
  Gemini: { traits: ["Curious", "Adaptable", "Expressive"], ruling: "Mercury" },
  Cancer: { traits: ["Nurturing", "Intuitive", "Loyal"], ruling: "Moon" },
  Leo: { traits: ["Confident", "Generous", "Charismatic"], ruling: "Sun" },
  Virgo: { traits: ["Analytical", "Meticulous", "Practical"], ruling: "Mercury" },
  Libra: { traits: ["Diplomatic", "Fair-minded", "Sociable"], ruling: "Venus" },
  Scorpio: { traits: ["Intense", "Resourceful", "Determined"], ruling: "Pluto" },
  Sagittarius: { traits: ["Adventurous", "Optimistic", "Free-spirited"], ruling: "Jupiter" },
};

export const GENERATION_CONTEXT: Record<string, string> = {
  "Generation Alpha": "Growing up fully immersed in touchscreens, streaming, and AI from birth.",
  "Generation Z": "The first generation of true digital natives, raised alongside social media.",
  "Millennial": "Came of age with the rise of the internet, smartphones, and social platforms.",
  "Generation X": "Known for independence, raised between analog childhoods and a digital adulthood.",
  "Baby Boomer": "Grew up in an era of post-war expansion, television, and space exploration.",
  "Silent Generation": "Shaped by economic hardship and global conflict in their formative years.",
};

export const CHINESE_ZODIAC_TRAITS: Record<string, string> = {
  Rat: "Resourceful and quick-witted",
  Ox: "Diligent and dependable",
  Tiger: "Brave and competitive",
  Rabbit: "Gentle and thoughtful",
  Dragon: "Confident and ambitious",
  Snake: "Wise and intuitive",
  Horse: "Energetic and free-spirited",
  Goat: "Creative and gentle",
  Monkey: "Clever and inventive",
  Rooster: "Observant and hardworking",
  Dog: "Loyal and honest",
  Pig: "Generous and easygoing",
};
