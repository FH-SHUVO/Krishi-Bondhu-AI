// data.js - Agricultural knowledge base for KrishiBondhu AI
// 4 Crops, 11 Problems, Symptoms with Bangla & English

const CROPS = [
  { id: 'rice', name_bn: 'ধান', name_en: 'Rice', icon: '🌾' },
  { id: 'potato', name_bn: 'আলু', name_en: 'Potato', icon: '🥔' },
  { id: 'tomato', name_bn: 'টমেটো', name_en: 'Tomato', icon: '🍅' },
  { id: 'brinjal', name_bn: 'বেগুন', name_en: 'Brinjal', icon: '🍆' }
];

const SYMPTOMS_BY_CROP = {
  rice: [
    { id: 'r_spindle_spots', icon: '🍂', name_bn: 'পাতায় চোখের মতো বা নৌকার মতো দাগ', name_en: 'Spindle-shaped eye spots on leaves' },
    { id: 'r_brown_round_spots', icon: '🟤', name_bn: 'পাতায় ছোট গোল বাদামি দাগ', name_en: 'Small round brown spots' },
    { id: 'r_yellow_stripes', icon: '🌾', name_bn: 'পাতার কিনারা দিয়ে হলুদ বা সাদা ঢেউ খেলানো দাগ', name_en: 'Yellowish wavy stripes along leaf margins' },
    { id: 'r_neck_rot', icon: '🥀', name_bn: 'শীষের গোড়া কালো হয়ে ভেঙে পড়ে', name_en: 'Neck of panicle turns black & breaks' },
    { id: 'r_leaf_drying', icon: '🔥', name_bn: 'পাতা ওপর থেকে শুকিয়ে খড়ের মতো হয়', name_en: 'Leaves dry up like straw from tip' },
    { id: 'r_grey_center_spots', icon: '🔘', name_bn: 'দাগের মাঝখান ধূসর ছাই রঙের', name_en: 'Spots with greyish ash center' },
    { id: 'r_bacterial_ooze', icon: '💧', name_bn: 'সকালে পাতায় হলুদ রঙের আঠালো ফোঁটা', name_en: 'Milky or amber dew drops on leaves' },
    { id: 'r_grain_discolor', icon: '🌾', name_bn: 'ধানের দানায় কালচে দাগ ও চিটা', name_en: 'Discolored grains and unfilled chaff' }
  ],
  potato: [
    { id: 'p_water_spots', icon: '💧', name_bn: 'পাতায় ভেজা ভেজা কালচে ছোপ', name_en: 'Water-soaked blackish spots' },
    { id: 'p_white_mold', icon: '🌫️', name_bn: 'পাতার নিচে সাদাটে তুলার মতো ছত্রাক', name_en: 'White cottony mold under leaves' },
    { id: 'p_ring_spots', icon: '🎯', name_bn: 'পাতায় গোল গোল চক্রাকার বাদামি দাগ', name_en: 'Target-like concentric ring spots' },
    { id: 'p_yellow_leaves', icon: '🍂', name_bn: 'নিচের পুরোনো পাতা হলুদ হয়ে ঝরে পড়ে', name_en: 'Lower older leaves yellowing and dropping' },
    { id: 'p_rapid_rot', icon: '🥀', name_bn: 'পুরো গাছ খুব দ্রুত পচে মরে যায়', name_en: 'Entire plant rots rapidly in damp cold' },
    { id: 'p_dry_curled_leaves', icon: '📜', name_bn: 'পাতা শুকিয়ে মচমচে ও কোঁকড়ানো হয়', name_en: 'Leaves become brittle, dry and curled' },
    { id: 'p_tuber_brown_rot', icon: '🥔', name_bn: 'আলুর ভেতর কালচে দাগ বা পচন', name_en: 'Brown dry/wet rot inside tubers' },
    { id: 'p_stem_blackening', icon: '🪵', name_bn: 'ডগা ও কাণ্ড কালো হয়ে যাওয়া', name_en: 'Stems and petioles turning black' }
  ],
  tomato: [
    { id: 't_target_rings', icon: '🎯', name_bn: 'পাতায় চক্রাকার গোল গোল বাদামি দাগ', name_en: 'Target-like ring spots on foliage' },
    { id: 't_leaf_curl', icon: '🌀', name_bn: 'পাতা ওপরের দিকে কোঁকড়ানো ও খসখসে', name_en: 'Leaves curling upward and leathery' },
    { id: 't_small_dark_spots', icon: '⚫', name_bn: 'পাতায় ছোট ছোট অসংখ্য ছিট দাগ', name_en: 'Numerous tiny circular dark specks' },
    { id: 't_yellow_margins', icon: '🟡', name_bn: 'দাগের চারপাশে হলুদ বলয় বা সীমানা', name_en: 'Yellow halos surrounding the spots' },
    { id: 't_stunted_growth', icon: '🌱', name_bn: 'গাছের বৃদ্ধি থেমে যাওয়া বা খর্বাকৃতি', name_en: 'Severe plant stunting and bushiness' },
    { id: 't_flower_drop', icon: '🥀', name_bn: 'ফুল ঝরে যাওয়া এবং ফল না ধরা', name_en: 'Heavy flower dropping, no fruit set' },
    { id: 't_lower_leaf_death', icon: '🍂', name_bn: 'নিচের দিকের পাতা আগে শুকিয়ে মরে যায়', name_en: 'Lower leaves wither and fall early' },
    { id: 't_fruit_spots', icon: '🍅', name_bn: 'টমেটোর গায়ে কালচে গর্তের মতো দাগ', name_en: 'Dark sunken spots on tomato fruit' }
  ],
  brinjal: [
    { id: 'b_shoot_wilting', icon: '🥀', name_bn: 'কচি ডগা নেতিয়ে পড়ে ও শুকিয়ে যায়', name_en: 'Tender shoots wilt and wither' },
    { id: 'b_fruit_holes', icon: '🕳️', name_bn: 'বেগুনের গায়ে পোকার ছিদ্র ও মল', name_en: 'Bore holes in fruit with caterpillar frass' },
    { id: 'b_sudden_green_wilt', icon: '🌱', name_bn: 'পাতা সবুজ অবস্থাতেই হঠাৎ গাছ নেতিয়ে পড়ে', name_en: 'Sudden wilting while leaves stay green' },
    { id: 'b_stem_ooze', icon: '🧪', name_bn: 'কাটা কাণ্ড পানিতে রাখলে সাদা সুতোর মতো রস বের হয়', name_en: 'Stem cut yields milky bacterial stream' },
    { id: 'b_circular_leaf_spots', icon: '🟤', name_bn: 'পাতায় গোলচে অনিয়মিত বাদামি দাগ', name_en: 'Irregular brown spots on leaves' },
    { id: 'b_shot_hole_effect', icon: '🎯', name_bn: 'দাগ শুকিয়ে গিয়ে পাতার মাঝে ফুটো হয়ে যায়', name_en: 'Leaf spots dry up and fall out (shot holes)' },
    { id: 'b_caterpillar_inside', icon: '🐛', name_bn: 'ফল কাটলে ভেতরে সাদা বা গোলাপি পোকা পাওয়া যায়', name_en: 'Pinkish caterpillar found inside fruit' },
    { id: 'b_leaf_drop', icon: '🍂', name_bn: 'আক্রান্ত পাতা হলুদ হয়ে অকালে ঝরে যায়', name_en: 'Infected leaves yellow and drop early' }
  ]
};

