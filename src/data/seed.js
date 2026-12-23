const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

const BASE = "https://media.db.com/images/public/6b2b73786d1f28f10c931619/";

const IMG = {
  train: `${BASE}d754d4e72ee85b541ca457ca6f237303_generated_d7d3ea19.png`,
  reunion: `${BASE}17e7781e47e79edcd33748525569c277_generated_93380622.png`,
  gate: `${BASE}7ad383f3bfea51ce33a034d8e959cf52_generated_ba6d1863.png`,
  evening: `${BASE}e3eef21e8223fe3c58baaea65424ece0_generated_f7c53c5e.png`,
  coxs: `${BASE}c97b279ec12142f952f8b938a385fe9c_generated_89490fef.png`,
  boat: `${BASE}139efd1b18790ee047108533062d9442_generated_6b647a79.png`,
  monument: `${BASE}8138ec998bbe75553ad1121c43f15e32_generated_c6b9f053.png`,
  station: `${BASE}e8cb7041f487165b22d1e19917614e29_generated_4b5740c1.png`,
  committee: `${BASE}17d853a4995b19de77871a44e281e10a_generated_ad0749e1.png`,
};

export const IMAGES = IMG;

export const BANNERS = [
  {
    id: "banner-1",
    eyebrow: "University of Chittagong · Batch 18",
    title: "Welcome to CU Batch 18",
    subtitle: "এসো মিলি প্রাণের উচ্ছ্বাসে",
    description:
      "Five hundred and sixty friends, one unforgettable batch. A living archive of our campus years and the family we became.",
    ctaLabel: "Explore Our History",
    ctaTo: "/history",
    image: IMG.reunion,
  },
  {
    id: "banner-2",
    eyebrow: "Campus Archive",
    title: "Iconic Shuttle Train Memories & Campus Archive",
    subtitle: "পাহাড়-অরণ্যে ঘেরা আমাদের প্রিয় ক্যাম্পাস",
    description:
      "The whistle at CU station, the green hills from the window, the endless adda on the platform — kept together in one archive.",
    ctaLabel: "Browse Gallery",
    ctaTo: "/gallery",
    image: IMG.train,
  },
  {
    id: "banner-3",
    eyebrow: "Leadership",
    title: "Executive Committee & Leadership Timeline (2013–2024)",
    subtitle: "এক দশকের পথচলা, এক ব্যাচের পরিবার",
    description:
      "Meet the friends who carried Batch 18 forward, term after term, with the same warmth that began on campus.",
    ctaLabel: "Meet the Committee",
    ctaTo: "/committee",
    image: IMG.committee,
  },
  {
    id: "banner-4",
    eyebrow: "Reunion 2027",
    title: "Upcoming 8th Family Reunion & Member Registration",
    subtitle: "আবার দেখা হবে প্রাণের উচ্ছ্বাসে",
    description:
      "Register for the next family reunion, reserve your seat, and help us bring every friend back to the same table.",
    ctaLabel: "Register / Join Now",
    ctaTo: "/events",
    image: IMG.evening,
  },
];

export const EVENTS = [
  {
    id: "event-1",
    title: "9th Annual Family Reunion 2027",
    day: "15",
    month: "Jan",
    year: "2027",
    dateLabel: "15 Jan 2027",
    location: "Chittagong University Campus",
    fee: "2,000 BDT",
    image: IMG.evening,
    description:
      "আমাদের ব্যাচের সবচেয়ে বড় মিলনমেলা। সকালের নাস্তা, দুপুরের ভোজ, সন্ধ্যায় সাংস্কৃতিক অনুষ্ঠান ও পুরনো বন্ধুদের সঙ্গে আড্ডায় ভরে উঠবে পুরো দিন।",
    highlights: ["Day-long programme", "Family members welcome", "Cultural evening", "Batch 18 souvenir"],
  },
  {
    id: "event-2",
    title: "Batch 18 Winter Picnic & Boat Trip",
    day: "22",
    month: "Feb",
    year: "2027",
    dateLabel: "22 Feb 2027",
    location: "Kaptai Lake, Rangamati",
    fee: "1,500 BDT",
    image: IMG.boat,
    description:
      "কাপ্তাই লেকের শান্ত জল আর পাহাড়ের সবুজে একদিনের নৌভ্রমণ। সকালে রওনা, লেকে নৌকা ভ্রমণ, দুপুরে বনভোজন এবং বিকেলে ফিরে আসা।",
    highlights: ["Full-day boat trip", "Lunch included", "Family friendly", "Limited seats"],
  },
];

