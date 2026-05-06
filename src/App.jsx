import { useState, useEffect, useRef } from "react";

const CONTENT = {
  en: {
    nav: { home: "Home", menu: "Menu", plans: "Plans", gallery: "Gallery", contact: "Contact", book: "Book Now" },
    hero: {
      badge: "🌿 Fresh • Hygienic • Homemade",
      h1a: "Ghar Jaisa Swad,",
      h1b: "Roz Fresh",
      sub: "Healthy homemade meals prepared fresh daily. Pre-book tomorrow's tiffin and get it delivered right to your door.",
      cta1: "Book Tomorrow's Meal",
      cta2: "View Today's Menu",
      scarcity: "⚡ Only 23 slots left for tomorrow!",
    },
    stats: [
      { val: "500+", label: "Happy Customers" },
      { val: "3 Yrs", label: "Of Fresh Meals" },
      { val: "100%", label: "Hygienic Kitchen" },
      { val: "0", label: "Stale Food Ever" },
    ],
    howWorks: {
      title: "How It Works",
      sub: "Simple. Fresh. Delivered.",
      steps: [
        { icon: "📋", title: "View Tomorrow's Menu", desc: "Check what's being freshly cooked tomorrow" },
        { icon: "✏️", title: "Customize Your Meal", desc: "Choose quantity, rotis, add-ons & extras" },
        { icon: "⏰", title: "Book Before 9 PM", desc: "Pre-book tonight for fresh delivery tomorrow" },
        { icon: "🛵", title: "Fresh Delivery", desc: "Hot, hygienic meal arrives at your doorstep" },
      ],
    },
    menu: {
      title: "Tomorrow's Menu",
      sub: "Freshly prepared just for you",
      freebie: "🎁 Tomorrow's Freebie: Free Iced Coffee for all bookings!",
      items: [
        { name: "Dal Fry", desc: "Slow-cooked yellow dal with tadka", tag: "Main", emoji: "🍲" },
        { name: "Jeera Rice", desc: "Aromatic basmati with cumin", tag: "Main", emoji: "🍚" },
        { name: "Paneer Butter Masala", desc: "Creamy tomato gravy with paneer", tag: "Special", emoji: "🧆" },
        { name: "Aloo Gobi Sabji", desc: "Classic dry vegetable preparation", tag: "Sabji", emoji: "🥘" },
        { name: "Fresh Salad Bowl", desc: "Cucumber, tomato, carrot, lemon", tag: "Healthy", emoji: "🥗" },
        { name: "Seasonal Fruit Bowl", desc: "Fresh cut fruits of the day", tag: "Healthy", emoji: "🍎" },
      ],
    },
    booking: {
      title: "Book Your Tiffin",
      sub: "Pre-order by 9 PM for fresh next-day delivery",
    },
    trust: {
      title: "Why We're Different",
      sub: "Not just food. A promise of health.",
      points: [
        { icon: "🧼", title: "Open Kitchen Policy", desc: "Visit our kitchen anytime. We have nothing to hide." },
        { icon: "💧", title: "RO Purified Water", desc: "Only RO water used for cooking and washing." },
        { icon: "🌿", title: "Fresh Ingredients Daily", desc: "Vegetables sourced fresh every single morning." },
        { icon: "📦", title: "Hygienic Packaging", desc: "Sealed, food-grade containers every time." },
        { icon: "🚫", title: "Zero Stale Food", desc: "Everything cooked fresh. No leftovers ever reused." },
        { icon: "❤️", title: "Cooked With Love", desc: "Like your mom makes it. Every single day." },
      ],
    },
    why: {
      title: "Why Choose Us",
      cards: [
        { icon: "💰", title: "Affordable Pricing", desc: "Starting ₹70/meal. Student & gym plans available." },
        { icon: "🏠", title: "Homemade Taste", desc: "Real spices, real recipes, real love." },
        { icon: "⚡", title: "Timely Delivery", desc: "Lunch by 12:30 PM. Dinner by 7:30 PM." },
        { icon: "🎛️", title: "Full Customization", desc: "Choose your sabji, rotis, rice quantity." },
        { icon: "🥗", title: "Fresh Salads", desc: "Seasonal salad bowls with every meal." },
        { icon: "🔄", title: "Daily Menu Change", desc: "Never eat the same thing twice in a week." },
        { icon: "🎁", title: "Alternate Day Freebies", desc: "Iced coffee, buttermilk, dessert & more!" },
        { icon: "🤸", title: "Fitness Friendly", desc: "High-protein & low-carb options available." },
      ],
    },
    plans: {
      title: "Choose Your Plan",
      sub: "Save more. Eat better.",
      list: [
        { name: "Daily", price: "₹120", per: "/meal", desc: "Perfect for trying us out", features: ["1 meal daily", "Choose veg options", "Free salad bowl", "Flexible"], color: "#f97316", popular: false },
        { name: "Weekly", price: "₹700", per: "/week", desc: "Our most popular plan", features: ["2 meals/day × 7 days", "1 freebie included", "Priority delivery", "Custom rotis"], color: "#16a34a", popular: true },
        { name: "Monthly", price: "₹2499", per: "/month", desc: "Best value for regulars", features: ["All meals for 30 days", "4 freebies/month", "Free fruit bowl daily", "Priority support"], color: "#7c3aed", popular: false },
        { name: "Student Plan", price: "₹1499", per: "/month", desc: "Budget-friendly for students", features: ["1 meal/day for 30 days", "Student discount", "Free buttermilk", "Hostel delivery"], color: "#0ea5e9", popular: false },
      ],
    },
    testimonials: {
      title: "What Our Customers Say",
      list: [
        { name: "Rahul S.", role: "Software Engineer, WFH", text: "Best decision ever! The dal chawal feels exactly like mom's food. I've been ordering for 6 months.", stars: 5, avatar: "RS" },
        { name: "Priya M.", role: "MBA Student", text: "Finally found affordable, hygienic food near hostel. The student plan is a lifesaver for us!", stars: 5, avatar: "PM" },
        { name: "Aakash T.", role: "Gym Trainer", text: "The protein-rich meals fit perfectly into my fitness routine. Fresh and filling every time.", stars: 5, avatar: "AT" },
        { name: "Sunita D.", role: "Office Professional", text: "I love that they change the menu daily. Never feel bored. The freebie buttermilk is a bonus!", stars: 5, avatar: "SD" },
        { name: "Vishal K.", role: "Freelancer", text: "Visited their kitchen once — spotlessly clean. I trust them completely with my daily meals.", stars: 5, avatar: "VK" },
        { name: "Anjali R.", role: "Teacher", text: "The paneer dishes are amazing. Feels homemade not restaurant food. Highly recommended!", stars: 5, avatar: "AR" },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      list: [
        { q: "What is the booking deadline?", a: "Book before 9 PM today to receive your fresh meal tomorrow. Late bookings cannot be accommodated as we prepare exact quantities." },
        { q: "Can I customize my meal?", a: "Absolutely! You can choose your sabji, number of rotis, add extra rice, add salad bowls, fruit bowls, and special add-ons during booking." },
        { q: "Can I visit the kitchen?", a: "Yes! Our kitchen is always open for inspection. We believe in complete transparency. Visit us anytime between 8 AM – 6 PM." },
        { q: "What are the delivery timings?", a: "Lunch delivery: 12:00 PM – 1:00 PM. Dinner delivery: 7:00 PM – 8:00 PM. You can also pick up directly from our center." },
        { q: "What are the freebies?", a: "On alternate days we provide free goodies like iced coffee, iced latte, buttermilk, fresh dessert or seasonal drinks with your tiffin." },
        { q: "Is there a minimum subscription period?", a: "No minimum! Start with a single day and upgrade to weekly or monthly whenever you like. Cancel anytime." },
      ],
    },
    footer: {
      tagline: "Ghar Jaisa Swad, Roz Fresh",
      address: "804-805, Scheme No. 114 Part 1, Near CHL 114, Vijay Nagar, Indore, MP",
      phone: "+91 74704 24066 | +91 96175 22824",
      hours: "Lunch: 12–1 PM | Dinner: 7–8 PM",
      links: ["Home", "Menu", "Plans", "Gallery", "Contact"],
    },
  },
  hi: {
    nav: { home: "होम", menu: "मेन्यू", plans: "प्लान्स", gallery: "गैलरी", contact: "संपर्क", book: "अभी बुक करें" },
    hero: {
      badge: "🌿 ताज़ा • स्वच्छ • घर जैसा",
      h1a: "घर जैसा स्वाद,",
      h1b: "रोज़ ताज़ा",
      sub: "रोज़ ताज़ा बना हेल्दी खाना। कल का टिफ़िन आज ही बुक करें और सीधे अपने दरवाज़े पर पाएं।",
      cta1: "कल का खाना बुक करें",
      cta2: "आज का मेन्यू देखें",
      scarcity: "⚡ कल के लिए सिर्फ 23 स्लॉट बचे हैं!",
    },
    stats: [
      { val: "500+", label: "खुश ग्राहक" },
      { val: "3 साल", label: "ताज़े खाने के" },
      { val: "100%", label: "स्वच्छ रसोई" },
      { val: "0", label: "बासी खाना कभी नहीं" },
    ],
    howWorks: {
      title: "कैसे काम करता है",
      sub: "सरल। ताज़ा। डिलीवर्ड।",
      steps: [
        { icon: "📋", title: "कल का मेन्यू देखें", desc: "कल क्या ताज़ा बनेगा, पहले देखें" },
        { icon: "✏️", title: "अपना खाना कस्टमाइज़ करें", desc: "मात्रा, रोटी, ऐड-ऑन चुनें" },
        { icon: "⏰", title: "रात 9 बजे से पहले बुक करें", desc: "आज रात बुक करें, कल ताज़ा पाएं" },
        { icon: "🛵", title: "ताज़ी डिलीवरी", desc: "गरम, स्वच्छ खाना आपके दरवाज़े तक" },
      ],
    },
    menu: {
      title: "कल का मेन्यू",
      sub: "सिर्फ आपके लिए ताज़ा तैयार",
      freebie: "🎁 कल का फ्रीबी: सभी बुकिंग पर फ्री आइस्ड कॉफ़ी!",
      items: [
        { name: "दाल फ्राई", desc: "धीमी आंच पर पकी पीली दाल तड़के के साथ", tag: "मुख्य", emoji: "🍲" },
        { name: "जीरा राइस", desc: "जीरे वाला सुगंधित बासमती चावल", tag: "मुख्य", emoji: "🍚" },
        { name: "पनीर बटर मसाला", desc: "मलाईदार टमाटर ग्रेवी में पनीर", tag: "स्पेशल", emoji: "🧆" },
        { name: "आलू गोभी सब्ज़ी", desc: "क्लासिक सूखी सब्ज़ी", tag: "सब्ज़ी", emoji: "🥘" },
        { name: "ताज़ा सलाद बाउल", desc: "खीरा, टमाटर, गाजर, नींबू", tag: "हेल्दी", emoji: "🥗" },
        { name: "मौसमी फ्रूट बाउल", desc: "दिन के ताज़े कटे फल", tag: "हेल्दी", emoji: "🍎" },
      ],
    },
    booking: {
      title: "अपना टिफ़िन बुक करें",
      sub: "रात 9 बजे से पहले ऑर्डर करें - कल ताज़ा डिलीवरी",
    },
    trust: {
      title: "हम अलग क्यों हैं",
      sub: "सिर्फ खाना नहीं। स्वास्थ्य का वादा।",
      points: [
        { icon: "🧼", title: "ओपन किचन पॉलिसी", desc: "कभी भी हमारी रसोई देखने आएं।" },
        { icon: "💧", title: "RO शुद्ध पानी", desc: "खाना बनाने में सिर्फ RO पानी।" },
        { icon: "🌿", title: "रोज़ ताज़ी सब्ज़ियां", desc: "हर सुबह ताज़ी सब्ज़ियां लाई जाती हैं।" },
        { icon: "📦", title: "स्वच्छ पैकेजिंग", desc: "सील किए हुए फूड-ग्रेड कंटेनर।" },
        { icon: "🚫", title: "कभी बासी खाना नहीं", desc: "सब कुछ ताज़ा बनता है। कभी बचा नहीं।" },
        { icon: "❤️", title: "प्यार से बना खाना", desc: "जैसे माँ बनाती है। हर रोज़।" },
      ],
    },
    why: {
      title: "हमें क्यों चुनें",
      cards: [
        { icon: "💰", title: "किफायती कीमत", desc: "₹70/मील से शुरू। स्टूडेंट व जिम प्लान।" },
        { icon: "🏠", title: "घर जैसा स्वाद", desc: "असली मसाले, असली रेसिपी, असली प्यार।" },
        { icon: "⚡", title: "समय पर डिलीवरी", desc: "लंच 12:30 तक। डिनर 7:30 तक।" },
        { icon: "🎛️", title: "पूरा कस्टमाइज़", desc: "सब्ज़ी, रोटी, चावल - सब चुनें।" },
        { icon: "🥗", title: "ताज़ा सलाद", desc: "हर मील के साथ मौसमी सलाद।" },
        { icon: "🔄", title: "रोज़ नया मेन्यू", desc: "एक हफ्ते में कभी दोहराया नहीं।" },
        { icon: "🎁", title: "अल्टरनेट फ्रीबी", desc: "कॉफ़ी, छाछ, मिठाई और भी बहुत कुछ!" },
        { icon: "🤸", title: "फिटनेस फ्रेंडली", desc: "हाई-प्रोटीन व लो-कार्ब ऑप्शन।" },
      ],
    },
    plans: {
      title: "अपना प्लान चुनें",
      sub: "ज़्यादा बचाएं। बेहतर खाएं।",
      list: [
        { name: "डेली", price: "₹120", per: "/मील", desc: "हमें आज़माने के लिए परफेक्ट", features: ["1 मील रोज़", "वेज विकल्प चुनें", "फ्री सलाद बाउल", "फ्लेक्सिबल"], color: "#f97316", popular: false },
        { name: "वीकली", price: "₹700", per: "/हफ्ता", desc: "हमारा सबसे लोकप्रिय प्लान", features: ["2 मील/दिन × 7 दिन", "1 फ्रीबी शामिल", "प्रायोरिटी डिलीवरी", "कस्टम रोटी"], color: "#16a34a", popular: true },
        { name: "मंथली", price: "₹2499", per: "/महीना", desc: "नियमित ग्राहकों के लिए सबसे अच्छा", features: ["30 दिन के सभी मील", "4 फ्रीबी/महीना", "रोज़ फ्री फ्रूट बाउल", "प्रायोरिटी सपोर्ट"], color: "#7c3aed", popular: false },
        { name: "स्टूडेंट प्लान", price: "₹1499", per: "/महीना", desc: "छात्रों के लिए बजट-फ्रेंडली", features: ["30 दिन में 1 मील/दिन", "स्टूडेंट डिस्काउंट", "फ्री छाछ", "हॉस्टल डिलीवरी"], color: "#0ea5e9", popular: false },
      ],
    },
    testimonials: {
      title: "हमारे ग्राहक क्या कहते हैं",
      list: [
        { name: "राहुल श.", role: "सॉफ्टवेयर इंजीनियर, WFH", text: "सबसे अच्छा फैसला! दाल चावल बिल्कुल माँ के हाथ जैसा लगता है। 6 महीने से ऑर्डर कर रहा हूं।", stars: 5, avatar: "रश" },
        { name: "प्रिया म.", role: "MBA स्टूडेंट", text: "हॉस्टल के पास किफायती और स्वच्छ खाना मिला। स्टूडेंट प्लान हमारे लिए वरदान है!", stars: 5, avatar: "प्म" },
        { name: "आकाश त.", role: "जिम ट्रेनर", text: "प्रोटीन-रिच मील मेरी फिटनेस रूटीन में परफेक्ट फिट हैं। हर बार ताज़ा और भरपेट।", stars: 5, avatar: "आत" },
        { name: "सुनीता द.", role: "ऑफिस प्रोफेशनल", text: "रोज़ नया मेन्यू - कभी बोरियत नहीं। फ्री छाछ बोनस है!", stars: 5, avatar: "सद" },
        { name: "विशाल क.", role: "फ्रीलांसर", text: "एक बार रसोई देखी - एकदम साफ। अब पूरी तरह भरोसा करता हूं।", stars: 5, avatar: "वक" },
        { name: "अंजलि र.", role: "टीचर", text: "पनीर के व्यंजन लाजवाब हैं। घर जैसा स्वाद। पूरी तरह सिफारिश करती हूं!", stars: 5, avatar: "अर" },
      ],
    },
    faq: {
      title: "अक्सर पूछे जाने वाले सवाल",
      list: [
        { q: "बुकिंग की आखिरी समय-सीमा क्या है?", a: "आज रात 9 बजे से पहले बुक करें तो कल ताज़ा मील मिलेगी। देर से बुकिंग स्वीकार नहीं होती।" },
        { q: "क्या मैं खाना कस्टमाइज़ कर सकता हूं?", a: "बिल्कुल! सब्ज़ी, रोटी की संख्या, अतिरिक्त चावल, सलाद बाउल, फ्रूट बाउल सब चुन सकते हैं।" },
        { q: "क्या मैं रसोई देख सकता हूं?", a: "हां! हमारी रसोई हमेशा जांच के लिए खुली है। सुबह 8 से शाम 6 बजे के बीच कभी भी आएं।" },
        { q: "डिलीवरी का समय क्या है?", a: "लंच: दोपहर 12–1 बजे। डिनर: शाम 7–8 बजे। आप सीधे केंद्र से भी ले सकते हैं।" },
        { q: "फ्रीबी क्या-क्या मिलते हैं?", a: "अल्टरनेट दिन: आइस्ड कॉफ़ी, आइस्ड लट्टे, छाछ, ताज़ा मिठाई या मौसमी ड्रिंक।" },
        { q: "न्यूनतम सब्सक्रिप्शन अवधि क्या है?", a: "कोई न्यूनतम नहीं! एक दिन से शुरू करें और जब चाहें वीकली या मंथली पर जाएं।" },
      ],
    },
    footer: {
      tagline: "घर जैसा स्वाद, रोज़ ताज़ा",
      address: "804-805, स्कीम नं. 114 पार्ट 1, CHL 114 के पास, विजय नगर, इंदौर, MP",
      phone: "+91 74704 24066 | +91 96175 22824",
      hours: "लंच: 12–1 PM | डिनर: 7–8 PM",
      links: ["होम", "मेन्यू", "प्लान्स", "गैलरी", "संपर्क"],
    },
  },
};

const FOOD_IMAGES = [
  "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
  "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80",
  "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?w=800&q=80",
  "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800&q=80",
  "https://images.unsplash.com/photo-1626132647523-66b1e3f4b3c7?w=800&q=80",
  "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80",
  "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80",
  "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80",
  "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
  "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&q=80",
  "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=400&q=80",
  "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&q=80",
];

const GALLERY_IMAGES = [
  { src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80", label: "Dal Chawal" },
  { src: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80", label: "Paneer Dish" },
  { src: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?w=600&q=80", label: "Tiffin Box" },
  { src: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80", label: "Salad Bowl" },
  { src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80", label: "Fresh Roti" },
  { src: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=600&q=80", label: "Rice Bowl" },
  { src: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80", label: "Fruit Bowl" },
  { src: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80", label: "Healthy Meal" },
  { src: "https://images.unsplash.com/photo-1626132647523-66b1e3f4b3c7?w=600&q=80", label: "Fresh Veggies" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimatedCounter({ target, suffix = "", duration = 1800 }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView();
  useEffect(() => {
    if (!inView) return;
    const isNum = !isNaN(parseInt(target));
    if (!isNum) { setCount(target); return; }
    const end = parseInt(target);
    let start = 0; let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);
  return <span ref={ref}>{typeof count === "number" ? count + suffix : count}</span>;
}

function StarRating({ count }) {
  return <span style={{ color: "#f59e0b", fontSize: 16 }}>{"★".repeat(count)}</span>;
}

const PHONE1 = "7470424066";
const PHONE2 = "9617522824";
const WA_NUMBER = `91${PHONE1}`;

export default function App() {
  const [lang, setLang] = useState("en");
  const [dark, setDark] = useState(false);
  const [heroImg, setHeroImg] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [booking, setBooking] = useState({ meal: "tiffin", qty: 1, rotis: 4, salad: false, fruit: false, delivery: "delivery", plan: "daily" });
  const [bookDone, setBookDone] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const t = CONTENT[lang];

  useEffect(() => {
    const iv = setInterval(() => setHeroImg(i => (i + 1) % 4), 3500);
    return () => clearInterval(iv);
  }, []);

  const bg = dark ? "#0f1117" : "#fffdf8";
  const cardBg = dark ? "#1a1d27" : "#ffffff";
  const text = dark ? "#f0ede6" : "#1a1208";
  const textMuted = dark ? "#9ca3af" : "#6b7280";
  const border = dark ? "#2d3140" : "#e8e0d0";
  const green = "#16a34a";
  const orange = "#f97316";
  const cream = dark ? "#1e2028" : "#fef9ef";

  const heroImages = [
    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1200&q=80",
    "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=80",
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1200&q=80",
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1200&q=80",
  ];

  return (
    <div style={{ background: bg, color: text, fontFamily: "'Nunito', 'Segoe UI', sans-serif", minHeight: "100vh", transition: "background 0.3s, color 0.3s" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Playfair+Display:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        .fade-in { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .fade-in.visible { opacity: 1; transform: translateY(0); }
        .card-hover { transition: transform 0.2s, box-shadow 0.2s; cursor: pointer; }
        .card-hover:hover { transform: translateY(-5px); box-shadow: 0 16px 40px rgba(0,0,0,0.12); }
        .btn-primary { background: linear-gradient(135deg, #16a34a, #22c55e); color: #fff; border: none; padding: 14px 28px; border-radius: 50px; font-weight: 800; font-size: 16px; cursor: pointer; transition: transform 0.15s, box-shadow 0.15s; white-space: nowrap; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(22,163,74,0.4); }
        .btn-outline { background: transparent; border: 2px solid #f97316; color: #f97316; padding: 13px 26px; border-radius: 50px; font-weight: 700; font-size: 16px; cursor: pointer; transition: all 0.2s; white-space: nowrap; }
        .btn-outline:hover { background: #f97316; color: #fff; }
        .tag { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 700; }
        .floating-wa { position: fixed; bottom: 20px; right: 16px; z-index: 1000; width: 54px; height: 54px; background: #25d366; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 20px rgba(37,211,102,0.5); cursor: pointer; transition: transform 0.2s; text-decoration: none; }
        .floating-wa:hover { transform: scale(1.1); }
        .glass { backdrop-filter: blur(12px); }
        input[type=range] { accent-color: #16a34a; width: 100%; }
        select, input[type=number] { border: 1.5px solid #e0d8cc; border-radius: 12px; padding: 10px 14px; font-size: 15px; background: transparent; color: inherit; font-family: inherit; outline: none; width: 100%; }
        select:focus, input:focus { border-color: #16a34a; }
        @keyframes pulse-green { 0%,100%{box-shadow:0 0 0 0 rgba(22,163,74,0.4)} 50%{box-shadow:0 0 0 10px rgba(22,163,74,0)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        .pulse { animation: pulse-green 2s infinite; }
        .float-anim { animation: float 3s ease-in-out infinite; }

        /* ── DESKTOP NAV ── */
        .desktop-nav { display: flex; }
        .mobile-menu-btn { display: none; }
        .mobile-menu-panel { display: none; }
        .hero-circle { display: block; }

        /* ── BOOKING GRID ── */
        .booking-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

        /* ── SCARCITY BANNER ── */
        .scarcity-text { font-size: 14px; }

        /* ── MOBILE BREAKPOINT ── */
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .hero-circle { display: none !important; }
          .booking-2col { grid-template-columns: 1fr !important; }
          .scarcity-text { font-size: 12px; }
          .section-pad { padding: 48px 16px !important; }
          .btn-primary, .btn-outline { font-size: 15px; padding: 13px 22px; }
          .mobile-menu-panel.open {
            display: flex !important;
            flex-direction: column;
            position: fixed;
            top: 64px; left: 0; right: 0; bottom: 0;
            z-index: 800;
            padding: 32px 24px;
            gap: 8px;
          }
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 28px !important; }
        }

        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; gap: 16px !important; }
          .plans-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 900, background: dark ? "rgba(15,17,23,0.97)" : "rgba(255,253,248,0.97)", backdropFilter: "blur(16px)", borderBottom: `1px solid ${border}`, padding: "0 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 26 }}>🍱</span>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 16, color: green, lineHeight: 1.1 }}>Shri Balaji</div>
              <div style={{ fontSize: 9, color: orange, fontWeight: 700, letterSpacing: 1 }}>TIFFIN CENTER</div>
            </div>
          </div>

          {/* Desktop nav links */}
          <div className="desktop-nav" style={{ gap: 24, fontSize: 14, fontWeight: 600 }}>
            {Object.entries(t.nav).filter(([k]) => k !== "book").map(([k, v]) => (
              <a key={k} href={`#${k}`} style={{ color: textMuted, textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e=>e.target.style.color=green} onMouseLeave={e=>e.target.style.color=textMuted}>{v}</a>
            ))}
          </div>

          {/* Right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button onClick={() => setLang(l => l === "en" ? "hi" : "en")} style={{ padding: "6px 12px", borderRadius: 20, border: `1.5px solid ${border}`, background: "transparent", cursor: "pointer", fontSize: 12, fontWeight: 700, color: text }}>
              {lang === "en" ? "हिं" : "EN"}
            </button>
            <button onClick={() => setDark(d => !d)} style={{ padding: "6px 10px", borderRadius: 20, border: `1.5px solid ${border}`, background: "transparent", cursor: "pointer", fontSize: 15 }}>
              {dark ? "☀️" : "🌙"}
            </button>
            {/* Desktop Book button */}
            <a href="#booking" className="desktop-nav">
              <button className="btn-primary" style={{ padding: "9px 18px", fontSize: 13 }}>{t.nav.book}</button>
            </a>
            {/* Hamburger */}
            <button className="mobile-menu-btn" onClick={() => setMobileMenu(m => !m)} style={{ border: `1.5px solid ${border}`, background: "transparent", borderRadius: 10, padding: "7px 10px", cursor: "pointer", fontSize: 20, color: text, lineHeight: 1 }}>
              {mobileMenu ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <div className={`mobile-menu-panel${mobileMenu ? " open" : ""}`} style={{ background: dark ? "rgba(15,17,23,0.98)" : "rgba(255,253,248,0.98)" }}>
          {Object.entries(t.nav).filter(([k]) => k !== "book").map(([k, v]) => (
            <a key={k} href={`#${k}`} onClick={() => setMobileMenu(false)} style={{ color: text, textDecoration: "none", fontSize: 20, fontWeight: 700, padding: "14px 0", borderBottom: `1px solid ${border}`, display: "block" }}>{v}</a>
          ))}
          <a href="#booking" onClick={() => setMobileMenu(false)} style={{ marginTop: 16 }}>
            <button className="btn-primary" style={{ width: "100%", fontSize: 16, padding: "16px" }}>{t.nav.book}</button>
          </a>
        </div>
      </nav>

      {/* SCARCITY BANNER */}
      <div style={{ background: "linear-gradient(90deg, #16a34a, #22c55e, #f97316)", color: "#fff", textAlign: "center", padding: "10px 16px", fontWeight: 700, letterSpacing: 0.3 }}>
        <span className="scarcity-text">{t.hero.scarcity} &nbsp;|&nbsp; 🎁 Free Iced Coffee with every booking today!</span>
      </div>

      {/* HERO */}
      <section id="home" style={{ position: "relative", minHeight: "92vh", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          {heroImages.map((img, i) => (
            <div key={i} style={{ position: "absolute", inset: 0, backgroundImage: `url(${img})`, backgroundSize: "cover", backgroundPosition: "center", opacity: heroImg === i ? 1 : 0, transition: "opacity 1.2s ease" }} />
          ))}
          <div style={{ position: "absolute", inset: 0, background: dark ? "rgba(10,14,22,0.82)" : "linear-gradient(135deg, rgba(255,253,248,0.88) 0%, rgba(240,250,240,0.82) 100%)" }} />
        </div>
        <div style={{ position: "relative", zIndex: 1, padding: "80px 20px 60px", maxWidth: 1100, margin: "0 auto", width: "100%" }}>
          <div style={{ maxWidth: 580 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: dark ? "rgba(22,163,74,0.15)" : "rgba(22,163,74,0.1)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 30, padding: "8px 18px", marginBottom: 20 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: green }}>{t.hero.badge}</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 8vw, 68px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}>
              <span style={{ color: text }}>{t.hero.h1a}</span><br />
              <span style={{ background: "linear-gradient(135deg, #16a34a, #f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{t.hero.h1b}</span>
            </h1>
            <p style={{ fontSize: "clamp(15px, 3.5vw, 18px)", color: textMuted, marginBottom: 28, lineHeight: 1.7, maxWidth: 500 }}>{t.hero.sub}</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 32 }}>
              <a href="#booking"><button className="btn-primary pulse">{t.hero.cta1} →</button></a>
              <a href="#menu"><button className="btn-outline">{t.hero.cta2}</button></a>
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {["🏆 500+ Customers", "✅ 3+ Years", "🌿 100% Hygienic"].map(badge => (
                <div key={badge} style={{ fontSize: "clamp(11px, 2.5vw, 13px)", fontWeight: 700, color: textMuted }}>{badge}</div>
              ))}
            </div>
          </div>
        </div>
        {/* Floating food circle — hidden on mobile via CSS class */}
        <div className="hero-circle float-anim" style={{ position: "absolute", right: "4%", top: "50%", transform: "translateY(-50%)", width: "clamp(200px, 34vw, 400px)", height: "clamp(200px, 34vw, 400px)", borderRadius: "50%", overflow: "hidden", border: "6px solid rgba(255,255,255,0.4)", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
          <img src={heroImages[heroImg]} alt="Fresh food" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "opacity 1s" }} />
        </div>
      </section>

      {/* STATS */}
      <div style={{ background: "linear-gradient(135deg, #16a34a, #15803d)", padding: "40px 16px" }}>
        <div className="stats-grid" style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 20 }}>
          {t.stats.map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 36, fontWeight: 900, color: "#fff" }}>
                <AnimatedCounter target={s.val} />
              </div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.8)", fontWeight: 600, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section id="home" style={{ padding: "72px 16px", background: cream }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader title={t.howWorks.title} sub={t.howWorks.sub} text={text} textMuted={textMuted} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24, marginTop: 48 }}>
            {t.howWorks.steps.map((step, i) => (
              <FadeCard key={i} delay={i * 120} cardBg={cardBg} border={border} text={text} textMuted={textMuted}>
                <div style={{ fontSize: 44, marginBottom: 16 }}>{step.icon}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#16a34a,#22c55e)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14 }}>{i + 1}</div>
                  <h3 style={{ fontWeight: 800, fontSize: 16 }}>{step.title}</h3>
                </div>
                <p style={{ color: textMuted, fontSize: 14, lineHeight: 1.6 }}>{step.desc}</p>
              </FadeCard>
            ))}
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" style={{ padding: "72px 16px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader title={t.menu.title} sub={t.menu.sub} text={text} textMuted={textMuted} />
          <div style={{ background: "linear-gradient(135deg,rgba(249,115,22,0.1),rgba(22,163,74,0.1))", border: "1.5px solid rgba(22,163,74,0.3)", borderRadius: 16, padding: "14px 20px", marginTop: 24, marginBottom: 40, textAlign: "center", fontWeight: 700, color: green, fontSize: 15 }}>
            {t.menu.freebie}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 24 }}>
            {t.menu.items.map((item, i) => (
              <FadeCard key={i} delay={i * 100} cardBg={cardBg} border={border} text={text} textMuted={textMuted}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ fontSize: 44 }}>{item.emoji}</div>
                  <span className="tag" style={{ background: item.tag === "Special" ? "rgba(249,115,22,0.1)" : item.tag === "Healthy" ? "rgba(22,163,74,0.1)" : "rgba(100,100,255,0.08)", color: item.tag === "Special" ? orange : item.tag === "Healthy" ? green : "#6366f1" }}>{item.tag}</span>
                </div>
                <h3 style={{ fontWeight: 800, fontSize: 18, marginTop: 12, marginBottom: 6 }}>{item.name}</h3>
                <p style={{ color: textMuted, fontSize: 14 }}>{item.desc}</p>
              </FadeCard>
            ))}
          </div>
        </div>
      </section>

      {/* FOOD IMAGE STRIP */}
      <div style={{ overflow: "hidden", padding: "16px 0", background: cream }}>
        <div style={{ display: "flex", gap: 16, animation: "none", overflowX: "auto", padding: "8px 24px", scrollbarWidth: "none" }}>
          {FOOD_IMAGES.slice(0, 8).map((img, i) => (
            <div key={i} style={{ flexShrink: 0, width: 200, height: 150, borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }}>
              <img src={img} alt="food" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ))}
        </div>
      </div>

      {/* BOOKING */}
      <section id="booking" style={{ padding: "72px 16px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <SectionHeader title={t.booking.title} sub={t.booking.sub} text={text} textMuted={textMuted} />
          <div style={{ background: cardBg, border: `1.5px solid ${border}`, borderRadius: 24, padding: "clamp(20px, 5vw, 36px) clamp(16px, 5vw, 32px)", marginTop: 40, boxShadow: "0 12px 40px rgba(0,0,0,0.07)" }}>
            {bookDone ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontWeight: 800, fontSize: 24, color: green, marginBottom: 8 }}>Booking Confirmed!</h3>
                <p style={{ color: textMuted, marginBottom: 24 }}>We'll prepare your fresh meal and deliver it tomorrow.</p>
                <button className="btn-primary" onClick={() => setBookDone(false)}>Book Another</button>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 24 }}>
                <div className="booking-2col">
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 700, color: textMuted, display: "block", marginBottom: 8 }}>Meal Type</label>
                    <select value={booking.meal} onChange={e => setBooking({ ...booking, meal: e.target.value })} style={{ color: text }}>
                      <option value="tiffin">Full Tiffin</option>
                      <option value="half">Half Tiffin</option>
                      <option value="roti">Roti Only</option>
                      <option value="rice">Rice + Dal</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 700, color: textMuted, display: "block", marginBottom: 8 }}>Plan</label>
                    <select value={booking.plan} onChange={e => setBooking({ ...booking, plan: e.target.value })} style={{ color: text }}>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="student">Student Plan</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 700, color: textMuted, display: "block", marginBottom: 8 }}>Number of Rotis: <strong style={{ color: green }}>{booking.rotis}</strong></label>
                  <input type="range" min={2} max={12} value={booking.rotis} onChange={e => setBooking({ ...booking, rotis: +e.target.value })} style={{ width: "100%" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: textMuted }}><span>2</span><span>12</span></div>
                </div>
                <div className="booking-2col">
                  {[["salad", "🥗 Salad Bowl (+₹20)"], ["fruit", "🍎 Fruit Bowl (+₹30)"]].map(([key, label]) => (
                    <label key={key} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", border: `1.5px solid ${booking[key] ? green : border}`, borderRadius: 14, cursor: "pointer", background: booking[key] ? "rgba(22,163,74,0.07)" : "transparent", fontWeight: 600, fontSize: 14, transition: "all 0.2s" }}>
                      <input type="checkbox" checked={booking[key]} onChange={e => setBooking({ ...booking, [key]: e.target.checked })} style={{ accentColor: green, width: 16, height: 16 }} />
                      {label}
                    </label>
                  ))}
                </div>
                <div className="booking-2col">
                  {[["delivery", "🛵 Home Delivery"], ["pickup", "🏪 Self Pickup"]].map(([val, label]) => (
                    <div key={val} onClick={() => setBooking({ ...booking, delivery: val })} style={{ padding: "14px 16px", border: `1.5px solid ${booking.delivery === val ? green : border}`, borderRadius: 14, cursor: "pointer", textAlign: "center", fontWeight: 700, fontSize: 14, background: booking.delivery === val ? "rgba(22,163,74,0.08)" : "transparent", color: booking.delivery === val ? green : text, transition: "all 0.2s" }}>
                      {label}
                    </div>
                  ))}
                </div>
                <div style={{ borderTop: `1px solid ${border}`, paddingTop: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>Estimated Total:</span>
                    <span style={{ fontWeight: 900, fontSize: 20, color: green }}>₹{120 + (booking.salad ? 20 : 0) + (booking.fruit ? 30 : 0)}</span>
                  </div>
                  <button className="btn-primary" style={{ width: "100%", fontSize: 17, padding: "16px" }} onClick={() => setBookDone(true)}>
                    🎯 Confirm Booking for Tomorrow
                  </button>
                  <p style={{ textAlign: "center", fontSize: 12, color: textMuted, marginTop: 12 }}>Pay on delivery. No advance needed. Cancel before 9 PM.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section style={{ padding: "72px 16px", background: "linear-gradient(135deg, #052e16, #14532d)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader title={t.trust.title} sub={t.trust.sub} text="#ffffff" textMuted="rgba(255,255,255,0.7)" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20, marginTop: 48 }}>
            {t.trust.points.map((p, i) => (
              <FadeCard key={i} delay={i * 100} cardBg="rgba(255,255,255,0.07)" border="rgba(255,255,255,0.1)" text="#fff" textMuted="rgba(255,255,255,0.65)">
                <div style={{ fontSize: 36, marginBottom: 12 }}>{p.icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: 17, marginBottom: 8, color: "#fff" }}>{p.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: "rgba(255,255,255,0.7)" }}>{p.desc}</p>
              </FadeCard>
            ))}
          </div>
          <div style={{ marginTop: 48, background: "rgba(255,255,255,0.08)", borderRadius: 20, padding: "28px 32px", textAlign: "center", border: "1px solid rgba(255,255,255,0.15)" }}>
            <div style={{ fontSize: 24, marginBottom: 12 }}>🔍 Open Kitchen Policy</div>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 16, lineHeight: 1.7, maxWidth: 600, margin: "0 auto 20px" }}>
              Walk in anytime between 8 AM – 6 PM. See exactly how your food is prepared. We're proud of every corner of our kitchen.
            </p>
            <a href={`https://wa.me/${WA_NUMBER}?text=Hi! I'd like to visit your kitchen.`} target="_blank" rel="noreferrer">
              <button style={{ background: "#25d366", color: "#fff", border: "none", padding: "14px 28px", borderRadius: 50, fontWeight: 800, cursor: "pointer", fontSize: 15 }}>
                📍 Schedule a Kitchen Visit
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="home" style={{ padding: "72px 16px", background: bg }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader title={t.why.title} sub="" text={text} textMuted={textMuted} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20, marginTop: 48 }}>
            {t.why.cards.map((c, i) => (
              <FadeCard key={i} delay={i * 80} cardBg={cardBg} border={border} text={text} textMuted={textMuted}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{c.icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>{c.title}</h3>
                <p style={{ color: textMuted, fontSize: 13, lineHeight: 1.6 }}>{c.desc}</p>
              </FadeCard>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" style={{ padding: "72px 16px", background: cream }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader title="Food Gallery" sub="Fresh meals, lovingly prepared every day" text={text} textMuted={textMuted} />
          <div style={{ columns: "3 220px", gap: 16, marginTop: 48 }}>
            {GALLERY_IMAGES.map((img, i) => (
              <div key={i} className="card-hover" style={{ marginBottom: 16, breakInside: "avoid", borderRadius: 16, overflow: "hidden", position: "relative" }}>
                <img src={img.src} alt={img.label} style={{ width: "100%", display: "block", borderRadius: 16 }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent,rgba(0,0,0,0.6))", padding: "24px 14px 14px", borderRadius: "0 0 16px 16px" }}>
                  <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>{img.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" style={{ padding: "72px 16px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader title={t.plans.title} sub={t.plans.sub} text={text} textMuted={textMuted} />
          <div className="plans-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 24, marginTop: 48 }}>
            {t.plans.list.map((plan, i) => (
              <div key={i} className="card-hover" style={{ background: cardBg, border: plan.popular ? `2px solid ${green}` : `1.5px solid ${border}`, borderRadius: 24, padding: "28px 24px", position: "relative", boxShadow: plan.popular ? `0 12px 40px rgba(22,163,74,0.2)` : "none" }}>
                {plan.popular && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg,#16a34a,#22c55e)", color: "#fff", padding: "5px 18px", borderRadius: 20, fontSize: 12, fontWeight: 800, whiteSpace: "nowrap" }}>⭐ Most Popular</div>}
                <div style={{ width: 44, height: 44, borderRadius: 14, background: plan.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 16 }}>
                  {["📅", "🌟", "🗓️", "🎓"][i]}
                </div>
                <h3 style={{ fontWeight: 900, fontSize: 20, marginBottom: 4 }}>{plan.name}</h3>
                <p style={{ color: textMuted, fontSize: 13, marginBottom: 16 }}>{plan.desc}</p>
                <div style={{ marginBottom: 20 }}>
                  <span style={{ fontWeight: 900, fontSize: 32, color: plan.color }}>{plan.price}</span>
                  <span style={{ color: textMuted, fontSize: 14 }}>{plan.per}</span>
                </div>
                <ul style={{ listStyle: "none", marginBottom: 24 }}>
                  {plan.features.map((f, j) => (
                    <li key={j} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 14, color: text }}>
                      <span style={{ color: green, fontWeight: 800 }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a href="#booking">
                  <button style={{ width: "100%", background: plan.popular ? `linear-gradient(135deg,#16a34a,#22c55e)` : "transparent", border: `2px solid ${plan.color}`, color: plan.popular ? "#fff" : plan.color, padding: "12px", borderRadius: 14, fontWeight: 800, cursor: "pointer", fontSize: 15, transition: "all 0.2s" }}>
                    Get Started →
                  </button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "72px 16px", background: cream }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeader title={t.testimonials.title} sub="" text={text} textMuted={textMuted} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 24, marginTop: 48 }}>
            {t.testimonials.list.map((r, i) => (
              <FadeCard key={i} delay={i * 100} cardBg={cardBg} border={border} text={text} textMuted={textMuted}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: `linear-gradient(135deg,#16a34a,#22c55e)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 15, flexShrink: 0 }}>{r.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 15 }}>{r.name}</div>
                    <div style={{ color: textMuted, fontSize: 12 }}>{r.role}</div>
                  </div>
                </div>
                <StarRating count={r.stars} />
                <p style={{ marginTop: 12, color: textMuted, fontSize: 14, lineHeight: 1.7, fontStyle: "italic" }}>"{r.text}"</p>
              </FadeCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: "56px 16px", background: "linear-gradient(135deg, #f97316, #ea580c)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 5vw, 42px)", fontWeight: 800, color: "#fff", marginBottom: 12 }}>
            Healthy Living Starts Here 🌿
          </h2>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 17, marginBottom: 28, lineHeight: 1.7 }}>
            Join 500+ happy customers who eat fresh, hygienic, homemade food every single day. Your first meal is just a click away.
          </p>
          <a href="#booking"><button style={{ background: "#fff", color: "#ea580c", border: "none", padding: "16px 36px", borderRadius: 50, fontWeight: 900, fontSize: 17, cursor: "pointer", boxShadow: "0 8px 24px rgba(0,0,0,0.2)", transition: "transform 0.2s" }} onMouseEnter={e=>e.target.style.transform="translateY(-3px)"} onMouseLeave={e=>e.target.style.transform="none"}>
            Book Your First Tiffin Today →
          </button></a>
        </div>
      </section>

      {/* FAQ */}
      <section id="contact" style={{ padding: "72px 16px" }}>
        <div style={{ maxWidth: 740, margin: "0 auto" }}>
          <SectionHeader title={t.faq.title} sub="" text={text} textMuted={textMuted} />
          <div style={{ marginTop: 48, display: "grid", gap: 12 }}>
            {t.faq.list.map((item, i) => (
              <div key={i} style={{ background: cardBg, border: `1.5px solid ${openFaq === i ? green : border}`, borderRadius: 16, overflow: "hidden", transition: "border-color 0.2s" }}>
                <div onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ padding: "18px 22px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>{item.q}</span>
                  <span style={{ color: green, fontWeight: 800, fontSize: 20, transition: "transform 0.2s", transform: openFaq === i ? "rotate(45deg)" : "none" }}>+</span>
                </div>
                {openFaq === i && (
                  <div style={{ padding: "0 22px 18px", color: textMuted, fontSize: 14, lineHeight: 1.7 }}>{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: dark ? "#070a0f" : "#0f2418", color: "rgba(255,255,255,0.85)", padding: "56px 24px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <span style={{ fontSize: 28 }}>🍱</span>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 18, color: "#4ade80" }}>Shri Balaji</div>
                  <div style={{ fontSize: 10, color: "#fb923c", fontWeight: 700, letterSpacing: 1 }}>TIFFIN CENTER</div>
                </div>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.6)", marginBottom: 20 }}>{t.footer.tagline}</p>
              <div style={{ display: "flex", gap: 12 }}>
                {[["🟢", "WhatsApp", `https://wa.me/${WA_NUMBER}`], ["📸", "Instagram", "#"], ["📘", "Facebook", "#"]].map(([icon, label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: 18, transition: "background 0.2s" }} onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.2)"} onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.1)"}>
                    {icon}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ fontWeight: 800, marginBottom: 16, color: "#fff" }}>Quick Links</h4>
              {t.footer.links.map(l => (
                <div key={l} style={{ marginBottom: 10 }}>
                  <a href={`#${l.toLowerCase()}`} style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", fontSize: 14, transition: "color 0.2s" }} onMouseEnter={e=>e.target.style.color="#4ade80"} onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.6)"}>{l}</a>
                </div>
              ))}
            </div>
            <div>
              <h4 style={{ fontWeight: 800, marginBottom: 16, color: "#fff" }}>Contact Us</h4>
              {[["📍", t.footer.address], ["📞", t.footer.phone], ["🕐", t.footer.hours]].map(([icon, val]) => (
                <div key={val} style={{ display: "flex", gap: 10, marginBottom: 12, fontSize: 14, color: "rgba(255,255,255,0.65)" }}>
                  <span>{icon}</span><span>{val}</span>
                </div>
              ))}
            </div>
            <div>
              <h4 style={{ fontWeight: 800, marginBottom: 16, color: "#fff" }}>Order Now</h4>
              <a href={`https://wa.me/${WA_NUMBER}?text=Hi! I want to order tiffin.`} target="_blank" rel="noreferrer">
                <div style={{ background: "#25d366", borderRadius: 14, padding: "16px 20px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", marginBottom: 12 }}>
                  <span style={{ fontSize: 24 }}>💬</span>
                  <div>
                    <div style={{ fontWeight: 800, color: "#fff", fontSize: 14 }}>Order on WhatsApp</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>+91 74704 24066</div>
                  </div>
                </div>
              </a>
              <a href={`tel:+91${PHONE1}`}>
                <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 14, padding: "16px 20px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
                  <span style={{ fontSize: 24 }}>📞</span>
                  <div>
                    <div style={{ fontWeight: 800, color: "#fff", fontSize: 14 }}>Call Us Directly</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Mon–Sat, 9 AM – 9 PM</div>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
            <span>© 2025 Shri Balaji Tiffin Center. All rights reserved.</span>
            <span>Made with ❤️ in Indore</span>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a href={`https://wa.me/${WA_NUMBER}?text=Hi! I want to book a tiffin.`} target="_blank" rel="noreferrer" className="floating-wa" title="Order on WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
      </a>
    </div>
  );
}

function SectionHeader({ title, sub, text, textMuted }) {
  const [ref, inView] = useInViewLocal();
  return (
    <div ref={ref} style={{ textAlign: "center", opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)", transition: "all 0.6s ease" }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 800, color: text, marginBottom: 10 }}>{title}</h2>
      {sub && <p style={{ color: textMuted, fontSize: 16, maxWidth: 500, margin: "0 auto" }}>{sub}</p>}
    </div>
  );
}

function FadeCard({ children, delay = 0, cardBg, border, text, textMuted }) {
  const [ref, inView] = useInViewLocal();
  return (
    <div ref={ref} className="card-hover" style={{ background: cardBg, border: `1.5px solid ${border}`, borderRadius: 20, padding: "24px 22px", opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)", transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms` }}>
      {children}
    </div>
  );
}

function useInViewLocal(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}
