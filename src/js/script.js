/* ============================================================
   Wellness with Vrunda — script.js
   Saves enquiries to Google Sheets via Google Apps Script and
   opens WhatsApp with a pre-filled message.
   ============================================================ */

/* ------------------------------------------------------------
   1. EDITABLE SETTINGS
   ------------------------------------------------------------ */
const WHATSAPP_NUMBER = "919898815724"; // ← country code + mobile number, digits only
const OWNER_NAME = "Vrunda"; // ← used in the WhatsApp message greeting
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzXETxJ6aaJKekoeQfSxNqXlujyDEuvvhNk-fAsZ6Z6MHdd0K_CwIvPOhN0MFpeQxsk/exec";
const LEAD_SOURCE = "Website - Wellness with Vrunda";

/* ------------------------------------------------------------
   2. TRANSLATIONS (EN / GU / HI)
   ------------------------------------------------------------ */
const translations = {
  en: {
    skipLink: "Skip to main content",
    brand: "Wellness with Vrunda",
    navHome: "Home",
    navAbout: "About",
    navWellness: "Wellness Awareness",
    navContact: "Contact",
    navWhatsapp: "WhatsApp",

    heroEyebrow: "Wellness · Nutrition · Balance",
    heroTitle: "Small Steps Towards a Healthier Lifestyle.",
    heroText:
      "Welcome! I share simple, everyday guidance on balanced nutrition, healthy habits and mindful living — one small step at a time.",
    heroCtaPrimary: "Let's Connect",
    heroCtaSecondary: "Explore Wellness",

    aboutEyebrow: "About Me",
    aboutTitle: "Your Wellness Journey Matters.",
    aboutPhotoAlt: "Placeholder for Vrunda's photograph",
    aboutPhotoPlaceholder: "Photograph coming soon",
    aboutP1:
      "Hello! I'm Vrunda, an independent wellness professional based in India. My own journey towards a healthier, more balanced life began with small everyday changes — and it inspired me to share what I learn with others.",
    aboutP2:
      "I believe wellness isn't about quick fixes or perfection. It's about building simple, sustainable habits around nutrition, hydration, movement and rest that fit into real, busy lives.",
    aboutP3:
      "Through this page I share general wellness awareness and healthy lifestyle education. I speak Gujarati, Hindi and English, and I'd love to hear from you.",
    aboutValue1: "🥗 Balanced Nutrition",
    aboutValue2: "💧 Daily Hydration",
    aboutValue3: "🚶 Everyday Movement",
    aboutValue4: "🌱 Consistency",

    wellnessEyebrow: "Wellness Awareness",
    wellnessTitle: "Everyday Habits, Lifelong Benefits.",
    wellnessIntro:
      "Simple areas to focus on — small, consistent choices that add up over time.",
    card1Title: "Balanced Nutrition",
    card1Text:
      "Aim for variety — colourful vegetables, whole grains, proteins and healthy fats. Home-cooked meals make it easier to know exactly what's on your plate.",
    card2Title: "Daily Hydration",
    card2Text:
      "Water supports energy, focus and digestion. Keep a bottle nearby and sip through the day — small, regular sips add up.",
    card3Title: "Healthy Lifestyle Habits",
    card3Text:
      "Regular sleep, mindful mornings and limited screen time before bed all help you feel more balanced and energised.",
    card4Title: "Physical Activity",
    card4Text:
      "Movement doesn't need to be complicated. A daily walk, stretching, or dancing to your favourite music all count.",
    card5Title: "Consistency & Self-Care",
    card5Text:
      "Progress comes from small steps repeated often. Be patient and kind with yourself — rest and reflection are part of wellness too.",
    wellnessNote:
      "This information is general wellness education, not medical advice. Please consult a qualified healthcare professional for personal health concerns.",

    contactEyebrow: "Get in Touch",
    contactTitle: "Let's Start a Conversation.",
    contactText:
      "Have a question or want to know more? Send an enquiry below or message me directly on WhatsApp. I usually respond in Gujarati, Hindi or English.",
    contactWhatsappLabel: "WhatsApp",
    contactInstagramLabel: "Instagram",
    contactInstagramLink: "@health_goals01",
    contactFacebookLabel: "Facebook",
    contactFacebookLink: "Your Facebook Page",
    contactWhatsappBtn: "Chat on WhatsApp",

    formTitle: "Send an Enquiry",
    fieldName: "Full Name",
    fieldNamePh: "Your full name",
    fieldErrorName: "Please enter your full name.",
    fieldMobile: "Mobile Number",
    fieldMobileHint: "10-digit Indian mobile number",
    fieldErrorMobile: "Please enter a valid 10-digit mobile number.",
    fieldLanguage: "Preferred Language",
    fieldLanguagePlaceholder: "Select language",
    fieldLanguageGu: "Gujarati",
    fieldLanguageHi: "Hindi",
    fieldLanguageEn: "English",
    fieldErrorLanguage: "Please choose a language.",
    fieldMessage: "Write your health problem",
    fieldMessagePh: "Briefly describe your health problem…",
    privacyNotice:
      "🔒 Your enquiry is saved securely for follow-up and opens WhatsApp with your details pre-filled so you can message me directly.",
    formSubmit: "Send via WhatsApp",
    formSubmitting: "Sending…",
    formSuccess:
      "Enquiry saved! Opening WhatsApp with your details — just press send.",
    formSuccessPopupBlocked:
      "Enquiry saved! Your browser blocked the WhatsApp pop-up — tap below to open WhatsApp:",
    formSaveError:
      "Could not save your enquiry to Google Sheets. Your details are still in the form — please try again or tap below to send via WhatsApp:",
    formFallbackWhatsapp: "Open WhatsApp",
    langSelectorLabel: "Language selector",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    aboutPhotoNote: "🪴 [OWNER PHOTO — add Vrunda's photograph here]",

    footerTagline: "Small steps towards a healthier lifestyle.",
    footerNavTitle: "Explore",
    footerSocialTitle: "Connect",
    footerWhatsapp: "WhatsApp",
    footerInstagram: "Instagram",
    footerFacebook: "Facebook",
    footerDisclaimer:
      "Disclaimer: The content on this website is for general wellness education only and is not medical advice. Please consult a qualified healthcare professional regarding your health.",
    footerCopy:
      "© 2026 Wellness with Vrunda · Independent wellness professional · All rights reserved.",
  },

  gu: {
    skipLink: "મુખ્ય સામગ્રી પર જાઓ",
    brand: "વેલનેસ વિથ વૃંદા",
    navHome: "હોમ",
    navAbout: "મારા વિશે",
    navWellness: "વેલનેસ જાગૃતિ",
    navContact: "સંપર્ક",
    navWhatsapp: "વોટ્સએપ",

    heroEyebrow: "વેલનેસ · પોષણ · સંતુલન",
    heroTitle: "સ્વસ્થ જીવન તરફ નાના પગલાં.",
    heroText:
      "આવકાર! હું સંતુલિત પોષણ, સારી ટેવો અને સભાન જીવન વિશે સરળ, રોજિંદી માર્ગદર્શન શેર કરું છું — એક સમયે એક નાનું પગલું.",
    heroCtaPrimary: "ચાલો જોડાઈએ",
    heroCtaSecondary: "વેલનેસ શોધો",

    aboutEyebrow: "મારા વિશે",
    aboutTitle: "તમારી વેલનેસ યાત્રા મહત્વપૂર્ણ છે.",
    aboutPhotoAlt: "વૃંદાના ફોટો માટે સ્થાનધારક",
    aboutPhotoPlaceholder: "ફોટો ટૂંક સમયમાં ઉમેરાશે",
    aboutP1:
      "નમસ્તે! હું વૃંદા, ભારતમાં સ્વતંત્ર વેલનેસ પ્રોફેશનલ છું. સ્વસ્થ અને સંતુલિત જીવન તરફની મારી યાત્રા રોજિંદા નાના બદલાવથી શરૂ થઈ — અને મેં જે શીખ્યો તે અન્યોને શેર કરવા પ્રેરણા મળી.",
    aboutP2:
      "મારું માનવું છે કે વેલનેસ ઝડપી ઉકેલો અથવા સંપૂર્ણતા વિશે નથી. તે પોષણ, પાણી, હલનચલન અને આરામ વિશે સરળ, ટકાઉ ટેવો બનાવવા વિશે છે જે વ્યસ્ત જીવનમાં પણ ફેકાઈ શકે.",
    aboutP3:
      "આ પેજ પર હું સામાન્ય વેલનેસ જાગૃતિ અને સ્વસ્થ જીવનશૈલીનું શિક્ષણ શેર કરું છું. હું ગુજરાતી, હિન્દી અને અંગ્રેજી બોલી શકું છું, અને તમારા સંદેશની રાહ જોઈશ.",
    aboutValue1: "🥗 સંતુલિત પોષણ",
    aboutValue2: "💧 રોજિંડું પાણી",
    aboutValue3: "🚶 રોજિંદી હલનચલન",
    aboutValue4: "🌱 નિયમિતતા",

    wellnessEyebrow: "વેલનેસ જાગૃતિ",
    wellnessTitle: "રોજિંદી ટેવો, જીવનભરના ફાયદા.",
    wellnessIntro:
      "ધ્યાન કેન્દ્રિત કરવાના સરળ ક્ષેત્રો — સમય સાથે ઉમેરાતા નાના, નિયમિત પ્રયાસો.",
    card1Title: "સંતુલિત પોષણ",
    card1Text:
      "વૈવિધ્યપૂર્ણ ભોજન લો — રંગબેરંગી શાકભાજી, આખા અનાજ, પ્રોટીન અને સારા ચરબી. ઘરે બનાવેલું ભોજન તમારી થાળીમાં શું છે તે જાણવાનું સરળ બનાવે છે.",
    card2Title: "રોજિંદું પાણી",
    card2Text:
      "પાણી ઊર્જા, એકાગ્રતા અને પાચનમાં મદદ કરે છે. બોટલ નજીક રાખો અને દિવસ દરમિયાન નાના ઘૂંટડિયા પીવાનું ચાલુ રાખો.",
    card3Title: "સ્વસ્થ જીવનશૈલી ટેવો",
    card3Text:
      "નિયમિત ઊંઘ, શાંત સવાર અને સૂતા પહેલાં સ્ક્રીનનો ઓછો ઉપયોગ તમને વધુ સંતુલિત અને ઉર્જાવાન રાખવામાં મદદ કરે છે.",
    card4Title: "શારીરિક પ્રવૃત્તિ",
    card4Text:
      "હલનચલન જટિલ હોવું જરૂરી નથી. રોજ ચાલવું, સ્ટ્રેચિંગ, અથવા મનપસંદ સંગીત પર ડાન્સ કરવો — બધું ચાલે.",
    card5Title: "નિયમિતતા અને સ્વ-સંભાળ",
    card5Text:
      "પ્રગતિ નાના પગલાંને વારંવાર કરવાથી આવે છે. પોતાની સાથે ધીરજ અને પ્રેમ રાખો — આરામ અને ચિંતન પણ વેલનેસનો ભાગ છે.",
    wellnessNote:
      "આ માહિતી સામાન્ય વેલનેસ શિક્ષણ છે, તબીબી સલાહ નથી. વ્યક્તિગત સ્વાસ્થ્ય ચિંતા માટે લાયક આરોગ્ય વ્યાવસાયિકની સલાહ લો.",

    contactEyebrow: "સંપર્ક કરો",
    contactTitle: "ચાલો વાતચીત શરૂ કરીએ.",
    contactText:
      "કોઈ પ્રશ્ન છે અથવા વધુ જાણવું છે? નીચે તમારી માહિતી મોકલો અથવા સીધા વોટ્સએપ પર મેસેજ કરો. હું સામાન્ય રીતે ગુજરાતી, હિન્દી કે અંગ્રેજીમાં જવાબ આપું છું.",
    contactWhatsappLabel: "વોટ્સએપ",
    contactInstagramLabel: "ઇન્સ્ટાગ્રામ",
    contactInstagramLink: "@health_goals01",
    contactFacebookLabel: "ફેસબુક",
    contactFacebookLink: "તમારું ફેસબુક પેજ",
    contactWhatsappBtn: "વોટ્સએપ પર ચેટ કરો",

    formTitle: "પૂછપરછ મોકલો",
    fieldName: "પૂરું નામ",
    fieldNamePh: "તમારું પૂરું નામ",
    fieldErrorName: "કૃપા કરીને તમારું પૂરું નામ લખો.",
    fieldMobile: "મોબાઇલ નંબર",
    fieldMobileHint: "10 આંકડાનો ભારતીય મોબાઇલ નંબર",
    fieldErrorMobile: "કૃપા કરીને માન્ય 10 આંકડાનો મોબાઇલ નંબર લખો.",
    fieldLanguage: "પસંદગીની ભાષા",
    fieldLanguagePlaceholder: "ભાષા પસંદ કરો",
    fieldLanguageGu: "ગુજરાતી",
    fieldLanguageHi: "હિન્દી",
    fieldLanguageEn: "અંગ્રેજી",
    fieldErrorLanguage: "કૃપા કરીને ભાષા પસંદ કરો.",
    fieldMessage: "તમારી સ્વાસ્થ્ય સમસ્યા લખો",
    fieldMessagePh: "તમારી સ્વાસ્થ્ય સમસ્યા ટૂંકમાં લખો…",
    privacyNotice:
      "🔒 તમારી પૂછપરછ ફોલો-અપ માટે સુરક્ષિત રીતે સાચવવામાં આવે છે અને તમારી વિગતો સાથે વોટ્સએપ ખૂલે છે જેથી તમે મને સીધો મેસેજ કરી શકો.",
    formSubmit: "વોટ્સએપ પર મોકલો",
    formSubmitting: "મોકલી રહ્યા છીએ…",
    formSuccess:
      "પૂછપરછ સાચવવામાં આવી! તમારી વિગતો સાથે વોટ્સએપ ખૂલી રહ્યું છે — ફક્ત મોકલવાનું દબાવો!",
    formSuccessPopupBlocked:
      "પૂછપરછ સાચવવામાં આવી! બ્રાઉઝરે વોટ્સએપ પૉપ-અપ રોક્યું છે — વોટ્સએપ ખોલવા નીચે ક્લિક કરો:",
    formSaveError:
      "હાલમાં પૂછપરછ Google Sheets માં સાચવી શકાઈ નથી. તમારી વિગતો ફોર્મમાં સુરક્ષિત છે — ફરી પ્રયાસ કરો અથવા વોટ્સએપ પર મોકલવા નીચે ક્લિક કરો:",
    formFallbackWhatsapp: "વોટ્સએપ ખોલો",
    langSelectorLabel: "ભાષા પસંદગી",
    openMenu: "મેનુ ખોલો",
    closeMenu: "મેનુ બંધ કરો",
    aboutPhotoNote: "🪴 [માલિકનો ફોટો — અહીં વૃંદાનો ફોટો ઉમેરો]",

    footerTagline: "સ્વસ્થ જીવન તરફ નાના પગલાં.",
    footerNavTitle: "શોધો",
    footerSocialTitle: "જોડાઓ",
    footerWhatsapp: "વોટ્સએપ",
    footerInstagram: "ઇન્સ્ટાગ્રામ",
    footerFacebook: "ફેસબુક",
    footerDisclaimer:
      "સૂચના: આ વેબસાઇટ પરની સામગ્રી માત્ર સામાન્ય વેલનેસ શિક્ષણ માટે છે, તબીબી સલાહ નથી. તમારા સ્વાસ્થ્ય વિશે લાયક આરોગ્ય વ્યાવસાયિકની સલાહ લો.",
    footerCopy:
      "© 2026 વેલनेस વિથ વૃંદા · સ્વતંત્ર વેલનેસ પ્રોફેશનલ · સર્વ હક્ક સ્વાધીન.",
  },

  hi: {
    skipLink: "मुख्य सामग्री पर जाएँ",
    brand: "वेलनेस विद वृंदा",
    navHome: "होम",
    navAbout: "परिचय",
    navWellness: "वेलनेस जागरूकता",
    navContact: "संपर्क",
    navWhatsapp: "व्हाट्सएप",

    heroEyebrow: "वेलनेस · पोषण · संतुलन",
    heroTitle: "स्वस्थ जीवन की ओर छोटे कदम।",
    heroText:
      "नमस्ते! मैं संतुलित पोषण, अच्छी आदतों और सचेत जीवन के बारे में सरल, रोज़मर्रा का मार्गदर्शन साझा करती हूँ — एक बार में एक छोटा कदम।",
    heroCtaPrimary: "आइए जुड़ें",
    heroCtaSecondary: "वेलनेस देखें",

    aboutEyebrow: "मेरे बारे में",
    aboutTitle: "आपकी वेलनेस यात्रा मायने रखती है।",
    aboutPhotoAlt: "वृंदा के फोटो के लिए स्थानधारक",
    aboutPhotoPlaceholder: "फोटो जल्द ही जोड़ा जाएगा",
    aboutP1:
      "नमस्ते! मैं वृंदा, भारत में एक स्वतंत्र वेलनेस प्रोफेशनल हूँ। स्वस्थ और संतुलित जीवन की मेरी यात्रा छोटे-छोटे रोज़मर्रा के बदलावों से शुरू हुई — और यही मुझे जो सीखा, वह दूसरों के साथ साझा करने के लिए प्रेरित किया।",
    aboutP2:
      "मेरा मानना है कि वेलनेस किसी त्वरित उपाय या पूर्णता के बारे में नहीं है। यह पोषण, पानी, गतिविधि और आराम के इर्द-गिर्द सरल, टिकाऊ आदतें बनाने के बारे में है जो व्यस्त जीवन में भी फिट हो जाएँ।",
    aboutP3:
      "इस पेज पर मैं सामान्य वेलनेस जागरूकता और स्वस्थ जीवनशैली की शिक्षा साझा करती हूँ। मैं गुजराती, हिंदी और अंग्रेज़ी बोल सकती हूँ, और आपके संदेश की प्रतीक्षा रहेगी।",
    aboutValue1: "🥗 संतुलित पोषण",
    aboutValue2: "💧 रोज़ पानी",
    aboutValue3: "🚶 रोज़ाना गतिविधि",
    aboutValue4: "🌱 नियमितता",

    wellnessEyebrow: "वेलनेस जागरूकता",
    wellnessTitle: "रोज़ की आदतें, जीवन भर के फायदे।",
    wellnessIntro: "ध्यान देने के सरल क्षेत्र — छोटे, नियमित प्रयास जो समय के साथ जुड़ते हैं।",
    card1Title: "संतुलित पोषण",
    card1Text:
      "विविधता अपनाएँ — रंग-बिरंगी सब्ज़ियाँ, साबुत अनाज, प्रोटीन और अच्छे वसा। घर का बना खाना यह जानना आसान बनाता है कि आपकी थाली में क्या है।",
    card2Title: "रोज़ पानी",
    card2Text:
      "पानी ऊर्जा, एकाग्रता और पाचन में मदद करता है। बोतल पास रखें और दिन भर में छोटे-छोटे घूँट लेते रहें।",
    card3Title: "स्वस्थ जीवनशैली की आदतें",
    card3Text:
      "नियमित नींद, शांत सुबह और सोने से पहले स्क्रीन का कम उपयोग आपको अधिक संतुलित और ऊर्जावान महसूस कराते हैं।",
    card4Title: "शारीरिक गतिविधि",
    card4Text:
      "गतिविधि जटिल होने की ज़रूरत नहीं। रोज़ टहलना, स्ट्रेचिंग, या पसंदीदा संगीत पर डांस करना — सब चलता है।",
    card5Title: "नियमितता और स्व-देखभाल",
    card5Text:
      "प्रगति छोटे कदमों को बार-बार उठाने से आती है। खुद पर धैर्य और दया रखें — आराम और मनन भी वेलनेस का हिस्सा हैं।",
    wellnessNote:
      "यह जानकारी सामान्य वेलनेस शिक्षा है, चिकित्सकीय सलाह नहीं। व्यक्तिगत स्वास्थ्य के लिए योग्य स्वास्थ्य पेशेवर से सलाह लें।",

    contactEyebrow: "संपर्क करें",
    contactTitle: "आइए बातचीत शुरू करें।",
    contactText:
      "कोई सवाल है या और जानना चाहते हैं? नीचे अपनी जानकारी भेजें या सीधे व्हाट्सएप पर मैसेज करें। मैं आमतौर पर गुजराती, हिंदी या अंग्रेज़ी में जवाब देती हूँ।",
    contactWhatsappLabel: "व्हाट्सएप",
    contactInstagramLabel: "इंस्टाग्राम",
    contactInstagramLink: "@health_goals01",
    contactFacebookLabel: "फेसबुक",
    contactFacebookLink: "आपका फेसबुक पेज",
    contactWhatsappBtn: "व्हाट्सएप पर चैट करें",

    formTitle: "पूछताछ भेजें",
    fieldName: "पूरा नाम",
    fieldNamePh: "आपका पूरा नाम",
    fieldErrorName: "कृपया अपना पूरा नाम लिखें।",
    fieldMobile: "मोबाइल नंबर",
    fieldMobileHint: "10 अंकों का भारतीय मोबाइल नंबर",
    fieldErrorMobile: "कृपया मान्य 10 अंकों का मोबाइल नंबर लिखें।",
    fieldLanguage: "पसंदीदा भाषा",
    fieldLanguagePlaceholder: "भाषा चुनें",
    fieldLanguageGu: "गुजराती",
    fieldLanguageHi: "हिंदी",
    fieldLanguageEn: "अंग्रेज़ी",
    fieldErrorLanguage: "कृपया भाषा चुनें।",
    fieldMessage: "अपनी स्वास्थ्य समस्या लिखें",
    fieldMessagePh: "अपनी स्वास्थ्य समस्या संक्षेप में लिखें…",
    privacyNotice:
      "🔒 आपकी पूछताछ फॉलो-अप के लिए सुरक्षित रूप से सहेजी जाती है और आपकी जानकारी के साथ व्हाट्सएप खुलता है ताकि आप मुझे सीधे संदेश भेज सकें।",
    formSubmit: "व्हाट्सएप पर भेजें",
    formSubmitting: "भेज रहे हैं…",
    formSuccess:
      "पूछताछ सहेज ली गई! आपकी जानकारी के साथ व्हाट्सएप खुल रहा है — बस भेजें दबाएँ!",
    formSuccessPopupBlocked:
      "पूछताछ सहेज ली गई! ब्राउज़र ने व्हाट्सएप पॉप-अप रोक दिया — व्हाट्सएप खोलने के लिए नीचे क्लिक करें:",
    formSaveError:
      "अभी आपकी पूछताछ Google Sheets में सहेजी नहीं जा सकी। आपकी जानकारी फॉर्म में मौजूद है — कृपया पुनः प्रयास करें या नीचे क्लिक करके व्हाट्सएप पर भेजें:",
    formFallbackWhatsapp: "व्हाट्सएप खोलें",
    langSelectorLabel: "भाषा चयनकर्ता",
    openMenu: "मेन्यू खोलें",
    closeMenu: "मेन्यू बंद करें",
    aboutPhotoNote: "🪴 [स्वामी का फोटो — यहाँ वृंदा का फोटो जोड़ें]",

    footerTagline: "स्वस्थ जीवन की ओर छोटे कदम।",
    footerNavTitle: "देखें",
    footerSocialTitle: "जुड़ें",
    footerWhatsapp: "व्हाट्सएप",
    footerInstagram: "इंस्टाग्राम",
    footerFacebook: "फेसबुक",
    footerDisclaimer:
      "सूचना: इस वेबसाइट की सामग्री केवल सामान्य वेलनेस शिक्षा के लिए है, चिकित्सकीय सलाह नहीं। अपने स्वास्थ्य के बारे में योग्य स्वास्थ्य पेशेवर से सलाह लें।",
    footerCopy:
      "© 2026 वेलनेस विद वृंदा · स्वतंत्र वेलनेस प्रोफेशनल · सर्वाधिकार सुरक्षित।",
  },
};