export const FOLDERS = [
  {
    id: "folder-coxs",
    title: "Cox's Bazar Tour",
    description: "এক সাথে সমুদ্র সৈকতে ব্যাচ-১৮ বন্ধুদের আনন্দঘন ভ্রমণ, স্মৃতিচারণ ও আড্ডা।",
    cover: IMG.coxs,
    photos: [
      { id: "photo-coxs-1", url: IMG.coxs, caption: "সৈকতে ব্যাচ-১৮ বন্ধুদের আড্ডা" },
      { id: "photo-coxs-2", url: IMG.boat, caption: "সমুদ্রপথে একদিনের ভ্রমণ" },
    ],
    videos: [],
  },
  {
    id: "folder-reunion",
    title: "8th Family Reunion",
    description: "চট্টগ্রাম বিশ্ববিদ্যালয় ব্যাচ-১৮ এর ৮ম পারিবারিক পুনর্মিলনীর ছবি ও ভিডিও সংগ্রহ।",
    cover: IMG.evening,
    photos: [
      { id: "photo-reunion-1", url: IMG.evening, caption: "৮ম পারিবারিক পুনর্মিলনীর সন্ধ্যা" },
      { id: "photo-reunion-2", url: IMG.reunion, caption: "ক্যাম্পাস প্রাঙ্গণে বন্ধুদের মিলনমেলা" },
    ],
    videos: [],
  },
  {
    id: "folder-campus",
    title: "Shuttle Train & Campus",
    description:
      "আমাদের প্রিয় চট্টগ্রাম বিশ্ববিদ্যালয় স্টেশন, সবুজ ক্যাম্পাস ও ঐতিহ্যবাহী শাটল ট্রেনের স্মৃতিময় মুহূর্ত।",
    cover: IMG.train,
    photos: [
      { id: "photo-campus-1", url: IMG.train, caption: "পাহাড়ের বাঁকে শাটল ট্রেন" },
      { id: "photo-campus-2", url: IMG.station, caption: "চট্টগ্রাম বিশ্ববিদ্যালয় স্টেশনের অপেক্ষা" },
      { id: "photo-campus-3", url: IMG.gate, caption: "প্রিয় ক্যাম্পাসের প্রবেশপথ" },
    ],
    videos: [
      {
        id: "video-campus-1",
        youtubeId: "cDhaAXDq_ek",
        title: "চট্টগ্রাম বিশ্ববিদ্যালয় ও ব্যাচ-১৮ স্মৃতিময় ভিডিও",
      },
    ],
  },
  {
    id: "folder-boat",
    title: "River Boat Reunion",
    description: "নদীর শান্ত জল, নৌকার ছই আর বন্ধুদের হাসিতে ভরা একদিনের নৌবনভোজন।",
    cover: IMG.boat,
    photos: [
      { id: "photo-boat-1", url: IMG.boat, caption: "নৌকায় বন্ধুদের মিলনমেলা" },
      { id: "photo-boat-2", url: IMG.reunion, caption: "বনভোজনের শেষে একসাথে" },
    ],
    videos: [],
  },
];

