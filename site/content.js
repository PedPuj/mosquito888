/* =====================================================================
   MOSQUITO888 · CONTENT FILE
   ---------------------------------------------------------------------
   This is the only file you need to edit to change words, links and
   contact details on the website. Photos go in the "images" folder.

   HOW TO EDIT SAFELY
   • Only change the text BETWEEN the "quote marks".
   • Keep every comma at the end of a line. A missing comma breaks the page.
   • If you need a quote mark inside your text, write \" instead of ".
   • Lines that start with // are notes for you. The website ignores them.
   • After you save, open index.html in your browser to check it.
     If a section suddenly disappears, you probably deleted a comma or a ".
   ===================================================================== */


/* ---------- 1. CONTACT ----------
   Put the channel you check FASTEST first. Empty ones ("") are hidden.
   type can be: "WeChat", "Email" or "WhatsApp".
   WhatsApp: write the full number with country code, e.g. "+86 138 0000 0000". */
var CONTACT = [
  { type: "WeChat",   value: "" },   // your WeChat ID, e.g. "mosquito888"
  { type: "Email",    value: "" },   // e.g. "hello@mosquito888.com"
  { type: "WhatsApp", value: "" }    // optional
];

/* Formspree link, so the request form arrives in your email inbox.
   Make a free form at formspree.io and paste its link here, e.g.
   "https://formspree.io/f/abcdwxyz". Leave "" and visitors will be asked to
   copy their message and send it to you themselves. */
var FORM_ENDPOINT = "";

/* Instagram handle WITHOUT the @. ⚠️ Check the spelling before launch! */
var INSTAGRAM = "mosuqito0912";


/* ---------- 2. NUMBERS ABOUT YOU ----------
   Shown in the About section. Update them when they grow. */
var STATS = [
  { number: "2",  label: "years interpreting" },
  { number: "1",  label: "year guiding" },
  { number: "5",  label: "companies worked with" },
  { number: "10", label: "guests hosted" }
];


/* ---------- 3. YOUR STORY ----------
   The short story in the About section. */
var STORY = "Many first-time visitors land in China and find that the apps they rely on won't load. Getting online is often the first problem, and on Samsung and other Android phones it can be trickier still. I sit down with my guests, get their phones, maps and payments working, and then the trip can really begin.";


/* ---------- 4. REVIEWS ----------
   Only first names, and only the guest's own words.
   "about" is optional: e.g. "Canton Fair, 2025" or "Day in Guangzhou".
   While a review has empty text it shows as a grey placeholder box.
   Add more by copying one { ... }, block (including the comma). */
var REVIEWS = [
  { name: "", about: "", text: "" },
  { name: "", about: "", text: "" },
  { name: "", about: "", text: "" }
];


/* ---------- 5. VIDEOS ----------
   url can be:
   • a YouTube link: open the video, Share → copy link, paste it here
     (e.g. "https://youtu.be/abc123" or "https://www.youtube.com/watch?v=abc123")
   • a video file in a "videos" folder, e.g. "videos/tianhou.mp4" (under 20 MB)
   vertical: true for a video filmed upright on a phone, false for a wide one.
   Empty url = grey placeholder box. Add more by copying a { ... }, block. */
var VIDEOS = [
  { title: "Hello from Mosquito", note: "My Preply self-introduction", url: "", vertical: false },
  { title: "Tianhou Temple, Nansha", note: "A short hello from Tin Hau Palace in Guangzhou", url: "", vertical: false }
];


/* ---------- 6. CHINESE LESSONS ----------
   Prices and booking stay on Preply. */
var LESSONS = {
  preplyLink: "",   // your Preply profile link, e.g. "https://preply.com/en/tutor/123456"
  levels: "",       // e.g. "Beginner to intermediate (HSK 1–4)"
  length: ""        // e.g. "50-minute lessons"
};


/* ---------- 7. LOOK ----------
   rainbow: "classic" = red, orange, yellow, green, blue, purple
            "mixed"   = pink, coral, gold, teal, violet (not rainbow order)
   showDoodleSpots: true shows dashed boxes where your hand-drawn doodles go.
   Set it back to false before launch. See images/doodles/README.txt */
var LOOK = {
  rainbow: "classic",
  showDoodleSpots: false
};