const PROBLEMS = [
  // --- RICE (3) ---
  {
    id: 'rice_blast',
    crop: 'rice',
    name_bn: 'ধানের ব্লাস্ট রোগ',
    name_en: 'Rice Blast',
    symptoms: ['r_spindle_spots', 'r_grey_center_spots', 'r_neck_rot', 'r_grain_discolor'],
    short_desc_bn: 'পাতায় দুই মাথা সুঁচালো নৌকার মতো দাগ হয় এবং শীষের গোড়া কালো হয়ে ভেঙে পড়ে।',
    short_desc_en: 'Spindle-shaped eye spots with ash centers on leaves; black rot at the panicle neck.',
    cause_bn: 'ম্যাগনাপোর্থে ওরাইজি (Magnaporthe oryzae) নামের এক ধরনের ছত্রাক দ্বারা হয়। মেঘলা ভেজা আবহাওয়ায় বাড়ে।',
    cause_en: 'Caused by fungal pathogen Magnaporthe oryzae. Favored by high humidity and overcast skies.',
    spread_bn: 'বাতাসে ছত্রাকের রেণু উড়ে দ্রুত এক জমি থেকে অন্য জমিতে ছড়ায়।',
    spread_en: 'Spores are easily carried across neighboring fields by wind and rain splashes.',
    organic_steps_bn: '১. জমিতে ইউরিয়া সারের মাত্রা কমিয়ে পটাশ সার ব্যবহার করুন।\n২. আক্রমণ বেশি হলে জমির পানি বের করে শুকিয়ে ২-৩ দিন পর আবার পানি দিন।\n৩. আক্রান্ত গাছের অংশ তুলে নষ্ট করুন।',
    organic_steps_en: '1. Reduce excessive urea and balance with potash.\n2. Drain standing water for 2-3 days, then re-flood.\n3. Remove and burn heavily infected foliage.',
    chemical_advice_bn: 'উপযুক্ত ছত্রাকনাশক (Fungicide) প্রয়োগ করা যেতে পারে। সঠিক ঔষধ ও মাত্রার জন্য আপনার এলাকার কৃষি কর্মকর্তা বা উপ-সহকারী কৃষি কর্মকর্তার (DAE) সাথে পরামর্শ করুন।',
    chemical_advice_en: 'Appropriate broad-spectrum or systemic fungicide may be applied. Ask your local agriculture officer (DAE) for the right product and dose.',
    prevention_bn: [
      'রোগমুক্ত বিশ্বস্ত বীজ ও প্রতিরোধী জাত (যেমন ব্রি ধান ২৮ এর বদলে নতুন জাত) ব্যবহার করুন।',
      'বীজ বপনের আগে বীজ শোধন করে নিন।',
      'ইউরিয়া সার ৩ কিস্তিতে দিন, কখনোই একসাথে বেশি দেবেন না।',
      'ধান কাটার পর জমির নাড়া ও আবর্জনা পুড়িয়ে ফেলুন।'
    ],
    prevention_en: [
      'Use certified clean seeds and blast-resistant varieties.',
      'Treat seeds before sowing.',
      'Apply nitrogen fertilizer in split doses, avoiding single high doses.',
      'Clear and compost crop residue and stubble thoroughly.'
    ]
  },
  {
    id: 'rice_brown_spot',
    crop: 'rice',
    name_bn: 'ধানের বাদামি দাগ রোগ',
    name_en: 'Rice Brown Spot',
    symptoms: ['r_brown_round_spots', 'r_grey_center_spots', 'r_grain_discolor', 'r_leaf_drying'],
    short_desc_bn: 'পাতার গায়ে গোল গোল ছোট তিলের মতো বাদামি রঙের দাগ দেখা যায়।',
    short_desc_en: 'Small, circular dark brown sesame-like spots scattered across leaf blades.',
    cause_bn: 'হেলমিন্থোস্পোরিয়াম ওরাইজি নামের ছত্রাক। জমিতে পুষ্টি বা সারের ঘাটতি থাকলে এ রোগ বেশি হয়।',
    cause_en: 'Caused by fungus Bipolaris oryzae. Strongly linked to nutrient-deficient or poor soils.',
    spread_bn: 'দূষিত বীজ এবং বাতাসে উড়ে আসা বীজের মাধ্যমে ছড়ায়।',
    spread_en: 'Spreads via infected seeds, crop stubble, and windblown fungal spores.',
    organic_steps_bn: '১. জমিতে সুষম সার দিন, বিশেষ করে পটাশ ও দস্তা সার নিশ্চিত করুন।\n২. জমিতে পর্যাপ্ত জৈব সার ও পানি ধরে রাখার ব্যবস্থা নিন।',
    organic_steps_en: '1. Apply balanced fertilizers, ensuring adequate potassium and zinc.\n2. Add organic compost and maintain steady soil moisture.',
    chemical_advice_bn: 'ছত্রাকনাশক স্প্রে করা যেতে পারে। সঠিক ঔষধ ও অনুমোদিত মাত্রার জন্য আপনার স্থানীয় কৃষি কর্মকর্তা (DAE) এর পরামর্শ নিন।',
    chemical_advice_en: 'A protective antifungal spray may be applied. Ask your local agriculture officer (DAE) for the right product and dose.',
    prevention_bn: [
      'বীজ শোধন করে বপন করুন (গরম পানিতে বা অনুমোদিত শোধক দিয়ে)।',
      'মাটির উর্বরতা পরীক্ষা করে নিয়মমতো সার প্রয়োগ করুন।',
      'ধানের জমিতে কখনো মাত্রাতিরিক্ত খরা হতে দেবেন না।'
    ],
    prevention_en: [
      'Treat seeds with warm water or approved seed protectant.',
      'Maintain balanced soil nutrition including micronutrients.',
      'Avoid severe soil drought during vegetative stages.'
    ]
  },
  {
    id: 'rice_bacterial_blight',
    crop: 'rice',
    name_bn: 'ধানের পাতা পোড়া রোগ (ব্যাকটেরিয়াজনিত)',
    name_en: 'Bacterial Leaf Blight (BLB)',
    symptoms: ['r_yellow_stripes', 'r_leaf_drying', 'r_bacterial_ooze'],
    short_desc_bn: 'পাতার ডগা ও দুই পাশ থেকে হলুদ ঢেউ খেলানো রেখা তৈরি হয়ে পুরো পাতা খড়ের মতো শুকিয়ে যায়।',
    short_desc_en: 'Yellow to white wavy margins advancing down the leaf blade until foliage withers dry.',
    cause_bn: 'জ্যান্থোমোনাস ওরাইজি (Xanthomonas oryzae) নামের ব্যাকটেরিয়া। ঝড়-বৃষ্টি ও অতিরিক্ত আর্দ্রতায় মারাত্মক হয়।',
    cause_en: 'Caused by bacterium Xanthomonas oryzae. Thrives in stormy, windy, wet weather.',
    spread_bn: 'ঝড়ের সময় পাতার ক্ষতের ভেতর দিয়ে ও সেচের পানির মাধ্যমে দ্রুত ছড়িয়ে পড়ে।',
    spread_en: 'Enters leaf wounds created by high winds and transmits rapidly through flood/irrigation water.',
    organic_steps_bn: '১. রোগ দেখা দিলে অবিলম্বে ইউরিয়া সার দেওয়া বন্ধ রাখুন।\n২. বিঘা প্রতি অতিরিক্ত ৫ কেজি পটাশ সার উপরিপ্রয়োগ করুন।\n৩. জমির অতিরিক্ত পানি নিষ্কাশন করে দিন।',
    organic_steps_en: '1. Immediately withhold nitrogen top-dressing.\n2. Apply additional potash (muriate of potash) to bolster cell walls.\n3. Drain stagnant irrigation water.',
    chemical_advice_bn: 'ব্যাকটেরিয়া দমনকারী ঔষধ বা কপারভিত্তিক উপাদান প্রয়োগ করা হয়। সঠিক ঔষধ ও মাত্রার জন্য অবশ্যই আপনার নিকটস্থ কৃষি কর্মকর্তার (DAE) সহায়তা নিন।',
    chemical_advice_en: 'Copper-based or antibacterial bactericide sprays may be recommended. Ask your local agriculture officer (DAE) for the right product and dose.',
    prevention_bn: [
      'সহনশীল ধানের জাত নির্বাচন করুন।',
      'ঝড় বা প্রবল বাতাসের পর গাছে আঘাত লাগলে সতর্ক দৃষ্টি রাখুন।',
      'আক্রান্ত জমির পানি সুস্থ জমিতে যেতে দেবেন না।'
    ],
    prevention_en: [
      'Select resistant rice varieties.',
      'Inspect fields carefully after stormy weather.',
      'Prevent runoff from diseased plots into healthy fields.'
    ]
  },

  // --- POTATO (2) ---
  {
    id: 'potato_late_blight',
    crop: 'potato',
    name_bn: 'আলুর মড়ক রোগ বা লেট ব্লাইট',
    name_en: 'Late Blight of Potato',
    symptoms: ['p_water_spots', 'p_white_mold', 'p_rapid_rot', 'p_tuber_brown_rot', 'p_stem_blackening'],
    short_desc_bn: 'পাতায় ভেজা কালচে ছোপ হয়, নিচে সাদা তুলো দেখা যায় এবং মাত্র কয়েক দিনে পুরো খেত পুড়ে ছাই হয়ে যায়।',
    short_desc_en: 'Water-soaked dark lesions with white fuzzy mold underneath; whole field collapses in days.',
    cause_bn: 'ফাইটোফথোরা ইনফেস্ট্যান্স (Phytophthora) নামের ছত্রাকজাতীয় জীবাণু। কুয়াশাচ্ছন্ন ঠান্ডা ও স্যাঁতসেঁতে আবহাওয়ায় দ্রুত বাড়ে।',
    cause_en: 'Caused by oomycete Phytophthora infestans during prolonged cool, foggy, wet spells.',
    spread_bn: 'বাতাসের সাথে কুয়াশায় ভেসে লক্ষ লক্ষ জীবাণু এক খেত থেকে অন্য খেতে ছড়ায়।',
    spread_en: 'Spores travel miles on wind currents and mist during cold overcast days.',
    organic_steps_bn: '১. কুয়াশাচ্ছন্ন আবহাওয়া দেখা দিলেই আগাম নজর রাখুন।\n২. আক্রান্ত গাছ উপড়ে ফেলে মাটির নিচে পুঁতে ফেলুন।\n৩. সেচ দেওয়া বন্ধ রাখুন যেন পাতা ভেজা না থাকে।',
    organic_steps_en: '1. Monitor fields daily when dense fog sets in.\n2. Rogue out and deep-bury early affected plants.\n3. Suspend sprinkler irrigation to keep foliage dry.',
    chemical_advice_bn: 'স্পর্শক বা প্রতিরোধক ছত্রাকনাশক (Fungicide) কুয়াশার শুরুতে স্প্রে করতে হয়। আপনার নিকটস্থ কৃষি সম্প্রসারণ কর্মকর্তা (DAE) এর সাথে কথা বলে অনুমোদিত ছত্রাকনাশক বেছে নিন।',
    chemical_advice_en: 'Preventive and curative fungicides are critical when cold fog persists. Ask your local agriculture officer (DAE) for the right product and dose.',
    prevention_bn: [
      'সুস্থ ও প্রত্যয়িত আলুর বীজ ব্যবহার করুন।',
      'সারির দূরত্ব ঠিক রাখুন যাতে বাতাস চলাচল করতে পারে।',
      'গাছের গোড়ায় ভালো করে মাটি তুলে দিন যাতে আলু মাটির ওপরে না থাকে।'
    ],
    prevention_en: [
      'Plant certified disease-free seed tubers.',
      'Maintain generous row spacing for airflow.',
      'Hill up soil well around ridges to shield buried tubers.'
    ]
  },
  {
    id: 'potato_early_blight',
    crop: 'potato',
    name_bn: 'আলুর আগাম ধসা বা আর্লি ব্লাইট',
    name_en: 'Early Blight of Potato',
    symptoms: ['p_ring_spots', 'p_yellow_leaves', 'p_dry_curled_leaves'],
    short_desc_bn: 'নিচের পুরোনো পাতায় গোল গোল রিং বা চক্রাকার বাদামি দাগ হয় এবং পাতা মচমচে হয়ে যায়।',
    short_desc_en: 'Concentric ring spots (target-board pattern) on older lower leaves, making them brittle.',
    cause_bn: 'অল্টারনারিয়া সোলানি (Alternaria solani) ছত্রাক। উষ্ণ ও পর্যায়ক্রমে ভেজা-শুকনো আবহাওয়ায় দেখা দেয়।',
    cause_en: 'Fungus Alternaria solani. Flourishes under alternating wet and warm dry cycles.',
    spread_bn: 'মাটিতে জমে থাকা পুরোনো গাছের অংশ এবং বৃষ্টির ছিটায় ছড়ায়।',
    spread_en: 'Overwinters in soil debris; spreads by wind and splashing raindrops.',
    organic_steps_bn: '১. আক্রান্ত নিচের পাতাগুলো ছিঁড়ে পুড়িয়ে ফেলুন।\n২. গাছের গোড়ায় পরিমিত পানি দিন কিন্তু পাতায় পানি ছিটাবেন না।',
    organic_steps_en: '1. Prune and destroy diseased lower foliage.\n2. Water only at the base, keeping foliage dry.',
    chemical_advice_bn: 'অনুমোদিত ছত্রাকনাশক প্রয়োগ করতে হতে পারে। সঠিক ঔষধ ও স্প্রে করার নিয়মের জন্য উপজেলা কৃষি কর্মকর্তা (DAE) এর পরামর্শ নিন।',
    chemical_advice_en: 'Protective fungicide sprays are common for early blight. Ask your local agriculture officer (DAE) for the right product and dose.',
    prevention_bn: [
      'জমিতে ফসল পর্যায় বা ক্রপ রোটেশন মেনে চলুন (টমেটো বা বেগুনের পর আলু নয়)।',
      'পর্যাপ্ত জৈব সার ও পটাশ সার ব্যবহার করুন।',
      'ফসল তোলার পর মাঠ পরিষ্কার রাখুন।'
    ],
    prevention_en: [
      'Rotate crops; do not follow tomato or eggplant.',
      'Ensure balanced plant nutrition and vigorous growth.',
      'Clear crop residues immediately after harvest.'
    ]
  },

  // --- TOMATO (3) ---
  {
    id: 'tomato_early_blight',
    crop: 'tomato',
    name_bn: 'টমেটোর আগাম ধসা রোগ',
    name_en: 'Tomato Early Blight',
    symptoms: ['t_target_rings', 't_yellow_margins', 't_lower_leaf_death', 't_fruit_spots'],
    short_desc_bn: 'নিচের পাতায় গোল চক্রাকার দাগ হয় এবং দাগের চারপাশে হলুদ রিং থাকে।',
    short_desc_en: 'Concentric dark target rings on lower leaves bordered by pale yellow halos.',
    cause_bn: 'অল্টারনারিয়া ছত্রাক। গাছ দুর্বল হলে এবং উষ্ণ-আর্দ্র আবহাওয়ায় আক্রমণ করে।',
    cause_en: 'Alternaria fungus. Attacks stressed plants in warm, moist weather.',
    spread_bn: 'বৃষ্টির পানির ফোঁটায় মাটি থেকে পাতার নিচের অংশে ছিটকে ওঠে।',
    spread_en: 'Splashes up from infested soil onto lower foliage during rain or irrigation.',
    organic_steps_bn: '১. গাছের গোড়ার নিচের দিকের ১ ফুট পাতা কেটে ফেলুন।\n২. মাটির ওপর খড় বা শুকনো পাতার মালচিং দিন যেন মাটি পাতায় না লাগে।',
    organic_steps_en: '1. Prune lower 12 inches of foliage above soil.\n2. Mulch beds with clean straw to prevent soil splash.',
    chemical_advice_bn: 'ছত্রাকনাশক স্প্রে করা যেতে পারে। সঠিক ঔষধ ও মাত্রার জন্য কৃষি কর্মকর্তার (DAE) সাথে পরামর্শ করুন।',
    chemical_advice_en: 'Broad-spectrum protective fungicide may be used. Ask your local agriculture officer (DAE) for the right product and dose.',
    prevention_bn: [
      'টমেটো গাছে মাচা বা খুঁটি দিন যাতে ডালপালা মাটিতে না লুটায়।',
      'গাছের পাতায় পানি না ঢেলে গোড়ায় সেচ দিন।',
      'একই জমিতে বারবার টমেটো চাষ করবেন না।'
    ],
    prevention_en: [
      'Stake and trellis plants to keep leaves off wet ground.',
      'Irrigate at ground level rather than overhead.',
      'Practice at least a 2-year crop rotation.'
    ]
  },
  {
    id: 'tomato_leaf_curl',
    crop: 'tomato',
    name_bn: 'টমেটোর পাতা কোঁকড়ানো রোগ (ভাইরাস)',
    name_en: 'Tomato Leaf Curl Virus',
    symptoms: ['t_leaf_curl', 't_stunted_growth', 't_flower_drop'],
    short_desc_bn: 'পাতা ওপরের দিকে কোঁকড়ে ছোট হয়ে যায়, গাছ বাড়ে না এবং ফুল-ফল ধরা বন্ধ হয়।',
    short_desc_en: 'Leaves curl upward, cup-shaped and thick; plant becomes bushy and stunted with no fruit.',
    cause_bn: 'টমেটো লিফ কার্ল ভাইরাস (ToLCV)। এটি সাদা মাছি (Whitefly) পোকা দ্বারা ছড়ায়।',
    cause_en: 'Caused by Tomato leaf curl begomovirus, transmitted exclusively by tiny whiteflies.',
    spread_bn: 'সাদা মাছি পোকা এক গাছ থেকে রস চুষে অন্য গাছে গিয়ে ভাইরাস ছড়িয়ে দেয়।',
    spread_en: 'Vector whiteflies feed on infected sap and inoculate healthy plants in minutes.',
    organic_steps_bn: '১. হলুদ আঠালো ফাঁদ (Yellow sticky trap) জমিতে ঝুলিয়ে সাদা মাছি ধ্বংস করুন।\n২. আক্রমণ দেখা মাত্রই আক্রান্ত গাছ উপড়ে ফেলে মাটিতে পুঁতে ফেলুন (ভাইরাসের কোনো সরাসরি ওষুধ নেই)।\n৩. নিম তেলের স্প্রে দিয়ে মাছি দূরে রাখুন।',
    organic_steps_en: '1. Erect yellow sticky traps across the plot to trap adult whiteflies.\n2. Immediately rogue out and bury viral-infected plants.\n3. Spray neem oil extract to repel feeding insects.',
    chemical_advice_bn: 'সাদা মাছি দমনে কীটনাশক (Insecticide) ব্যবহার করা হয়। সঠিক কীটনাশক ও পরামর্শের জন্য স্থানীয় কৃষি সম্প্রসারণ কর্মকর্তা (DAE) এর শরণাপন্ন হন।',
    chemical_advice_en: 'Systemic insecticide targeted at sap-sucking whitefly vectors. Ask your local agriculture officer (DAE) for the right product and dose.',
    prevention_bn: [
      'ভাইরাস প্রতিরোধী বা সহনশীল জাত চাষ করুন।',
      'চারা তৈরি করার সময় মশারির মতো নেট দিয়ে বীজতলা ঢেকে রাখুন।',
      'খেতের চারপাশের আগাছা পরিষ্কার রাখুন।'
    ],
    prevention_en: [
      'Select virus-tolerant hybrid varieties.',
      'Protect nursery seedlings under insect-proof net tunnels.',
      'Eradicate weed hosts around plot borders.'
    ]
  },
  {
    id: 'tomato_septoria_leaf_spot',
    crop: 'tomato',
    name_bn: 'টমেটোর সেপটোরিয়া পাতা দাগ রোগ',
    name_en: 'Septoria Leaf Spot',
    symptoms: ['t_small_dark_spots', 't_lower_leaf_death', 't_yellow_margins'],
    short_desc_bn: 'পাতার ওপর অসংখ্য ছোট ছোট গোল দাগ দেখা যায় যার মাঝখানে ধূসর ও কিনারা কালচে থাকে।',
    short_desc_en: 'Numerous tiny circular spots with grey centers and dark borders across lower leaves.',
    cause_bn: 'সেপটোরিয়া লাইকোপারসিসি নামের ছত্রাক। দীর্ঘক্ষণ পাতা ভেজা থাকলে এ রোগ ছড়ায়।',
    cause_en: 'Fungus Septoria lycopersici. Thrives during extended wet leaf wetness periods.',
    spread_bn: 'বৃষ্টির পানির ঝাপটায় এবং ভেজা অবস্থায় কাজ করার সময় হাত ও যন্ত্রপাতির মাধ্যমে ছড়ায়।',
    spread_en: 'Transmitted by rain splash, dew drops, and handling wet plants.',
    organic_steps_bn: '১. আক্রান্ত নিচের পাতাগুলো সাবধানে কেটে নষ্ট করুন।\n২. গাছ ভেজা থাকা অবস্থায় জমিতে কোনো কাজ বা স্পর্শ করবেন না।',
    organic_steps_en: '1. Prune and destroy spotted foliage.\n2. Never handle or prune tomato plants while foliage is wet.',
    chemical_advice_bn: 'প্রতিরোধমূলক ছত্রাকনাশক ছিটানো যেতে পারে। ঔষধের নাম ও সঠিক পরিমাণের জন্য আপনার কৃষি কর্মকর্তা (DAE) এর মতামত নিন।',
    chemical_advice_en: 'Protective copper or antifungal spray may be applied. Ask your local agriculture officer (DAE) for the right product and dose.',
    prevention_bn: [
      'গাছগুলোর মাঝে পর্যাপ্ত ফাঁক রাখুন যাতে রোদ ও বাতাস চলাচল করে।',
      'ড্রিপ সেচ বা গোড়ায় পানি দিন, পাতার ওপর পানি দেবেন না।',
      'মরশুম শেষে জমির পুরোনো লতাগাছ সব পুড়িয়ে ফেলুন।'
    ],
    prevention_en: [
      'Space plants generously to promote sun penetration and rapid leaf drying.',
      'Water at soil level rather than overhead sprinkling.',
      'Sanitize field thoroughly at the end of every season.'
    ]
  },

  // --- BRINJAL (3) ---
  {
    id: 'brinjal_borer',
    crop: 'brinjal',
    name_bn: 'বেগুনের ডগা ও ফল ছিদ্রকারী পোকা',
    name_en: 'Brinjal Shoot and Fruit Borer',
    symptoms: ['b_shoot_wilting', 'b_fruit_holes', 'b_caterpillar_inside'],
    short_desc_bn: 'কচি ডগা নেতিয়ে শুকিয়ে যায় এবং বেগুনের ভেতর পোকা ঢুকে ছিদ্র করে খায়।',
    short_desc_en: 'Wilting tender shoots with deadhearts; bored holes in eggplants packed with caterpillar waste.',
    cause_bn: 'লিউসিনোডেস অরবোনালিস (Leucinodes orbonalis) পোকার কীড়া। এটি বেগুনের প্রধান শত্রু।',
    cause_en: 'Larvae of the moth Leucinodes orbonalis. The primary pest of solanaceous eggplant.',
    spread_bn: 'স্ত্রী মথ বা প্রজাপতি রাতে কচি ডগা ও ফলের বোঁটায় ডিম পেড়ে বংশবিস্তার করে।',
    spread_en: 'Adult moths fly at dusk and deposit eggs individually under tender leaves and calyces.',
    organic_steps_bn: '১. পোকা আক্রান্ত ডগা ভেতরের কীড়াসহ কেটে মাটিতে পুঁতে ফেলুন।\n২. সেক্স ফেরোমোন ফাঁদ (Pheromone trap) ব্যবহার করে পুরুষ পোকা ধ্বংস করুন।\n৩. ফল ছেঁকার সময় আক্রান্ত ফল বেছে আলাদা করে নষ্ট করুন।',
    organic_steps_en: '1. Clip infested drooping shoots below the borer hole twice a week and destroy.\n2. Install sex pheromone lure traps across the eggplant field.\n3. Hand-sort and bury all bored fruits immediately.',
    chemical_advice_bn: 'কীটনাশক প্রয়োগের আগে সতর্ক হন। সঠিক ও নিরাপদ কীটনাশকের পরামর্শের জন্য স্থানীয় কৃষি কর্মকর্তার (DAE) সাথে দেখা করুন।',
    chemical_advice_en: 'Bio-rational or targeted selective insecticides may be advised. Ask your local agriculture officer (DAE) for the right product and dose.',
    prevention_bn: [
      'পোকা প্রতিরোধী বিটি বেগুন (Bt Brinjal) বা সহনশীল জাত চাষের চেষ্টা করুন।',
      'প্রতি সপ্তাহে নিয়মিত খেত পরিদর্শন করে ডগা ছাঁটাই করুন।',
      'ফেরোমোন ফাঁদ চারা লাগানোর ২-৩ সপ্তাহের মধ্যেই স্থাপন করুন।'
    ],
    prevention_en: [
      'Consider approved borer-resistant varieties where available.',
      'Inspect fields twice weekly for early wilting shoots.',
      'Deploy pheromone traps within 3 weeks of transplanting.'
    ]
  },
  {
    id: 'brinjal_bacterial_wilt',
    crop: 'brinjal',
    name_bn: 'বেগুনের ব্যাকটেরিয়াজনিত ঢলে পড়া রোগ',
    name_en: 'Brinjal Bacterial Wilt',
    symptoms: ['b_sudden_green_wilt', 'b_stem_ooze'],
    short_desc_bn: 'পাতা হলুদ না হয়েই হঠাৎ করে দুপুরবেলা তাজা সবুজ গাছটি নিস্তেজ হয়ে ঢলে পড়ে।',
    short_desc_en: 'Sudden, catastrophic wilting of entire plant while leaves remain vibrant green.',
    cause_bn: 'রালস্টোনিয়া সোলানেসিয়ারাম (Ralstonia) ব্যাকটেরিয়া। শিকড় দিয়ে গাছে ঢুকে নালিকা বন্ধ করে দেয়।',
    cause_en: 'Bacterium Ralstonia solanacearum. Plugs xylem vascular bundles, stopping water flow.',
    spread_bn: 'আক্রান্ত মাটি, সেচের পানি ও কৃষি যন্ত্রপাতির মাধ্যমে শিকড়ে আঘাত লেগে ছড়ায়।',
    spread_en: 'Soil-borne path pathogen spreading through irrigation streams, tillage tools, and root wounds.',
    organic_steps_bn: '১. আক্রান্ত গাছ দেখা মাত্রই গোড়ার মাটিসমেত তুলে সাবধানে পুড়িয়ে ফেলুন।\n২. সেচ বন্ধ করুন যাতে এক গাছের পানি অন্য গাছে না যায়।\n৩. চুন বা ব্লিচিং পাউডার আক্রান্ত গাছের গর্তে প্রয়োগ করুন।',
    organic_steps_en: '1. Carefully dig out and burn wilted plants including root ball and adjacent soil.\n2. Stop furrow irrigation immediately to prevent streaming bacteria.\n3. Apply lime or bleaching powder in the vacant hole.',
    chemical_advice_bn: 'ব্যাকটেরিয়া নাশক দ্রবণ গোড়ায় ঢালা হতে পারে। সঠিক পরামর্শের জন্য আপনার উপজেলা কৃষি অফিসে (DAE) যোগাযোগ করুন।',
    chemical_advice_en: 'Antibacterial soil drenching solutions may be recommended. Ask your local agriculture officer (DAE) for the right product and dose.',
    prevention_bn: [
      'জংলি বেগুন (Solanum torvum) এর শিকড়ে কলম (Grafting) করা চারা ব্যবহার করুন।',
      'উঁচু বেডে চাষ করুন যেন জমিতে পানি না জমে।',
      'যে জমিতে ঢলে পড়া রোগ ছিল সেখানে ৩ বছর বেগুন, আলু বা টমেটো চাষ করবেন না।'
    ],
    prevention_en: [
      'Use grafted seedlings on wild resistant rootstocks (Solanum torvum).',
      'Plant on raised beds with excellent drainage.',
      'Avoid planting solanaceous crops in infested soil for at least 3 years.'
    ]
  },
  {
    id: 'brinjal_leaf_spot',
    crop: 'brinjal',
    name_bn: 'বেগুনের পাতার দাগ রোগ',
    name_en: 'Brinjal Leaf Spot / Phomopsis',
    symptoms: ['b_circular_leaf_spots', 'b_shot_hole_effect', 'b_leaf_drop'],
    short_desc_bn: 'পাতায় অনিয়মিত গোলচে দাগ হয়, দাগের অংশ শুকিয়ে খসে পড়ে পাতার মাঝে ফুটো হয়ে যায়।',
    short_desc_en: 'Irregular brown leaf spots that dry up and fall out creating a shot-hole appearance.',
    cause_bn: 'সারকোস্পোরা বা ফোমপসিস ছত্রাক। আর্দ্র ও গরম আবহাওয়ায় বেশি বাড়ে।',
    cause_en: 'Fungi Cercospora or Phomopsis vexans. Highly active in warm, humid weather.',
    spread_bn: 'বীজ এবং পুরোনো গাছের অবশিষ্টাংশ থেকে বাতাসের মাধ্যমে ছড়ায়।',
    spread_en: 'Carried over via infected seeds, old plant residue, and windblown fungal spores.',
    organic_steps_bn: '১. দাগযুক্ত নিচের পাতাগুলো সংগ্রহ করে পুড়িয়ে ফেলুন।\n২. গাছের গোড়ায় পরিচ্ছন্নতা বজায় রাখুন।',
    organic_steps_en: '1. Handpick and incinerate lower spotted foliage.\n2. Keep base of plants weed-free and sanitized.',
    chemical_advice_bn: 'উপযুক্ত ছত্রাকনাশক স্প্রে করতে হবে। সঠিক ছত্রাকনাশক ও ব্যবহারের সঠিক নিয়মের জন্য কৃষি কর্মকর্তা (DAE) এর সাথে কথা বলুন।',
    chemical_advice_en: 'Foliar fungicide spray may be required. Ask your local agriculture officer (DAE) for the right product and dose.',
    prevention_bn: [
      'কেবলমাত্র সুস্থ ফল থেকে প্রাপ্ত রোগমুক্ত বীজ বপন করুন।',
      'বীজ শোধন নিশ্চিত করুন।',
      'ফসল কাটার পর জমির সমস্ত আগাছা ও অবশিষ্ট ডালপালা নষ্ট করুন।'
    ],
    prevention_en: [
      'Collect seeds only from fully healthy, lesion-free fruits.',
      'Treat seeds before raising nursery beds.',
      'Eradicate and compost plant debris post harvest.'
    ]
  }
];