export const MEMBERS = [
  {
    id: "member-1",
    name: "সুপতি কান্তি দত্ত (দেবাশীষ)",
    dept: "অ্যাকাউন্টিং",
    role: "প্রাক্তন সভাপতি (২০১৩–১৪)",
    dob: "১০/০৪/১৯৬৫ খ্রি.",
    profession: "চেয়ারম্যান, অ্যাকাউন্টিং বিভাগ, ইসলামিয়া কলেজ, চট্টগ্রাম",
    address: "১২৯, আশেকী ভবন, সদরঘাট, চট্টগ্রাম",
    blood: "O+",
    mobile: "০১৮১৩-১৭৪১৫০, ০১৯৯১-৯৫৩৩২২",
    email: "",
    spouse: "দীপা দাশ (B+)",
    children: "ময়ুরাক্ষী দত্ত (ধারা) (A+), মৃত্তিকা দত্ত (সারা) (A+)",
  },
  {
    id: "member-2",
    name: "দর্পন কান্তি দে",
    dept: "অ্যাকাউন্টিং",
    role: "সদস্য",
    dob: "০৮/০৭/১৯৬৫ খ্রি.",
    profession: "ম্যানেজিং ডিরেক্টর, এসআরএস বিজনেস সেন্টার, ৮৫/১-বি, পুরানা পল্টন লেন, ঢাকা-১০০০",
    address: "১৫-মায়াকানন, বাসাবো, সবুজবাগ, ঢাকা-১২১৪",
    blood: "A+",
    mobile: "০১৬১২-৫৫৮২২৫",
    email: "darpandey123@gmail.com",
    spouse: "জলি দে (O+)",
    children: "স্নিগ্ধা দে (দোলা) (A+), দুর্জয় দে (O-)",
  },
  {
    id: "member-3",
    name: "দীপঙ্কর চৌধুরী",
    dept: "অ্যাকাউন্টিং",
    role: "সদস্য",
    dob: "১০/০৪/১৯৬৩ খ্রি.",
    profession: "আয়কর আইনজীবী, দুদু মিঞা মার্কেট (৪র্থ তলা), ২৪১, টেরীবাজার, চট্টগ্রাম",
    address: "গ্রাম ও পো: কেলিশহর, থানা: পটিয়া, জেলা: চট্টগ্রাম",
    blood: "B+",
    mobile: "০১৮১৯-৩৪৫২৬০",
    email: "dipankar5555@yahoo.com",
    spouse: "শ্রীমতি সঞ্চিতা চৌধুরী (B+)",
    children: "শ্রীমান ধ্রুবজিত চৌধুরী, শ্রীমতী অদ্রিজা চৌধুরী",
  },
  {
    id: "member-4",
    name: "অঞ্জন কুমার ভট্টাচার্য্য",
    dept: "অ্যাকাউন্টিং",
    role: "অর্থ সম্পাদক (২০২১–২২)",
    dob: "১৮/০৬/১৯৬৫ খ্রি.",
    profession: "চিফ ফিন্যান্সিয়াল অফিসার (সিএফও), রিজেন্ট টেক্সটাইল মিলস লিমিটেড",
    address: "চট্টগ্রাম",
    blood: "AB+",
    mobile: "০১৭১১-৭৫০৫২৮",
    email: "anjan.rtml@gmail.com",
    spouse: "সুদীপ্তা ভট্টাচার্য্য (B+)",
    children: "অর্নব ভট্টাচার্য্য (O+)",
  },
  {
    id: "member-5",
    name: "মোঃ সোহরাব হোসেন",
    dept: "অ্যাকাউন্টিং",
    role: "সদস্য",
    dob: "১৪/১১/১৯৬৪",
    profession: "অতিরিক্ত পরিচালক, বাংলাদেশ ব্যাংক, চট্টগ্রাম",
    address:
      "'শাল্মলী', বাড়ি নং-৪, গ্রীনভিউ হাউজিং সোসাইটি, ওয়াজেদিয়া, পাঁচলাইশ ৩নং ওয়ার্ড, বায়েজিদ বোস্তামী, চট্টগ্রাম",
    blood: "A+",
    mobile: "০১৭৪২-৭২১২০২",
    email: "sohrabipad@gmail.com",
    spouse: "স্বপ্না আক্তার (B+)",
    children: "আসীর হামীম জিশান (AB+), নৌশিন নাওয়াল দিহান (A+), নৌশিন শাওলী নিহা (AB+)",
  },
  {
    id: "member-6",
    name: "মোহাম্মদ শফিউল আজম",
    dept: "অ্যাকাউন্টিং",
    role: "সদস্য",
    dob: "০৫/১০/১৯৬৫",
    profession: "মহাব্যবস্থাপক, বাংলাদেশ কৃষি ব্যাংক স্টাফ কলেজ, মিরপুর-১৩, ঢাকা-১২১৬",
    address:
      "এটিকেট খুলশী কমপ্লেক্স, ফ্ল্যাট নং- ডি/৪, রোড নং-০১, ব্লক-বি, লেন নং-০৩, দক্ষিণ খুলশী, চট্টগ্রাম-৪২২৫",
    blood: "A+",
    mobile: "০১৮১৪-৭৩১৪৬৭, ০১৭১৩-০০৯৫২৮",
    email: "azambk65@gmail.com",
    spouse: "মোছাঃ ইসমত আরা (AB+)",
    children: "নিমফিয়া আজম নাফি (AB+), ফাবিহা আজম (AB+)",
  },
  {
    id: "member-7",
    name: "মোঃ এয়াছিন ছিদ্দিকী",
    dept: "অ্যাকাউন্টিং",
    role: "সদস্য",
    dob: "০১/০৩/১৯৬৩",
    profession: "ভাইস প্রেসিডেন্ট, যমুনা ব্যাংক লি., প্রধান কার্যালয়, ঢাকা",
    address: "এফ-৩৮, কল্পলোক আ/এ, বাকলিয়া, চট্টগ্রাম",
    blood: "O+",
    mobile: "০১৭১৩-৩২৯৩৩৬",
    email: "yasinsiddiqui6817@gmail.com",
    spouse: "হাসিনা ছিদ্দিকী (O+)",
    children: "শাদমান সাকিব ছিদ্দিকী (O+), তাসনিম ছিদ্দিকী (O+), নওশীন ছিদ্দিকী (O+), সামিহা ছিদ্দিকী (O+)",
  },
  {
    id: "member-8",
    name: "মোহাম্মদ আবুল হাশেম",
    dept: "অ্যাকাউন্টিং",
    role: "সদস্য",
    dob: "০৩/১১/১৯৬৪",
    profession: "হিসাবরক্ষক (অবসর), U. A. E.",
    address: "১১১/১১২ মিসম্যাক করিম, ফ্ল্যাট নং- ১৩, চাঁদমারী রোড, চট্টগ্রাম",
    blood: "A+",
    mobile: "০১৮৭৮-৩৭৩৯৯৪",
    email: "",
    spouse: "নিশাত নাছরিন (A+)",
    children: "ফাহিম, বেলাল আহমদ, মাহাদী",
  },
];