/* ------------------------------------------------------------
   3. LANGUAGE SWITCHING
   ------------------------------------------------------------ */
const langButtons = document.querySelectorAll(".lang-btn");

function applyLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang === "gu" ? "gu" : lang === "hi" ? "hi" : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (el.id === "formSubmitBtn" && isSubmitting) {
      el.textContent = dict.formSubmitting;
      return;
    }
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.getAttribute("data-i18n-attr").split(";").forEach((pair) => {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      if (attr && key && dict[key] !== undefined) el.setAttribute(attr, dict[key]);
    });
  });

  langButtons.forEach((btn) =>
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang))
  );

  currentLang = lang;
  navToggle.setAttribute(
    "aria-label",
    siteNav.classList.contains("open") ? dict.closeMenu : dict.openMenu
  );

  try {
    localStorage.setItem("preferred-lang", lang);
  } catch {
    /* storage unavailable — language just won't persist */
  }
}

langButtons.forEach((btn) =>
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang))
);

/*
   Centralized WhatsApp links: every wa.me link in the page is rebuilt from
   WHATSAPP_NUMBER, so the number only needs editing in one place.
*/
document.querySelectorAll('a[href*="wa.me"]').forEach((a) => {
  a.href = `https://wa.me/${WHATSAPP_NUMBER}`;
});

