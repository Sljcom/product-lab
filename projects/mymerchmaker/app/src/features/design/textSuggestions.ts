/**
 * Curated text suggestions for merch designs, organized by category.
 * Each category has keywords for matching user intent and a pool of suggestions.
 */

interface TextCategory {
  id: string;
  label: string;
  keywords: string[];
  suggestions: string[];
}

export const TEXT_CATEGORIES: TextCategory[] = [
  {
    id: "funny",
    label: "Funny",
    keywords: ["funny", "humor", "joke", "laugh", "hilarious", "comedy", "witty", "sarcasm", "sarcastic"],
    suggestions: [
      "I'm Not Lazy, I'm On Energy-Saving Mode",
      "Running Late Is My Cardio",
      "I'm Sorry For What I Said Before Coffee",
      "Naps: Because Adults Need Timeouts Too",
      "Professional Overthinker",
      "I Paused My Game To Be Here",
      "I Need A Six-Month Vacation Twice A Year",
      "My Brain Has Too Many Tabs Open",
      "Adulting Is Overrated",
      "I'm Not Arguing, I'm Explaining Why I'm Right",
      "This Is My Too Tired To Function Shirt",
      "Do Not Disturb: Introverting In Progress",
      "I Came. I Saw. I Forgot What I Was Doing.",
      "Fueled By Caffeine And Questionable Decisions",
      "Currently Unavailable. Try Again Later.",
    ],
  },
  {
    id: "pet-lover",
    label: "Pet Lover",
    keywords: ["pet", "dog", "cat", "puppy", "kitten", "animal", "paw", "fur", "woof", "meow", "rescue", "adopt"],
    suggestions: [
      "Best Dog Dad Ever",
      "Proud Cat Mom",
      "My Kids Have Paws",
      "Who Rescued Who?",
      "Home Is Where My Dog Is",
      "All You Need Is Love And A Cat",
      "Life Is Better With A Dog",
      "Crazy Cat Lady",
      "I Work Hard So My Dog Can Have A Better Life",
      "Sorry, I Can't. My Cat Said No.",
      "Dogs Before Dudes",
      "I Was Normal Three Cats Ago",
      "Warning: Dog Obsessed",
      "Talk To Me About Your Pets",
      "Adopt, Don't Shop",
    ],
  },
  {
    id: "birthday",
    label: "Birthday",
    keywords: ["birthday", "bday", "born", "age", "years", "old", "celebrate", "party", "turning"],
    suggestions: [
      "It's My Birthday. Buy Me Things.",
      "Birthday Squad",
      "Aged To Perfection",
      "Vintage [Year] — Limited Edition",
      "Level Up! Another Year Unlocked",
      "Warning: Birthday Mode Activated",
      "Born To Be Awesome",
      "Still Fabulous",
      "Making [Age] Look Good",
      "Birthday Girl / Birthday Boy",
      "Cheers To [Age] Years",
      "I Don't Age, I Level Up",
      "This Is What [Age] Looks Like",
      "Birthday Vibes Only",
      "Eat Cake, It's My Birthday",
    ],
  },
  {
    id: "motivational",
    label: "Motivational",
    keywords: ["motivat", "inspir", "positive", "uplift", "strong", "brave", "power", "dream", "believe", "goal", "success", "hustle", "grind"],
    suggestions: [
      "Be The Energy You Want To Attract",
      "She Believed She Could, So She Did",
      "Dream Big. Work Hard. Stay Humble.",
      "Prove Them Wrong",
      "Good Things Take Time",
      "Make It Happen",
      "Be Fearless",
      "You Are Enough",
      "Stay Hungry. Stay Foolish.",
      "Create Your Own Sunshine",
      "Do More Of What Makes You Happy",
      "Stars Can't Shine Without Darkness",
      "Be A Voice, Not An Echo",
      "Your Only Limit Is You",
      "Trust The Process",
    ],
  },
  {
    id: "family",
    label: "Family",
    keywords: ["family", "mom", "dad", "mother", "father", "sister", "brother", "parent", "kid", "child", "son", "daughter", "wife", "husband", "grandma", "grandpa"],
    suggestions: [
      "World's Best Mom",
      "World's Best Dad",
      "Super Mom",
      "Dad Joke Loading...",
      "Mama Bear",
      "Papa Bear",
      "Best Sister Ever",
      "Big Brother Energy",
      "Promoted To Grandma",
      "Cool Uncle Club",
      "Like Mother, Like Daughter",
      "Wife. Mom. Boss.",
      "#1 Dad — According To My Kids",
      "My Favorite People Call Me Mom",
      "Together Is Our Favorite Place To Be",
    ],
  },
  {
    id: "food-drink",
    label: "Food & Drink",
    keywords: ["food", "drink", "coffee", "tea", "wine", "beer", "cook", "chef", "eat", "pizza", "taco", "brunch", "breakfast"],
    suggestions: [
      "But First, Coffee",
      "Powered By Coffee",
      "Wine Not?",
      "I'll Have Another Coffee",
      "Pizza Is My Love Language",
      "Taco 'Bout Awesome",
      "Espresso Yourself",
      "This Might Be Wine",
      "Fueled By Tacos",
      "Coffee, Then The World",
      "I'm On A Seafood Diet — I See Food, I Eat It",
      "Running On Caffeine And Dreams",
      "Save Water, Drink Coffee",
      "Brunch So Hard",
      "Life Is Short. Eat Dessert First.",
    ],
  },
  {
    id: "travel",
    label: "Travel",
    keywords: ["travel", "adventure", "explore", "wander", "trip", "vacation", "journey", "road", "camp", "hike", "mountain", "beach", "ocean", "nature"],
    suggestions: [
      "Not All Who Wander Are Lost",
      "Adventure Awaits",
      "Collect Moments, Not Things",
      "Take Me To The Mountains",
      "Salt In The Air, Sand In My Hair",
      "Wanderlust",
      "Let's Go Somewhere",
      "Life Is Short. Take The Trip.",
      "Explore More. Worry Less.",
      "Weekend Warrior",
      "Happy Camper",
      "Beach Please",
      "Born To Explore",
      "Find Me Under The Stars",
      "The Mountains Are Calling",
    ],
  },
  {
    id: "gamer",
    label: "Gamer",
    keywords: ["game", "gamer", "gaming", "play", "video", "console", "stream", "twitch", "controller", "level", "respawn", "gg", "noob"],
    suggestions: [
      "Game Over? Insert Coin.",
      "Eat. Sleep. Game. Repeat.",
      "I Don't Age, I Level Up",
      "Born To Game, Forced To Work",
      "Player One",
      "GG",
      "Respawn In Progress",
      "Achievement Unlocked: Getting Out Of Bed",
      "Just One More Game...",
      "Don't Make Me Rage Quit",
      "Legendary Player",
      "Console Yourself",
      "In My Defense, I Was Left Unsupervised With A Controller",
      "Loading... Please Wait",
      "AFK — Away From Keyboard",
    ],
  },
  {
    id: "fitness",
    label: "Fitness",
    keywords: ["fitness", "gym", "workout", "exercise", "lift", "run", "yoga", "sport", "train", "muscle", "sweat", "fit"],
    suggestions: [
      "No Pain, No Gain",
      "Beast Mode: ON",
      "Stronger Than Yesterday",
      "Sweat Now, Shine Later",
      "Gym Hair, Don't Care",
      "Muscles In Progress",
      "Do It For The After Photo",
      "Train Insane Or Remain The Same",
      "Running On Empty",
      "Will Lift For Tacos",
      "I Flexed And The Sleeves Fell Off",
      "Yoga And Coffee Kind Of Day",
      "Sore Today. Strong Tomorrow.",
      "Leg Day Survivor",
      "My Warm-Up Is Your Workout",
    ],
  },
  {
    id: "work",
    label: "Work & Career",
    keywords: ["work", "office", "boss", "job", "career", "meeting", "coworker", "colleague", "monday", "remote", "wfh", "email", "deadline", "corporate"],
    suggestions: [
      "But Did You Die? (Monday Edition)",
      "I Survived Another Meeting That Could Have Been An Email",
      "Working From Home Champion",
      "Deadline? What Deadline?",
      "Living For The Weekend",
      "Corporate Rebel",
      "Out Of Office",
      "Powered By Deadlines And Panic",
      "This Meeting Is Boring",
      "I'd Rather Be Sleeping",
      "Professional Email Ignorer",
      "CEO Of Procrastination",
      "It's Giving Main Character At Work",
      "Please Do Not Disturb: Pretending To Work",
      "Another Day, Another Dollar (Before Taxes)",
    ],
  },
  {
    id: "custom",
    label: "Catchphrases",
    keywords: ["cool", "vibe", "aesthetic", "quote", "catchphrase", "slogan", "attitude", "mood", "energy", "style"],
    suggestions: [
      "Good Vibes Only",
      "Main Character Energy",
      "Stay Wild",
      "No Bad Days",
      "Living My Best Life",
      "Less Monday, More Summer",
      "Stay Weird",
      "Choose Happy",
      "Zero Chill",
      "Big Mood",
      "That's A Vibe",
      "Unbothered",
      "Plot Twist",
      "Do Your Thing",
      "Keep It Real",
    ],
  },
];