export const COMMITTEE = {
  term: "2023–24",
  tiers: [
    {
      id: "officers",
      title: "Top Officers",
      caption: "The four office bearers leading Batch 18",
      members: [
        {
          id: "cm-1",
          name: "তৃষিত চৌধুরী, এফসিএ",
          role: "সভাপতি (২০২৩–২৪)",
          note: "চার্টার্ড অ্যাকাউন্ট্যান্ট (এফসিএ)",
          blood: "B+",
        },
        { id: "cm-2", name: "মো. সফিকুল ইসলাম", role: "সহ-সভাপতি (২০২৩–২৪)", note: "", blood: "O+" },
        { id: "cm-3", name: "গাজী ইকবাল মাহমুদ", role: "অর্থ সম্পাদক (২০২৩–২৪)", note: "", blood: "A+" },
        {
          id: "cm-4",
          name: "মোহাম্মদ হারুনুর রশীদ",
          role: "সাধারণ সম্পাদক (২০২৩–২৪)",
          note: "সম্পাদক, ডিরেক্টরি ব্যাচ-১৮",
          blood: "O+",
        },
      ],
    },
    {
      id: "secretaries",
      title: "Secretaries",
      caption: "Office, publication and cultural responsibilities",
      members: [
        { id: "cm-5", name: "এনামুল হক মিলন", role: "দপ্তর, প্রকাশনা ও প্রচার সম্পাদক", note: "", blood: "B+" },
        { id: "cm-6", name: "সাবিরা সুলতানা বীণা", role: "সাংস্কৃতিক সম্পাদক", note: "", blood: "A+" },
      ],
    },
    {
      id: "executive",
      title: "Executive Members",
      caption: "The wider executive body of the committee",
      members: [
        { id: "cm-7", name: "নুরদ্দীন চৌধুরী বাবুল", role: "নির্বাহী সদস্য", note: "", blood: "O+" },
        { id: "cm-8", name: "আব্দুল্লাহ আল মোবিন চৌধুরী", role: "নির্বাহী সদস্য", note: "", blood: "B+" },
        { id: "cm-9", name: "মেহেরুন নেছা বেগম শিমুল", role: "নির্বাহী সদস্য", note: "", blood: "O+" },
        { id: "cm-10", name: "নুরুল আলম চৌধুরী মুক্তা", role: "নির্বাহী সদস্য", note: "", blood: "A+" },
        { id: "cm-11", name: "গোলাম কিবরিয়া", role: "নির্বাহী সদস্য", note: "", blood: "AB+" },
      ],
    },
  ],
};

