import { WEEKS_02_11 } from './year1/weeks_02_11.js';
import { WEEKS_12_21 } from './year1/weeks_12_21.js';
import { WEEKS_18_25 } from './year1/weeks_18_25.js';
import { WEEKS_26_33 } from './year1/weeks_26_33.js';
import { WEEKS_34_42 } from './year1/weeks_34_42.js';
import { WEEKS_43_52 } from './year1/weeks_43_52.js';
import { WEEKS_53_62 } from './year2/weeks_53_62.js';
import { WEEKS_63_72 } from './year2/weeks_63_72.js';
import { WEEKS_73_82 } from './year2/weeks_73_82.js';
import { WEEKS_83_93 } from './year2/weeks_83_93.js';
import { WEEKS_94_104 } from './year2/weeks_94_104.js';

/**
 * Mahir Speak — 2-Year Practical English Vocabulary & Spoken Fluency Curriculum
 * -------------------------------------------------------------------------------
 * Year 1 (Weeks 1–52  | ~3,120 words): Daily Life & Friend-Circle Spoken Fluency
 * Year 2 (Weeks 53–104| ~3,120+ words): Advanced Expressions, Idioms & Professional Communication
 */

export const WEEK_1_DATA = {
  weekNumber: 1,
  year: 1,
  titleEn: 'Easy Everyday Friend-Circle Words',
  titleBn: 'বন্ধুদের সাথে আড্ডা ও প্রতিদিনের সহজ শব্দ',
  descriptionBn:
    'কোনো কঠিন গ্রামার বা ভারী শব্দ নয়—প্রতিদিন বন্ধুদের সাথে কথা বলার সময় যেসব সহজ ও দারুণ শব্দ কাজে লাগে, সেগুলোই শিখব।',
  days: [
    {
      dayNumber: 1,
      titleBn: 'বন্ধুদের আড্ডার সবচেয়ে কমন ১০টি শব্দ',
      titleEn: 'Everyday Chat Favorites',
      words: [
        {
          id: 'w1-d1-1',
          english: 'Actually',
          pronunciationBn: 'অ্যাকচুয়ালি',
          meanings: ['আসলে', 'সত্যি বলতে', 'প্রকৃতপক্ষে'],
          exampleEn: 'Actually, I forgot to bring my notebook today.',
          exampleBn: 'আসলে, আমি আজ আমার নোটবুকটা আনতে ভুলে গেছি।',
        },
        {
          id: 'w1-d1-2',
          english: 'Seriously',
          pronunciationBn: 'সিরিয়াসলি',
          meanings: ['সত্যিই', 'মজা না করে', 'গুরুত্বের সাথে'],
          exampleEn: 'Seriously? Did you finish the whole game in one day?',
          exampleBn: 'সত্যিই? তুমি এক দিনেই পুরো গেমটা শেষ করে ফেলেছো?',
        },
        {
          id: 'w1-d1-3',
          english: 'Honestly',
          pronunciationBn: 'অনেস্টলি',
          meanings: ['সত্যি বলতে', 'সততার সাথে', 'মন থেকে'],
          exampleEn: 'Honestly, this homemade biryani tastes amazing.',
          exampleBn: 'সত্যি বলতে, বাসায় বানানো এই বিরিয়ানিটা দারুণ হয়েছে।',
        },
        {
          id: 'w1-d1-4',
          english: 'Busy',
          pronunciationBn: 'বিজি',
          meanings: ['ব্যস্ত', 'কাজে ডুবে থাকা'],
          exampleEn: 'I am a little busy right now, can I call you later?',
          exampleBn: 'আমি এখন একটু ব্যস্ত আছি, তোমাকে কি একটু পরে কল দেব?',
        },
        {
          id: 'w1-d1-5',
          english: 'Boring',
          pronunciationBn: 'বোরিং',
          meanings: ['বিরক্তিকর', 'একঘেয়ে', 'মজাহীন'],
          exampleEn: 'That movie was so boring that I fell asleep.',
          exampleBn: 'ওই মুভিটা এত একঘেয়ে ছিল যে আমি ঘুমিয়ে পড়েছিলাম।',
        },
        {
          id: 'w1-d1-6',
          english: 'Awesome',
          pronunciationBn: 'অসাম',
          meanings: ['দারুণ', 'অসাধারণ', 'চমৎকার'],
          exampleEn: 'Your new bicycle looks totally awesome!',
          exampleBn: 'তোমার নতুন সাইকেলটা দেখতে একদম দারুণ হয়েছে!',
        },
        {
          id: 'w1-d1-7',
          english: 'Promise',
          pronunciationBn: 'প্রমিস',
          meanings: ['কথা দেওয়া', 'ওয়াদা করা', 'প্রতিশ্রুতি'],
          exampleEn: 'I promise I will help you with your homework tonight.',
          exampleBn: 'আমি কথা দিচ্ছি আজ রাতে তোমার হোমওয়ার্কে সাহায্য করব।',
        },
        {
          id: 'w1-d1-8',
          english: 'Chill',
          pronunciationBn: 'চিল',
          meanings: ['শান্ত থাকা', 'আরাম করা', 'আড্ডা দেওয়া'],
          exampleEn: 'Let us just chill at home and watch a funny video.',
          exampleBn: 'চলো আজ বাসায় আরাম করি আর একটা মজার ভিডিও দেখি।',
        },
        {
          id: 'w1-d1-9',
          english: 'Ready',
          pronunciationBn: 'রেডি',
          meanings: ['প্রস্তুত', 'তৈরি'],
          exampleEn: 'Are you ready to go out for cricket?',
          exampleBn: 'তুমি কি বাইরে ক্রিকেট খেলতে যাওয়ার জন্য তৈরি?',
        },
        {
          id: 'w1-d1-10',
          english: 'Mistake',
          pronunciationBn: 'মিসটেক',
          meanings: ['ভুল', 'ত্রুটি'],
          exampleEn: 'Do not worry about making a mistake while speaking English.',
          exampleBn: 'ইংলিশ বলার সময় ভুল হয়ে গেলে একদম চিন্তা করো না।',
        },
      ],
    },
    {
      dayNumber: 2,
      titleBn: 'নিজের অনুভূতি ও স্বভাব বলার শব্দ',
      titleEn: 'Feelings & Vibes',
      words: [
        {
          id: 'w1-d2-1',
          english: 'Tired',
          pronunciationBn: 'টায়ার্ড',
          meanings: ['ক্লান্ত', 'পরিশ্রান্ত'],
          exampleEn: 'I feel super tired after playing football in the sun.',
          exampleBn: 'রোদে ফুটবল খেলার পর আমার খুব ক্লান্ত লাগছে।',
        },
        {
          id: 'w1-d2-2',
          english: 'Hungry',
          pronunciationBn: 'হাংরি',
          meanings: ['ক্ষুধার্ত', 'খিদা লাগা'],
          exampleEn: 'I am so hungry right now, let us grab some snacks.',
          exampleBn: 'আমার এখন খুব খিদা লেগেছে, চলো কিছু নাস্তা খেয়ে নিই।',
        },
        {
          id: 'w1-d2-3',
          english: 'Excited',
          pronunciationBn: 'এক্সাইটেড',
          meanings: ['উত্তেজিত', 'উচ্ছ্বসিত', 'খুশি'],
          exampleEn: 'We are really excited about our school picnic tomorrow.',
          exampleBn: 'আগামীকালের স্কুল পিকনিক নিয়ে আমরা সবাই খুব উচ্ছ্বসিত।',
        },
        {
          id: 'w1-d2-4',
          english: 'Sleepy',
          pronunciationBn: 'স্লিপি',
          meanings: ['ঘুম ঘুম ভাব', 'তন্দ্রাচ্ছন্ন'],
          exampleEn: 'I always get sleepy right after lunch.',
          exampleBn: 'দুপুরের খাবারের পরপরই আমার সবসময় ঘুম ঘুম ভাব আসে।',
        },
        {
          id: 'w1-d2-5',
          english: 'Lucky',
          pronunciationBn: 'লাকি',
          meanings: ['ভাগ্যবান', 'সৌভাগ্যবান'],
          exampleEn: 'You are so lucky to have such a supportive best friend.',
          exampleBn: 'তুমি সত্যিই ভাগ্যবান যে এমন একজন ভালো বন্ধু পেয়েছো।',
        },
        {
          id: 'w1-d2-6',
          english: 'Funny',
          pronunciationBn: 'ফানি',
          meanings: ['মজার', 'হাস্যকর'],
          exampleEn: 'Rafi always tells the funniest jokes in our group.',
          exampleBn: 'আমাদের গ্রুপে রাফি সবসময় সবচেয়ে মজার জোকস বলে।',
        },
        {
          id: 'w1-d2-7',
          english: 'Smart',
          pronunciationBn: 'স্মার্ট',
          meanings: ['বুদ্ধিমান', 'চতুর', 'চটপটে'],
          exampleEn: 'That was a very smart way to solve the puzzle.',
          exampleBn: 'ধাঁধাটা সমাধান করার ওটা খুব বুদ্ধিমানের মতো উপায় ছিল।',
        },
        {
          id: 'w1-d2-8',
          english: 'Careful',
          pronunciationBn: 'কেয়ারফুল',
          meanings: ['সতর্ক', 'সাবধান'],
          exampleEn: 'Be careful when you cross the busy road.',
          exampleBn: 'ব্যস্ত রাস্তা পার হওয়ার সময় সাবধান থেকো।',
        },
        {
          id: 'w1-d2-9',
          english: 'Lazy',
          pronunciationBn: 'লেজি',
          meanings: ['অলস', 'কুঁড়ে'],
          exampleEn: 'On rainy mornings, I feel too lazy to leave my bed.',
          exampleBn: 'বৃষ্টির সকালে বিছানা ছেড়ে উঠতে আমার খুব অলস লাগে।',
        },
        {
          id: 'w1-d2-10',
          english: 'Proud',
          pronunciationBn: 'প্রাউড',
          meanings: ['গর্বিত', 'আনন্দিত'],
          exampleEn: 'My parents were really proud of my exam result.',
          exampleBn: 'আমার পরীক্ষার রেজাল্ট দেখে বাবা-মা খুব গর্বিত হয়েছিলেন।',
        },
      ],
    },
    {
      dayNumber: 3,
      titleBn: 'প্রতিদিনের কাজের সহজ ভার্ব',
      titleEn: 'Simple Everyday Actions',
      words: [
        {
          id: 'w1-d3-1',
          english: 'Wait',
          pronunciationBn: 'ওয়েট',
          meanings: ['অপেক্ষা করা', 'থামা'],
          exampleEn: 'Wait for me at the gate, I am coming in two minutes.',
          exampleBn: 'গেটের সামনে আমার জন্য অপেক্ষা করো, আমি দুই মিনিটে আসছি।',
        },
        {
          id: 'w1-d3-2',
          english: 'Guess',
          pronunciationBn: 'গেস',
          meanings: ['অনুমান করা', 'আন্দাজ করা'],
          exampleEn: 'Guess what I bought for your birthday!',
          exampleBn: 'আন্দাজ করো তো তোমার জন্মদিনের জন্য কী কিনেছি!',
        },
        {
          id: 'w1-d3-3',
          english: 'Forget',
          pronunciationBn: 'ফরগেট',
          meanings: ['ভুলে যাওয়া'],
          exampleEn: 'Do not forget to lock the door before leaving.',
          exampleBn: 'বের হওয়ার আগে দরজায় তালা দিতে ভুলে যেও না।',
        },
        {
          id: 'w1-d3-4',
          english: 'Remember',
          pronunciationBn: 'রিমেম্বার',
          meanings: ['মনে রাখা', 'স্মরণ করা'],
          exampleEn: 'I still remember the first day we met at school.',
          exampleBn: 'স্কুলে আমাদের প্রথম দেখা হওয়ার দিনটার কথা এখনো আমার মনে আছে।',
        },
        {
          id: 'w1-d3-5',
          english: 'Believe',
          pronunciationBn: 'বিলিভ',
          meanings: ['বিশ্বাস করা', 'মনে করা'],
          exampleEn: 'I cannot believe how fast this year went by.',
          exampleBn: 'আমি বিশ্বাসই করতে পারছি না এই বছরটা কত দ্রুত চলে গেল।',
        },
        {
          id: 'w1-d3-6',
          english: 'Decide',
          pronunciationBn: 'ডিসাইড',
          meanings: ['সিদ্ধান্ত নেওয়া', 'ঠিক করা'],
          exampleEn: 'Have you decided where we should eat tonight?',
          exampleBn: 'তুমি কি ঠিক করেছো আজ রাতে আমরা কোথায় খাব?',
        },
        {
          id: 'w1-d3-7',
          english: 'Check',
          pronunciationBn: 'চেক',
          meanings: ['দেখা', 'যাচাই করা', 'পরীক্ষা করা'],
          exampleEn: 'Let me check my bag to see if the keys are inside.',
          exampleBn: 'আমার ব্যাগটা একটু দেখে নিই চাবিটা ভেতরে আছে কি না।',
        },
        {
          id: 'w1-d3-8',
          english: 'Share',
          pronunciationBn: 'শেয়ার',
          meanings: ['ভাগ করা', 'বলা', 'জানানো'],
          exampleEn: 'Let us share this pizza between the three of us.',
          exampleBn: 'চলো আমরা তিনজনে মিলে এই পিজ্জাটা ভাগ করে খাই।',
        },
        {
          id: 'w1-d3-9',
          english: 'Explain',
          pronunciationBn: 'এক্সপ্লেইন',
          meanings: ['বুঝিয়ে বলা', 'ব্যাখ্যা করা'],
          exampleEn: 'Can you explain this math problem one more time?',
          exampleBn: 'তুমি কি এই অঙ্কটা আরেকবার একটু বুঝিয়ে বলবে?',
        },
        {
          id: 'w1-d3-10',
          english: 'Agree',
          pronunciationBn: 'অ্যাগ্রি',
          meanings: ['একমত হওয়া', 'রাজি হওয়া'],
          exampleEn: 'I totally agree with your idea!',
          exampleBn: 'আমি তোমার আইডিয়ার সাথে একদম একমত!',
        },
      ],
    },
    {
      dayNumber: 4,
      titleBn: 'সময় ও পরিস্থিতি বোঝানোর সহজ শব্দ',
      titleEn: 'Time & Everyday Flow',
      words: [
        {
          id: 'w1-d4-1',
          english: 'Maybe',
          pronunciationBn: 'মেবি',
          meanings: ['হয়তো', 'সম্ভবত'],
          exampleEn: 'Maybe we can go to the park this Friday afternoon.',
          exampleBn: 'হয়তো আমরা এই শুক্রবার বিকেলে পার্কে যেতে পারি।',
        },
        {
          id: 'w1-d4-2',
          english: 'Probably',
          pronunciationBn: 'প্রোবাবলি',
          meanings: ['সম্ভবত', 'মনে হয়'],
          exampleEn: 'It will probably rain tonight, so take an umbrella.',
          exampleBn: 'আজ রাতে সম্ভবত বৃষ্টি হবে, তাই সাথে ছাতা নিও।',
        },
        {
          id: 'w1-d4-3',
          english: 'Suddenly',
          pronunciationBn: 'সাডেনলি',
          meanings: ['হঠাৎ', 'হঠাৎ করে'],
          exampleEn: 'Suddenly, the lights went out while we were studying.',
          exampleBn: 'আমরা পড়ার সময় হঠাৎ করেই কারেন্ট চলে গেল।',
        },
        {
          id: 'w1-d4-4',
          english: 'Always',
          pronunciationBn: 'অলওয়েজ',
          meanings: ['সবসময়', 'সর্বদা'],
          exampleEn: 'She always smiles when she sees her friends.',
          exampleBn: 'বন্ধুদের দেখলেই সে সবসময় হাসে।',
        },
        {
          id: 'w1-d4-5',
          english: 'Usually',
          pronunciationBn: 'ইউজুয়ালি',
          meanings: ['সাধারণত', 'প্রায়ই'],
          exampleEn: 'I usually wake up at seven in the morning.',
          exampleBn: 'আমি সাধারণত সকাল সাতটায় ঘুম থেকে উঠি।',
        },
        {
          id: 'w1-d4-6',
          english: 'Finally',
          pronunciationBn: 'ফাইনালি',
          meanings: ['অবশেষে', 'শেষমেশ'],
          exampleEn: 'Finally, the weekend is here!',
          exampleBn: 'অবশেষে ছুটির দিন চলে এসেছে!',
        },
        {
          id: 'w1-d4-7',
          english: 'Almost',
          pronunciationBn: 'অলমোস্ট',
          meanings: ['প্রায়', 'কাছাকাছি'],
          exampleEn: 'Hurry up, we are almost done with the project.',
          exampleBn: 'তাড়াতাড়ি করো, আমাদের প্রজেক্টের কাজ প্রায় শেষ।',
        },
        {
          id: 'w1-d4-8',
          english: 'Together',
          pronunciationBn: 'টুগেদার',
          meanings: ['একসাথে', 'মিলেমিশে'],
          exampleEn: 'Let us practice these ten words together.',
          exampleBn: 'চলো আমরা একসাথে এই দশটি শব্দ প্র্যাকটিস করি।',
        },
        {
          id: 'w1-d4-9',
          english: 'Alone',
          pronunciationBn: 'অ্যালোন',
          meanings: ['একা', 'একাকী'],
          exampleEn: 'Do not walk home alone so late at night.',
          exampleBn: 'এত রাতে একা হেঁটে বাসায় যেও না।',
        },
        {
          id: 'w1-d4-10',
          english: 'Early',
          pronunciationBn: 'আর্লি',
          meanings: ['তাড়াতাড়ি', 'আগেভাগে', 'সকাল সকাল'],
          exampleEn: 'We reached the station ten minutes early.',
          exampleBn: 'আমরা দশ মিনিট আগেই স্টেশনে পৌঁছে গিয়েছিলাম।',
        },
      ],
    },
    {
      dayNumber: 5,
      titleBn: 'বুদ্ধি, পরিকল্পনা ও কথা বলার শব্দ',
      titleEn: 'Ideas, Plans & Life',
      words: [
        {
          id: 'w1-d5-1',
          english: 'Problem',
          pronunciationBn: 'প্রবলেম',
          meanings: ['সমস্যা', 'ঝামেলা'],
          exampleEn: 'No problem, I can easily fix that for you.',
          exampleBn: 'কোনো সমস্যা নেই, আমি সহজেই ওটা ঠিক করে দিতে পারব।',
        },
        {
          id: 'w1-d5-2',
          english: 'Idea',
          pronunciationBn: 'আইডিয়া',
          meanings: ['ধারণা', 'বুদ্ধি', 'পরিকল্পনা'],
          exampleEn: 'Going for ice cream after class is a great idea!',
          exampleBn: 'ক্লাসের পর আইসক্রিম খেতে যাওয়া দারুণ একটা আইডিয়া!',
        },
        {
          id: 'w1-d5-3',
          english: 'Plan',
          pronunciationBn: 'প্ল্যান',
          meanings: ['পরিকল্পনা', 'উদ্যোগ'],
          exampleEn: 'What is your plan for the winter vacation?',
          exampleBn: 'শীতের ছুটিতে তোমার কী পরিকল্পনা আছে?',
        },
        {
          id: 'w1-d5-4',
          english: 'Surprise',
          pronunciationBn: 'সারপ্রাইজ',
          meanings: ['চমক', 'অবাক হওয়া'],
          exampleEn: 'We planned a small surprise party for our teacher.',
          exampleBn: 'আমরা আমাদের শিক্ষকের জন্য ছোট্ট একটা সারপ্রাইজ পার্টির প্ল্যান করেছি।',
        },
        {
          id: 'w1-d5-5',
          english: 'Secret',
          pronunciationBn: 'সিক্রেট',
          meanings: ['গোপন কথা', 'রহস্য'],
          exampleEn: 'Can you keep a secret? I am learning video editing.',
          exampleBn: 'তুমি কি একটা গোপন কথা রাখতে পারবে? আমি ভিডিও এডিটিং শিখছি।',
        },
        {
          id: 'w1-d5-6',
          english: 'Reason',
          pronunciationBn: 'রিজন',
          meanings: ['কারণ', 'যুক্তি'],
          exampleEn: 'There is a good reason why she arrived late today.',
          exampleBn: 'সে আজ দেরি করে আসার পেছনে একটা ভালো কারণ আছে।',
        },
        {
          id: 'w1-d5-7',
          english: 'Choice',
          pronunciationBn: 'চয়েস',
          meanings: ['পছন্দ', 'বেছে নেওয়া'],
          exampleEn: 'Blue sneakers were a really nice choice!',
          exampleBn: 'নীল রঙের জুতা জোড়া সত্যিই খুব সুন্দর পছন্দ হয়েছে!',
        },
        {
          id: 'w1-d5-8',
          english: 'Chance',
          pronunciationBn: 'চান্স',
          meanings: ['সুযোগ', 'সম্ভাবনা'],
          exampleEn: 'Give yourself a chance to speak without fear.',
          exampleBn: 'ভয় ছাড়াই কথা বলার জন্য নিজেকে একটা সুযোগ দাও।',
        },
        {
          id: 'w1-d5-9',
          english: 'Habit',
          pronunciationBn: 'হ্যাবিট',
          meanings: ['অভ্যাস', 'স্বভাব'],
          exampleEn: 'Learning ten words daily is a very healthy habit.',
          exampleBn: 'প্রতিদিন দশটি শব্দ শেখা খুব ভালো একটি অভ্যাস।',
        },
        {
          id: 'w1-d5-10',
          english: 'Advice',
          pronunciationBn: 'অ্যাডভাইস',
          meanings: ['পরামর্শ', 'উপদেশ'],
          exampleEn: 'Thank you for your helpful advice.',
          exampleBn: 'তোমার উপকারী পরামর্শের জন্য ধন্যবাদ।',
        },
      ],
    },
    {
      dayNumber: 6,
      titleBn: 'বন্ধুদের আড্ডার দারুণ সব স্মার্ট ফ্রেজ',
      titleEn: 'Cool Everyday Phrases',
      words: [
        {
          id: 'w1-d6-1',
          english: 'Hang out',
          pronunciationBn: 'হ্যাং আউট',
          meanings: ['আড্ডা দেওয়া', 'ঘোরাঘুরি করা'],
          exampleEn: 'Let us hang out at the tea stall after school.',
          exampleBn: 'চলো স্কুলের পর চায়ের দোকানে একটু আড্ডা দিই।',
        },
        {
          id: 'w1-d6-2',
          english: 'Calm down',
          pronunciationBn: 'কাম ডাউন',
          meanings: ['শান্ত হওয়া', 'মাথা ঠান্ডা করা'],
          exampleEn: 'Calm down, everything is going to be fine.',
          exampleBn: 'শান্ত হও, সবকিছু ঠিক হয়ে যাবে।',
        },
        {
          id: 'w1-d6-3',
          english: 'Hurry up',
          pronunciationBn: 'হারি আপ',
          meanings: ['তাড়াতাড়ি করা', 'জলদি করা'],
          exampleEn: 'Hurry up or we will miss the school bus!',
          exampleBn: 'তাড়াতাড়ি করো, নাহলে আমরা স্কুল বাসটা মিস করব!',
        },
        {
          id: 'w1-d6-4',
          english: 'Give up',
          pronunciationBn: 'গিভ আপ',
          meanings: ['হাল ছেড়ে দেওয়া', 'হার মানা'],
          exampleEn: 'Never give up even if something feels hard at first.',
          exampleBn: 'শুরুতে কোনো কিছু কঠিন লাগলেও কখনো হাল ছেড়ে দিও না।',
        },
        {
          id: 'w1-d6-5',
          english: 'Wake up',
          pronunciationBn: 'ওয়েক আপ',
          meanings: ['ঘুম থেকে ওঠা', 'জেগে ওঠা'],
          exampleEn: 'I need to wake up early tomorrow for football practice.',
          exampleBn: 'ফুটবল প্র্যাকটিসের জন্য আমাকে কাল সকালে তাড়াতাড়ি ঘুম থেকে উঠতে হবে।',
        },
        {
          id: 'w1-d6-6',
          english: 'Find out',
          pronunciationBn: 'ফাইন্ড আউট',
          meanings: ['খুঁজে বের করা', 'জেনে নেওয়া'],
          exampleEn: 'Let us find out who won the match yesterday.',
          exampleBn: 'চলো জেনে নিই গতকালের ম্যাচে কে জিতেছে।',
        },
        {
          id: 'w1-d6-7',
          english: 'Look for',
          pronunciationBn: 'লুক ফর',
          meanings: ['খোঁজা', 'তল্লাশি করা'],
          exampleEn: 'I am looking for my blue pen; have you seen it?',
          exampleBn: 'আমি আমার নীল কলমটা খুঁজছি; তুমি কি দেখেছো?',
        },
        {
          id: 'w1-d6-8',
          english: 'Take care',
          pronunciationBn: 'টেক কেয়ার',
          meanings: ['যত্ন নেওয়া', 'ভালো থাকা'],
          exampleEn: 'Take care of yourself and text me when you reach home.',
          exampleBn: 'নিজের যত্ন নিও আর বাসায় পৌঁছে আমাকে মেসেজ দিও।',
        },
        {
          id: 'w1-d6-9',
          english: 'No worries',
          pronunciationBn: 'নো ওয়ারিজ',
          meanings: ['কোনো চিন্তা নেই', 'সমস্যা নেই'],
          exampleEn: 'Forgot your pen? No worries, you can use mine.',
          exampleBn: 'কলম আনতে ভুলে গেছো? কোনো চিন্তা নেই, আমারটা ব্যবহার করো।',
        },
        {
          id: 'w1-d6-10',
          english: 'Sounds good',
          pronunciationBn: 'সাউন্ডস গুড',
          meanings: ['দারুণ শোনাচ্ছে', 'ভালো আইডিয়া'],
          exampleEn: 'Pizza at seven? Sounds good to me!',
          exampleBn: 'সাতটায় পিজ্জা খাবে? আমার কাছে দারুণ শোনাচ্ছে!',
        },
      ],
    },
  ],
  weeklyExam: {
    titleBn: 'সাপ্তাহিক পরীক্ষা — সপ্তাহ ১ (দিন ৭)',
    titleEn: 'Week 1 Mastery Exam — 20 Easy Practical Sentences',
    subtitleBn:
      'গত ৬ দিনে শেখা ৬০টি সহজ শব্দ দিয়ে তৈরি ২০টি বাস্তব জীবনের বাক্য অনুবাদ করো। সাবমিট করার পর মডেল উত্তরের সাথে মিলিয়ে দেখো।',
    partA: [
      {
        id: 'ex1-a1',
        promptBn: 'আসলে, আমি আজ একটু ব্যস্ত আছি।',
        modelAnswer: 'Actually, I am a little busy today.',
        keywords: ['actually', 'busy'],
      },
      {
        id: 'ex1-a2',
        promptBn: 'সত্যি বলতে, তোমার আইডিয়াটা দারুণ!',
        modelAnswer: 'Honestly, your idea is awesome!',
        keywords: ['honestly', 'idea', 'awesome'],
      },
      {
        id: 'ex1-a3',
        promptBn: 'চলো আজ বাসায় বসে একটু আরাম (চিল) করি।',
        modelAnswer: 'Let us chill at home today.',
        keywords: ['chill'],
      },
      {
        id: 'ex1-a4',
        promptBn: 'ভুল হয়ে গেলে একদম চিন্তা করো না।',
        modelAnswer: 'Do not worry about making a mistake.',
        keywords: ['mistake'],
      },
      {
        id: 'ex1-a5',
        promptBn: 'আমার খুব খিদা লেগেছে এবং একটু ক্লান্ত লাগছে।',
        modelAnswer: 'I am very hungry and feeling tired.',
        keywords: ['hungry', 'tired'],
      },
      {
        id: 'ex1-a6',
        promptBn: 'দয়া করে দরজায় তালা দিতে ভুলে যেও না।',
        modelAnswer: 'Please do not forget to lock the door.',
        keywords: ['forget'],
      },
      {
        id: 'ex1-a7',
        promptBn: 'আমি তোমার সাথে একদম একমত।',
        modelAnswer: 'I totally agree with you.',
        keywords: ['agree'],
      },
      {
        id: 'ex1-a8',
        promptBn: 'তাড়াতাড়ি করো, নাহলে আমরা বাস মিস করব!',
        modelAnswer: 'Hurry up or we will miss the bus!',
        keywords: ['hurry up'],
      },
      {
        id: 'ex1-a9',
        promptBn: 'শান্ত হও, কোনো সমস্যা নেই।',
        modelAnswer: 'Calm down, no problem.',
        keywords: ['calm down', 'problem', 'no worries'],
      },
      {
        id: 'ex1-a10',
        promptBn: 'শুরুতে কঠিন লাগলেও কখনো হাল ছেড়ে দিও না।',
        modelAnswer: 'Never give up even if it feels hard.',
        keywords: ['give up'],
      },
    ],
    partB: [
      {
        id: 'ex1-b1',
        promptEn: 'Seriously? Are you ready to go?',
        modelAnswer: 'সত্যিই? তুমি কি যাওয়ার জন্য তৈরি?',
        keywords: ['সত্যিই', 'তৈরি', 'প্রস্তুত'],
      },
      {
        id: 'ex1-b2',
        promptEn: 'I promise I will help you tomorrow.',
        modelAnswer: 'আমি কথা দিচ্ছি কাল তোমাকে সাহায্য করব।',
        keywords: ['কথা', 'ওয়াদা', 'প্রতিশ্রুতি'],
      },
      {
        id: 'ex1-b3',
        promptEn: 'My parents are very proud of me.',
        modelAnswer: 'আমার বাবা-মা আমাকে নিয়ে খুব গর্বিত।',
        keywords: ['গর্বিত'],
      },
      {
        id: 'ex1-b4',
        promptEn: 'Guess what I found in my bag!',
        modelAnswer: 'আন্দাজ করো তো আমার ব্যাগে কী পেয়েছি!',
        keywords: ['আন্দাজ', 'অনুমান'],
      },
      {
        id: 'ex1-b5',
        promptEn: 'Suddenly, it started raining outside.',
        modelAnswer: 'হঠাৎ করেই বাইরে বৃষ্টি শুরু হয়ে গেল।',
        keywords: ['হঠাৎ'],
      },
      {
        id: 'ex1-b6',
        promptEn: 'Finally, we finished our homework together.',
        modelAnswer: 'অবশেষে আমরা একসাথে আমাদের হোমওয়ার্ক শেষ করেছি।',
        keywords: ['অবশেষে', 'একসাথে'],
      },
      {
        id: 'ex1-b7',
        promptEn: 'Thank you for your helpful advice.',
        modelAnswer: 'তোমার উপকারী পরামর্শের জন্য ধন্যবাদ।',
        keywords: ['পরামর্শ', 'উপদেশ'],
      },
      {
        id: 'ex1-b8',
        promptEn: 'Let us hang out at the park this Friday.',
        modelAnswer: 'চলো এই শুক্রবার পার্কে একটু আড্ডা দিই।',
        keywords: ['আড্ডা', 'ঘোরাঘুরি'],
      },
      {
        id: 'ex1-b9',
        promptEn: 'I am looking for my blue notebook.',
        modelAnswer: 'আমি আমার নীল নোটবুকটা খুঁজছি।',
        keywords: ['খুঁজছি', 'খোঁজা'],
      },
      {
        id: 'ex1-b10',
        promptEn: 'Take care, and sounds good!',
        modelAnswer: 'নিজের যত্ন নিও, আর দারুণ শোনাচ্ছে!',
        keywords: ['যত্ন', 'দারুণ'],
      },
    ],
  },
};

