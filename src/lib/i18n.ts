// UI strings in 8 languages. Dish names: Telugu + Hindi in catalogue.ts; other languages use English dish names for now.
export const LANGS = [
  { code: "en", label: "English" }, { code: "te", label: "తెలుగు" }, { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" }, { code: "kn", label: "ಕನ್ನಡ" }, { code: "ml", label: "മലയാളം" },
  { code: "bn", label: "বাংলা" }, { code: "mr", label: "मराठी" },
] as const;
export type Lang = typeof LANGS[number]["code"];
const en = { tagline:"Ingredient kits, dropped fast", whats:"What's cooking today?", search:"Search dishes…", reelsForYou:"Reels for you",
  allDishes:"All dishes", vegOnly:"Veg only", sort:"Sort", rating:"Rating", priceLow:"Price: low", time:"Time", add:"ADD",
  orderKit:"Order Kit", viewRecipe:"View Recipe & Order Kit", min:"min", home:"Home", reels:"Reels", cart:"Cart", profile:"Profile",
  ingredients:"Ingredients", steps:"Cooking Steps", startCooking:"Start Cooking", pantry:"Check My Pantry & Build Kit",
  myOrders:"My Orders", notifications:"Notifications", addresses:"Address Book", login:"Login", logout:"Logout",
  saved:"Saved", liked:"Liked", language:"Language", promo:"Promo code", apply:"Apply", checkout:"Place Order · Cash on Delivery",
  subtotal:"Subtotal", delivery:"Delivery", discount:"Discount", total:"Total", free:"FREE", comments:"Comments",
  postComment:"Post comment", writeComment:"Write a comment…", follow:"Follow kitchen", following:"Following",
  help:"Help & Support", about:"About", terms:"Terms", privacy:"Privacy", refund:"Refund Policy", guest:"Continue as Guest",
  welcome:"Hi Sunny, welcome to FlashDrop 👋", noDishes:"No dishes match. Try another search.", kitTotal:"Kit total",
  useMyLocation:"📍 Use my location", openInMaps:"Open in Google Maps", locationDetected:"Location detected",
  locationDenied:"Location permission denied. Please type your address.", locationUnsupported:"Location is not supported on this device.",
  locating:"Finding your location…", deliverTo:"📍 Location" };
export type Strings = typeof en;
export const STR: Record<Lang, Strings> = {
  en,
  te: { ...en, tagline:"ఇన్‌గ్రీడియంట్ కిట్స్, వేగంగా డెలివరీ", whats:"ఈరోజు ఏం వండుతున్నారు?", search:"వంటకాలు వెతకండి…", reelsForYou:"మీ కోసం రీల్స్", allDishes:"అన్ని వంటకాలు", vegOnly:"శాకాహారం మాత్రమే", sort:"క్రమం", priceLow:"ధర: తక్కువ", time:"సమయం", add:"జోడించు", orderKit:"కిట్ ఆర్డర్ చేయండి", viewRecipe:"రెసిపీ చూసి కిట్ ఆర్డర్ చేయండి", min:"నిమి", home:"హోమ్", reels:"రీల్స్", cart:"కార్ట్", profile:"ప్రొఫైల్", ingredients:"పదార్థాలు", steps:"వంట దశలు", startCooking:"వంట మొదలుపెట్టండి", pantry:"నా ప్యాంట్రీ చూసి కిట్ తయారుచేయండి", myOrders:"నా ఆర్డర్లు", notifications:"నోటిఫికేషన్లు", addresses:"చిరునామా పుస్తకం", login:"లాగిన్", logout:"లాగౌట్", saved:"సేవ్ చేసినవి", liked:"ఇష్టపడినవి", language:"భాష", promo:"ప్రోమో కోడ్", apply:"వర్తింపజేయి", checkout:"ఆర్డర్ చేయండి · డెలివరీపై నగదు", subtotal:"ఉపమొత్తం", delivery:"డెలివరీ", discount:"తగ్గింపు", total:"మొత్తం", free:"ఉచితం", comments:"వ్యాఖ్యలు", postComment:"వ్యాఖ్య పోస్ట్ చేయండి", writeComment:"వ్యాఖ్య రాయండి…", follow:"కిచెన్‌ను ఫాలో చేయండి", following:"ఫాలో అవుతున్నారు", help:"సహాయం", about:"గురించి", welcome:"హాయ్ Sunny, FlashDropకి స్వాగతం 👋", noDishes:"వంటకాలు లేవు. మరో శోధన ప్రయత్నించండి.", kitTotal:"కిట్ మొత్తం",
    useMyLocation:"📍 నా లొకేషన్ వాడండి", openInMaps:"Google Maps లో తెరవండి", locationDetected:"లొకేషన్ కనుగొనబడింది",
    locationDenied:"లొకేషన్ అనుమతి ఇవ్వలేదు. దయచేసి చిరునామా రాయండి.", locationUnsupported:"ఈ పరికరంలో లొకేషన్ సపోర్ట్ లేదు.",
    locating:"మీ లొకేషన్ కనుగొంటున్నాం…", deliverTo:"📍 లొకేషన్" },
  hi: { ...en, tagline:"इंग्रीडिएंट किट, तेज़ डिलीवरी", whats:"आज क्या बना रहे हैं?", search:"डिश खोजें…", reelsForYou:"आपके लिए रील्स", allDishes:"सभी डिश", vegOnly:"केवल शाकाहारी", sort:"क्रम", priceLow:"कीमत: कम", time:"समय", add:"जोड़ें", orderKit:"किट ऑर्डर करें", viewRecipe:"रेसिपी देखें और किट ऑर्डर करें", min:"मिनट", home:"होम", reels:"रील्स", cart:"कार्ट", profile:"प्रोफ़ाइल", ingredients:"सामग्री", steps:"बनाने के चरण", startCooking:"बनाना शुरू करें", pantry:"मेरी पैंट्री देखकर किट बनाएं", myOrders:"मेरे ऑर्डर", notifications:"नोटिफ़िकेशन", addresses:"पता पुस्तिका", login:"लॉगिन", logout:"लॉगआउट", saved:"सहेजे गए", liked:"पसंद किए गए", language:"भाषा", promo:"प्रोमो कोड", apply:"लागू करें", checkout:"ऑर्डर करें · कैश ऑन डिलीवरी", subtotal:"उपयोग", delivery:"डिलीवरी", discount:"छूट", total:"कुल", free:"मुफ़्त", comments:"टिप्पणियाँ", postComment:"टिप्पणी पोस्ट करें", writeComment:"टिप्पणी लिखें…", follow:"किचन फॉलो करें", following:"फॉलो कर रहे हैं", help:"सहायता", about:"बारे में", welcome:"हाय Sunny, FlashDrop में स्वागत है 👋", noDishes:"कोई डिश नहीं मिली।", kitTotal:"किट कुल" },
  ta: { ...en, whats:"இன்று என்ன சமைக்கிறீர்கள்?", search:"உணவுகளைத் தேடுங்கள்…", home:"முகப்பு", reels:"ரீல்ஸ்", cart:"கார்ட்", profile:"சுயவிவரம்", vegOnly:"சைவம் மட்டும்", add:"சேர்", orderKit:"கிட் ஆர்டர்", ingredients:"பொருட்கள்", steps:"சமையல் படிகள்", startCooking:"சமைக்கத் தொடங்கு", myOrders:"என் ஆர்டர்கள்", language:"மொழி", total:"மொத்தம்", welcome:"வணக்கம் Sunny 👋" },
  kn: { ...en, whats:"ಇಂದು ಏನು ಅಡುಗೆ?", search:"ಖಾದ್ಯಗಳನ್ನು ಹುಡುಕಿ…", home:"ಹೋಮ್", reels:"ರೀಲ್ಸ್", cart:"ಕಾರ್ಟ್", profile:"ಪ್ರೊಫೈಲ್", vegOnly:"ಸಸ್ಯಾಹಾರ ಮಾತ್ರ", add:"ಸೇರಿಸಿ", orderKit:"ಕಿಟ್ ಆರ್ಡರ್", ingredients:"ಪದಾರ್ಥಗಳು", steps:"ಅಡುಗೆ ಹಂತಗಳು", startCooking:"ಅಡುಗೆ ಶುರುಮಾಡಿ", myOrders:"ನನ್ನ ಆರ್ಡರ್‌ಗಳು", language:"ಭಾಷೆ", total:"ಒಟ್ಟು", welcome:"ಹಾಯ್ Sunny 👋" },
  ml: { ...en, whats:"ഇന്ന് എന്താണ് പാചകം?", search:"വിഭവങ്ങൾ തിരയുക…", home:"ഹോം", reels:"റീൽസ്", cart:"കാർട്ട്", profile:"പ്രൊഫൈൽ", vegOnly:"വെജ് മാത്രം", add:"ചേർക്കുക", orderKit:"കിറ്റ് ഓർഡർ", ingredients:"ചേരുവകൾ", steps:"പാചക ഘട്ടങ്ങൾ", startCooking:"പാചകം തുടങ്ങുക", myOrders:"എന്റെ ഓർഡറുകൾ", language:"ഭാഷ", total:"ആകെ", welcome:"ഹായ് Sunny 👋" },
  bn: { ...en, whats:"আজ কী রান্না হচ্ছে?", search:"খাবার খুঁজুন…", home:"হোম", reels:"রিলস", cart:"কার্ট", profile:"প্রোফাইল", vegOnly:"শুধু নিরামিষ", add:"যোগ করুন", orderKit:"কিট অর্ডার", ingredients:"উপকরণ", steps:"রান্নার ধাপ", startCooking:"রান্না শুরু করুন", myOrders:"আমার অর্ডার", language:"ভাষা", total:"মোট", welcome:"হাই Sunny 👋" },
  mr: { ...en, whats:"आज काय शिजतंय?", search:"पदार्थ शोधा…", home:"होम", reels:"रील्स", cart:"कार्ट", profile:"प्रोफाइल", vegOnly:"फक्त शाकाहारी", add:"जोडा", orderKit:"किट ऑर्डर", ingredients:"साहित्य", steps:"स्वयंपाकाच्या पायऱ्या", startCooking:"स्वयंपाक सुरू करा", myOrders:"माझे ऑर्डर", language:"भाषा", total:"एकूण", welcome:"हाय Sunny 👋" },
};
export function dishName(slug: string, title: string, lang: Lang, meta?: { te: string; hi: string }) {
  if (!meta) return title;
  if (lang === "te") return meta.te;
  if (lang === "hi") return meta.hi;
  return title;
}