export const HISTORY = [
  {
    id: "h-2013",
    term: "২০১৩–২০১৪",
    president: "এস কে দত্ত (দেবাশীষ)",
    treasurer: "—",
    secretary: "মোঃ নুরুল আলম চৌধুরী",
  },
  {
    id: "h-2015",
    term: "২০১৫–২০১৭",
    president: "বিজন পাল",
    treasurer: "আবদুল্লাহ আল মাহমুদ চৌধুরী (আজাদ)",
    secretary: "দাউদ আব্দুল্লাহ আল হারুন (লিটন)",
  },
  {
    id: "h-2018",
    term: "২০১৮–২০২০",
    president: "মোঃ মশিউজ্জামান",
    treasurer: "মোঃ আক্তারুজ্জামান",
    secretary: "মোঃ এনায়েত উল্লাহ্",
  },
  {
    id: "h-2021",
    term: "২০২১–২০২২",
    president: "মোঃ নওয়াব আসলাম হাবীব (পাপ্পু)",
    treasurer: "অঞ্জন কুমার ভট্টাচার্য্য",
    secretary: "ফারহান এ আলম খান",
  },
];

export const ARTICLES = [
  {
    id: "article-1",
    title: "সম্পাদকের কিছু কথা",
    author: "মোহাম্মদ হারুনুর রশীদ",
    role: "সাধারণ সম্পাদক, ব্যাচ-১৮",
    category: "Editorial",
    dateLabel: "Directory 2024",
    body: [
      "চট্টগ্রাম বিশ্ববিদ্যালয় এলামনাইদের আলোকিত একটি অংশ ব্যাচ-১৮। শিক্ষা, সংস্কৃতি, রাজনীতি, অর্থনীতি-সহ সব সেক্টরে ব্যাচের সতীর্থরা সরব। বন্ধুদের বন্ধনে সবাইকে ধরে রাখার লক্ষ্যেই ডিরেক্টরি করা। সম্পাদনার কাজটি চ্যালেঞ্জিং হলেও উপভোগ্য ছিলো।",
      "ব্যাচের সকল বন্ধুদের ডিরেক্টরির পাতায় পাতায় ধরে রাখার চেষ্টার সুবাদে বন্ধুত্ব আরও নিবিড় হয়েছে। ব্যাচ-১৮ এখন বন্ধুত্বে ভালোবাসায় নির্ভর থাকার একমাত্র ঠিকানা।",
      "প্রথমবার বন্ধু সংখ্যা ৩৪৯ জন ছিলো। বন্ধু পাগল কজন সতীর্থের অকৃত্রিম সহযোগিতায় এবার বন্ধু সংখ্যা ৫৬০ জনে উন্নীত হলো। ডিরেক্টরির পাতা থেকে প্রয়াত বন্ধুদের ছবি তুলে নিতে গিয়ে অশ্রু সংবরণ করতে পারছিলাম না। তাদের অম্লান স্মৃতির প্রতি শ্রদ্ধা জানিয়ে আত্মার শান্তি কামনা করি।",
    ],
    signature: "জয়তু ব্যাচ-১৮ — মোহাম্মদ হারুনুর রশীদ",
  },
  {
    id: "article-2",
    title: "বাণী (সভাপতির বক্তব্য)",
    author: "তৃষিত চৌধুরী, এফসিএ",
    role: "সভাপতি, ব্যাচ-১৮",
    category: "Message",
    dateLabel: "Directory 2024",
    body: [
      "ব্যাচ-১৮ চট্টগ্রাম বিশ্ববিদ্যালয়। কীভাবে যেন মিলে গেল ব্যাচ আর বয়সের সন্ধিক্ষণ। সে কারণেই হয়তো প্রাক্তন চবিয়ানদের মধ্যে ব্যাচ-১৮ এখনও সেই ১৮'তেই রয়ে গেল। টেকনাফ/কক্সবাজার-তেঁতুলিয়া/পঞ্চগড় আর থানচি/বান্দরবান-শিবগঞ্জ/চাঁপাইনবাবগঞ্জ প্রান্ত থেকে ছাত্ররা এসে উচ্চশিক্ষার জন্য মিলিত হলো পাহাড়-অরণ্য, বন-জঙ্গল, ঝরনা-বন্যায় বেষ্টিত চট্টগ্রাম বিশ্ববিদ্যালয়ে।",
      "বিশ্ববিদ্যালয় জীবন শেষ করে জীবনযুদ্ধে লিপ্ত হয়েও আমরা হারিয়ে যাইনি। আমাদের মধ্যে অনেকেই বাংলাদেশ সরকারের সাংবিধানিক পদসহ দেশ-বিদেশের সর্বোচ্চ বিদ্যাপীঠে প্রশাসন পরিচালনা ও শিক্ষাদান পেশায় নিজেদেরকে সম্পৃক্ত করেছেন। ২০১২ সালে কিছু বন্ধুর অকল্পনীয় পরিশ্রমে পুনঃস্বরূপ উন্মোচন হয়, যার রেশ এখনও বহমান।",
    ],
    signature: "তৃষিত চৌধুরী, এফসিএ — সভাপতি, ব্যাচ-১৮",
  },
  {
    id: "article-3",
    title: "বাণী (উপাচার্যের শুভেচ্ছা বক্তব্য)",
    author: "প্রফেসর ড. শিরীণ আখতার",
    role: "উপাচার্য, চট্টগ্রাম বিশ্ববিদ্যালয়",
    category: "Message",
    dateLabel: "Directory 2024",
    body: [
      "নৈসর্গিক সৌন্দর্যমণ্ডিত দেশের অন্যতম বিদ্যাপীঠ চট্টগ্রাম বিশ্ববিদ্যালয়। প্রতিষ্ঠালগ্ন থেকেই এ বিশ্ববিদ্যালয় শিক্ষা ও গবেষণার পাশাপাশি একটি জ্ঞানভিত্তিক সমাজ বিনির্মাণ ও মানব-সম্পদ উৎপাদনে নিষ্ঠার সাথে কাজ করে যাচ্ছে। চট্টগ্রাম বিশ্ববিদ্যালয়ের ১৮তম ব্যাচ তাদের ৮ম পারিবারিক পুনর্মিলনী অনুষ্ঠান উপলক্ষে 'ডিরেক্টরি' প্রকাশ করতে যাচ্ছে জেনে আমি অত্যন্ত আনন্দিত।",
      "আমি বিশ্বাস করি ১৮তম ব্যাচের ৮ম পারিবারিক পুনর্মিলনী অনুষ্ঠানের মধ্য দিয়ে প্রাক্তন সতীর্থদের মাঝে মৈত্রীর বন্ধন-চর্চার অপূর্ব সুযোগ তৈরি হবে।",
    ],
    signature: "প্রফেসর ড. শিরীণ আখতার — উপাচার্য, চট্টগ্রাম বিশ্ববিদ্যালয়",
  },
];

