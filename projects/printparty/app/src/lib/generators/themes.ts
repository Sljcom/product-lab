// Theme word banks — 30+ words per theme for variety across regenerations

export const THEME_WORDS: Record<string, string[]> = {
  unicorn: [
    "Rainbow", "Magic", "Horn", "Glitter", "Stars", "Wings", "Sparkle",
    "Cloud", "Dream", "Fairy", "Wishes", "Moonbeam", "Shimmer", "Stardust",
    "Castle", "Treasure", "Pony", "Gallop", "Mane", "Hoof", "Meadow",
    "Crystal", "Pearl", "Prism", "Enchant", "Wonder", "Radiant", "Dazzle",
    "Celestial", "Twilight", "Moonlight", "Starlight",
  ],
  minecraft: [
    "Creeper", "Diamond", "Crafting", "Redstone", "Pickaxe", "Enderman",
    "Skeleton", "Zombie", "Sword", "Shield", "Furnace", "Anvil", "Chest",
    "Emerald", "Gold", "Iron", "Wood", "Stone", "Dirt", "Sand",
    "Nether", "Portal", "Village", "Cave", "TNT", "Bow", "Arrow",
    "Respawn", "Spawn", "Biome", "Mob", "Steve",
  ],
  dinosaur: [
    "T-Rex", "Raptor", "Triceratops", "Brachiosaurus", "Pterodactyl",
    "Stegosaurus", "Velociraptor", "Ankylosaurus", "Diplodocus", "Fossil",
    "Claw", "Roar", "Egg", "Hatch", "Prehistoric", "Jurassic", "Meteor",
    "Volcano", "Swamp", "Fern", "Scale", "Tail", "Horn", "Herbivore",
    "Carnivore", "Excavate", "Museum", "Ancient", "Species", "Bones",
  ],
  princess: [
    "Crown", "Castle", "Tiara", "Gown", "Wand", "Ball", "Prince", "Royal",
    "Kingdom", "Palace", "Throne", "Scepter", "Jewels", "Fairy", "Godmother",
    "Carriage", "Pumpkin", "Glass", "Slipper", "Mirror", "Dragon", "Tower",
    "Rescue", "Enchanted", "Forest", "Spell", "Potion", "Magic", "Quest",
    "Knight", "Moat", "Banquet",
  ],
  superhero: [
    "Cape", "Mask", "Power", "Villain", "Rescue", "Justice", "Speed",
    "Strength", "Shield", "Laser", "Fly", "Invisible", "X-Ray", "Team",
    "Sidekick", "HQ", "Signal", "Secret", "Identity", "Gadget", "Suit",
    "Origin", "Mission", "Victory", "Save", "Protect", "Brave", "Hero",
    "Legend", "Symbol", "Lair", "Battle",
  ],
  space: [
    "Rocket", "Planet", "Star", "Galaxy", "Moon", "Asteroid", "Comet",
    "Orbit", "Gravity", "Astronaut", "Telescope", "Nebula", "Black Hole",
    "Solar", "Lunar", "Mars", "Venus", "Saturn", "Jupiter", "Neptune",
    "Pluto", "Shuttle", "Station", "Satellite", "Meteor", "Cosmos",
    "Universe", "Milky Way", "Light Year", "Zero Gravity", "Spacewalk",
  ],
  ocean: [
    "Whale", "Dolphin", "Shark", "Coral", "Reef", "Wave", "Tide", "Shell",
    "Starfish", "Octopus", "Jellyfish", "Seahorse", "Turtle", "Crab",
    "Lobster", "Anchor", "Lighthouse", "Treasure", "Submarine", "Diver",
    "Seaweed", "Plankton", "Current", "Deep", "Bioluminescent", "Orca",
    "Manta", "Barracuda", "Pearl", "Abyss", "Mariana",
  ],
  jungle: [
    "Tiger", "Parrot", "Monkey", "Elephant", "Gorilla", "Leopard", "Toucan",
    "Sloth", "Anaconda", "Chameleon", "Jaguar", "Vine", "Canopy", "Fern",
    "Waterfall", "Tribe", "Explorer", "Compass", "Map", "Treasure",
    "Temple", "Ruins", "Insects", "Humidity", "Tropical", "Rainforest",
    "Bamboo", "Mango", "Cocoa", "Pineapple", "Coconut",
  ],
  halloween: [
    "Ghost", "Pumpkin", "Witch", "Bat", "Spider", "Skeleton", "Vampire",
    "Monster", "Haunted", "Candy", "Trick", "Treat", "Cauldron", "Broomstick",
    "Black Cat", "Graveyard", "Tombstone", "Cobweb", "Moon", "Howl",
    "Costume", "Lantern", "Scary", "Creepy", "Potion", "Curse", "Mummy",
    "Werewolf", "Zombie", "Frankenstein",
  ],
  christmas: [
    "Santa", "Reindeer", "Rudolph", "Snowman", "Elf", "Present", "Chimney",
    "Stocking", "Tree", "Ornament", "Tinsel", "Garland", "Star", "Angel",
    "Bell", "Wreath", "Holly", "Mistletoe", "Eggnog", "Cookies", "Sleigh",
    "North Pole", "Workshop", "Carol", "Candle", "Snowflake", "Mittens",
    "Scarf", "Gingerbread", "Nutcracker", "Wassail",
  ],
  animals: [
    "Lion", "Giraffe", "Elephant", "Zebra", "Penguin", "Panda", "Koala",
    "Kangaroo", "Bear", "Wolf", "Fox", "Deer", "Rabbit", "Squirrel",
    "Otter", "Beaver", "Owl", "Eagle", "Flamingo", "Peacock", "Gorilla",
    "Chimpanzee", "Hippo", "Rhino", "Crocodile", "Turtle", "Hedgehog",
    "Lynx", "Raccoon", "Moose", "Bison",
  ],
  sports: [
    "Soccer", "Basketball", "Baseball", "Football", "Tennis", "Golf",
    "Swimming", "Track", "Gymnastics", "Volleyball", "Hockey", "Rugby",
    "Cricket", "Badminton", "Cycling", "Boxing", "Wrestling", "Archery",
    "Fencing", "Diving", "Rowing", "Sailing", "Skiing", "Snowboard",
    "Skateboard", "Surfing", "Champion", "Trophy", "Medal", "Stadium",
  ],
};

export function getThemeWords(theme: string): string[] {
  const slug = theme
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, "");

  // Direct match
  if (THEME_WORDS[slug]) {
    return THEME_WORDS[slug] ?? [];
  }

  // Fuzzy: check if theme contains a known key or vice versa
  for (const [key, words] of Object.entries(THEME_WORDS)) {
    if (slug.includes(key) || key.includes(slug)) {
      return words;
    }
  }

  // Fallback: generic party words
  return [
    "Party", "Fun", "Games", "Friends", "Celebrate", "Joy", "Happy",
    "Cheer", "Balloon", "Confetti", "Cake", "Candles", "Gifts", "Music",
    "Dance", "Laugh", "Smile", "Together", "Special", "Amazing", "Best",
    "Awesome", "Fantastic", "Wonderful", "Brilliant",
  ];
}