/* ------------------------------------------------------------
   4. HEADER + MOBILE NAVIGATION
   ------------------------------------------------------------ */
const header = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

let currentLang = "en";
let isSubmitting = false;

/* Restore last chosen language */
try {
  const saved = localStorage.getItem("preferred-lang");
  if (saved && translations[saved]) applyLanguage(saved);
} catch {
  /* ignore */
}

navToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  const label =
    translations[currentLang][open ? "closeMenu" : "openMenu"] || (open ? "Close menu" : "Open menu");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", label);
});

siteNav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

/* ------------------------------------------------------------
   5. SCROLL-REVEAL ANIMATIONS
   ------------------------------------------------------------ */
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

/* ------------------------------------------------------------
   6. ENQUIRY FORM → GOOGLE SHEETS + WHATSAPP
   ------------------------------------------------------------ */
const form = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("formSubmitBtn");

function setError(inputId, errorId, show) {
  document.getElementById(inputId).setAttribute("aria-invalid", show ? "true" : "false");
  document.getElementById(errorId).classList.toggle("visible", show);
}

function validateField(inputId, errorId, validate) {
  const value = document.getElementById(inputId).value.trim();
  const ok = validate(value);
  setError(inputId, errorId, !ok);
  return ok;
}

function normalizeMobile(raw) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