const MEMORIAM_SOURCE = [
  ["মাহবুবুর রহমান চৌধুরী বাবুল", "অ্যাকাউন্টিং"],
  ["সুমা ইসলাম", "অ্যাকাউন্টিং"],
  ["বেবি", "অ্যাকাউন্টিং"],
  ["ওমর ফারুক", "অ্যাকাউন্টিং"],
  ["আবছার উদ্দিন", "অ্যাকাউন্টিং"],
  ["আবুল খায়ের", "অ্যাকাউন্টিং"],
  ["করিম উল্লাহ", "অ্যাকাউন্টিং"],
  ["নুরুল কায়সার বেলাল", "অ্যাকাউন্টিং"],
  ["শাহ লেয়াকুর রহমান আজাদ", "অ্যাকাউন্টিং"],
  ["কমলেশ চন্দ্র পাল", "অ্যাকাউন্টিং"],
  ["হিসামুদ্দীন", "অ্যাকাউন্টিং"],
  ["মাহবুবুর রহমান চৌং", "অ্যাকাউন্টিং"],
  ["বিজন কুমার রায় চৌধুরী", "অ্যাকাউন্টিং"],
  ["শাহাদাত হোসেন ভূঁইয়া", "অ্যাকাউন্টিং"],
  ["আবদুল কাইয়ুম", "অ্যাকাউন্টিং"],
  ["ইউসুফ আলী", "অ্যাকাউন্টিং"],
  ["মানিক দত্ত", "বাংলা"],
  ["মাহমুদা বেগম মুন্নি", "বাংলা"],
  ["শামীমা আক্তার", "বাংলা"],
  ["কামরুজ্জামান", "কেমিস্ট্রি"],
  ["শিব নারায়ন পাল", "কেমিস্ট্রি"],
  ["শাহাদাত হোসেন", "ম্যানেজমেন্ট"],
  ["মো: জসিম উদ্দিন", "ম্যানেজমেন্ট"],
  ["সেলিম উল্ল্যাহ", "ম্যানেজমেন্ট"],
  ["আরঙ্গজেব মিতু", "ম্যানেজমেন্ট"],
  ["মনির আহমদ", "ম্যানেজমেন্ট"],
  ["আনিসুর রহমান চৌধুরী", "ম্যানেজমেন্ট"],
  ["তৌহিদুল আনোয়ার", "ইকোনোমিক্স"],
  ["সিরাজ উদ দৌলা চৌধুরী", "ইকোনোমিক্স"],
  ["মো: সেলিম", "ইকোনোমিক্স"],
  ["হোসাইন সরোওয়ার্দি", "ইকোনোমিক্স"],
  ["আবদুল্লাহ আল মুবিন চৌধুরী", "ইকোনোমিক্স"],
  ["মফিজুল ইসলাম", "ইংলিশ"],
  ["মো: নাসিম", "ইংলিশ"],
  ["মনোতোষ ঘোষ", "ফরেস্ট্রি"],
  ["আবদুল কাদের", "ফরেস্ট্রি"],
  ["ফখরুল ইসলাম টিটু", "হিস্টোরি"],
  ["শাখাওয়াত হোসেন", "হিস্টোরি"],
  ["মো: ইয়াহিয়া", "হিস্টোরি"],
  ["মো: নুরুল আমিন", "হিস্টোরি"],
  ["সাখাওয়াত হোসেন মন্টু", "হিস্টোরি"],
  ["আবুল বরকত আলী লাবু", "হিস্টোরি"],
  ["মোজাম্মেল হোসেন কাঞ্চন", "ইসঃ হিঃ এন্ড কালচার"],
  ["সফিউল আলম তারফদার", "ম্যাথমেটিক্স"],
  ["আবু সায়েদ মৃধা", "ম্যাথমেটিক্স"],
  ["তোফাজ্জেল হোসেইন মানিক", "ম্যাথমেটিক্স"],
  ["হিরণ্ময়", "মেরিন সাইন্স"],
  ["মো: শাহাবউদ্দিন", "ফিজিক্স"],
  ["মনোজ চৌধুরী", "ফিজিক্স"],
  ["নুরুল আলম হিটলার", "ফিজিক্স"],
  ["মজিবুর রহমান", "ফিজিক্স"],
  ["চপল", "ফিজিক্স"],
  ["মো: কামাল উদ্দিন", "ফিলোসোফি"],
  ["রকিব হোসেন রুমি", "ফিলোসোফি"],
  ["শামসুল হক প্রিন্স", "পাবলিক অ্যাডঃ"],
  ["মোয়াজ্জেম হোসেন", "পাবলিক অ্যাডঃ"],
  ["মো: আরশাদ", "পাবলিক অ্যাডঃ"],
  ["রজত", "পাবলিক অ্যাডঃ"],
  ["সফিকুল ইসলাম", "সোসিওলজি"],
  ["ইলিয়াস ভূঁইয়া", "সোসিওলজি"],
  ["দেলোয়ার হোসেন", "সোসিওলজি"],
  ["কাওসার মোহাম্মদ ইদ্রিস", "সোসিওলজি"],
  ["মো: আলাউদ্দিন", "সোসিওলজি"],
  ["মো: বেলাল", "সোসিওলজি"],
  ["মো: আসাদ", "সোসিওলজি"],
  ["মো: খোরশেদ আলম", "স্ট্যাটিসটিক্স"],
  ["এমদাদুল ইসলাম", "স্ট্যাটিসটিক্স"],
  ["জাহাঙ্গীর আলম", "স্ট্যাটিসটিক্স"],
  ["শামসুল হক চৌধুরী", "স্ট্যাটিসটিক্স"],
  ["জীবন কুমার দে", "স্ট্যাটিসটিক্স"],
  ["ফরিদা ইয়াসমিন", "জুলজি"],
];

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBengaliNumber(value) {
  return String(value)
    .split("")
    .map((char) => (/\d/.test(char) ? BN_DIGITS[Number(char)] : char))
    .join("");
}