/* ---------- 8. TODAY IN CHINA ----------
   One entry per day. The site picks the entry from the visitor's date and
   goes round in a circle, so you can have 30, 45, 100 entries… any number.
   cultureLabel is the small title on the middle card. Use whatever fits:
   "Custom", "Childhood memory", "Guangdong culture", "Everyday life"…
   These 30 are DRAFTS. Replace them with your own words. */
var DAYS = [
  { // Day 1
    character: "你", pinyin: "nǐ", meaning: "you",
    characterNote: "Put it next to 好 and you get 你好, hello.",
    cultureLabel: "Custom",
    cultureTitle: "Red envelopes",
    cultureText: "At Lunar New Year, elders and married people give children and unmarried younger people money in red envelopes (红包). Many now send them on WeChat.",
    tipTitle: "Save your hotel in Chinese",
    tip: "Screenshot the hotel name and address in Chinese before heading out. Taxi drivers will thank you."
  },
  { // Day 2
    character: "好", pinyin: "hǎo", meaning: "good, OK",
    characterNote: "Also the everyday answer: 好的 means okay.",
    cultureLabel: "Custom",
    cultureTitle: "Reunion dinner",
    cultureText: "On New Year's Eve, families gather for a big meal. Many people travel across the country to be there.",
    tipTitle: "Carry your passport",
    tip: "Hotels, train stations and some sights ask to see it."
  },
  { // Day 3
    character: "谢", pinyin: "xiè", meaning: "to thank",
    characterNote: "You will say it twice: 谢谢, thank you.",
    cultureLabel: "Custom",
    cultureTitle: "Chopsticks",
    cultureText: "Never stand chopsticks upright in a bowl of rice. It looks like incense offered to the dead.",
    tipTitle: "Set up payments early",
    tip: "Link an international card to Alipay or WeChat Pay before you fly."
  },
  { // Day 4
    character: "水", pinyin: "shuǐ", meaning: "water",
    characterNote: "Ask for 热水 (hot water) or 矿泉水 (bottled water).",
    cultureLabel: "Custom",
    cultureTitle: "Thanking with two fingers",
    cultureText: "In Cantonese tea culture, tap two fingers on the table to thank someone who pours your tea.",
    tipTitle: "Metro by QR code",
    tip: "Guangzhou and Shenzhen metros accept QR code payment through the big payment apps."
  },
  { // Day 5
    character: "茶", pinyin: "chá", meaning: "tea",
    characterNote: "In Guangdong, 饮茶 means going out for tea and dim sum.",
    cultureLabel: "Custom",
    cultureTitle: "Both hands",
    cultureText: "Give and receive business cards, gifts and tea with both hands. It shows respect.",
    tipTitle: "Carry tissues",
    tip: "Public restrooms do not always have paper. A small pack and hand sanitizer help."
  },
  { // Day 6
    character: "饭", pinyin: "fàn", meaning: "rice, a meal",
    characterNote: "吃饭 means to eat a meal.",
    cultureLabel: "Custom",
    cultureTitle: "Business cards",
    cultureText: "Take a moment to read a card you receive before putting it away, rather than pocketing it right away.",
    tipTitle: "Download translation offline",
    tip: "Save the Chinese language pack in your translator app so it works without signal."
  },
  { // Day 7
    character: "吃", pinyin: "chī", meaning: "to eat",
    characterNote: "A common greeting is 吃了吗? Have you eaten?",
    cultureLabel: "Custom",
    cultureTitle: "Mooncakes",
    cultureText: "At Mid-Autumn Festival, families eat mooncakes and look at the full moon.",
    tipTitle: "Arrive early for trains",
    tip: "Allow extra time for security checks and ticket checks at high-speed rail stations."
  },
  { // Day 8
    character: "辣", pinyin: "là", meaning: "spicy",
    characterNote: "Say 不要辣 (bú yào là) for no spice.",
    cultureLabel: "Custom",
    cultureTitle: "Dragon Boat Festival",
    cultureText: "On the fifth day of the fifth lunar month, people eat zongzi, sticky rice wrapped in leaves, and watch dragon boat races.",
    tipTitle: "Ride-hailing",
    tip: "Didi works like Uber and has an English screen. Show the driver the destination in Chinese."
  },
  { // Day 9
    character: "门", pinyin: "mén", meaning: "door, gate",
    characterNote: "Park and campus entrances are named by direction, like 西门, west gate.",
    cultureLabel: "Custom",
    cultureTitle: "Qingming",
    cultureText: "In early April, families visit graves to clean them and remember ancestors.",
    tipTitle: "Eat where locals queue",
    tip: "A line of locals is usually a better guide than the English menu."
  },
  { // Day 10
    character: "出", pinyin: "chū", meaning: "to go out",
    characterNote: "出口 is the exit. Metro exits are lettered, like A出口.",
    cultureLabel: "Custom",
    cultureTitle: "Lantern Festival",
    cultureText: "On the fifteenth day of the first lunar month, people hang lanterns and eat sweet rice balls.",
    tipTitle: "Hot water everywhere",
    tip: "Many hotels and stations have hot water dispensers. A reusable bottle is handy."
  },
  { // Day 11
    character: "入", pinyin: "rù", meaning: "to enter",
    characterNote: "入口 is the entrance.",
    cultureLabel: "Custom",
    cultureTitle: "Winter solstice",
    cultureText: "Many Cantonese families gather for a special meal on 冬至, the winter solstice.",
    tipTitle: "Spice levels",
    tip: "Cantonese food is mild. At Sichuan or Hunan restaurants, say 微辣 (wēi là) for slightly spicy."
  },
  { // Day 12
    character: "男", pinyin: "nán", meaning: "male",
    characterNote: "Restroom signs pair it with 女 (nǚ), female.",
    cultureLabel: "Custom",
    cultureTitle: "Gifts to avoid",
    cultureText: "Clocks are often avoided as gifts, because the phrase for giving a clock sounds like attending a funeral.",
    tipTitle: "Humidity",
    tip: "Guangdong is humid in summer. Pack light clothes and a small umbrella."
  },
  { // Day 13
    character: "站", pinyin: "zhàn", meaning: "station, to stand",
    characterNote: "地铁站 is a metro station.",
    cultureLabel: "Custom",
    cultureTitle: "Lucky 8, unlucky 4",
    cultureText: "Eight sounds like prosperity, especially in Cantonese, so people love it in phone numbers and prices. Four sounds like the word for death.",
    tipTitle: "Comfortable seasons",
    tip: "Many visitors find autumn the most comfortable time for Guangdong."
  },
  { // Day 14
    character: "路", pinyin: "lù", meaning: "road",
    characterNote: "Many street names end in 路, like 北京路 in Guangzhou.",
    cultureLabel: "Custom",
    cultureTitle: "Sharing dishes",
    cultureText: "At dim sum and most meals, dishes go in the middle of the table and everyone shares.",
    tipTitle: "Canton Fair",
    tip: "The Canton Fair runs in spring and autumn in Guangzhou. Hotels fill quickly, so book early."
  },
  { // Day 15
    character: "钱", pinyin: "qián", meaning: "money",
    characterNote: "多少钱? means how much is it?",
    cultureLabel: "Custom",
    cultureTitle: "Hot water",
    cultureText: "Many people prefer hot water or tea to cold drinks, and restaurants often bring it first.",
    tipTitle: "Factory visits",
    tip: "Arrange factory visits in advance, bring business cards, and bring an interpreter if you need one."
  },
  { // Day 16
    character: "买", pinyin: "mǎi", meaning: "to buy",
    characterNote: "In restaurants, 买单 asks for the bill.",
    cultureLabel: "Custom",
    cultureTitle: "Morning in the park",
    cultureText: "Early in the day, parks fill with tai chi, group dancing and people singing.",
    tipTitle: "Small cash",
    tip: "Carry a little cash as backup. Some places do not accept foreign cards."
  },
  { // Day 17
    character: "大", pinyin: "dà", meaning: "big",
    characterNote: "大杯 is a large cup.",
    cultureLabel: "Custom",
    cultureTitle: "Calling people aunt and uncle",
    cultureText: "Friendly strangers are often addressed as 阿姨 (āyí, aunt) or 叔叔 (shūshu, uncle) as a sign of respect.",
    tipTitle: "Avoid holiday peaks",
    tip: "Golden Week in early October and the Spring Festival period are extremely busy for travel."
  },
  { // Day 18
    character: "小", pinyin: "xiǎo", meaning: "small",
    characterNote: "小 also means little in names, like 小吃, snacks.",
    cultureLabel: "Custom",
    cultureTitle: "Toasting",
    cultureText: "At banquets, say 干杯 (gānbēi) when toasting. A younger person usually lowers their glass a little for an elder.",
    tipTitle: "Power plugs",
    tip: "China uses 220V. Bring a plug adapter if your devices use another type."
  },
  { // Day 19
    character: "开", pinyin: "kāi", meaning: "to open, to turn on",
    characterNote: "开门 means open the door.",
    cultureLabel: "Custom",
    cultureTitle: "Shoes at home",
    cultureText: "Take your shoes off when you enter someone's home. Hosts often offer slippers.",
    tipTitle: "Squat toilets",
    tip: "You will meet some squat toilets. Know the sign, and keep tissues handy."
  },
  { // Day 20
    character: "关", pinyin: "guān", meaning: "to close, to turn off",
    characterNote: "关门 means closed, or close the door.",
    cultureLabel: "Custom",
    cultureTitle: "Bargaining",
    cultureText: "Bargaining is common at markets, but not in malls and chain stores.",
    tipTitle: "Taxi meters",
    tip: "In a street taxi, ask the driver to use the meter: 打表 (dǎ biǎo)."
  },
  { // Day 21
    character: "热", pinyin: "rè", meaning: "hot",
    characterNote: "热水 is hot water, the default drink in many places.",
    cultureLabel: "Custom",
    cultureTitle: "Who pays",
    cultureText: "Friends often playfully compete to pay the bill. Offering to pay is polite.",
    tipTitle: "Get connected",
    tip: "Buy an eSIM or roaming before landing. Ask new friends to add you on WeChat."
  },
  { // Day 22
    character: "冷", pinyin: "lěng", meaning: "cold",
    characterNote: "For drinks, 去冰 (qù bīng) means no ice.",
    cultureLabel: "Custom",
    cultureTitle: "Red for luck",
    cultureText: "Red means luck and celebration, so it is worn at weddings and New Year. White is more tied to funerals.",
    tipTitle: "Shenzhen to Hong Kong",
    tip: "Day trips need your passport and the right entry permissions. Check the rules before you go."
  },
  { // Day 23
    character: "人", pinyin: "rén", meaning: "person",
    characterNote: "外国人 means foreigner. It looks like a person walking.",
    cultureLabel: "Custom",
    cultureTitle: "Wedding gifts",
    cultureText: "Guests usually give money in a red envelope rather than objects.",
    tipTitle: "Go early to parks",
    tip: "Mornings are the liveliest and coolest time to see local life in the parks."
  },
  { // Day 24
    character: "山", pinyin: "shān", meaning: "mountain",
    characterNote: "Guangzhou has 白云山, White Cloud Mountain.",
    cultureLabel: "Custom",
    cultureTitle: "Lion dance",
    cultureText: "Lion dances bring luck at festivals and shop openings. Guangdong is known for its southern lion style.",
    tipTitle: "Fast rail",
    tip: "Guangzhou to Shenzhen by high-speed rail takes roughly 30 to 60 minutes depending on the train."
  },
  { // Day 25
    character: "江", pinyin: "jiāng", meaning: "river",
    characterNote: "The Pearl River, 珠江, runs through Guangzhou.",
    cultureLabel: "Custom",
    cultureTitle: "Cantonese opera",
    cultureText: "粤剧 is Guangdong's traditional opera, with elaborate costumes and singing in Cantonese.",
    tipTitle: "Medicine",
    tip: "Bring basic medicine from home and note the generic names. Pharmacies are easy to find."
  },
  { // Day 26
    character: "花", pinyin: "huā", meaning: "flower",
    characterNote: "Guangzhou's 花市 are flower markets before Lunar New Year.",
    cultureLabel: "Custom",
    cultureTitle: "Qixi",
    cultureText: "On the seventh day of the seventh lunar month, Qixi is often called Chinese Valentine's Day.",
    tipTitle: "Maps",
    tip: "Google Maps is unreliable in mainland China. Apple Maps, Amap or Baidu Maps work better."
  },
  { // Day 27
    character: "月", pinyin: "yuè", meaning: "moon, month",
    characterNote: "月饼 are mooncakes for Mid-Autumn.",
    cultureLabel: "Custom",
    cultureTitle: "Zodiac animals",
    cultureText: "Each year belongs to one of twelve animals. People often ask which animal you were born under.",
    tipTitle: "Mind your things",
    tip: "China is generally safe, but keep an eye on your bag in crowds."
  },
  { // Day 28
    character: "福", pinyin: "fú", meaning: "good fortune",
    characterNote: "At New Year it is often hung upside down on doors.",
    cultureLabel: "Custom",
    cultureTitle: "Visiting a home",
    cultureText: "When you visit someone's home, bringing fruit or tea is a thoughtful gift.",
    tipTitle: "Say 你好",
    tip: "A smile and a simple 你好 go a long way."
  },
  { // Day 29
    character: "家", pinyin: "jiā", meaning: "home, family",
    characterNote: "回家 means to go home.",
    cultureLabel: "Custom",
    cultureTitle: "Slow-cooked soup",
    cultureText: "老火汤 is a Cantonese home tradition: soup simmered for hours, often with herbs.",
    tipTitle: "Passport backup",
    tip: "Keep a photo of your passport page on your phone as a backup, but carry the real one."
  },
  { // Day 30
    character: "请", pinyin: "qǐng", meaning: "please, to invite",
    characterNote: "请问 (qǐngwèn) is a polite way to start a question.",
    cultureLabel: "Custom",
    cultureTitle: "Dim sum order",
    cultureText: "Order tea first, then pick dishes as the carts or menu come by. Share everything.",
    tipTitle: "Dim sum timing",
    tip: "Dim sum is best in the morning. Popular places may have a wait, so arrive early."
  }

];


