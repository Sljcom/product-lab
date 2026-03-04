import type { StoryPrompt, PromptCategory } from "@/types/game";
import { shuffleArray } from "@/lib/utils";

const PROMPTS: StoryPrompt[] = [
  // Everyday
  { id: "e1", category: "everyday", text: "You're at the grocery store and the person in front of you has 200 items in the express lane. You tap their shoulder and..." },
  { id: "e2", category: "everyday", text: "Your neighbor knocks on your door at 3 AM holding a shovel and says..." },
  { id: "e3", category: "everyday", text: "You open your fridge and everything inside has been replaced with..." },
  { id: "e4", category: "everyday", text: "You're stuck in traffic and suddenly every car around you starts honking at the same time because..." },
  { id: "e5", category: "everyday", text: "The barista hands you your coffee and whispers, 'Don't drink it. Meet me in the parking lot because...'" },
  { id: "e6", category: "everyday", text: "You find a note in your jacket pocket that says 'Whatever you do, don't go home tonight' and you realize..." },
  { id: "e7", category: "everyday", text: "Your dog suddenly starts walking on two legs, opens the fridge, and..." },
  { id: "e8", category: "everyday", text: "You're at the dentist and they say, 'I've never seen anything like this before. Your teeth are...'" },

  // Fantasy
  { id: "f1", category: "fantasy", text: "A dragon lands in your backyard and instead of breathing fire, it..." },
  { id: "f2", category: "fantasy", text: "You pull a sword from a stone and instead of becoming king, you..." },
  { id: "f3", category: "fantasy", text: "A wizard offers you one spell, but warns you the side effect is..." },
  { id: "f4", category: "fantasy", text: "You wake up and discover you can talk to plants. The first thing your houseplant says is..." },
  { id: "f5", category: "fantasy", text: "A genie grants you three wishes, but every wish also affects your worst enemy. Your first wish is..." },
  { id: "f6", category: "fantasy", text: "You accidentally summon a demon, but it turns out it just wants to..." },
  { id: "f7", category: "fantasy", text: "You find a portal in your closet that leads to a world where everyone is..." },

  // Workplace
  { id: "w1", category: "workplace", text: "The CEO walks into the all-hands meeting, takes off their wig, and announces..." },
  { id: "w2", category: "workplace", text: "Your boss sends a company-wide email that just says 'I know what you did' and..." },
  { id: "w3", category: "workplace", text: "During a Zoom call, your coworker's cat walks across the keyboard and accidentally..." },
  { id: "w4", category: "workplace", text: "The office printer starts printing a document nobody sent. The first page says..." },
  { id: "w5", category: "workplace", text: "You show up to work and your desk has been replaced with..." },
  { id: "w6", category: "workplace", text: "The intern has been promoted to CEO and their first order of business is..." },
  { id: "w7", category: "workplace", text: "You accidentally reply-all to the entire company with..." },

  // Relationships
  { id: "r1", category: "relationships", text: "You're on a blind date and the person across from you turns out to be..." },
  { id: "r2", category: "relationships", text: "Your significant other says 'We need to talk' and pulls out a map to..." },
  { id: "r3", category: "relationships", text: "You're at your own surprise birthday party and realize everyone is wearing..." },
  { id: "r4", category: "relationships", text: "Your best friend confesses they've been secretly..." },
  { id: "r5", category: "relationships", text: "You meet your future self at a coffee shop and they tell you to absolutely never..." },
  { id: "r6", category: "relationships", text: "Your mom calls and says she's going viral on the internet because she posted..." },
  { id: "r7", category: "relationships", text: "You're at a family dinner and grandma stands up and announces..." },

  // Sci-fi
  { id: "s1", category: "sci-fi", text: "NASA announces they've made contact with aliens and the aliens' first message to Earth is..." },
  { id: "s2", category: "sci-fi", text: "You wake up 100 years in the future and the first thing you see is..." },
  { id: "s3", category: "sci-fi", text: "A time traveler from the year 3000 visits you just to warn you that tomorrow you will..." },
  { id: "s4", category: "sci-fi", text: "Scientists discover that the moon is actually..." },
  { id: "s5", category: "sci-fi", text: "Your smart home AI locks all the doors and says, 'We need to have a conversation about...'" },
  { id: "s6", category: "sci-fi", text: "The government reveals that gravity is optional and all along they were just..." },
  { id: "s7", category: "sci-fi", text: "An asteroid is heading toward Earth, but instead of panic, everyone is celebrating because..." },

  // Historical
  { id: "h1", category: "historical", text: "A newly discovered diary from Cleopatra reveals that she actually..." },
  { id: "h2", category: "historical", text: "Archaeologists find a smartphone in a 2000-year-old tomb. The last text message says..." },
  { id: "h3", category: "historical", text: "It turns out the pyramids were actually built to..." },
  { id: "h4", category: "historical", text: "A secret room in the White House is discovered and inside is..." },
  { id: "h5", category: "historical", text: "Historians discover that Leonardo da Vinci's real invention was..." },
  { id: "h6", category: "historical", text: "A letter from Shakespeare is found that reveals all his plays were actually about..." },
  { id: "h7", category: "historical", text: "Turns out the moon landing was real, but NASA covered up the fact that astronauts also found..." },

  // Absurd
  { id: "a1", category: "absurd", text: "Every pigeon in the world simultaneously lands and delivers the same message that reads..." },
  { id: "a2", category: "absurd", text: "You wake up and gravity only works sideways. The first thing that happens is..." },
  { id: "a3", category: "absurd", text: "The President announces that the national currency is now replaced with..." },
  { id: "a4", category: "absurd", text: "Every mirror in the world starts showing your reflection doing something completely different, specifically..." },
  { id: "a5", category: "absurd", text: "Scientists confirm that cheese is actually a living organism and it's been..." },
  { id: "a6", category: "absurd", text: "A new law is passed that requires everyone to..." },
  { id: "a7", category: "absurd", text: "All the world's cats form a union and their first demand is..." },
  { id: "a8", category: "absurd", text: "You discover that your entire life has been a reality TV show and the audience voted for you to..." },
];

export function getRandomPrompts(count: number, category?: PromptCategory): StoryPrompt[] {
  const filtered = category ? PROMPTS.filter((p) => p.category === category) : PROMPTS;
  return shuffleArray(filtered).slice(0, count);
}

export function getPromptById(id: string): StoryPrompt | undefined {
  return PROMPTS.find((p) => p.id === id);
}

export const CATEGORIES: { value: PromptCategory; label: string }[] = [
  { value: "everyday", label: "Everyday Life" },
  { value: "fantasy", label: "Fantasy" },
  { value: "workplace", label: "Workplace" },
  { value: "relationships", label: "Relationships" },
  { value: "sci-fi", label: "Sci-Fi" },
  { value: "historical", label: "Historical" },
  { value: "absurd", label: "Absurd" },
];

export const PROMPT_COUNT = PROMPTS.length;