function hydrateWeek(raw) {
  const w = raw.weekNumber;
  return {
    weekNumber: w,
    year: w <= 52 ? 1 : 2,
    titleEn: raw.titleEn,
    titleBn: raw.titleBn,
    descriptionBn: `${raw.titleBn} — এই সপ্তাহের ৬০টি সহজ ও কাজের শব্দ (দিন ১–৬) এবং দিন ৭-এ ৩০ মিনিটের সাপ্তাহিক পরীক্ষা।`,
    days: raw.days.map((d) => ({
      dayNumber: d.dayNumber,
      titleBn: d.titleBn,
      titleEn: d.titleEn,
      words: d.words.map((tuple, idx) => ({
        id: `w${w}-d${d.dayNumber}-${idx + 1}`,
        english: tuple[0],
        pronunciationBn: tuple[1],
        meanings: tuple[2],
        exampleEn: tuple[3],
        exampleBn: tuple[4],
      })),
    })),
    weeklyExam: {
      titleBn: `সাপ্তাহিক পরীক্ষা — সপ্তাহ ${w} (দিন ৭)`,
      titleEn: `Week ${w} Mastery Exam — Vocabulary & Sentences`,
      subtitleBn: `সপ্তাহ ${w}-এ শেখা ৬০টি শব্দ থেকে ৩০টি ভোকাবুলারি এবং ১০টি বাক্য অনুবাদ।`,
      partA: raw.weeklyExam.partA.map((item, idx) => ({
        id: `ex${w}-a${idx + 1}`,
        promptBn: item[0],
        modelAnswer: item[1],
        keywords: item[2],
      })),
      partB: raw.weeklyExam.partB.map((item, idx) => ({
        id: `ex${w}-b${idx + 1}`,
        promptEn: item[0],
        modelAnswer: item[1],
        keywords: item[2],
      })),
    },
  };
}