function nameOK(v) { return v.length >= 2; }
function mobileOK(v) { return /^[6-9]\d{9}$/.test(normalizeMobile(v)); }
function selectOK(v) { return v !== ""; }

function setSubmittingState(submitting) {
  isSubmitting = submitting;
  const dict = translations[currentLang] || translations.en;
  if (submitBtn) {
    submitBtn.disabled = submitting;
    submitBtn.setAttribute("aria-busy", String(submitting));
    submitBtn.textContent = submitting ? dict.formSubmitting : dict.formSubmit;
  }
}

function showFormStatus(message, { isError = false, whatsappUrl = "" } = {}) {
  formStatus.textContent = "";
  formStatus.classList.toggle("error", isError);
  formStatus.classList.add("visible");

  const textEl = document.createElement("span");
  textEl.textContent = message;
  formStatus.appendChild(textEl);

  if (whatsappUrl) {
    formStatus.appendChild(document.createElement("br"));
    const link = document.createElement("a");
    link.className = "form-status-link";
    link.href = whatsappUrl;
    link.target = "_blank";
    link.rel = "noopener";
    const dict = translations[currentLang] || translations.en;
    link.textContent = dict.formFallbackWhatsapp || "Open WhatsApp";
    formStatus.appendChild(link);
  }
}

