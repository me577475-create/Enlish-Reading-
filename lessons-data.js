const LESSONS = [
{day:1,title:"Alphabet Sounds A-M",subtitle:"বর্ণমালার শব্দ (A-M)",phase:1,
bangla:"ইংরেজিতে প্রতিটি অক্ষরের একটি নাম আছে এবং একটি শব্দ (sound) আছে। পড়তে গেলে শব্দ জানা দরকার, নাম না। যেমন A এর নাম 'এ' কিন্তু শব্দ 'অ্যা'। আজ A থেকে M পর্যন্ত শব্দ শিখবেন।",
letters:[
{l:"A",sound:"/æ/",bn:"অ্যা",ex:"Apple, Ant, Ask"},
{l:"B",sound:"/b/",bn:"ব",ex:"Ball, Big, Bat"},
{l:"C",sound:"/k/",bn:"ক",ex:"Cat, Cup, Car"},
{l:"D",sound:"/d/",bn:"ড",ex:"Dog, Dad, Day"},
{l:"E",sound:"/ɛ/",bn:"এ",ex:"Egg, End, Elephant"},
{l:"F",sound:"/f/",bn:"ফ",ex:"Fan, Fish, Fun"},
{l:"G",sound:"/g/",bn:"গ",ex:"Go, Get, Girl"},
{l:"H",sound:"/h/",bn:"হ",ex:"Hat, Hand, Happy"},
{l:"I",sound:"/ɪ/",bn:"ই",ex:"It, In, Ink"},
{l:"J",sound:"/dʒ/",bn:"জ",ex:"Jam, Jump, Jug"},
{l:"K",sound:"/k/",bn:"ক",ex:"King, Key, Kit"},
{l:"L",sound:"/l/",bn:"ল",ex:"Leg, Look, Lamp"},
{l:"M",sound:"/m/",bn:"ম",ex:"Man, Map, Moon"}
],
quiz:[
{q:"'Cat' এর প্রথম অক্ষরের শব্দ কী?",o:["/k/","/s/","/t/","/æ/"],a:0},
{q:"'Dog' শব্দটি কোন অক্ষর দিয়ে শুরু?",o:["B","D","G","P"],a:1},
{q:"A এর শব্দ (sound) কোনটি?",o:["/eɪ/","/æ/","/ɑː/","/ʌ/"],a:1},
{q:"'Fish' এর প্রথম শব্দ কী?",o:["/p/","/v/","/f/","/s/"],a:2}
]},

{day:2,title:"Alphabet Sounds N-Z",subtitle:"বর্ণমালার শব্দ (N-Z)",phase:1,
bangla:"আজ N থেকে Z পর্যন্ত শব্দ শিখবেন। মনে রাখবেন - অক্ষরের নাম আর শব্দ আলাদা। পড়ার সময় শব্দ ব্যবহার করবেন।",
letters:[
{l:"N",sound:"/n/",bn:"ন",ex:"Net, Name, Nose"},
{l:"O",sound:"/ɒ/",bn:"অ",ex:"On, Off, Ox"},
{l:"P",sound:"/p/",bn:"প",ex:"Pen, Pet, Pan"},
{l:"Q",sound:"/kw/",bn:"ক্ব",ex:"Queen, Quick, Quiz"},
{l:"R",sound:"/r/",bn:"র",ex:"Run, Red, Rain"},
{l:"S",sound:"/s/",bn:"স",ex:"Sun, Sit, Six"},
{l:"T",sound:"/t/",bn:"ট",ex:"Ten, Top, Tea"},
{l:"U",sound:"/ʌ/",bn:"আ",ex:"Up, Us, Under"},
{l:"V",sound:"/v/",bn:"ভ",ex:"Van, Very, Vet"},
{l:"W",sound:"/w/",bn:"ওয়",ex:"Win, Wet, Was"},
{l:"X",sound:"/ks/",bn:"ক্স",ex:"Box, Fox, Six"},
{l:"Y",sound:"/j/",bn:"ইয়",ex:"Yes, You, Yam"},
{l:"Z",sound:"/z/",bn:"জ",ex:"Zip, Zoo, Zero"}
],
quiz:[
{q:"'Sun' এর প্রথম শব্দ কী?",o:["/z/","/s/","/ʃ/","/t/"],a:1},
{q:"'Very' কোন অক্ষর দিয়ে শুরু?",o:["B","W","V","F"],a:2},
{q:"Z এর শব্দ কোনটি?",o:["/s/","/z/","/ʃ/","/tʃ/"],a:1},
{q:"'Queen' এ Q এর শব্দ কী?",o:["/k/","/kw/","/g/","/q/"],a:1}
]},

{day:3,title:"Short Vowel Sounds",subtitle:"হ্রস্ব স্বরধ্বনি",phase:1,
bangla:"ইংরেজিতে ৫টি vowel আছে: A, E, I, O, U। প্রতিটির দুটি শব্দ আছে - short আর long। আজ short vowel শিখবেন। Short vowel হলো ছোট করে বলা শব্দ।",
letters:[
{l:"A",sound:"/æ/",bn:"অ্যা (ছোট করে)",ex:"cat, bat, map, hat, ran"},
{l:"E",sound:"/ɛ/",bn:"এ (ছোট করে)",ex:"bed, red, pen, hen, ten"},
{l:"I",sound:"/ɪ/",bn:"ই (ছোট করে)",ex:"sit, hit, big, pin, win"},
{l:"O",sound:"/ɒ/",bn:"অ (ছোট করে)",ex:"hot, pot, dog, box, top"},
{l:"U",sound:"/ʌ/",bn:"আ (ছোট করে)",ex:"cup, bus, run, sun, fun"}
],
quiz:[
{q:"'cat' এ A এর শব্দ কী?",o:["/eɪ/","/æ/","/ɑː/","/ə/"],a:1},
{q:"'pin' এ I এর শব্দ কী?",o:["/aɪ/","/iː/","/ɪ/","/ɛ/"],a:2},
{q:"'cup' এ U এর শব্দ কী?",o:["/uː/","/ʊ/","/ʌ/","/ɔː/"],a:2},
{q:"কোন শব্দে short E আছে?",o:["tree","me","bed","be"],a:2}
]},

{day:4,title:"Long Vowel Sounds & Magic E",subtitle:"দীর্ঘ স্বরধ্বনি ও ম্যাজিক E",phase:1,
bangla:"যখন শব্দের শেষে E থাকে (যেটা উচ্চারণ হয় না), তখন আগের vowel টি 'long' হয়ে যায়। একে বলে Magic E বা Silent E। যেমন: cap → cape, pin → pine।",
letters:[
{l:"A_E",sound:"/eɪ/",bn:"এই",ex:"cake, make, name, lake, game"},
{l:"I_E",sound:"/aɪ/",bn:"আই",ex:"bike, like, time, five, nine"},
{l:"O_E",sound:"/oʊ/",bn:"ও",ex:"home, bone, nose, hope, note"},
{l:"U_E",sound:"/juː/",bn:"ইউ",ex:"cute, tube, huge, mule, use"},
{l:"E_E",sound:"/iː/",bn:"ঈ",ex:"these, Pete, eve, complete"}
],
quiz:[
{q:"'cake' এ A এর শব্দ কী?",o:["/æ/","/eɪ/","/ɑː/","/ɛ/"],a:1},
{q:"'bike' এ I এর শব্দ কী?",o:["/ɪ/","/iː/","/aɪ/","/ɛ/"],a:2},
{q:"Magic E কী করে?",o:["শব্দ ছোট করে","vowel কে long করে","consonant বদলায়","কিছু না"],a:1},
{q:"'hop' vs 'hope' — পার্থক্য কী?",o:["কোনো পার্থক্য নেই","hope এ O long","hop এ O long","দুটোই same"],a:1}
]},

{day:5,title:"CVC Words (3-Letter Words)",subtitle:"তিন অক্ষরের শব্দ পড়া",phase:2,
bangla:"CVC মানে Consonant-Vowel-Consonant। এগুলো সবচেয়ে সহজ শব্দ। যেমন: c-a-t = cat। প্রতিটি অক্ষরের শব্দ আলাদা করে বলুন, তারপর একসাথে জোড়া লাগান।",
words:[
{w:"cat",p:"/kæt/",bn:"বিড়াল"},{w:"dog",p:"/dɒɡ/",bn:"কুকুর"},
{w:"hat",p:"/hæt/",bn:"টুপি"},{w:"cup",p:"/kʌp/",bn:"কাপ"},
{w:"pen",p:"/pɛn/",bn:"কলম"},{w:"bus",p:"/bʌs/",bn:"বাস"},
{w:"sun",p:"/sʌn/",bn:"সূর্য"},{w:"map",p:"/mæp/",bn:"মানচিত্র"},
{w:"big",p:"/bɪɡ/",bn:"বড়"},{w:"run",p:"/rʌn/",bn:"দৌড়ানো"},
{w:"sit",p:"/sɪt/",bn:"বসা"},{w:"hot",p:"/hɒt/",bn:"গরম"},
{w:"red",p:"/rɛd/",bn:"লাল"},{w:"box",p:"/bɒks/",bn:"বাক্স"},
{w:"fun",p:"/fʌn/",bn:"মজা"},{w:"bed",p:"/bɛd/",bn:"বিছানা"}
],
quiz:[
{q:"C-A-T মিলিয়ে কী হয়?",o:["cut","cat","cot","kit"],a:1},
{q:"'sun' এ কোন vowel আছে?",o:["a","e","i","u"],a:3},
{q:"D-O-G মিলিয়ে কী হয়?",o:["dig","dug","dog","dag"],a:2},
{q:"'pen' শব্দের মাঝের শব্দ কী?",o:["/æ/","/ɛ/","/ɪ/","/ʌ/"],a:1}
]},

{day:6,title:"Consonant Blends",subtitle:"ব্যঞ্জনবর্ণ মিশ্রণ",phase:2,
bangla:"Blend মানে দুটি consonant একসাথে বসে, কিন্তু দুটোরই শব্দ শোনা যায়। যেমন: bl, br, cl, cr, dr, fl, fr, gl, gr, pl, pr, sl, sm, sn, sp, st, tr। 'bl' = b+l, 'st' = s+t।",
words:[
{w:"black",p:"/blæk/",bn:"কালো"},{w:"blue",p:"/bluː/",bn:"নীল"},
{w:"bring",p:"/brɪŋ/",bn:"আনা"},{w:"class",p:"/klæs/",bn:"ক্লাস"},
{w:"drink",p:"/drɪŋk/",bn:"পান করা"},{w:"flag",p:"/flæɡ/",bn:"পতাকা"},
{w:"free",p:"/friː/",bn:"মুক্ত"},{w:"green",p:"/ɡriːn/",bn:"সবুজ"},
{w:"plan",p:"/plæn/",bn:"পরিকল্পনা"},{w:"stop",p:"/stɒp/",bn:"থামা"},
{w:"tree",p:"/triː/",bn:"গাছ"},{w:"small",p:"/smɔːl/",bn:"ছোট"},
{w:"snow",p:"/snoʊ/",bn:"তুষার"},{w:"play",p:"/pleɪ/",bn:"খেলা"},
{w:"slow",p:"/sloʊ/",bn:"ধীর"},{w:"spin",p:"/spɪn/",bn:"ঘোরা"}
],
quiz:[
{q:"'bl' blend কোন শব্দে আছে?",o:["ball","black","bell","bill"],a:1},
{q:"'tree' এর blend কোনটি?",o:["tr","te","re","ee"],a:0},
{q:"'stop' এর blend কোনটি?",o:["sp","to","st","op"],a:2},
{q:"Blend মানে কী?",o:["একটি শব্দ","দুই consonant একসাথে","vowel জোড়া","silent letter"],a:1}
]},

{day:7,title:"Digraphs: sh, ch, th, wh, ph",subtitle:"ডাইগ্রাফ শেখা",phase:2,
bangla:"Digraph মানে দুটি অক্ষর মিলে একটি নতুন শব্দ তৈরি করে (blend এর মতো না)। sh = 'শ', ch = 'চ', th = 'থ/দ', wh = 'হোয়', ph = 'ফ'। এগুলো খুবই গুরুত্বপূর্ণ!",
words:[
{w:"ship",p:"/ʃɪp/",bn:"জাহাজ"},{w:"shop",p:"/ʃɒp/",bn:"দোকান"},
{w:"chat",p:"/tʃæt/",bn:"আড্ডা"},{w:"child",p:"/tʃaɪld/",bn:"শিশু"},
{w:"this",p:"/ðɪs/",bn:"এটা"},{w:"think",p:"/θɪŋk/",bn:"ভাবা"},
{w:"when",p:"/wɛn/",bn:"কখন"},{w:"white",p:"/waɪt/",bn:"সাদা"},
{w:"phone",p:"/foʊn/",bn:"ফোন"},{w:"photo",p:"/foʊtoʊ/",bn:"ছবি"},
{w:"she",p:"/ʃiː/",bn:"সে (মেয়ে)"},{w:"three",p:"/θriː/",bn:"তিন"},
{w:"check",p:"/tʃɛk/",bn:"যাচাই"},{w:"which",p:"/wɪtʃ/",bn:"কোনটি"},
{w:"fish",p:"/fɪʃ/",bn:"মাছ"},{w:"much",p:"/mʌtʃ/",bn:"অনেক"}
],
quiz:[
{q:"'sh' এর শব্দ কী?",o:["/s/","/ʃ/","/tʃ/","/h/"],a:1},
{q:"'phone' এ 'ph' এর শব্দ কী?",o:["/p/","/ph/","/f/","/v/"],a:2},
{q:"'think' এ 'th' এর শব্দ কী?",o:["/t/","/d/","/θ/","/ð/"],a:2},
{q:"Digraph আর Blend এর পার্থক্য কী?",o:["কোনো পার্থক্য নেই","Digraph এ নতুন শব্দ হয়","Blend এ নতুন শব্দ হয়","দুটোই vowel"],a:1}
]},

{day:8,title:"Sight Words (Most Common Words)",subtitle:"সবচেয়ে বেশি ব্যবহৃত শব্দ",phase:2,
bangla:"Sight Words এমন শব্দ যেগুলো phonics দিয়ে পড়া যায় না, মুখস্থ করতে হয়। এগুলো ইংরেজির সবচেয়ে বেশি ব্যবহৃত শব্দ। এগুলো চিনলে ৫০% ইংরেজি পড়তে পারবেন!",
words:[
{w:"the",p:"/ðə/",bn:"(নির্দিষ্ট)"},{w:"is",p:"/ɪz/",bn:"হয়/আছে"},
{w:"are",p:"/ɑːr/",bn:"হয়/আছে (বহু)"},{w:"was",p:"/wɒz/",bn:"ছিল"},
{w:"have",p:"/hæv/",bn:"আছে/রাখা"},{w:"said",p:"/sɛd/",bn:"বলেছিল"},
{w:"come",p:"/kʌm/",bn:"আসা"},{w:"some",p:"/sʌm/",bn:"কিছু"},
{w:"what",p:"/wɒt/",bn:"কী"},{w:"there",p:"/ðɛr/",bn:"সেখানে"},
{w:"would",p:"/wʊd/",bn:"করতো"},{w:"could",p:"/kʊd/",bn:"পারতো"},
{w:"should",p:"/ʃʊd/",bn:"উচিত"},{w:"their",p:"/ðɛr/",bn:"তাদের"},
{w:"people",p:"/piːpl/",bn:"মানুষ"},{w:"because",p:"/bɪkɒz/",bn:"কারণ"},
{w:"where",p:"/wɛr/",bn:"কোথায়"},{w:"does",p:"/dʌz/",bn:"করে"},
{w:"your",p:"/jɔːr/",bn:"তোমার"},{w:"many",p:"/mɛni/",bn:"অনেক"}
],
quiz:[
{q:"'the' এর উচ্চারণ কী?",o:["/ðə/","/te/","/de/","/θe/"],a:0},
{q:"'said' মানে কী?",o:["বলা","দেখা","যাওয়া","বলেছিল"],a:3},
{q:"'could' এ 'l' কি উচ্চারণ হয়?",o:["হ্যাঁ","না"],a:1},
{q:"'people' এর উচ্চারণ কী?",o:["/piːopl/","/piːpl/","/pepol/","/popl/"],a:1}
]},

{day:9,title:"Simple Sentences (Subject + Verb)",subtitle:"সহজ বাক্য: কর্তা + ক্রিয়া",phase:3,
bangla:"এখন আপনি শব্দ পড়তে পারেন! এবার বাক্য পড়া শিখবেন। সবচেয়ে সহজ বাক্য হলো: Subject (কে?) + Verb (কী করে?)। যেমন: I run. She sings. They play.",
sentences:[
{en:"I run.",bn:"আমি দৌড়াই।",parts:["I = আমি","run = দৌড়াই"]},
{en:"She reads.",bn:"সে পড়ে।",parts:["She = সে (মেয়ে)","reads = পড়ে"]},
{en:"They play.",bn:"তারা খেলে।",parts:["They = তারা","play = খেলে"]},
{en:"He eats.",bn:"সে খায়।",parts:["He = সে (ছেলে)","eats = খায়"]},
{en:"We sing.",bn:"আমরা গাই।",parts:["We = আমরা","sing = গাই"]},
{en:"It rains.",bn:"বৃষ্টি হয়।",parts:["It = এটা","rains = বৃষ্টি হয়"]},
{en:"Birds fly.",bn:"পাখি ওড়ে।",parts:["Birds = পাখি","fly = ওড়ে"]},
{en:"Dogs bark.",bn:"কুকুর ডাকে।",parts:["Dogs = কুকুর","bark = ডাকে"]}
],
quiz:[
{q:"'She reads' মানে কী?",o:["সে লেখে","সে পড়ে","সে দৌড়ায়","সে ঘুমায়"],a:1},
{q:"'They play' এ subject কোনটি?",o:["play","They","the","it"],a:1},
{q:"'I run' এ verb কোনটি?",o:["I","a","run","the"],a:2},
{q:"'Birds fly' মানে কী?",o:["পাখি ডাকে","পাখি ওড়ে","পাখি খায়","পাখি ঘুমায়"],a:1}
]},

{day:10,title:"Sentences with Objects",subtitle:"বাক্যে Object যোগ করা",phase:3,
bangla:"এখন Subject + Verb + Object শিখবেন। Object মানে 'কী?' বা 'কাকে?'। যেমন: I eat rice. (আমি ভাত খাই) — 'rice' হলো object।",
sentences:[
{en:"I eat rice.",bn:"আমি ভাত খাই।",parts:["I=আমি","eat=খাই","rice=ভাত"]},
{en:"She reads a book.",bn:"সে একটি বই পড়ে।",parts:["She=সে","reads=পড়ে","a book=একটি বই"]},
{en:"He drinks water.",bn:"সে পানি পান করে।",parts:["He=সে","drinks=পান করে","water=পানি"]},
{en:"They play football.",bn:"তারা ফুটবল খেলে।",parts:["They=তারা","play=খেলে","football=ফুটবল"]},
{en:"We love our country.",bn:"আমরা আমাদের দেশকে ভালোবাসি।",parts:["We=আমরা","love=ভালোবাসি","our country=আমাদের দেশ"]},
{en:"The cat catches a mouse.",bn:"বিড়াল ইঁদুর ধরে।",parts:["The cat=বিড়াল","catches=ধরে","a mouse=একটি ইঁদুর"]},
{en:"I see the sun.",bn:"আমি সূর্য দেখি।",parts:["I=আমি","see=দেখি","the sun=সূর্য"]},
{en:"She opens the door.",bn:"সে দরজা খোলে।",parts:["She=সে","opens=খোলে","the door=দরজা"]}
],
quiz:[
{q:"'I eat rice' এ object কোনটি?",o:["I","eat","rice","the"],a:2},
{q:"'She reads a book' মানে কী?",o:["সে বই লেখে","সে বই পড়ে","সে বই কেনে","সে বই দেয়"],a:1},
{q:"'He drinks water' এ verb কোনটি?",o:["He","drinks","water","the"],a:1},
{q:"'The cat catches a mouse' মানে কী?",o:["বিড়াল ঘুমায়","বিড়াল খায়","বিড়াল ইঁদুর ধরে","বিড়াল দৌড়ায়"],a:2}
]},

{day:11,title:"Questions & Negatives",subtitle:"প্রশ্ন ও না-বোধক বাক্য",phase:3,
bangla:"প্রশ্ন করতে Do/Does/Is/Are ব্যবহার করুন। না বলতে do not/does not/is not ব্যবহার করুন। যেমন: Do you play? I do not play.",
sentences:[
{en:"Do you play?",bn:"তুমি কি খেলো?",parts:["Do=কি","you=তুমি","play=খেলো"]},
{en:"Is she happy?",bn:"সে কি খুশি?",parts:["Is=কি","she=সে","happy=খুশি"]},
{en:"I do not like it.",bn:"আমি এটা পছন্দ করি না।",parts:["I=আমি","do not=না","like=পছন্দ"]},
{en:"He does not eat fish.",bn:"সে মাছ খায় না।",parts:["He=সে","does not=না","eat=খায়","fish=মাছ"]},
{en:"Are they coming?",bn:"তারা কি আসছে?",parts:["Are=কি","they=তারা","coming=আসছে"]},
{en:"Where is the book?",bn:"বইটি কোথায়?",parts:["Where=কোথায়","is=আছে","the book=বইটি"]},
{en:"What is your name?",bn:"তোমার নাম কী?",parts:["What=কী","is=হয়","your name=তোমার নাম"]},
{en:"She is not here.",bn:"সে এখানে নেই।",parts:["She=সে","is not=নেই","here=এখানে"]}
],
quiz:[
{q:"প্রশ্ন করতে কোনটি ব্যবহার হয়?",o:["not","do/does/is","and","but"],a:1},
{q:"'I do not like it' মানে কী?",o:["আমি পছন্দ করি","আমি পছন্দ করি না","আমি চাই","আমি যাই"],a:1},
{q:"'Is she happy?' মানে কী?",o:["সে খুশি","সে কি খুশি?","সে খুশি না","সে আসছে"],a:1},
{q:"'Where is the book?' এ প্রশ্নবোধক শব্দ কোনটি?",o:["is","the","book","Where"],a:3}
]},

{day:12,title:"Past & Future Tense Reading",subtitle:"অতীত ও ভবিষ্যৎ কাল পড়া",phase:3,
bangla:"Past tense এ verb এর শেষে -ed যোগ হয় (played, walked)। Future এ will ব্যবহার হয় (will go, will eat)। এগুলো পড়তে পারলে সব ধরনের বাক্য পড়তে পারবেন।",
sentences:[
{en:"I walked to school.",bn:"আমি স্কুলে হেঁটে গেছিলাম।",parts:["walked=হেঁটে গেছিলাম","to school=স্কুলে"]},
{en:"She played yesterday.",bn:"সে গতকাল খেলেছিল।",parts:["played=খেলেছিল","yesterday=গতকাল"]},
{en:"They will come tomorrow.",bn:"তারা আগামীকাল আসবে।",parts:["will come=আসবে","tomorrow=আগামীকাল"]},
{en:"He ate rice.",bn:"সে ভাত খেয়েছিল।",parts:["ate=খেয়েছিল","rice=ভাত"]},
{en:"We will go home.",bn:"আমরা বাড়ি যাবো।",parts:["will go=যাবো","home=বাড়ি"]},
{en:"I saw a bird.",bn:"আমি একটি পাখি দেখেছিলাম।",parts:["saw=দেখেছিলাম","a bird=একটি পাখি"]}
],
quiz:[
{q:"Past tense এ verb এর শেষে কী যোগ হয়?",o:["-ing","-ed","-s","will"],a:1},
{q:"'will come' মানে কী?",o:["এসেছিল","আসবে","আসছে","আসো"],a:1},
{q:"'I saw a bird' এ 'saw' কোন tense?",o:["Present","Future","Past","None"],a:2},
{q:"'She played' মানে কী?",o:["সে খেলছে","সে খেলবে","সে খেলেছিল","সে খেলে"],a:2}
]},

{day:13,title:"Short Paragraph Reading 1",subtitle:"ছোট অনুচ্ছেদ পড়া - ১",phase:4,
bangla:"এখন আপনি বাক্য পড়তে পারেন! এবার একসাথে কয়েকটি বাক্য পড়ুন। ধীরে ধীরে পড়ুন, প্রতিটি শব্দ চিনে চিনে পড়ুন। তাড়াহুড়া করবেন না।",
passages:[
{en:"My name is Rahim. I am a student. I go to school every day. I like to read books. My favorite subject is English.",
bn:"আমার নাম রহিম। আমি একজন ছাত্র। আমি প্রতিদিন স্কুলে যাই। আমি বই পড়তে পছন্দ করি। আমার প্রিয় বিষয় ইংরেজি।"},
{en:"The sun is hot. It gives us light. We need the sun to live. Plants also need the sun. The sun rises in the east.",
bn:"সূর্য গরম। এটি আমাদের আলো দেয়। বেঁচে থাকতে আমাদের সূর্য দরকার। গাছেরও সূর্য দরকার। সূর্য পূর্বে ওঠে।"}
],
quiz:[
{q:"Rahim কী করতে পছন্দ করে?",o:["খেলতে","বই পড়তে","গান গাইতে","ঘুমাতে"],a:1},
{q:"সূর্য কোথায় ওঠে?",o:["পশ্চিমে","উত্তরে","পূর্বে","দক্ষিণে"],a:2},
{q:"'every day' মানে কী?",o:["কোনো দিন না","প্রতিদিন","গতকাল","আগামীকাল"],a:1},
{q:"'favorite' মানে কী?",o:["কঠিন","সহজ","প্রিয়","বোরিং"],a:2}
]},

{day:14,title:"Short Paragraph Reading 2",subtitle:"ছোট অনুচ্ছেদ পড়া - ২",phase:4,
bangla:"আরো অনুচ্ছেদ পড়ুন। এবার একটু কঠিন শব্দ আসবে। চিন্তা করবেন না - আগের দিনগুলোতে যা শিখেছেন তা কাজে লাগান।",
passages:[
{en:"Bangladesh is my country. It is a beautiful land. There are many rivers. The people are very friendly. We speak Bengali. Our capital city is Dhaka.",
bn:"বাংলাদেশ আমার দেশ। এটি একটি সুন্দর ভূমি। অনেক নদী আছে। মানুষ খুবই বন্ধুসুলভ। আমরা বাংলা বলি। আমাদের রাজধানী ঢাকা।"},
{en:"I wake up early in the morning. I brush my teeth and wash my face. Then I eat breakfast. After that, I go to school. I study hard and come back home in the afternoon.",
bn:"আমি সকালে তাড়াতাড়ি উঠি। আমি দাঁত মাজি এবং মুখ ধুই। তারপর আমি সকালের নাস্তা খাই। তারপর আমি স্কুলে যাই। আমি কঠোর পরিশ্রম করি এবং বিকেলে বাড়ি ফিরি।"}
],
quiz:[
{q:"Bangladesh এর capital কোনটি?",o:["Chittagong","Sylhet","Dhaka","Rajshahi"],a:2},
{q:"'friendly' মানে কী?",o:["রাগী","বন্ধুসুলভ","দুঃখী","ভয়ঙ্কর"],a:1},
{q:"'I wake up early' মানে কী?",o:["আমি দেরিতে উঠি","আমি তাড়াতাড়ি উঠি","আমি ঘুমাই","আমি খাই"],a:1},
{q:"'After that' মানে কী?",o:["আগে","তারপর","এখন","কখনো না"],a:1}
]},

{day:15,title:"Reading with Comprehension",subtitle:"বুঝে বুঝে পড়া",phase:4,
bangla:"শুধু শব্দ পড়া নয়, বুঝতেও হবে। এবার পড়ে প্রশ্নের উত্তর দিন। প্রথমে পুরো অনুচ্ছেদটি পড়ুন, তারপর প্রশ্নগুলো দেখুন।",
passages:[
{en:"Ali has a cat. The cat is white and small. It likes to drink milk. Every morning, Ali gives milk to his cat. The cat plays in the garden. Ali loves his cat very much. The cat's name is Mimi.",
bn:"আলীর একটি বিড়াল আছে। বিড়ালটি সাদা এবং ছোট। এটি দুধ পান করতে পছন্দ করে। প্রতি সকালে আলী তার বিড়ালকে দুধ দেয়। বিড়ালটি বাগানে খেলে। আলী তার বিড়ালকে খুব ভালোবাসে। বিড়ালের নাম মিমি।"},
{en:"Today is Friday. It is a holiday. I do not go to school on Friday. I play with my friends. We play cricket in the field. After playing, we eat some snacks. I like Fridays very much.",
bn:"আজ শুক্রবার। এটি ছুটির দিন। শুক্রবারে আমি স্কুলে যাই না। আমি বন্ধুদের সাথে খেলি। আমরা মাঠে ক্রিকেট খেলি। খেলার পরে আমরা কিছু নাস্তা খাই। আমি শুক্রবার খুব পছন্দ করি।"}
],
quiz:[
{q:"বিড়ালের নাম কী?",o:["Ali","Mimi","Kitty","Tom"],a:1},
{q:"বিড়ালটি কোথায় খেলে?",o:["ঘরে","স্কুলে","বাগানে","রাস্তায়"],a:2},
{q:"শুক্রবারে কী খেলে?",o:["ফুটবল","ক্রিকেট","ব্যাডমিন্টন","দাবা"],a:1},
{q:"'holiday' মানে কী?",o:["স্কুলের দিন","ছুটির দিন","পরীক্ষার দিন","কাজের দিন"],a:1}
]},

{day:16,title:"Connectors & Flow Reading",subtitle:"সংযোজক শব্দ ও প্রবাহমান পড়া",phase:4,
bangla:"and, but, or, so, because, then, after, before - এগুলো connector। এগুলো বাক্যকে জোড়া লাগায়। এগুলো জানলে বড় বড় বাক্য সহজে পড়তে পারবেন।",
sentences:[
{en:"I like tea and coffee.",bn:"আমি চা এবং কফি পছন্দ করি।",parts:["and=এবং"]},
{en:"He is smart but lazy.",bn:"সে চালাক কিন্তু অলস।",parts:["but=কিন্তু"]},
{en:"Do you want rice or bread?",bn:"তুমি ভাত চাও না রুটি?",parts:["or=অথবা/না"]},
{en:"It rained, so I stayed home.",bn:"বৃষ্টি হয়েছিল, তাই আমি বাড়িতে ছিলাম।",parts:["so=তাই"]},
{en:"I study because I want to learn.",bn:"আমি পড়ি কারণ আমি শিখতে চাই।",parts:["because=কারণ"]},
{en:"First I eat, then I study.",bn:"আগে আমি খাই, তারপর পড়ি।",parts:["then=তারপর"]},
{en:"Before sleeping, I read a book.",bn:"ঘুমানোর আগে, আমি বই পড়ি।",parts:["Before=আগে"]},
{en:"After school, I play football.",bn:"স্কুলের পরে, আমি ফুটবল খেলি।",parts:["After=পরে"]}
],
quiz:[
{q:"'but' মানে কী?",o:["এবং","কিন্তু","তাই","কারণ"],a:1},
{q:"'because' মানে কী?",o:["তারপর","আগে","কারণ","অথবা"],a:2},
{q:"'so' মানে কী?",o:["তাই","কিন্তু","এবং","আগে"],a:0},
{q:"কোনটি connector?",o:["cat","run","and","big"],a:2}
]},

{day:17,title:"Story Reading 1",subtitle:"গল্প পড়া - ১",phase:5,
bangla:"অভিনন্দন! আপনি এখন গল্প পড়ার পর্যায়ে এসেছেন! ধীরে ধীরে পড়ুন। প্রতিটি বাক্য বুঝে পড়ুন। জানা শব্দগুলো চিনুন, অজানা শব্দ phonics দিয়ে পড়ার চেষ্টা করুন।",
passages:[
{en:"Once upon a time, there was a boy named Karim. He lived in a small village near a river. Every morning, he walked to school. He loved to study. His teacher was very kind. One day, the teacher said, \"Karim, you are a very good student.\" Karim felt very happy. He went home and told his mother. His mother smiled and hugged him. From that day, Karim studied even harder. He wanted to become a doctor and help people in his village.",
bn:"এক সময়, করিম নামে একটি ছেলে ছিল। সে নদীর কাছে একটি ছোট গ্রামে থাকতো। প্রতি সকালে সে স্কুলে হেঁটে যেত। সে পড়তে ভালোবাসত। তার শিক্ষক খুব দয়ালু ছিলেন। একদিন শিক্ষক বললেন, 'করিম, তুমি খুব ভালো ছাত্র।' করিম খুব খুশি হলো। সে বাড়ি গিয়ে মাকে বলল। তার মা হেসে তাকে জড়িয়ে ধরলেন। সেদিন থেকে করিম আরো বেশি পড়াশোনা করতে লাগল। সে ডাক্তার হতে চেয়েছিল এবং গ্রামের মানুষদের সাহায্য করতে চেয়েছিল।"}
],
quiz:[
{q:"করিম কোথায় থাকতো?",o:["শহরে","নদীর কাছে গ্রামে","পাহাড়ে","বিদেশে"],a:1},
{q:"শিক্ষক করিমকে কী বলেছিলেন?",o:["তুমি খারাপ","তুমি ভালো ছাত্র","তুমি অলস","তুমি চুপ করো"],a:1},
{q:"করিম কী হতে চেয়েছিল?",o:["ইঞ্জিনিয়ার","শিক্ষক","ডাক্তার","পাইলট"],a:2},
{q:"'Once upon a time' মানে কী?",o:["এখন","আগামীকাল","এক সময়","প্রতিদিন"],a:2}
]},

{day:18,title:"Story Reading 2 & News",subtitle:"গল্প ও খবর পড়া",phase:5,
bangla:"আজ আরেকটি গল্প এবং একটি সহজ খবর পড়বেন। খবর পড়া একটু আলাদা - এখানে তথ্য থাকে, গল্প না। কিন্তু পড়ার নিয়ম একই।",
passages:[
{en:"The Fox and the Grapes: A hungry fox saw some grapes hanging from a tree. The grapes looked very sweet. The fox jumped again and again, but could not reach the grapes. Finally, the fox walked away and said, \"Those grapes are sour anyway.\" Moral: When people cannot get what they want, they say it is not good.",
bn:"শিয়াল ও আঙ্গুর: একটি ক্ষুধার্ত শিয়াল গাছে কিছু আঙ্গুর ঝুলতে দেখল। আঙ্গুরগুলো খুব মিষ্টি দেখাচ্ছিল। শিয়াল বারবার লাফ দিল কিন্তু আঙ্গুর নাগালে পেল না। শেষে শিয়াল চলে গেল এবং বলল, 'ওই আঙ্গুরগুলো টক।' নীতিকথা: মানুষ যা পায় না, তাকে খারাপ বলে।"},
{en:"School News: Our school had a Sports Day last week. Many students took part in different games. Rahim won the race. Fatima won the long jump. The teachers gave prizes to the winners. Everyone had a great time. The headmaster said he was very proud of all the students.",
bn:"স্কুল খবর: গত সপ্তাহে আমাদের স্কুলে ক্রীড়া দিবস হয়েছিল। অনেক ছাত্র বিভিন্ন খেলায় অংশ নিয়েছিল। রহিম দৌড়ে জিতেছিল। ফাতিমা লং জাম্পে জিতেছিল। শিক্ষকরা বিজয়ীদের পুরস্কার দিয়েছিলেন।"}
],
quiz:[
{q:"শিয়াল কেন আঙ্গুর পায়নি?",o:["আঙ্গুর ছিল না","নাগালে পায়নি","চায়নি","ভয় পেয়েছিল"],a:1},
{q:"'sour' মানে কী?",o:["মিষ্টি","টক","তেতো","ঝাল"],a:1},
{q:"কে দৌড়ে জিতেছিল?",o:["Fatima","Teacher","Rahim","Headmaster"],a:2},
{q:"'proud' মানে কী?",o:["রাগী","গর্বিত","দুঃখী","ক্লান্ত"],a:1}
]},

{day:19,title:"Advanced Reading Practice",subtitle:"উন্নত পড়ার অনুশীলন",phase:5,
bangla:"আপনি প্রায় শেষ পর্যায়ে! আজ একটু কঠিন লেখা পড়বেন। নতুন শব্দ থাকবে - সেগুলো phonics দিয়ে পড়ার চেষ্টা করুন। context (প্রসঙ্গ) থেকে মানে বোঝার চেষ্টা করুন।",
passages:[
{en:"Technology has changed our lives in many ways. We use smartphones every day to talk, send messages, and browse the internet. Students can learn online from home. Doctors can treat patients through video calls. However, too much screen time is not good for our eyes and health. We should use technology wisely and take breaks from our phones and computers. It is important to balance technology use with outdoor activities, exercise, and spending time with family and friends.",
bn:"প্রযুক্তি আমাদের জীবন অনেকভাবে বদলে দিয়েছে। আমরা প্রতিদিন স্মার্টফোন ব্যবহার করি কথা বলতে, বার্তা পাঠাতে এবং ইন্টারনেট ব্রাউজ করতে। শিক্ষার্থীরা বাড়ি থেকে অনলাইনে শিখতে পারে। ডাক্তাররা ভিডিও কলের মাধ্যমে রোগীদের চিকিৎসা করতে পারেন। তবে, অত্যধিক স্ক্রিন টাইম আমাদের চোখ ও স্বাস্থ্যের জন্য ভালো নয়। আমাদের বুদ্ধিমানের মতো প্রযুক্তি ব্যবহার করা উচিত।"}
],
quiz:[
{q:"'technology' মানে কী?",o:["খেলা","প্রযুক্তি","খাবার","পোশাক"],a:1},
{q:"অত্যধিক screen time কীসের জন্য খারাপ?",o:["চোখ ও স্বাস্থ্য","চুল","জামা","বই"],a:0},
{q:"'wisely' মানে কী?",o:["বোকার মতো","বুদ্ধিমানের মতো","দ্রুত","ধীরে"],a:1},
{q:"'balance' মানে কী?",o:["ভারসাম্য","দৌড়ানো","খাওয়া","ঘুমানো"],a:0}
]},

{day:20,title:"You Can Read English! 🎉",subtitle:"আপনি ইংরেজি পড়তে পারেন! 🎉",phase:5,
bangla:"অভিনন্দন! আপনি ২০ দিনের কোর্স সম্পন্ন করেছেন! আজ একটি চূড়ান্ত পরীক্ষা দিন। এই প্যাসেজটি পড়ুন এবং প্রমাণ করুন যে আপনি ইংরেজি পড়তে পারেন! মনে রাখবেন: পড়া একটি অভ্যাস - প্রতিদিন ইংরেজি পড়ুন।",
passages:[
{en:"Dear Reader, congratulations on completing this 20-day English reading course! You have learned the sounds of the alphabet, how to read short and long words, simple and complex sentences, paragraphs, and even full stories. Remember, reading is like a muscle — the more you practice, the stronger it gets. Try to read something in English every day. Start with easy books, then move to newspapers and articles. You can also read social media posts, text messages, and signs around you. Never be afraid to try. Making mistakes is part of learning. You are now an English reader. Be proud of yourself! Keep reading, keep learning, and keep growing. The world of English is now open for you. Good luck on your journey!",
bn:"প্রিয় পাঠক, এই ২০ দিনের ইংরেজি পড়ার কোর্স সম্পন্ন করার জন্য অভিনন্দন! আপনি বর্ণমালার শব্দ, ছোট ও বড় শব্দ পড়া, সহজ ও জটিল বাক্য, অনুচ্ছেদ এবং এমনকি পূর্ণ গল্প পড়া শিখেছেন। মনে রাখবেন, পড়া একটি পেশির মতো - যত বেশি অনুশীলন করবেন, তত শক্তিশালী হবে। প্রতিদিন ইংরেজিতে কিছু পড়ার চেষ্টা করুন। ভুল করতে ভয় পাবেন না। আপনি এখন একজন ইংরেজি পাঠক। নিজেকে নিয়ে গর্বিত হোন!"}
],
quiz:[
{q:"'congratulations' মানে কী?",o:["দুঃখিত","অভিনন্দন","বিদায়","ধন্যবাদ"],a:1},
{q:"পড়া কীসের মতো?",o:["পানির মতো","পেশির মতো","আগুনের মতো","বাতাসের মতো"],a:1},
{q:"'journey' মানে কী?",o:["বাড়ি","যাত্রা","স্কুল","বই"],a:1},
{q:"'proud' মানে কী?",o:["লজ্জিত","গর্বিত","রাগী","ক্লান্ত"],a:1}
]}
];