export const MEMORIAM = MEMORIAM_SOURCE.map(([name, dept], index) => ({
  id: `memoriam-${index + 1}`,
  name,
  dept,
  label: toBengaliNumber(index + 1),
}));

export const DEDICATION =
  "যাঁরা আজ আমাদের মাঝে নেই, তাঁদের স্মৃতি আমাদের হৃদয়ে চিরদিন জীবন্ত। ব্যাচ-১৮ পরিবারের পক্ষ থেকে প্রয়াত সকল বন্ধুর অম্লান স্মৃতির প্রতি গভীর শ্রদ্ধা ও ভালোবাসা।";

export const ABOUT_TEXT = [
  "চট্টগ্রাম বিশ্ববিদ্যালয়ের ১৮তম ব্যাচ — একই ক্লাসরুম, একই শাটল ট্রেন, একই পাহাড়ি ক্যাম্পাসের স্মৃতি নিয়ে বেড়ে ওঠা বন্ধুদের একটি পরিবার। ক্যাম্পাস ছাড়ার পরও সেই বন্ধন ছিন্ন হয়নি; বরং বয়সের সঙ্গে তা আরও গভীর হয়েছে।",
  "২০১২ সালে কয়েকজন বন্ধুর উদ্যোগে শুরু হয় পুনর্মিলনের পথচলা। এরপর একে একে আটটি পারিবারিক পুনর্মিলনী, একাধিক ভ্রমণ এবং একটি ডিরেক্টরি — সব মিলিয়ে ব্যাচ-১৮ আজ একটি জীবন্ত আর্কাইভ।",
  "এই ওয়েবসাইট সেই আর্কাইভের ডিজিটাল ঠিকানা — যেখানে বন্ধুরা এক জায়গায় খুঁজে পাবেন একে অপরকে, পুরনো ছবি, ভিডিও, কমিটির ইতিহাস এবং প্রয়াত বন্ধুদের স্মৃতি।",
];

export const MILESTONES = [
  { id: "m-1", year: "২০১২", title: "Reunion journey begins", detail: "A handful of friends restart the batch connection." },
  { id: "m-2", year: "2013", title: "First executive committee", detail: "The batch organises itself with an elected committee." },
  { id: "m-3", year: "৮ম", title: "8th Family Reunion", detail: "Eight family reunions, one growing family." },
  { id: "m-4", year: "৫৬০", title: "Directory reaches 560 friends", detail: "From 349 to 560 friends documented in the directory." },
];