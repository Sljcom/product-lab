export const CIRCLE_CATEGORIES = [
  { value: "book-club", label: "Book Club", emoji: "\u{1F4DA}" },
  { value: "running", label: "Running Group", emoji: "\u{1F3C3}" },
  { value: "craft", label: "Craft Community", emoji: "\u{1F9F6}" },
  { value: "study", label: "Study Group", emoji: "\u{1F4DD}" },
  { value: "neighborhood", label: "Neighborhood", emoji: "\u{1F3E1}" },
  { value: "gaming", label: "Gaming", emoji: "\u{1F3AE}" },
  { value: "fitness", label: "Fitness", emoji: "\u{1F4AA}" },
  { value: "creative", label: "Creative Arts", emoji: "\u{1F3A8}" },
  { value: "general", label: "General", emoji: "\u{2B50}" },
] as const;

interface CircleTemplate {
  topics: { name: string; slug: string; description: string }[];
  welcomePost?: { title: string; body: string };
}

export const CIRCLE_TEMPLATES: Record<string, CircleTemplate> = {
  "book-club": {
    topics: [
      { name: "Current Read", slug: "current-read", description: "Discussion about the book we're reading now" },
      { name: "Recommendations", slug: "recommendations", description: "Share books you think the group would love" },
      { name: "General", slug: "general", description: "Anything and everything" },
    ],
    welcomePost: {
      title: "Welcome to our Book Club!",
      body: "Hey everyone! This is our new home for book discussions, recommendations, and meetup planning. Feel free to introduce yourself and share what you're currently reading!",
    },
  },
  running: {
    topics: [
      { name: "Runs & Routes", slug: "runs-routes", description: "Share routes, plan group runs" },
      { name: "Training Tips", slug: "training-tips", description: "Advice, techniques, and gear talk" },
      { name: "General", slug: "general", description: "Anything and everything" },
    ],
    welcomePost: {
      title: "Welcome to the Running Group!",
      body: "Welcome runners! Use this space to share routes, plan group runs, and swap training tips. Let's hit the pavement together!",
    },
  },
  craft: {
    topics: [
      { name: "Show & Tell", slug: "show-and-tell", description: "Share your latest creations" },
      { name: "Tips & Techniques", slug: "tips-techniques", description: "Share what you've learned" },
      { name: "General", slug: "general", description: "Anything and everything" },
    ],
    welcomePost: {
      title: "Welcome Crafters!",
      body: "Welcome to our craft community! Share your creations, swap techniques, and get inspired. Can't wait to see what everyone is working on!",
    },
  },
  study: {
    topics: [
      { name: "Study Materials", slug: "study-materials", description: "Share notes, resources, and links" },
      { name: "Questions", slug: "questions", description: "Ask and answer study questions" },
      { name: "General", slug: "general", description: "Anything and everything" },
    ],
    welcomePost: {
      title: "Welcome to the Study Group!",
      body: "Welcome! Share study materials, ask questions, and help each other succeed. Let's learn together!",
    },
  },
  neighborhood: {
    topics: [
      { name: "Announcements", slug: "announcements", description: "Important updates for the community" },
      { name: "Events & Meetups", slug: "events-meetups", description: "What's happening in the area" },
      { name: "General", slug: "general", description: "Anything and everything" },
    ],
    welcomePost: {
      title: "Welcome Neighbors!",
      body: "This is our neighborhood hub. Stay updated with announcements, local events, and community discussions. Say hello and introduce yourself!",
    },
  },
  general: {
    topics: [
      { name: "General", slug: "general", description: "The main discussion space" },
      { name: "Introductions", slug: "introductions", description: "Say hello and introduce yourself" },
    ],
    welcomePost: {
      title: "Welcome to the Circle!",
      body: "Welcome everyone! This is our community space. Start by introducing yourself in the Introductions topic!",
    },
  },
};

export const MAX_FREE_MEMBERS = 50;
export const MAX_FREE_CIRCLES = 1;
export const APP_NAME = "NestCircle";