/**
 * Search suggestions by matching user intent against category keywords.
 * Returns the top matching categories with their suggestions, or falls back
 * to a mix from all categories if no keywords match.
 */
export function searchSuggestions(query: string): { categoryLabel: string; suggestions: string[] }[] {
  const q = query.toLowerCase().trim();

  if (!q) {
    // Return a curated mix of popular suggestions
    return TEXT_CATEGORIES.slice(0, 4).map((cat) => ({
      categoryLabel: cat.label,
      suggestions: cat.suggestions.slice(0, 5),
    }));
  }

  // Score each category by how many keywords match
  const scored = TEXT_CATEGORIES.map((cat) => {
    let score = 0;

    for (const keyword of cat.keywords) {
      if (q.includes(keyword) || keyword.includes(q)) {
        score += 2;
      }
    }

    // Also check if the query appears in any suggestion text
    const matchingSuggestions = cat.suggestions.filter((s) =>
      s.toLowerCase().includes(q)
    );
    if (matchingSuggestions.length > 0) {
      score += 1;
    }

    return { category: cat, score, matchingSuggestions };
  });

  // Sort by score descending
  scored.sort((a, b) => b.score - a.score);

  // Return top matching categories
  const topMatches = scored.filter((s) => s.score > 0).slice(0, 3);

  if (topMatches.length > 0) {
    return topMatches.map((m) => ({
      categoryLabel: m.category.label,
      suggestions: m.score >= 2
        ? m.category.suggestions // Full list for strong matches
        : m.matchingSuggestions.length > 0
          ? m.matchingSuggestions
          : m.category.suggestions.slice(0, 5),
    }));
  }

  // Fallback: return a mix from all categories
  return TEXT_CATEGORIES.slice(0, 3).map((cat) => ({
    categoryLabel: cat.label,
    suggestions: cat.suggestions.slice(0, 5),
  }));
}
