// Dish tags + Telugu/Hindi names for the 58-dish catalogue (other languages fall back to English dish names).
export type DishMeta = { tags: string[]; veg: boolean; te: string; hi: string };
export const DISH_META: Record<string, DishMeta> = {
 "bibimbap": {
  "tags": [
   "Korean"
  ],
  "veg": false,
  "te": "బిబింబాప్",
  "hi": "बिबिंबाप"
 },
 "kimchi-fried-rice": {
  "tags": [
   "Korean"
  ],
  "veg": false,
  "te": "కిమ్చీ ఫ్రైడ్ రైస్",
  "hi": "किमची फ्राइड राइस"
 },
 "tteokbokki": {
  "tags": [
   "Korean",
   "Street Food"
  ],
  "veg": true,
  "te": "టియోక్బోక్కీ",
  "hi": "तोकबोक्की"
 },
 "korean-fried-chicken": {
  "tags": [
   "Korean"
  ],
  "veg": false,
  "te": "కొరియన్ ఫ్రైడ్ చికెన్",
  "hi": "कोरियन फ्राइड चिकन"
 },
 "chicken-ramen": {
  "tags": [
   "Japanese"
  ],
  "veg": false,
  "te": "చికెన్ రామెన్",
  "hi": "चिकन रेमन"
 },
 "veg-sushi-rolls": {
  "tags": [
   "Japanese"
  ],
  "veg": true,
  "te": "వెజ్ సుషీ రోల్స్",
  "hi": "वेज सुशी रोल्स"
 },
 "teriyaki-chicken": {
  "tags": [
   "Japanese"
  ],
  "veg": false,
  "te": "టెరియాకీ చికెన్",
  "hi": "तेरियाकी चिकन"
 },
 "miso-soup": {
  "tags": [
   "Japanese"
  ],
  "veg": true,
  "te": "మిసో సూప్",
  "hi": "मिसो सूप"
 },
 "veg-manchurian": {
  "tags": [
   "Chinese"
  ],
  "veg": true,
  "te": "వెజ్ మంచూరియన్",
  "hi": "वेज मंचूरियन"
 },
 "schezwan-fried-rice": {
  "tags": [
   "Chinese"
  ],
  "veg": true,
  "te": "షెజ్వాన్ ఫ్రైడ్ రైస్",
  "hi": "शेज़वान फ्राइड राइस"
 },
 "spring-rolls": {
  "tags": [
   "Chinese",
   "Street Food"
  ],
  "veg": true,
  "te": "స్ప్రింగ్ రోల్స్",
  "hi": "स्प्रिंग रोल्स"
 },
 "chilli-chicken": {
  "tags": [
   "Chinese"
  ],
  "veg": false,
  "te": "చిల్లీ చికెన్",
  "hi": "चिली चिकन"
 },
 "pad-thai": {
  "tags": [
   "Thai"
  ],
  "veg": false,
  "te": "పాడ్ థాయ్",
  "hi": "पैड थाई"
 },
 "thai-green-curry": {
  "tags": [
   "Thai"
  ],
  "veg": true,
  "te": "థాయ్ గ్రీన్ కర్రీ",
  "hi": "थाई ग्रीन करी"
 },
 "tom-yum-soup": {
  "tags": [
   "Thai"
  ],
  "veg": false,
  "te": "టామ్ యమ్ సూప్",
  "hi": "टॉम यम सूप"
 },
 "thai-basil-chicken": {
  "tags": [
   "Thai"
  ],
  "veg": false,
  "te": "థాయ్ బాసిల్ చికెన్",
  "hi": "थाई बेसिल चिकन"
 },
 "pho": {
  "tags": [
   "Vietnamese"
  ],
  "veg": false,
  "te": "ఫో",
  "hi": "फो"
 },
 "banh-mi": {
  "tags": [
   "Vietnamese",
   "Street Food"
  ],
  "veg": false,
  "te": "బాన్ మీ",
  "hi": "बान मी"
 },
 "fresh-spring-rolls": {
  "tags": [
   "Vietnamese"
  ],
  "veg": true,
  "te": "ఫ్రెష్ స్ప్రింగ్ రోల్స్",
  "hi": "फ्रेश स्प्रिंग रोल्स"
 },
 "hyderabadi-chicken-biryani": {
  "tags": [
   "Indian"
  ],
  "veg": false,
  "te": "హైదరాబాదీ చికెన్ బిర్యానీ",
  "hi": "हैदराबादी चिकन बिरयानी"
 },
 "paneer-butter-masala": {
  "tags": [
   "Indian"
  ],
  "veg": true,
  "te": "పనీర్ బటర్ మసాలా",
  "hi": "पनीर बटर मसाला"
 },
 "masala-dosa": {
  "tags": [
   "Indian",
   "Breakfast"
  ],
  "veg": true,
  "te": "మసాలా దోస",
  "hi": "मसाला डोसा"
 },
 "chole-bhature": {
  "tags": [
   "Indian",
   "Breakfast",
   "Street Food"
  ],
  "veg": true,
  "te": "ఛోలే భటూరే",
  "hi": "छोले भटूरे"
 },
 "butter-chicken": {
  "tags": [
   "Indian"
  ],
  "veg": false,
  "te": "బటర్ చికెన్",
  "hi": "बटर चिकन"
 },
 "mutton-biryani": {
  "tags": [
   "Indian"
  ],
  "veg": false,
  "te": "మటన్ బిర్యానీ",
  "hi": "मटन बिरयानी"
 },
 "egg-curry": {
  "tags": [
   "Indian"
  ],
  "veg": false,
  "te": "గుడ్డు కూర",
  "hi": "अंडा करी"
 },
 "fish-curry": {
  "tags": [
   "Indian"
  ],
  "veg": false,
  "te": "చేపల కూర",
  "hi": "मछली करी"
 },
 "palak-paneer": {
  "tags": [
   "Indian"
  ],
  "veg": true,
  "te": "పాలక్ పనీర్",
  "hi": "पालक पनीर"
 },
 "dal-tadka": {
  "tags": [
   "Indian"
  ],
  "veg": true,
  "te": "దాల్ తడ్కా",
  "hi": "दाल तड़का"
 },
 "rajma": {
  "tags": [
   "Indian"
  ],
  "veg": true,
  "te": "రాజ్మా",
  "hi": "राजमा"
 },
 "aloo-paratha": {
  "tags": [
   "Indian",
   "Breakfast"
  ],
  "veg": true,
  "te": "ఆలూ పరాఠా",
  "hi": "आलू पराठा"
 },
 "idli-sambar": {
  "tags": [
   "Indian",
   "Breakfast"
  ],
  "veg": true,
  "te": "ఇడ్లీ సాంబార్",
  "hi": "इडली सांभर"
 },
 "medu-vada": {
  "tags": [
   "Indian",
   "Breakfast",
   "Street Food"
  ],
  "veg": true,
  "te": "మెదు వడ",
  "hi": "मेदू वड़ा"
 },
 "uttapam": {
  "tags": [
   "Indian",
   "Breakfast"
  ],
  "veg": true,
  "te": "ఉత్తప్పం",
  "hi": "उत्तपम"
 },
 "pongal": {
  "tags": [
   "Indian",
   "Breakfast"
  ],
  "veg": true,
  "te": "పొంగల్",
  "hi": "पोंगल"
 },
 "upma": {
  "tags": [
   "Indian",
   "Breakfast"
  ],
  "veg": true,
  "te": "ఉప్మా",
  "hi": "उपमा"
 },
 "poha": {
  "tags": [
   "Indian",
   "Breakfast"
  ],
  "veg": true,
  "te": "పోహా",
  "hi": "पोहा"
 },
 "pav-bhaji": {
  "tags": [
   "Indian",
   "Street Food"
  ],
  "veg": true,
  "te": "పావ్ భాజీ",
  "hi": "पाव भाजी"
 },
 "vada-pav": {
  "tags": [
   "Indian",
   "Street Food"
  ],
  "veg": true,
  "te": "వడా పావ్",
  "hi": "वड़ा पाव"
 },
 "samosa": {
  "tags": [
   "Indian",
   "Street Food"
  ],
  "veg": true,
  "te": "సమోసా",
  "hi": "समोसा"
 },
 "dhokla": {
  "tags": [
   "Indian",
   "Breakfast",
   "Street Food"
  ],
  "veg": true,
  "te": "ఢోక్లా",
  "hi": "ढोकला"
 },
 "tandoori-chicken": {
  "tags": [
   "Indian"
  ],
  "veg": false,
  "te": "తందూరీ చికెన్",
  "hi": "तंदूरी चिकन"
 },
 "chicken-tikka": {
  "tags": [
   "Indian",
   "Street Food"
  ],
  "veg": false,
  "te": "చికెన్ టిక్కా",
  "hi": "चिकन टिक्का"
 },
 "gulab-jamun": {
  "tags": [
   "Indian",
   "Desserts"
  ],
  "veg": true,
  "te": "గులాబ్ జామున్",
  "hi": "गुलाब जामुन"
 },
 "rasmalai": {
  "tags": [
   "Indian",
   "Desserts"
  ],
  "veg": true,
  "te": "రస్మలాయ్",
  "hi": "रसमलाई"
 },
 "mango-lassi": {
  "tags": [
   "Indian",
   "Drinks"
  ],
  "veg": true,
  "te": "మామిడి లస్సీ",
  "hi": "आम लस्सी"
 },
 "masala-chai": {
  "tags": [
   "Indian",
   "Drinks"
  ],
  "veg": true,
  "te": "మసాలా చాయ్",
  "hi": "मसाला चाय"
 },
 "pizza-margherita": {
  "tags": [
   "World"
  ],
  "veg": true,
  "te": "పిజ్జా మార్గరీటా",
  "hi": "पिज़्ज़ा मार्गेरिटा"
 },
 "pasta-alfredo": {
  "tags": [
   "World"
  ],
  "veg": true,
  "te": "పాస్తా ఆల్ఫ్రెడో",
  "hi": "पास्ता अल्फ्रेडो"
 },
 "burger": {
  "tags": [
   "World",
   "Street Food"
  ],
  "veg": false,
  "te": "బర్గర్",
  "hi": "बर्गर"
 },
 "shawarma": {
  "tags": [
   "World",
   "Street Food"
  ],
  "veg": false,
  "te": "షావర్మా",
  "hi": "शावरमा"
 },
 "falafel-wrap": {
  "tags": [
   "World"
  ],
  "veg": true,
  "te": "ఫలాఫెల్ ర్యాప్",
  "hi": "फलाफल रैप"
 },
 "burrito": {
  "tags": [
   "World"
  ],
  "veg": false,
  "te": "బరీటో",
  "hi": "बरीटो"
 },
 "tacos": {
  "tags": [
   "World",
   "Street Food"
  ],
  "veg": false,
  "te": "టాకోస్",
  "hi": "टाकोस"
 },
 "pancakes": {
  "tags": [
   "World",
   "Breakfast",
   "Desserts"
  ],
  "veg": true,
  "te": "పాన్‌కేక్స్",
  "hi": "पैनकेक्स"
 },
 "spicy-garlic-noodles": {
  "tags": [
   "Chinese"
  ],
  "veg": true,
  "te": "స్పైసీ గార్లిక్ నూడుల్స్",
  "hi": "स्पाइसी गार्लिक नूडल्स"
 },
 "wok-hakka-noodles": {
  "tags": [
   "Chinese"
  ],
  "veg": true,
  "te": "వాక్ హక్కా నూడుల్స్",
  "hi": "वोक हक्का नूडल्स"
 },
 "sichuan-dan-dan-noodles": {
  "tags": [
   "Chinese"
  ],
  "veg": true,
  "te": "సిచువాన్ డాన్ డాన్ నూడుల్స్",
  "hi": "सिचुआन डैन डैन नूडल्स"
 }
};
export const CATEGORIES = ["All","Indian","Korean","Japanese","Chinese","Thai","Vietnamese","World","Breakfast","Street Food","Desserts","Drinks"];
