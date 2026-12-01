"use strict";

const vocabularies = {
  standard: `
    able about above absent accept across act action active actor actual add address admire admit adult
    advice affair afford afraid after again against age agency agent agree ahead aid aim air airport
    alarm album alert alike alive all alley allow almost alone along aloud already also alter always
    amazing amber among amount amuse anchor ancient and angel angle angry animal ankle another answer ant
    any anyone apart appear apple apply apron arch area argue arm army around arrange arrest arrive arrow
    art artist as ash aside ask asleep asset assist assume at athlete atlas atom attend attic august aunt
    author autumn avenue avoid awake award aware away awkward baby back bacon bad badge bag bake bakery
    balance balcony ball balloon bamboo band bandage bang bank banner bar barely barn barrel base
    baseball basic basil basin basis basket bat batch bath battery bay beach bead beak beam bean bear
    beard beat beauty because become bed bedroom bee beet beetle before begin behind being bell belly
    below belt bench bend beneath berry beside best better between beyond bicycle big bike bill bin bind
    bird birth biscuit bit bite bitter black blade blame blank blanket blast blaze bleach bleed blend
    bless blind blink block bloom blossom blow blue blunt blur blush board boast boat body boil bold bolt
    bomb bond bone bonus book boost boot booth border born borrow boss both bother bottle bottom bounce
    bound bow bowl box boy brace bracket brain brake branch brand brass brave bread break breakfast
    breath breathe breeze brew brick bride bridge brief bright brilliant bring brisk broad broccoli
    broken bronze broom brother brown brush bubble budget buffalo build bulb bulk bull bullet bump bunch
    bundle bunny burger burn burst bury bus bush business busy butter button buy buzz cab cabin cabinet
    cable cactus cage cake calendar call calm camera camp campus can canal cancel candle candy canoe
    canvas cap cape capital captain car carbon card care career cargo carpet carrot carry cart carton
    carve case cash cast castle cat catch cattle caught cause cave cedar ceiling celery cell cement cent
    center cereal certain chain chair chalk chance change channel chapter charge charm chart chase chat
    cheap check cheek cheese chef cherry chest chew chick chicken chief child chili chill chimney chin
    chip choice choose chop chord chorus chose chunk churn cider circle city claim clam clamp clap clash
    clasp class classic clay clean clear clerk clever click cliff climb cling clip clock close cloth
    clothes cloud clue coach coal coast coat coffee coil coin cold collar collect color comb come comedy
    comfort comic common company compare compass compete complete complex concert conduct cone confirm
    connect consider contain contest continue control cook cookie cool copper copy coral cord core cork
    corn corner correct cost cotton couch could count counter country county couple courage course court
    cousin cove cover cow cozy crab crack cracker cradle craft crane crash crate crawl crayon crazy cream
    create credit creek crest crew cricket crisp crop cross crouch crow crowd crown cruise crumb crush
    crust cry crystal cube cucumber cue cuff cup cupboard cure curious curl currency current cursor
    curtain curve cushion custom cut cycle dad daffodil daily dairy daisy damage damp dance dare dark
    dart dash data date daughter dawn day daze deal dear death debate debt decade decay decide deck
    declare decline deep deer defend define degree delay delete deliver demand denim dense dentist deny
    depart depend deposit depth deputy derive desert design desire desk dessert detail detect device dial
    diamond diary dice did diet differ digest digital dill dim dime dine dinner dip direct dirt dirty
    dish disk dismiss display distance divide dizzy do dock doctor dodge does dog doll dollar dolphin
    dome donate done donkey donut door double doubt dough down dozen draft drag dragon drain drama drank
    drape draw drawer dream dress dried drift drill drink drip drive driver drop drove drum dry duck due
    dull dune during dusk dust duty dwell dye each eager eagle ear early earn earth ease east easy eat
    echo edge edit educate eel effect effort egg eight either elbow elder elect element eleven elk else
    email embrace emerge emotion employ empty end enemy energy enforce engine enjoy enough enroll ensure
    enter entire entry equal equip era erase error erupt escape estate even evening event ever every
    exact exam example exceed except excite excuse execute exist exit expand expect expert explain
    explore export expose express extend extent extra eye fable fabric face fact factor fade fail fair
    faith fake fall false fame family famous fan fancy far farm farmer fashion fast fasten fat fatal fate
    father fault favor fear feast feather feature feed feel feet fell felt fence fern ferry fertile fetch
    fever few fiber fiddle field fierce fifteen fig fight figure file fill film final find fine finger
    finish fire firm first fish fist fit five fixed fizz flag flake flame flash flask flat flavor flaw
    flax flee fleet flesh flew flex flick flight fling flint flip float flock flood floor flour flow
    flower fluid flute fly foam focus fog foil fold folk follow food foot force forest fork form formal
    former forth fortune forty forward fossil foster found fountain four fox fraction fragile frame fresh
    friend fringe frog from front frost frosty frozen fruit fry fuel full fumbling fun funding funny fur
    future fuzzy gain galaxy gale gallery gallon game gap garage garden gate gather gave gaze gear gecko
    gem gender generous genre gentle germ gesture get giant gift ginger give glad glance glare glass
    gleam glide glimpse globe glove glow glue goat goes gold golf gone good goose got govern gown grab
    grace grade gradual graduate grain grape graph grasp grass grate gravel gravy gray graze grease great
    greedy green greet grew grey grid grief grill grim grin grind grip grit groan grocery groom groove
    gross ground group grove grow grown growth grub guard guess guest guide guilt guitar gulp gum gust
    gut guy gym habit had hail hair half hall halt ham hammer hammock hamper hamster hand handle hanger
    happen happy harbor hard hardly hare harm harsh harvest hat hatch hate haul have hawk hay hazard
    hazel he head heal health heap hear heard heart heat heater heaven heavy hedge heel height held
    helmet help her herb herd here hero hers herself hidden hide high hike hill him himself hinge hint
    hip hire his hiss history hit hobby hockey hold hole holiday hollow home honest honey hood hook hoop
    hop hope horn horse hose host hot hotel hour house hover how hug huge human humble humor hundred
    hunger hungry hunt hurry hurt hush husky hut hymn ice icon icy idea ideal identify idle idol if
    ignore ill image imagine impact imply import impress improve impulse in inch include income indeed
    indoor infant inform ink inlet inner input insect inside inspect install instant instead intact
    intend intent into invent invest invite involve iris iron island issue it item itself ivory jacket
    jade jaguar jail jam jar jasmine jaw jazz jeans jelly jet jewel jig job jog join joint joke journal
    journey joy judge juice juicy july jump jungle junior juniper jury just kayak keen keep keeper kept
    kernel ketchup kettle key keyboard kick kid kidney kind king kiosk kiss kit kitchen kite kitten knee
    kneel knew knife knight knit knock knot know known koala label labor lace lack ladder ladle lady lag
    laid lake lamb lamp land lane language lantern lap large lark laser last latch late later laugh
    launch laundry lava law lawn layer lazy lead leaf leak lean leap learn leave lecture led left leg
    legal leisure lemon length lens lentil less lesson let letter level lever library lid lie life lift
    light like lilac limb lime limit line linen link lion lip liquid list listen lit little live lizard
    load loaf loan local locate lock lodge log logic lonely long look loop loose lose loss lost lot loud
    lounge love low loyal luck lucky luggage lumber lunar lunch lung lure lush luxury lynx lyric machine
    made magic main major make maker mall malt mammal manage mango manor many map maple marble march mare
    margin mark market marsh mask mass master mat match material math matter mature maximum may maze
    meadow meal mean measure meat medal media medical meet melody melt member memory mend mental mention
    menu mercy merge merit merry mesh mess metal method middle might mild mile milk mill mind mine
    mineral minimum minor mint minus minute mirror miss mist mix mixed mobile model modern modest moist
    mold moment money monitor monkey month mood moon mop moral more morning moss most motel moth mother
    motion motor mound mount mountain mouse mouth move movie much mud mug mule multiply muscle museum
    mushroom music must mute mutual my myself myth nail name nap napkin narrow nation native natural
    nature naval near nearby neat neck need needle neglect neighbor neon nephew nerve nest net network
    never new news next nice niece night nine noble nod noise noon nor normal north nose nostril not note
    notice novel now nugget numb number nurse nut nutmeg nylon oak oar oasis oat obey object occur ocean
    odd odds of off offer office often oil okay old olive on once one onion online only onto open opera
    opinion oppose option orange orbit order ordinary organ origin other otter ought our ours out outer
    outlet outline output outside oval oven over owe owl own owner ox oxygen oyster ozone pace pack
    package packet pad paddle page paid pail pain paint painter pair palace pale palm pan panda panel
    panic pantry pants paper parade parent park part party pass past pasta paste patch patent path patio
    patrol pattern pause paw pay pea peace peach peak peanut pear pearl pebble peck pedal peek peel peer
    pen penalty pencil penny pepper percent perch perfect perform period permit person pet petal phone
    photo phrase piano pick pickle picture pie piece pier pig pigeon pile pill pillow pilot pin pinch
    pine pink pint pioneer pipe pit pitch pizza place plain plan plane planet plank plant plastic plate
    play player plaza plead please pledge plenty plot plow plug plum plume plunge plus pocket poem poet
    poetry point polar pole police polish polite poll pond pony pool poor pop popular porch pork port
    porter portion portrait pose position possess post pot potato pottery pound pour powder power praise
    prank pray preach prefer prefix prepare present press pretty prevent price pride priest primary prime
    prince print prior prison private prize probably problem proceed process produce product program
    project promise promote prompt proof proper property propose protect proud prove provide prune pry
    public pulse pump pumpkin punch pupil puppy pure purple purpose purse pursue push put puzzle quack
    quail quake quality quantity quarrel quarry quarter queen query quest question quick quiet quilt
    quite quiz quota quote rabbit race rack radar radio raft rage rail railway rain raise rake rally
    ranch range rank rapid rare rate rather ratio raw ray razor reach react read ready real really rear
    reason recall receive recent recipe record recover recycle red reduce refer refine reflect reform
    refuge refuse regard region regret regular reject relate relax relay release relief rely remain
    remark remedy remember remind remote remove renew rent repair repay repeat replace reply report
    rescue reserve reset resist resolve resort rest restore result retain retire retreat return reveal
    review revise reward rhyme rhythm rib ribbon rice rich riddle ride ridge right rigid rim ring rinse
    riot ripe rise risk ritual rival river road roam roar roast robe robin robot rock rocket rod rodeo
    role roll roof room root rope rose rough round route row royal rub rubber ruby rude rug ruin rule
    ruler rumor run runner rural rush rust rusty rye sad saddle safe safety said sail salad sale salmon
    salsa salt same sample sand sandal sandwich sang sank sat satin sauce save saw say scale scan scare
    scarf scatter scene scent school science scissors scoop scooter scope score scout scrape scratch
    scream screen screw script scrub sea seal search season seat second secret section secure seed seek
    seem seen select self sell send senior sense sent sentence series serve service session set settle
    setup seven sew shade shadow shaft shaggy shake shall shallow shampoo shape share shark sharp shave
    shawl she shed sheep sheer sheet shelf shell shelter shield shift shine shiny ship shirt shock shoe
    shone shook shoot shop shore short shot should shoulder shout shove shovel show shower shrimp shrink
    shrub shrug shut shy sick side sight sign signal silent silk silly silver similar simple simply since
    sing single sink sip sir siren sister sit site size skate sketch ski skies skill skin skip skirt
    skull sky skyward slab slack slam slap slash slate sled sleek sleep sleeve slept slice slick slide
    slight slim sling slip slope slow slug slush sly small smart smash smell smile smog smoke smooth
    snack snag snail snake snap snare sneak sneeze sniff snip snow snug soak soap soar sob soccer sock
    soda sofa soft soil solar sold sole solid solo solve some song soon sore sorry sort soul sound soup
    sour source south space spare spark speak spear special species speech speed spell spend spent spice
    spicy spider spill spin spine spiral spirit spit splash split spoil spoke sponge spoon sport spot
    spray spread spring sprint sprout spruce spun spur spy squad square squash squat squeeze squid
    squirrel stable stack stage stain stair stake stale stalk stall stamp stance stand staple star stare
    start starve state static station status stay steak steal steam steep steer stem step stew stick
    stiff still sting stir stitch stock stole stone stood stool stop store storm story stove straight
    strain strand strange strap straw streak stream street strength stress stretch strict stride strike
    string strip stripe strive stroke stroll strong struck stuck student studio study stuff stumble stump
    stun stunt sturdy style subject submit subtle subway success such sudden suede suffer sugar suggest
    suit suite sulfur sum summer summit sun sunny sunset super supper supply support suppose sure surf
    surface surge survey survive suspect suspend swallow swam swamp swan swap swarm sway swear sweat
    sweep sweet swell swept swift swim swing swirl switch sword swung syllable symbol syrup system table
    tablet tack tackle tag tail take tale talk tall tame tan tank tap tape target task taste taught taxi
    tea teach team tear tease teen tell temper temple ten tend tender tennis tent term test text than
    thank that the their them theme then theory there these they thick thief thin thing think third
    thirst this thorn those though thought thread three threw thrill throat through throw thumb thunder
    thus tick ticket tide tidy tie tiger tight tile till tilt timber time timid tin tiny tip tire tired
    tissue title to toast today toe together token told tomato tone tongue tonight too took tool tooth
    top topic torch toss total touch tough tour toward towel tower town toy trace track tractor trade
    traffic trail train tram trap trash travel tray treat tree trek trend trial tribe trick tried trim
    trio trip trophy trouble truck true trunk trust truth try tub tube tuck tune tunnel turn turtle tusk
    tutor twelve twenty twice twig twins twist two type typical ugly umbrella unable uncle under undo
    unfair unfold uniform union unique unit unite unity universal unknown unless unlike unlock unpack
    until unusual up update upon upper upright upset upward urban urge urgent us use used useful user
    usual utility utmost vacant vacuum vague valid valley value van vanish vapor vary vase vast vault
    vehicle veil vein velvet vendor venture verb verdict verify verse version very vessel vest veteran
    veto via viable video view village vine vinyl viola violet violin virtual virus visa visible vision
    visit visual vital vivid vocal voice volume vote vowel voyage wade waffle wage wagon waist wait wake
    walk wall walnut wand wander want ward warm warmth warn was wash wasp waste watch water wave wax way
    we weak wealth wear weather weave web wedge week weekend weigh weight weird welcome welfare well went
    were west wet whale wheat wheel when where whether which while whisk whisper white who whole whom
    whose why wick wide width wife wild will willow win wind window wine wing wink winner winter wipe
    wire wisdom wise wish with within without woke wolf woman won wonder wood wooden wool word wore work
    worker world worm worn worry worse worst worth would wound woven wrap wrapped wreck wrench wrist
    write writer written wrong wrote xylophone yard yarn yawn year yearly yeast yell yellow yes yesterday
    yet yield yoga yogurt yolk you young your youth zebra zero zest zinc zip zipper zone zoo zoom
  `.trim().split(/\s+/),
  hard: `
    abecedarian abiogenesis abjuration abnegation abrogation absolutism absorptivity abstemious
    abstention abstractionism abstruseness acanthaceous accretionary acculturation acetabulum
    achromatopsia acidophilic acrocentric actinometer adiabatically adumbration adventitious aestivation
    agglutinate aggrandizement alabastrine alexandrine allopatric allotropic amanuensis amortization
    amphibology amphitheater anachronistic anadromous anastomosis anemometer anfractuous anisotropy
    antediluvian antepenultimate anterograde anthracite anthropocentric anthropogenic anthroponymy
    anticyclonic antidromous antinomianism antiphonal antiquarian antithetical antitranspirant aphoristic
    apiculture apocryphal apocryphally apogeotropic apoplectic apothecaries appendicular apperception
    apposition approbation aquiferous arachnology arbitrageur arborescent architectonic aristocratic
    arpeggiation arrhythmia asceticism ascription asseveration astigmatism asymmetrical asymptotic
    atavistically attenuation attribution auspiciously authoritarian autochthonous autocorrelation
    autodidactic automorphism autotrophic axonometric azimuthally bacteriology balderdash balustrade
    barometric bathymetry bathypelagic bathyscaphe belligerence bibliographic bibliomancy bifurcation
    bilateralism biocentrism biodistribution biogeography bioluminescent biomagnification biomimicry
    bioremediation biosynthesis borosilicate bougainvillea bourgeoisie brachiopod bradycardia
    bronchoscope cacophonous calendrical calligraphic calorimeter calumniation campanology canonicity
    capacitance capillarity capitulation capriciousness cardiograph cartilaginous cartographer
    castellated cataleptic cathodoluminescence centrifugal centripetal cephalopod chalcedony charlatanry
    chemosynthesis chirurgical chromaticity chromatography chromosphere chrysanthemum cicatrization
    circumambient circumlocution circumnavigate circumscribe circumspection citriculture clairvoyance
    claustrophobia clavichord climatology coagulation coalescence collimation colloquialism coloratura
    combinatorial commensalism commensurability commiserate compatibilism complementarity concatenation
    concentricity concertmaster concessionaire conciliatory concomitance concordance conflagration
    conformation conjectural connoisseurship consonance consubstantial contraindication contrapuntal
    contravention contumacious convalescence conviviality convocation convolution corporeality
    corroboration corrugation countermelody counterpoint crepuscular crystallography cumulonimbus
    curvilinear cyanobacteria cyclohexane cytoplasmic dactylology declamation declination deconvolution
    decrescendo defibrillator deglaciation deindustrialization delineation demarcation dendrochronology
    denotation derogatory desalination dexterously diacritical diagonalization diamagnetic diaphanous
    dichotomous dichromatism diffraction diffusivity dilettante dinoflagellate diplodocus disambiguation
    disarticulation discriminant disequilibrium disfluency disinclination dispassionate disquietude
    disquisition dissertation dissonance divination divisibility dorsoventral dramaturgical dynamometer
    dysprosium ecclesiastical eclecticism econometric edification effervescence egalitarian
    electrodynamics electromagnetic electrophoresis eleemosynary elucidation encephalogram
    enfranchisement entomological epeirogenic ephemerides epidemiology epiglottis epiphenomenal
    epiphenomenon epistemically epistemological epistolary equanimous equilibrating ergodicity
    erythrocyte escarpment esotericism ethnography etymological eukaryotic euphemistic evanescent
    exactitude excrescence existential exoplanetary expectorant explication expressionism extemporaneous
    extensibility exteriority extrapolation factionalism factorization falsifiability ferromagnetic
    filamentous fluorescence fluoroscopic foraminifera forbearance frangibility frontispiece fulguration
    functionalism gallinaceous galvanometer gastronomical genealogical geochemistry geodetically
    geomagnetic geomorphology gesticulation glaciology glycoprotein goniometer granularity gravimetric
    gregarious griffonage gymnosperm hagiography harlequinade heliocentric heliosphere herbaceous
    hermeneutics heterochromia heterodoxy heterogeneity heterogeneous hierarchical hieroglyphic
    hippocampus historiography holographic homeostasis homogeneity homologous homonymous horticulture
    hybridization hydrodynamics hydrography hydrophilic hydroponics hydrostatic hygrometer hygroscopic
    hyperbolic hypotenuse ichthyological iconoclasm iconographic idiosyncrasy idiosyncratic immiscible
    immutability impermeable implicature impressionism improvisation incandescence incertitude
    inchoateness incommensurable incongruity incongruous inconsequential indefatigable indeterminacy
    inductance ineffability ineluctable infallibility infinitesimal inflectional insouciance
    intelligibility intercalation interoperability interpolation interspecific interstitial
    intramolecular intransigent intransitive invariance invertebrate ionization iridescence
    irreducibility irrefragable irreproachable isolationism isomorphic isothermal isotopically jocularity
    judicature jurisprudence juxtaposing juxtaposition kaleidoscope kinesiology kinesthetic labyrinthine
    lacertilian lachrymatory lacustrine lateralization latitudinal lepidopterist lexicalization
    lexicography lithographic lithosphere logarithmic logographic longitudinal loquaciousness
    luminescence luminiferous luminosity macrobiotic macroscopic magnanimity magnetosphere magniloquent
    malediction malleability malocclusion marginalia matrilineal mechanistic megafaunal melancholia
    mellifluousness meridional metallurgical metamorphic metamorphosis meteorology meticulous metronomic
    microbiology microclimate microcosmic microscopy mineralization misattribution mitochondria
    monasticism monochromatic monochromatism monolingual monolithic morphology multilateral multiplicity
    multivalent mutability myelination myrmecology neoclassical neologistic nephrology neutralization
    nomenclatural nomenclature nonchalantly nonconformist nonfigurative nonlinearities nucleation
    nucleotide numismatics obdurately obfuscation obfuscatory obliteration obscuration obsequiousness
    obsolescence occidental oceanography octahedral odontology oligarchic omnidirectional omniscience
    onomatopoeia ontological opprobrious orchestration orchidaceous ordination ornithologist orthographic
    oscillation ostentatious osteological oxygenation palaeography paleontology palimpsestic pantographic
    paradoxical parallelogram paramagnetic parenthetical pasteurization patrilineal pellucidity
    peninsular peregrination peremptory perfunctory periglacial periodontal peripatetic permeability
    peroxidase perpendicular persiflage perspicacious perspicacity perturbation petroglyph petrological
    pharmacology philanthropy phosphorescence phosphorescent photosphere photosynthesis phototropic
    phylogenetic placentation plenipotentiary pleochroism pleonastic polarizability polycarbonate
    polychromatic polyhedral polymorphism polynucleotide polysaccharide ponderously postindustrial
    postposition preambular precipitous predestination predicative preponderance prerogative
    presupposition primordial principality prismatically prognostication proliferation proprietorial
    prosodically proteolytic protrusible provenance pterodactyl pulchritude punctilious pusillanimous
    pyrotechnics quadrangular quadrature quadrilateral quadrupedal quaternary quiescence quincuncial
    quintessential radiography radiometric radiotherapy recalcitrance recapitulation reciprocity
    reconnaissance recrudescence rectification recuperation reforestation refraction remediation
    reminiscence renunciation repercussion reproducibility restitution resumption reticulation
    retinopathy retrogression reverberation rhinoceros rhododendron ribonucleic rumination saccharine
    salinometer sarcophagus scholasticism scintillating scintillation scintillometer sclerophyllous
    seismogram seismograph semiconductor sequestration serendipity sesquipedalian sociolinguistics
    solipsistic solubility somnambulist sonography spectrograph spectrometer spectroscopy speleology
    spheroidal sphygmomanometer stalactite stalagmite staurolite steganography stereochemistry
    stereographic stochastic stratification stratigraphic stratosphere structuralism subduction
    sublimation subliminal submicroscopic subsidence subterranean supererogatory superfluous superlative
    superposition supersaturated suprachiasmatic surreptitious susceptibility syllabification symplectic
    synchronicity synecdoche synecdochic synesthesia tachograph tangential taxidermist telegraphic
    temporality tergiversation terrestrial tessellation tetragonal tetrameter thaumaturgic thermodynamic
    thermoelectric thrombocyte topography topological tractability transatlantic transcendence
    transcutaneous transduction transfiguration transmutation transpiration transubstantiation
    transversal triangulation trigonometric trilateration trilobites troposphere ubiquitous ultraviolet
    uncharacteristic undercurrent undulating unequivocally unilateral unmitigated unsaturated
    urbanization utilitarian variegated vascularity velocimeter ventricular verisimilitude vernacular
    vesiculate vicissitude vivaciously volcanology wainscoting welterweight xenobiotic xerophytic
    xylophonist zooplankton zygomorphic
  `.trim().split(/\s+/),
  code: `
    abort absolute abstract abstraction access accessibility accessor accumulator acyclic adapter address
    adjacency aggregate aggregation algorithm alias allocate allocation allocator alpha ancestor
    annotation anonymous architecture archive argument arithmetic arity array artifact ascii assembler
    assembly assert assertion assignment associative async atom atomic attribute audit authenticate
    authentication authorization autocommit autocomplete automaton autosave autoscaling availability
    await backbone backend backoff backpressure backpropagation backspace backup backward bandwidth
    barrier base baseline basename batch benchmark bidirectional bigint binary binding bit bitmap bitmask
    bitset bitwise blob block blocking boolean bootstrap bottleneck boundary branch breakpoint browser
    bucket buffer build builder builtin bundle bundler bytearray bytecode byteorder bytes bytestring
    cache call callable callback callee caller canonical capacity capture cardinality case cast category
    certificate chain channel character charset checked checkout checksum child chunk ciphertext class
    classifier cleanup clear client clipboard clock clone closure cluster coalesce codec codepoint
    cohesion cold collate collation collect collector column combinator comment commit compact comparator
    compare compatible compilation compile compiler complement completion component compose composite
    composition compression compute concatenate concurrency concurrent condition conditional config
    configuration configure conflict connect connection consistency const constant constructor consumer
    container contention context continuation contract controller conversion convert cookie coordinator
    copy core coroutine correctness counter coverage credentials critical cursor cycle cyclic daemon
    dangling dashboard data database dataclass dataframe datagram dataset datatype deadlock debounce
    debug debugger decimal declaration declare decode decoder decorator decrement decrypt decryption
    deduplicate default defer deferred define definition delegate deletion delimiter demultiplex density
    dependency deploy deployment deprecate deprecation dequeue dereference descendant descent descriptor
    deserialize design destructor detached detect deterministic device diagram dictionary diff digest
    digit dimension directive directory disable discard disconnect discovery disjoint disk diskette
    dispatch dispatcher dispose distinct distributed distribution divisor document domain double download
    driver dual duplicate duration dynamic eager edge editor effect elapsed element else embed embedding
    emit emitter empty enable encapsulate encapsulation encode encoder encoding encrypt encryption endian
    endpoint engine enqueue entity entry enum enumeration environment epoch equality equals erase escape
    evaluator event exception executable execute execution executor exists exit expand explicit exponent
    exponential export expression extension extent extern external extract factory failure fallback false
    family fanout fault feature federation fetch field file filename filepath filesystem filter final
    finalize fingerprint finite firmware fixture flag flatten float floating flush fold folder footer
    foreground fork form format formatter framework freelist frequency frontend frozen fulltext function
    functional functor future garbage gateway generalization generate generator generic getter glyph
    grammar graph grayscale greedy grid group guard guest guid gzip handle handler handshake hardware
    hash hashcode hashmap hashset hashtable header heap heartbeat hexadecimal hierarchy histogram hit
    hook horizontal host hostname hotfix hotkey hydration hypermedia hypervisor icon idempotence
    idempotent identifier identity idle image immutable implementation implicit import increment
    indentation index indicator indirect indirection inference infix inflate inheritance inherited
    initializer injection inline inner inode input insertion inspect inspection inspector install
    instance instruction integer integration integrity interface interleave intern internal internet
    interpreter interrupt intersection interval introspection invalidate invariant inverse invocation
    invoke iterable iteration iterator job join journal json jump kernel key keyframe keypress keystore
    keyword label lag lambda latency launch layer lazy leaf leak lease lexer lexical lexicon library
    lifecycle lifetime line linear linkage linker lint list listener literal loader locale localize
    location lock locking logfile logging logical login logout lookup loop lowercase machine macro main
    maintain manifest manual mapping markdown markup mask master matching matrix maximum measure
    memoization memory memtable menu merge message metaclass metadata method metric microcode
    microservice middleware migrate migration millisecond minify minimum mismatch mixin mock model
    modifier modular module monitor monorepo monotonic mount multicast multimap multiplex multiplicity
    mutable mutation mutex name namespace nanosecond native navigate navigation nearest negate nested
    nesting netmask network neuron newline node noise nonce nonempty nonzero normalize notation
    notification notify null nullable numeric object observer octal octet offline offset omit opaque
    opcode operand operator optimize optimizer optional ordering ordinal organize origin orphan outcome
    outer output overflow overlay overload override overwrite ownership packet padding page paginate
    pagination palette parallel parameter parameterize parent parse parser partition pass passphrase
    password patch pathname pattern payload peer pending percentile performance persist persistence
    persistent pipeline pixel placeholder plaintext planner platform plugin pointer poll polling
    polymorphism pool pooling populate popup port portable postfix precision precompile predecessor
    predicate prefix preload prepare prepend preprocessor prettyprint primary primitive priority privacy
    private procedure process processor producer profile profiler profiling projection promise prompt
    propagate property protection protocol prototype proxy public publish publisher pull purity push
    quantile quantize query queue quota quotation race radix random range rank raster rate reader
    readiness readonly readwrite realm realtime rebase reboot receiver reclaim recompute reconcile
    reconnect record recurse recursion recursive redirect reduce reducer redundancy reference refresh
    region register registry regression reject release relocate remote rename render renderer rendering
    repeat replace replica replicate replication reply report representation request require reserve
    reset resilience resolution resolve resource response restart restore retry return reuse reverse
    revision rewrite ring rollback root rotate rotation round route router routing row runtime sample
    sandbox sanitize saturation scalar scan scanner schedule scheduler schema scope script scroll search
    secondary secret section seed seek segment segmentation selector self semaphore send sentinel
    sequence sequential serialize serializer server service session setter settings shard shared shell
    shift short signal signature signed signing simulate simulation singleton sink size skeleton skiplist
    slice slot snapshot snippet socket software sort source spacer span sparse spawn specification split
    spool spreadsheet sprint stable stack stage staging standalone startup state stateless statement
    static statistics status stderr stdin stdout storage stream streaming strict stride string stringify
    strip struct subprocess subscribe subscriber subset substitution substring subtree successor suffix
    sum superclass support suspend swap switch symbol symmetric symmetry synchronize syntax syscall
    system tab table tag tail target task taxonomy teardown telemetry template tensor terminal terminate
    terminator ternary test testability testcase tester text texture thread threadpool threshold throttle
    tick tile timeout timer timestamp timezone toggle token tokenize tokenizer tombstone toolbar
    toolchain toolkit tooltip topology trace traceback tracking transaction transform transformation
    transient translate translation transport traversal traverse tree treemap trie trigger trim truncate
    truncation trust truthy tuple type typecast typedef typeface typehint typesafe unary unbind unbounded
    unbox unbuffered unchecked undefined underflow underscore unicode uniform union unique unittest
    unload unlock unpack unreachable unsafe unset unsigned unsupported update upgrade upload uppercase
    uptime uri url usage user userdata username utility uuid validate validation validator value variable
    variance variant vector verbose verify version versioning vertex viewport virtual visibility visitor
    visual volatile volume wait wake wal watchdog watcher waterfall watermark websocket whitespace widget
    wildcard window wireframe workload wrapper writable writer yaml yield zip zipper zombie zone
  `.trim().split(/\s+/)
};
const targets = {time:[15,30,60,90,120], words:[10,25,50,100], chars:[100,250,500,1000]};
const defaults = {time:30,words:25,chars:250};
const profileNames = {standard:"Everyday",hard:"Hard words",code:"Code terms",raw:"Random letters"};
const profileNotes = {standard:"Familiar words drawn in fresh order.",hard:"Long, uncommon words. Every word has at least ten letters.",code:"Programming terms, language keywords and systems vocabulary.",raw:"Independent random letters in groups. Familiar spelling patterns occur only by chance."};
function shuffle(items) {
  const copy=[...items];
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
  return copy;
}
function randomLetters(n) {
  return Array.from({length:n},()=>String.fromCharCode(97+Math.floor(Math.random()*26))).join("");
}
function createGenerator(settings) {
  const raw=settings.profile==="raw";
  const vocabulary=vocabularies[settings.profile] || [];
  let pool=[],last="",ordinal=0;
  const markWord=(word,mark)=>{
    if(settings.caps && ordinal%3===0)word=word[0].toUpperCase()+word.slice(1);
    if(mark)word+=",.;!?:".charAt(Math.floor(Math.random()*6));
    ordinal++;return word;
  };
  function next(){
    if(raw)return randomLetters(4+Math.floor(Math.random()*6));
    if(!pool.length){pool=shuffle(vocabulary);if(pool.at(-1)===last)pool.reverse()}
    last=pool.pop();return last;
  }
  function words(n){
    return Array.from({length:n},(_,i)=>markWord(next(),settings.punctuation && (i===n-1 || Math.random()<0.28))).join(" ");
  }
  // Exact character targets use whole tokens, including their separators and marks.
  function characters(n){
    const lengths=raw?[4,5,6,7,8,9]:[...new Set(vocabulary.map(w=>w.length))];
    const possible=Array(n+1).fill(false);possible[0]=true;
    function fits(remaining,len){return len===remaining || (remaining>len+1 && possible[remaining-len-1])}
    for(let i=1;i<=n;i++)possible[i]=lengths.some(len=>fits(i,len)||(settings.punctuation && fits(i,len+1)));
    const result=[],used=new Set();let remaining=n;
    while(remaining){
      const mark=settings.punctuation && (result.length===0 || Math.random()<0.28);
      const candidates=raw?lengths:vocabulary;
      const lengthOf=w=>raw?w:w.length;
      let append=mark,options=candidates.filter(w=>fits(remaining,lengthOf(w)+Number(append)));
      if(!options.length){append=settings.punctuation && !append;options=candidates.filter(w=>fits(remaining,lengthOf(w)+Number(append)))}
      if(!options.length)throw Error("Unsupported character target");
      const fresh=options.filter(w=>!used.has(w)),deck=fresh.length?fresh:options;
      const choice=deck[Math.floor(Math.random()*deck.length)];
      used.add(choice);const word=markWord(raw?randomLetters(choice):choice,append);
      result.push(word);remaining-=word.length;if(remaining)remaining--;
    }
    return result.join(" ");
  }
  return {words,characters};
}
