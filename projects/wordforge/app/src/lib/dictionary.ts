// WordForge dictionary module
// Uses a compact in-memory word set for fast validation
// Word list: ~5000 common English words (3-8 letters) for MVP
// In production: use a full ~170K word list as a static JSON

// Compact common English words (3-8 letters) for client-side validation
// This is a representative MVP word set — production would use a full dictionary
const WORD_LIST_RAW = `
act add age ago aid aim air all are arm art ask ate
bad bag ban bar bat bay bed big bit box boy bud bug
bus but buy cab can cap car cat cob cod cop cot cow cub cup cut
dad dam day den dew did dig dim dip dog dot dry dub dug
ear eat egg ego elf elm end era eve eye
fab fad fan far fat fax fib fig fin fit fix fog fox fry fun fur
gag gap gas gel gem get gig gin god got gum gun gut guy
had ham has hat hew him his hit hog hop hot hub hug hut
icy ill imp ink ion ire ivy
jab jag jam jar jaw jet jig job jog jot joy jug
keg kid kin kit
lab lad lag lap law lay led leg let lid lip lit log lop lot low
mad man map mar mat mew mid mob mop mud mug
nab nag nap net nip nob nod nor not now nun
oak oar odd ode off oil old one opt orb our out owe owl own
pad pan pap par pat paw pay pea peg pen per pet pig pin pit ply pod pop pot pow pro pub pug
rag ram ran rap rat raw ray red rep rim rob rod rot row rub rug rum rut rye
sad sag sap sat saw say sea set sew shy sip sir sit ski sky sly sob sod son sop sow spa spy sob sob
tab tan tap tar tax tea ten tip toe ton too top tow toy try tub tug tun
ugh urn use
van vat vow
wag war was wax web wed wig win wit woe wok won woo wow
yak yam yap yew you yow
zap zit
able acid aged also alto amen amid ante arch area army arty aunt
back bail bake bald ball band bane bank bare bark barn base bash bass bate bath bead beam bean bear beat beef been bell belt bend best bill bind bite blot blow blue blur boil bold bolt bond bone book boom boot bore born both bull bump burn bush bust byte
cafe cage cake call came camp cape card care cart case cash cast cave cent
chin chip clam clap clay clip clop clue coat code coil coin cold coma come cone cool cope cord core cork corn cost cozy crab cram crew crop cube cure curl
damp dark dart dash data date dawn dead deaf deal dear debt deck deed deep deer deft dell dent desk dial dice diet dike dime dine dips dire disk dive dock dole dome done door dork dose dote dove down drab drag draw drew drey drip drop drum dual duel duke dump dune dusk dust dyed
each earn ease east easy edge emit envy epic even evil exam exit
face fact fair fake fame farm fast fate fawn fear feat feed feel feet fell felt fern file fill film find fine fire firm fish fist flag flat flaw flea flit flow foam foil fold fond font food fool foot ford fore fork form fort foul four free from fuel full fume fury fuzz
gain gale game gash gate gave gaze gear geld germ gild give glad glee glen glib glob glow glue glum gnaw goal goat gone good goon gore gory gown grab gram gray grew grim grin grip grit grow grub gulf gull gust guts
hack hail hair hale hall halt hand hang hard hare harm harp hate haul have hawk head heap hear heat heel held helm help here hike hill hilt hive hive hole home hone hood hook horn hose host hour hove hull hump hung hunt hype
iced icon idle ills inch info into isle itch
jade jail jerk jest jink joke jolt jump junk just
keel keen kill kind king knee knit knob know
lace lack laid lake lame land lane lard lash late laud lawn lead leaf lean leap left lend lens lest levy lick lief lift like limb lime limp line link lion live load loaf loan lock loft loin look loom loot lore lose loss lost loud love lure lurk lust lyre
mace made maid mail main male mane mark mask mast mate math maze mead mean melt memo meow mesh mild mile mill mime mind mine mint mire mist moan moat mode mold mole molt moon mope more moss most mote moth mull myth
nail name nave navy neat need nest next nice nick nigh node note noun numb
okay omen once only onto open oral oven over
pace pack page paid pair pale palm pane park past path pave pawn peak peal pear peel peer pest pick pile pine pink pint pipe plod plot plow plug plum poet poll pond poof poor port pose pout pray prey prim prod prop pull pump pure push
rack rage raid rail rain rake ramp rank rant rash rate rave rays read real reap rear reed reel rein rely rent rest rice rich ride rift ring rink riot ripe rise risk road roam roar robe rock role roll roof room root rope rose rosy rout rule rune rush rust
sack safe sage sail sake sale salt same sand sane sang sank sash save seal seam seep self sell send sent serf shed shin ship shoe shop shot show sick side sigh sign silk sill silo sing sink site size skin skip slab slam slap slat slay sled slew slim slip slit slob sloe slop slot slow slug slum slur smug snow soak soap soar sock soil sold sole some song soon sore sort soul soup soar span spar sped spin spit spot spun spur stab star stay stem step stew stir stop stow stub stun such suit sung sunk sway swim swam
tail take tale tall tame tang tank tare task taut team tear teat teen tell tend term test text than that then they thin this thou tide tidy tile till time toad toed toil told toll tomb tong tore torn tour town trim trio trip true tube tuck tuff tuna tune turf turn tusk twin type
ugly undo unit upon used uses
vale vane vary vase vast veil vein vent very vest view vile vine vise volt vote
wade wage wail wait wake wane ward ware warm warn wart wary weld well went were west what when whim wick wide wile will wilt wind wine wing wink wipe wire wise wish wolf womb wood wool word work worm worn wove wrap
yard yarn yawn year yell your
zone zoom
anger apple arise asked audio avid awake awful
baker biker blade blank blast blaze bleat bless blimp bliss block bloke blown blunt blurb board boast boggy bolts bonus boost borst botch bound boxer braid brake brand brawl bread bread breed brick brink broad brook broke broom broth brown brute buddy built bunch burst butch
camel candy carry cause chain chair charm chase cheek cheer chess chest child china civil claim class clean clear clerk click climb cling clock clone close cloth cloud clump clunk coals cobra comet comfy comic comma conflict cough could count cover craft crane crash crave crawl creak creed creek creep crimp crisp cross crowd crown cruel crush crust cycle
daily dance daunt debut deeds dense depot devil dirty dizzy doubt downy draft drain drank drape dread dream dress drift drink drive drove dying
early eight elder enemy enter every excel exist extra
fable faint faith false fancy fared fault feast fewer fewer fifth fifty fifty fight filth final first fixed flair flank flair flank flare flash flask fling flood floor floss flyer fodder force forts found frame frank fraud fresh frenzy frill frizz front frost froth frugal frost
ghost giant gloat gloom glory gloss glove gorge grace grade graft grand grant grape grasp grave graze greed green greet grind groan groin groove group grout grove growl guise
habit happy harsh hasty havoc hazel heard heart hearty heave hedge heist herald heron hilly hitch hoard hobby holly honor horse hover human humid hyena hyper
ideal image imply index infer inner input inter itch ivory
jazzy jewel joust juice jumpy
kayak kiddo kitty knack kneel knife knock known
label lance large laser latch later laugh lazer layer leapt leave legal lemon level light limit lingo lists lofty logic loose lousy loyal lucid lucky
magic major maker mammal manga manor maple march march march march mason match mayor mealy melee melon mercy merit messy metal might miner minor misgive model mongo month moody moral mourn muddy music musky musty
nasty naval nerve night ninja noble noisy north notch novel nudge nymph
occur offer often olive optic orbit orchid other outdo oxide
paint panel panic paper party paste patch pause pearl penny petal pilot pitch pixel pixie plain plane plant plate plaza plead pleat pluck plumb plume plump plunge plunk plush polka poppy porch posed pouch pound power prank prism prize prove prowl prune psalm pudgy puppy purse
quack quark quell query quest quick quiet quirk quota quote
rainy rally ramen raven reach realm recoil recur repay repeal reset risen rivet robot rodeo rouge rough round route rowdy rugged ruler rural
sadly salad scald scalp scant scape scare scarf scene scone scoop score scorn scout scram scrap scuff serve seven shade shake shall shame shape share shark shark sharp sheen shelf shell shine shirt shock shore short shout shrub siege silly since sixty slave slavic sleep sleeve slick slide slime slogan sloth smart smash smart smite smoke snack snare sniff snort solar solid solve spare spare spark spell spend spice spine spine spire spite splat split spook spool spray sprig squad squat stain stair stalk stall stamp stand stark start stash state steal steam steel steep steer stick stiff stink stir stock stomp stone storm story stout sting stray stray strip strut stuck stump sunny super swear sweat sweep sweet swift swipe swirl sword synth
table taint talon taste tense theft theme these thick thorn those tight timer tinder tithe title today toffy token topic torch total touch tough towel tower toxic trace track trail train trait tramp trash tray treat trial trial trick trim troop trout truck trump tryst tumid tummy tuner tweak tweet twice twist
under unfit union untie untrue upset urban usage
valid valor value viral virus vivid vocal voice
wafer wager waist waltz waste watch water weave weary wedge weeds weigh weird whale wheat wheel where while whirl white whole whoop widen widow windy witch witty woman woken woody world worry would wound wreck wrong wrote
yacht yearn yield young yours youth
zesty zippy
`.trim()

// Build the word set for O(1) lookups
let wordSet: Set<string> | null = null

function getWordSet(): Set<string> {
  if (!wordSet) {
    wordSet = new Set(
      WORD_LIST_RAW
        .split(/\s+/)
        .filter(w => w.length >= 3)
        .map(w => w.toUpperCase())
    )
  }
  return wordSet
}

export function isValidWord(word: string): boolean {
  if (word.length < 3) return false
  return getWordSet().has(word.toUpperCase())
}

export function getDictionarySize(): number {
  return getWordSet().size
}