/* ---------- 9. TRAVEL TIPS (in the Travel tips pop-up) ----------
   group: the filter button the tip belongs to. Use one of:
   "Planning", "Money & apps", "Getting around", "Food", "Etiquette".
   Do not name VPN apps or give VPN instructions here. */
var TIPS = [
  { group: "Planning", title: "How long to stay", points: [
    "Guangzhou: 2 to 3 days.",
    "Shenzhen: 1 to 2 days.",
    "Add Foshan or Dongguan as day trips by metro or high-speed rail."
  ]},
  { group: "Planning", title: "Before you book", points: [
    "Check entry and visa rules for your passport. They change.",
    "Save every hotel address in Chinese for taxis.",
    "Choose fewer cities and see them properly."
  ]},
  { group: "Money & apps", title: "Pay like locals", points: [
    "Install Alipay or WeChat Pay and link an international card before you fly.",
    "Carry a little cash as backup.",
    "Keep your passport handy for hotels and trains."
  ]},
  { group: "Money & apps", title: "Getting online", points: [
    "Get an eSIM or roaming before you land.",
    "Google, WhatsApp and Instagram may not work on a local connection. Sort out getting online before you fly.",
    "Download a translator and a map app that work in China."
  ]},
  { group: "Getting around", title: "Metro and trains", points: [
    "City metros accept QR code payment through Alipay or WeChat.",
    "High-speed rail connects the big cities quickly.",
    "Arrive early. Security checks take time."
  ]},
  { group: "Getting around", title: "Taxis and Didi", points: [
    "Didi works like Uber and has an English screen.",
    "For a street taxi, show the destination in Chinese and ask for the meter: 打表 (dǎ biǎo).",
    "Screenshot your hotel's name before you head out."
  ]},
  { group: "Food", title: "Eating well", points: [
    "Try yum cha in the morning.",
    "Point at photos, or use a translator camera.",
    "Hot water or tea is the usual drink."
  ]},
  { group: "Food", title: "Ordering delivery", points: [
    "Meituan and Ele.me are the big food delivery apps.",
    "Pay with Alipay or WeChat Pay at checkout.",
    "Save your hotel's address in Chinese and its phone number, so the courier can reach the front desk."
  ]},
  { group: "Etiquette", title: "Small things", points: [
    "Tipping is not expected in most places.",
    "Ask before photographing people.",
    "Queues can feel loose. Stay patient and friendly."
  ]}
];


/* ---------- 10. USEFUL PHRASES (Learn Chinese section) ----------
   [ "Chinese", "pinyin", "English" ], */
var PHRASES = [
  ["你好", "nǐ hǎo", "Hello"],
  ["谢谢", "xièxie", "Thank you"],
  ["多少钱？", "duōshao qián?", "How much is it?"],
  ["我不吃辣", "wǒ bù chī là", "I don't eat spicy food"],
  ["请问，洗手间在哪儿？", "qǐngwèn, xǐshǒujiān zài nǎr?", "Excuse me, where is the restroom?"],
  ["我想去机场", "wǒ xiǎng qù jīchǎng", "I'd like to go to the airport"]
];