// UI Label Dictionary for Bangla / English toggle
const I18N = {
  bn: {
    app_title: 'কৃষিবন্ধু এআই',
    app_subtitle: 'সহজ পাতার ডাক্তার • কোনো ইন্টারনেট বা অ্যাপ লাগবে না',
    nav_home: 'হোম',
    nav_check: 'রোগ নির্ণয়',
    nav_history: 'ইতিহাস',
    nav_library: 'ফসল কোষ',
    home_greeting: 'আসসালামু আলাইকুম, কৃষক ভাই!',
    home_sub: 'আজ আপনার কোন ফসলের পাতায় বা গাছে সমস্যা দেখা দিয়েছে? নিচে থেকে ফসল বেছে নিন:',
    btn_check_crop: 'ফসল পরীক্ষা করুন',
    recent_scans: 'সাম্প্রতিক স্ক্যান',
    no_recent_scans: 'এখনো কোনো পরীক্ষা করা হয়নি। নতুন স্ক্যান করতে নিচের বোতাম চাপুন।',
    view_all_history: 'সব ইতিহাস দেখুন',
    step1_pick_crop: '১. ফসল বেছে নিন',
    step2_photo: '২. পাতার ছবি তুলুন (ঐচ্ছিক)',
    step2_photo_hint: 'ক্যামেরা দিয়ে আক্রান্ত পাতার পরিষ্কার ছবি তুলুন বা গ্যালারি থেকে দিন',
    btn_retake_photo: 'ছবি বদলান',
    btn_remove_photo: 'ছবি মুছুন',
    step3_symptoms: '৩. পাতায় কী কী লক্ষণ দেখছেন? (অন্তত ২টি চাপুন)',
    btn_diagnose: 'রোগ নির্ণয় করুন',
    btn_reset: 'মুছে আবার শুরু করুন',
    symptom_warning: 'দয়া করে অন্তত ২টি লক্ষণ নির্বাচন করুন যাতে সঠিক রোগ চেনা যায়।',
    results_title: 'পরীক্ষার ফলাফল',
    tab_symptoms: 'লক্ষণ ও কারণ',
    tab_treatment: 'চিকিৎসা ও দমন',
    tab_prevention: 'প্রতিরোধের উপায়',
    match_level: 'সম্ভাবনা:',
    level_high: 'খুব বেশি',
    level_medium: 'মাঝারি',
    level_low: 'কম',
    could_also_be: 'অন্য আরেকটি সম্ভাবনা:',
    difference_note: 'পার্থক্য:',
    dae_warning: 'সতর্কতা: কীটনাশক বা ঔষধ ব্যবহারের আগে অবশ্যই আপনার এলাকার উপ-সহকারী কৃষি কর্মকর্তা (DAE) বা কৃষি অফিসের সাথে পরামর্শ করুন।',
    btn_read_aloud: 'পড়ে শোনান 🔊',
    btn_stop_audio: 'শব্দ থামান ⏹️',
    btn_save_check: 'নতুন পরীক্ষা করুন',
    btn_delete: 'মুছুন',
    history_title: 'আগের পরীক্ষার ইতিহাস',
    no_history: 'আপনার কোনো সংরক্ষিত ইতিহাস নেই।',
    library_title: 'ফসলের রোগ কোষ (১১টি সমস্যা)',
    library_sub: 'যেকোনো সমস্যার ওপর ট্যাপ করে বিস্তারিত তথ্য ও সমাধান জানুন।',
    voice_unsupported: 'আপনার ডিভাইসে বাংলা উচ্চারণের ভয়েস (Bangla Voice) পাওয়া যায়নি। দয়া করে লেখাটি পড়ে নিন।',
    not_sure_title: 'সঠিক রোগ চিহ্নিত করা যাচ্ছে না',
    not_sure_msg: 'আপনার নির্বাচিত লক্ষণে কোনো নির্দিষ্ট রোগের সাথে পুরোপুরি মিল পাওয়া যায়নি অথবা লক্ষণ পর্যাপ্ত নয়। আমরা কোনো ভুল তথ্য দিয়ে আপনার ফসলের ক্ষতি করতে চাই না। দয়া করে আরো লক্ষণ মিলিয়ে দেখুন অথবা নিকটস্থ কৃষি অফিস (DAE) এ সরাসরি পাতা দেখিয়ে পরামর্শ নিন।',
    contact_dae: 'উপজেলা কৃষি অফিসে যোগাযোগ করুন (DAE)',
    empty_symptoms_for_crop: 'লক্ষণ তালিকা পাওয়া যায়নি।',
    confirm_delete: 'আপনি কি এই রেকর্ডটি মুছে ফেলতে চান?'
  },
  english: {
    app_title: 'KrishiBondhu AI',
    app_subtitle: 'Field Crop Doctor • 100% Offline, No Keys Needed',
    nav_home: 'Home',
    nav_check: 'Check Crop',
    nav_history: 'History',
    nav_library: 'Library',
    home_greeting: 'Welcome, Farmer Friend!',
    home_sub: 'Which crop needs attention today? Choose a crop below to start:',
    btn_check_crop: 'Check My Crop Now',
    recent_scans: 'Recent Scans',
    no_recent_scans: 'No scans saved yet. Tap the button below to check a plant.',
    view_all_history: 'View Full History',
    step1_pick_crop: '1. Select Your Crop',
    step2_photo: '2. Add Leaf Photo (Optional)',
    step2_photo_hint: 'Take a clear close-up picture of the affected leaf',
    btn_retake_photo: 'Change Photo',
    btn_remove_photo: 'Remove',
    step3_symptoms: '3. What symptoms do you see? (Select at least 2)',
    btn_diagnose: 'Diagnose Problem',
    btn_reset: 'Clear Selection',
    symptom_warning: 'Please tap at least 2 symptoms for an accurate diagnosis.',
    results_title: 'Diagnostic Result',
    tab_symptoms: 'Symptoms & Cause',
    tab_treatment: 'Treatment',
    tab_prevention: 'Prevention',
    match_level: 'Match Level:',
    level_high: 'High',
    level_medium: 'Medium',
    level_low: 'Low',
    could_also_be: 'Could also be:',
    difference_note: 'Key difference:',
    dae_warning: 'Always confirm product names and exact doses with your local agriculture extension officer (DAE).',
    btn_read_aloud: 'Read Aloud 🔊',
    btn_stop_audio: 'Stop Audio ⏹️',
    btn_save_check: 'Check Another Crop',
    btn_delete: 'Delete',
    history_title: 'Diagnosis History',
    no_history: 'No saved history found.',
    library_title: 'Crop Problem Library (11 Problems)',
    library_sub: 'Tap on any crop issue below to view full details and care tips.',
    voice_unsupported: 'Bangla voice output is not supported on this browser/device. Please read the text on screen.',
    not_sure_title: 'We are not sure about this problem',
    not_sure_msg: 'The selected symptoms did not strongly match any known pattern, or too few symptoms were chosen. Rather than guessing, we recommend reviewing symptoms or taking an infected leaf sample directly to your local Agriculture Extension Officer (DAE).',
    contact_dae: 'Consult Local DAE Agriculture Officer',
    empty_symptoms_for_crop: 'No symptoms found for this crop.',
    confirm_delete: 'Do you want to delete this scan record?'
  }
};