const ALL_WEEKS_MAP = {
  1: WEEK_1_DATA,
};

[
  ...WEEKS_02_11,
  ...WEEKS_12_21,
  ...WEEKS_18_25,
  ...WEEKS_26_33,
  ...WEEKS_34_42,
  ...WEEKS_43_52,
  ...WEEKS_53_62,
  ...WEEKS_63_72,
  ...WEEKS_73_82,
  ...WEEKS_83_93,
  ...WEEKS_94_104,
].forEach((raw) => {
  ALL_WEEKS_MAP[raw.weekNumber] = hydrateWeek(raw);
});

const YEAR_2_THEMES = [
  'Workplace Fluency & Meetings',
  'Persuasive Speaking & Negotiation',
  'Common Conversational Idioms',
  'Phrasal Verbs for Everyday Life',
  'Storytelling & Emotional Nuance',
  'Tech, Digital Life & Media',
  'Presentation & Public Speaking',
  'Problem Solving & Conflict Resolution',
  'Cross-Cultural Communication',
  'Decision Making & Critical Thinking',
  'Leadership & Ownership Language',
  'Advanced Connectors & Flow',
  'Mastery Review & Real-World Fluency',
];

export const FULL_ROADMAP = Array.from({ length: 104 }, (_, index) => {
  const weekNumber = index + 1;
  const year = weekNumber <= 52 ? 1 : 2;
  const month = Math.min(Math.ceil((year === 1 ? weekNumber : weekNumber - 52) / 4.34), 12);
  const hydratedWeek = ALL_WEEKS_MAP[weekNumber];
  const themeIndex = (weekNumber - 1) % YEAR_2_THEMES.length;

  return {
    weekNumber,
    year,
    month,
    wordRangeStart: index * 60 + 1,
    wordRangeEnd: (index + 1) * 60,
    titleEn: hydratedWeek ? hydratedWeek.titleEn : YEAR_2_THEMES[themeIndex],
    titleBn: hydratedWeek
      ? hydratedWeek.titleBn
      : `অ্যাডভান্সড এক্সপ্রেশন — মডিউল ${weekNumber}`,
    isAvailable: Boolean(hydratedWeek),
  };
});

export function getWeekData(weekNumber) {
  return ALL_WEEKS_MAP[weekNumber] || null;
}