function clearFormStatus() {
  formStatus.textContent = "";
  formStatus.classList.remove("visible", "error");
}

function isGoogleScriptConfigured() {
  return (
    typeof GOOGLE_SCRIPT_URL === "string" &&
    GOOGLE_SCRIPT_URL.startsWith("https://") &&
    !GOOGLE_SCRIPT_URL.includes("PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE")
  );
}

async function saveEnquiryToSheet(payload) {
  if (!isGoogleScriptConfigured()) {
    throw new Error("Google Apps Script URL is not configured.");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    // Use text/plain;charset=utf-8 so the browser sends a simple CORS POST
    // without an OPTIONS preflight (Apps Script Web Apps do not handle OPTIONS).
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Apps Script returned HTTP ${response.status}`);
    }

    const result = await response.json();
    if (
      !result ||
      (result.status !== "success" && result.result !== "success" && result.ok !== true)
    ) {
      throw new Error((result && result.message) || "Unexpected Apps Script response.");
    }

    return result;
  } finally {
    clearTimeout(timeoutId);
  }
}

function buildWhatsAppUrl({ fullName, mobileNumber, language, message }) {
  const lines = [
    `Hello ${OWNER_NAME}! I have an enquiry:`,
    "",
    `Full Name: ${fullName}`,
    `Mobile: ${mobileNumber}`,
    `Preferred Language: ${language}`,
  ];
  if (message) lines.push(`Health Problem: ${message}`);
  const text = lines.join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmitting) return;

  const fullName = document.getElementById("fullName").value.trim();
  const rawMobile = document.getElementById("mobile").value.trim();
  const language = document.getElementById("language").value;
  const areaOfInterest = document.getElementById("interest")?.value || "";
  const message = document.getElementById("message").value.trim();

  const checks = [
    validateField("fullName", "fullNameError", nameOK),
    validateField("mobile", "mobileError", mobileOK),
    validateField("language", "languageError", selectOK),
  ];

  if (checks.includes(false)) {
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    clearFormStatus();
    return;
  }

  const normalizedMobile = normalizeMobile(rawMobile);
  const payload = {
    timestamp: new Date().toISOString(),
    customerName: fullName,
    mobileNumber: normalizedMobile,
    preferredLanguage: language,
    areaOfInterest,
    message,
    leadSource: LEAD_SOURCE,
  };

  const whatsappUrl = buildWhatsAppUrl({
    fullName,
    mobileNumber: normalizedMobile,
    language,
    message,
  });

  const dict = translations[currentLang] || translations.en;
  clearFormStatus();
  setSubmittingState(true);

  try {
    await saveEnquiryToSheet(payload);

    form.reset();
    ["fullName", "mobile", "language"].forEach((id) => {
      document.getElementById(id).setAttribute("aria-invalid", "false");
    });

    const waWindow = window.open(whatsappUrl, "_blank", "noopener");
    if (waWindow) {
      showFormStatus(dict.formSuccess);
    } else {
      showFormStatus(dict.formSuccessPopupBlocked, { whatsappUrl });
    }
  } catch (error) {
    console.error("Enquiry save failed:", error);
    showFormStatus(dict.formSaveError, { isError: true, whatsappUrl });
  } finally {
    setSubmittingState(false);
  }
});

/* Live re-validation once a field was marked invalid */
["fullName", "mobile"].forEach((id) => {
  document.getElementById(id).addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") {
      const errorId = `${id}Error`;
      const validate = { fullName: nameOK, mobile: mobileOK }[id];
      setError(id, errorId, !validate(e.target.value.trim()));
    }
  });
});

["language"].forEach((id) => {
  document.getElementById(id).addEventListener("change", () => {
    if (document.getElementById(id).getAttribute("aria-invalid") === "true") {
      setError(id, `${id}Error`, !selectOK(document.getElementById(id).value));
    }
  });
});
