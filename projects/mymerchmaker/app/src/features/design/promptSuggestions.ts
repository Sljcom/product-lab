/**
 * Curated AI design prompt suggestions for the AI Generator.
 * Organized by category with search support.
 * Each prompt is designed to produce good results on merch products.
 */

export interface PromptCategory {
  id: string;
  name: string;
  prompts: string[];
}

export const PROMPT_CATEGORIES: PromptCategory[] = [
  {
    id: "animals",
    name: "Animals",
    prompts: [
      "A cute cartoon golden retriever wearing sunglasses",
      "A majestic cat sitting on a throne wearing a tiny crown",
      "A panda playing electric guitar on a rainbow stage",
      "A sleepy sloth hanging from a branch drinking coffee",
      "A capybara relaxing in a hot spring with cucumbers on its eyes",
      "A fox in a forest at sunset with autumn leaves",
      "A corgi astronaut floating in space with stars",
      "An owl professor reading a book by candlelight",
      "A group of penguins having a dance party on ice",
      "A whale swimming through a galaxy of stars",
      "A bear cub hugging a giant jar of honey",
      "A flamingo wearing a top hat and monocle",
      "A bunny riding a skateboard through a flower field",
      "A French bulldog wearing a beret and holding a baguette",
      "A chameleon blending into a paint palette",
    ],
  },
  {
    id: "fantasy",
    name: "Fantasy",
    prompts: [
      "A dragon made of crystal protecting a treasure hoard",
      "A magical floating island with waterfalls and castles",
      "A wizard casting colorful spells in a starry library",
      "A phoenix rising from embers with golden flames",
      "A mushroom village under a starlit sky",
      "A mermaid swimming through an underwater city of coral",
      "A knight riding a giant cat into battle",
      "A fairy garden with glowing lanterns and tiny doors",
      "A steampunk airship sailing through clouds at sunset",
      "A mystical tree with glowing runes and floating leaves",
      "A unicorn galloping across a moonlit meadow",
      "A magical potion shop with bubbling cauldrons and floating jars",
    ],
  },
  {
    id: "space",
    name: "Space",
    prompts: [
      "A retro rocket ship flying past colorful planets",
      "An astronaut floating in space with a trail of flowers",
      "A space station orbiting a ringed planet at golden hour",
      "A cosmic cat made of constellations and nebulae",
      "The moon as a disco ball over a dance floor",
      "A galaxy forming the shape of a giant eye",
      "A tiny house on the surface of Mars with Earth in the sky",
      "A space whale swimming through the Milky Way",
      "An astronaut skateboarding on Saturn's rings",
      "A sunrise seen from the surface of the Moon",
      "Planets arranged as a solar system mobile over a crib",
      "A coffee mug floating in zero gravity with liquid orbiting it",
    ],
  },
  {
    id: "nature",
    name: "Nature",
    prompts: [
      "A mountain landscape at sunset with a mirror lake reflection",
      "A serene Japanese garden with cherry blossoms and a bridge",
      "A misty forest with sunbeams breaking through tall trees",
      "A tropical beach at golden hour with palm silhouettes",
      "A field of wildflowers under a rainbow after rain",
      "Northern lights over a snow-covered pine forest",
      "A waterfall cascading into a crystal-clear emerald pool",
      "A desert landscape with towering red rock formations at dusk",
      "An autumn forest path covered in golden leaves",
      "A bioluminescent ocean shore glowing blue at night",
      "A volcanic eruption at night with lava meeting the sea",
      "A single tree growing on a floating island in the clouds",
    ],
  },
  {
    id: "food",
    name: "Food & Drink",
    prompts: [
      "A stack of pancakes with syrup dripping in a cozy kitchen",
      "A cup of coffee with steam forming into a forest scene",
      "A pizza slice surfing on a wave of melted cheese",
      "A sushi roll transforming into a tiny cityscape",
      "A donut galaxy swirling with colorful sprinkle stars",
      "An avocado wearing sunglasses at a beach party",
      "A ramen bowl with noodles forming the word NOODLE",
      "A taco wearing a sombrero dancing under a piñata",
      "A bubble tea cup with boba pearls as planets",
      "An ice cream cone melting into a sunset watercolor scene",
      "A cheeseburger stacked impossibly tall touching the clouds",
      "A wine glass filled with a tiny underwater scene",
    ],
  },
  {
    id: "retro",
    name: "Retro & Vintage",
    prompts: [
      "A retro cassette tape with music notes floating out",
      "A vintage Volkswagen van with surfboards on a beach at sunset",
      "An 80s arcade machine glowing neon in a dark room",
      "A retro TV showing a tropical island with palm trees",
      "A classic rotary telephone with flowers growing from the handset",
      "A vintage bicycle covered in flowers on a cobblestone street",
      "A 90s boombox with colorful geometric patterns",
      "A retro diner at night with neon signs glowing",
      "A vintage typewriter with paper flying out as butterflies",
      "An old-fashioned hot air balloon floating over Paris",
      "A vinyl record spinning with the grooves forming a cityscape",
      "A retro robot serving cocktails at a tiki bar",
    ],
  },
  {
    id: "abstract",
    name: "Abstract & Art",
    prompts: [
      "A swirling vortex of paint colors creating a cosmic pattern",
      "Geometric shapes forming a portrait of a face",
      "A watercolor explosion of all colors on white canvas",
      "A mandala made of tiny intricate mechanical gears",
      "Flowing liquid marble pattern in gold, blue, and white",
      "A tree made entirely of musical notes and instruments",
      "An optical illusion staircase in the style of Escher",
      "A kaleidoscope pattern made of tropical butterflies",
      "Paint dripping upward from a canvas into the sky",
      "A fractal spiral of flowers growing infinitely inward",
      "Cubist-style portrait with vibrant neon colors",
      "An abstract cityscape at night with bokeh lights",
    ],
  },
  {
    id: "humor",
    name: "Funny",
    prompts: [
      "A cat pretending to be a loaf of bread on a bakery shelf",
      "A potato dressed as a couch potato watching TV",
      "A T-Rex trying to do push-ups with tiny arms",
      "A sloth stuck in traffic looking unbothered",
      "A dog working as an accountant surrounded by spreadsheets",
      "A raccoon sneaking into a movie theater with snacks",
      "A pigeon strutting down a fashion runway in a tiny outfit",
      "A grumpy cactus that nobody wants to hug",
      "A cat riding a Roomba through a living room like a chariot",
      "Two avocados on a first date at a Mexican restaurant",
      "A goldfish driving a tiny submarine through the ocean",
      "An octopus multitasking at an office desk with 8 monitors",
    ],
  },
  {
    id: "seasonal",
    name: "Seasonal",
    prompts: [
      "A cozy cabin in the woods during a snowfall at night",
      "A haunted house on a hill under a huge harvest moon",
      "Spring flowers bursting through cracks in old cobblestones",
      "A summer beach bonfire under a sky full of stars",
      "A pumpkin patch at golden hour with warm autumn light",
      "Snowflakes forming intricate patterns under a microscope",
      "A garden greenhouse overflowing with tropical plants in winter",
      "Cherry blossom petals blowing across a traditional Japanese bridge",
      "Autumn leaves swirling around a vintage lamp post at night",
      "A gingerbread house with candy decorations in a snowy village",
      "A summer road trip scene with a convertible on a coastal highway",
      "Spring rain puddles reflecting a colorful city skyline",
    ],
  },
  {
    id: "minimalist",
    name: "Minimalist",
    prompts: [
      "A single line drawing of a face in continuous stroke",
      "A silhouette of a mountain range at dawn in two colors",
      "A simple geometric fox made of triangles",
      "A clean line art bicycle on a gradient background",
      "A minimalist wave pattern in blue and white",
      "A simple outline of hands forming a heart shape",
      "A single dandelion with seeds blowing in the wind",
      "A geometric bear head made of clean straight lines",
      "A minimal sunset scene with three horizontal color bands",
      "A clean line art coffee cup with steam curl",
      "A simple cactus in a pot with a geometric pattern",
      "A minimalist mountain and moon landscape in mono colors",
    ],
  },
];

/**
 * Search prompt suggestions by keyword.
 * Returns matching prompts with their category, sorted by relevance.
 */
export function searchPrompts(query: string): Array<{ prompt: string; category: string }> {
  const lower = query.toLowerCase().trim();
  if (!lower) return [];

  const results: Array<{ prompt: string; category: string; score: number }> = [];

  for (const cat of PROMPT_CATEGORIES) {
    for (const prompt of cat.prompts) {
      const promptLower = prompt.toLowerCase();
      const words = lower.split(/\s+/);
      const matchCount = words.filter((w) => promptLower.includes(w)).length;

      if (matchCount > 0) {
        results.push({
          prompt,
          category: cat.name,
          score: matchCount / words.length,
        });
      }
    }
  }

  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map(({ prompt, category }) => ({ prompt, category }));
}
