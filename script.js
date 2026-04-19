const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const delay = Math.min(index * 70, 260);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealItems.forEach((item) => observer.observe(item));

const i18n = {
  en: {
    'connectivity.online': 'Online',
    'connectivity.offline': 'Offline mode',
    'nav.lang': 'Language',
    'nav.cta': 'See Solutions',
    'hero.eyebrow': 'TRUST-based digital safety for rural India',
    'hero.title': 'A voice-enabled safety system for UPI fraud, fake screenshots, and phishing calls',
    'hero.text':
      'TRUST means real-time transaction verification, local-language alerts, simple voice guidance, offline support, and verified complaint help for shopkeepers, farmers, and small vendors.',
    'hero.problemBtn': 'Understand The Problem',
    'hero.trainingBtn': 'Train Shopkeepers',
    'problem.title': 'What Is Happening',
    'problem.card1.title': 'Fake UPI Payment Screenshots',
    'problem.card1.text':
      'Fraudsters show edited screenshots that look successful. Shopkeepers may hand over goods before actual payment is received.',
    'problem.card2.title': 'QR Code Scam',
    'problem.card2.text':
      'Scammers ask victims to scan a QR code to receive money. In most cases, scanning authorizes a payment from the victim account.',
    'problem.card3.title': 'Fake Bank Official Calls',
    'problem.card3.text':
      'Callers pretend to be bank staff and ask for OTP, UPI PIN, or remote access, then steal funds.',
    'serious.title': 'Why This Is Serious',
    'serious.card1.title': 'Trust Without Security Knowledge',
    'serious.card1.text':
      'Many people trust digital payments but are not trained to identify warning signs, especially first-time users.',
    'serious.card2.title': 'Instant Daily Income Loss',
    'serious.card2.text': 'Small businesses run on thin margins. A single scam can wipe out a full day or week of earnings.',
    'impact.title': 'Real Impact',
    'impact.item1': 'Loss of hard-earned savings',
    'impact.item2': 'Fear and mistrust of digital systems',
    'impact.item3': 'Slower growth of digital payments in India',
    'solutions.title': 'Solutions That Can Solve This',
    'solutions.card1.title': '1) AI Fraud Detection App',
    'solutions.card1.text':
      'Detect suspicious calls and SMS in real time. Flag risky messages, unknown links, and scam patterns before users act.',
    'solutions.card1.li1': 'Call labeling: suspicious / verified',
    'solutions.card1.li2': 'SMS scam filtering with local context',
    'solutions.card1.li3': 'Emergency block and report button',
    'solutions.card2.title': '2) Local-Language Awareness System',
    'solutions.card2.text':
      'Deliver security tips in Hindi and regional languages through short videos, voice prompts, and posters.',
    'solutions.card2.li1': 'Village-level language customization',
    'solutions.card2.li2': 'Easy visual examples of real scams',
    'solutions.card2.li3': 'Weekly fraud alert bulletins',
    'solutions.card3.title': '3) Voice-Based Transaction Verification Alerts',
    'solutions.card3.text':
      'Use clear voice alerts for incoming and outgoing transactions so users can verify payment status quickly.',
    'solutions.card3.li1': 'Payment received voice confirmation',
    'solutions.card3.li2': 'No payment found warning prompt',
    'solutions.card3.li3': 'Works for low-literacy users',
    'solutions.card4.title': '4) Shopkeeper Security Training',
    'solutions.card4.text':
      'Teach simple, repeatable rules so every store owner can identify and stop common scams quickly.',
    'solutions.card4.li1': 'Never trust screenshots alone',
    'solutions.card4.li2': 'Never share OTP, UPI PIN, or remote access',
    'solutions.card4.li3': 'Always verify payment in app or SMS',
    'rules.title': 'Simple Security Rules For Every Shop',
    'rules.li1': 'Open your own payment app and verify status before handing goods.',
    'rules.li2': 'If customer is paying you, customer scans your QR. Do not scan unknown QR to receive money.',
    'rules.li3': 'Never share OTP, PIN, card details, or app screen access.',
    'rules.li4': 'Block and report unknown pressure calls immediately.',
    'rules.cta': 'Revisit Key Threats',
    'trust.title': 'How the TRUST System Works',
    'trust.text': 'The system is designed to be simple enough for non-technical users and useful even when the network is weak.',
    'trust.p1.title': 'T - Transaction Verification',
    'trust.p1.text': 'Checks whether a payment is actually received in the app before goods are handed over.',
    'trust.p2.title': 'R - Real-Time Fraud Detection',
    'trust.p2.text': 'Detects risky SMS, suspicious links, fake KYC alerts, QR traps, and fraud caller patterns instantly.',
    'trust.p3.title': 'U - Usable Voice Alerts',
    'trust.p3.text': 'Speaks alerts in local languages so users with low literacy can understand what to do next.',
    'trust.p4.title': 'S - Secure Offline Mode',
    'trust.p4.text': 'Caches guidance, posters, and safety steps locally so the app still works in poor network areas.',
    'trust.p5.title': 'T - Trusted Complaint Support',
    'trust.p5.text': 'Builds complaint drafts, guides users to 1930, and helps save evidence for bank and cybercrime follow-up.',
    'resources.title': 'Poster Download and Printable Handout',
    'resources.text': 'Use these ready-to-share materials for village meetings, market lanes, and shop counters.',
    'resources.posterEn': 'Download English Poster',
    'resources.posterHi': 'Download Hindi Poster',
    'resources.printBtn': 'Print Training Handout',
    'handout.title': 'Shopkeeper Safety Handout',
    'handout.subtitle': 'Read aloud every morning before opening the shop:',
    'handout.li1': 'No OTP or PIN will be shared, even with bank callers.',
    'handout.li2': 'UPI screenshot is not proof. App or SMS confirmation is proof.',
    'handout.li3': 'If someone says scan to receive money, stop and verify first.',
    'handout.li4': 'Suspicious calls and SMS are reported immediately.',
    'quiz.title': 'Fraud Safety Quiz',
    'quiz.intro': 'Practice real-world situations in a chatbot-style quiz and train yourself in under 2 minutes.',
    'quiz.restart': 'Restart Quiz',
    'quiz.welcome': 'Hello. Let us test your scam awareness with 3 quick questions.',
    'quiz.correct': 'Correct. That is a safe response.',
    'quiz.wrong': 'Unsafe choice. Follow the security rule and avoid action under pressure.',
    'quiz.result': 'Quiz complete. Your score is {score}/{total}.',
    'footer.text': 'SafePay Gram Awareness Initiative | Protecting Villages, Shopkeepers, and Digital Trust',
  },
  hi: {
    'nav.lang': 'भाषा',
    'nav.cta': 'समाधान देखें',
    'toolkit.voiceInputBtn': '🎤 बोलकर विवरण दें',
    'toolkit.voiceListening': 'सुन रहा हूँ... बोलिए',
    'toolkit.voiceProcessing': 'आवाज़ प्रोसेस कर रहे हैं...',
    'toolkit.voiceSuccess': 'आपकी आवाज़ मैसेज फील्ड में जोड़ी गई।',
    'toolkit.voiceError': 'आपकी आवाज़ सुनाई नहीं दी। फिर से कोशिश करें या टाइप करें।',
    'toolkit.voiceUnsupported': 'यह ब्राउज़र आवाज़ इनपुट सपोर्ट नहीं करता।',
    'toolkit.voiceNoPermission': 'माइक्रोफोन एक्सेस नहीं है। ब्राउज़र सेटिंग में चालू करें।',
    'toolkit.voiceReadingSummary': 'फ्रॉड जोखिम सारांश जोर से पढ़ रहे हैं...',
      'toolkit.voiceReadingDone': 'आवाज़ सारांश पूरा। विवरण के लिए ऊपर देखें।',
    'hero.eyebrow': 'डिजिटल इंडिया, सुरक्षित इंडिया',
    'hero.title': 'गांव और छोटे व्यवसायों में बढ़ रहा है साइलेंट डिजिटल फ्रॉड',
    'hero.text':
      'फेक UPI स्क्रीनशॉट, QR स्कैम और धोखाधड़ी वाली कॉल्स दुकानदारों की रोज की कमाई छीन रही हैं। यह प्लेटफॉर्म जोखिम और बचाव के आसान, व्यावहारिक तरीके बताता है।',
    'hero.problemBtn': 'समस्या समझें',
    'hero.trainingBtn': 'दुकानदार प्रशिक्षण',
    'problem.title': 'क्या हो रहा है',
    'problem.card1.title': 'फेक UPI पेमेंट स्क्रीनशॉट',
    'problem.card1.text': 'ठग एडिटेड स्क्रीनशॉट दिखाते हैं और असली भुगतान आए बिना सामान ले जाते हैं।',
    'problem.card2.title': 'QR कोड स्कैम',
    'problem.card2.text': 'ठग कहते हैं कि पैसे पाने के लिए QR स्कैन करें, जबकि स्कैन करने से अक्सर आपके खाते से भुगतान चला जाता है।',
    'problem.card3.title': 'फर्जी बैंक अधिकारी कॉल',
    'problem.card3.text': 'कॉलर बैंक कर्मचारी बनकर OTP, UPI PIN या फोन एक्सेस मांगते हैं और पैसा निकाल लेते हैं।',
    'serious.title': 'यह गंभीर क्यों है',
    'serious.card1.title': 'भरोसा है, सुरक्षा ज्ञान कम है',
    'serious.card1.text': 'कई लोग डिजिटल भुगतान पर भरोसा करते हैं, लेकिन फ्रॉड के संकेत पहचानने का प्रशिक्षण नहीं होता।',
    'serious.card2.title': 'रोज की आय पर सीधा असर',
    'serious.card2.text': 'छोटे व्यापार कम मार्जिन पर चलते हैं। एक फ्रॉड से कई दिन की कमाई खत्म हो सकती है।',
    'impact.title': 'वास्तविक प्रभाव',
    'impact.item1': 'जमा पूंजी का नुकसान',
    'impact.item2': 'डिजिटल सिस्टम पर डर और अविश्वास',
    'impact.item3': 'डिजिटल पेमेंट की रफ्तार धीमी होना',
    'solutions.title': 'समस्या रोकने के प्रभावी समाधान',
    'solutions.card1.title': '1) AI फ्रॉड डिटेक्शन ऐप',
    'solutions.card1.text': 'संदिग्ध कॉल और SMS की रियल-टाइम पहचान करें और जोखिम वाले मैसेज पहले ही रोकें।',
    'solutions.card1.li1': 'कॉल लेबलिंग: संदिग्ध / सत्यापित',
    'solutions.card1.li2': 'लोकल संदर्भ के साथ SMS स्कैम फिल्टर',
    'solutions.card1.li3': 'इमरजेंसी ब्लॉक और रिपोर्ट बटन',
    'solutions.card2.title': '2) स्थानीय भाषा जागरूकता प्रणाली',
    'solutions.card2.text': 'हिंदी और क्षेत्रीय भाषाओं में छोटे वीडियो, ऑडियो संदेश और पोस्टर से सुरक्षा जानकारी दें।',
    'solutions.card2.li1': 'गांव-स्तर पर भाषा अनुकूलन',
    'solutions.card2.li2': 'वास्तविक स्कैम के सरल उदाहरण',
    'solutions.card2.li3': 'साप्ताहिक फ्रॉड अलर्ट संदेश',
    'solutions.card3.title': '3) वॉइस-आधारित ट्रांजैक्शन वेरिफिकेशन',
    'solutions.card3.text': 'भुगतान की स्थिति तुरंत समझने के लिए स्पष्ट वॉइस अलर्ट का उपयोग करें।',
    'solutions.card3.li1': 'पेमेंट रिसीव्ड वॉइस कन्फर्मेशन',
    'solutions.card3.li2': 'नो पेमेंट फाउंड चेतावनी',
    'solutions.card3.li3': 'कम साक्षरता वाले उपयोगकर्ताओं के लिए उपयोगी',
    'solutions.card4.title': '4) दुकानदार सुरक्षा प्रशिक्षण',
    'solutions.card4.text': 'आसान और दोहराने योग्य नियम सिखाएं ताकि हर दुकानदार जल्दी स्कैम पहचान सके।',
    'solutions.card4.li1': 'सिर्फ स्क्रीनशॉट पर भरोसा न करें',
    'solutions.card4.li2': 'OTP, UPI PIN या रिमोट एक्सेस कभी साझा न करें',
    'solutions.card4.li3': 'पेमेंट हमेशा ऐप या SMS में जांचें',
    'rules.title': 'हर दुकान के लिए सरल सुरक्षा नियम',
    'rules.li1': 'सामान देने से पहले अपने ऐप में भुगतान स्थिति जांचें।',
    'rules.li2': 'यदि ग्राहक भुगतान कर रहा है, ग्राहक आपका QR स्कैन करेगा। पैसे लेने के लिए अज्ञात QR खुद स्कैन न करें।',
    'rules.li3': 'OTP, PIN, कार्ड जानकारी या स्क्रीन एक्सेस कभी साझा न करें।',
    'rules.li4': 'दबाव बनाने वाली संदिग्ध कॉल तुरंत ब्लॉक और रिपोर्ट करें।',
    'rules.cta': 'मुख्य खतरे फिर देखें',
    'resources.title': 'पोस्टर डाउनलोड और प्रिंट करने योग्य हैंडआउट',
    'resources.text': 'इन तैयार सामग्री का उपयोग गांव बैठकों, बाजार गलियों और दुकानों में करें।',
    'resources.posterEn': 'अंग्रेजी पोस्टर डाउनलोड',
    'resources.posterHi': 'हिंदी पोस्टर डाउनलोड',
    'resources.printBtn': 'प्रशिक्षण हैंडआउट प्रिंट करें',
    'handout.title': 'दुकानदार सुरक्षा हैंडआउट',
    'handout.subtitle': 'दुकान खोलने से पहले रोज जोर से पढ़ें:',
    'handout.li1': 'बैंक कॉलर को भी OTP या PIN नहीं देना है।',
    'handout.li2': 'UPI स्क्रीनशॉट प्रमाण नहीं है, ऐप या SMS पुष्टि ही प्रमाण है।',
    'handout.li3': 'कोई कहे स्कैन करके पैसे लो, तो पहले रोकें और जांचें।',
    'handout.li4': 'संदिग्ध कॉल और SMS तुरंत रिपोर्ट करें।',
    'quiz.title': 'फ्रॉड सुरक्षा क्विज',
    'quiz.intro': '2 मिनट की चैटबॉट क्विज से वास्तविक स्थितियों का अभ्यास करें।',
    'quiz.restart': 'क्विज फिर शुरू करें',
    'quiz.welcome': 'नमस्ते। 3 छोटे सवालों से आपकी फ्रॉड जागरूकता जांचते हैं।',
    'quiz.correct': 'सही। यह सुरक्षित प्रतिक्रिया है।',
    'quiz.wrong': 'यह असुरक्षित विकल्प है। दबाव में आकर कार्रवाई न करें।',
    'quiz.result': 'क्विज पूरी हुई। आपका स्कोर {score}/{total} है।',
    'footer.text': 'सेफपे ग्राम जागरूकता पहल | गांव, दुकानदार और डिजिटल विश्वास की सुरक्षा',
  },
  mr: {
    'nav.lang': 'भाषा',
    'nav.cta': 'उपाय पहा',
    'toolkit.voiceInputBtn': '🎤 बोलून विवरण द्या',
    'toolkit.voiceListening': 'ऐकत आहे... बोला',
    'toolkit.voiceProcessing': 'व्हॉइस प्रोसेस करत आहे...',
    'toolkit.voiceSuccess': 'तुमचा व्हॉइस मेसेज फील्डमध्ये जोडला गेला।',
    'toolkit.voiceError': 'तुमचा व्हॉइस ऐकू शकलो नाही। पुन्हा प्रयत्न करा किंवा टाइप करा।',
    'toolkit.voiceUnsupported': 'हा ब्राउজर व्हॉइस इनपुट सपोर्ट करत नाही।',
    'toolkit.voiceNoPermission': 'माइक्रोफोन एक्सेस नाही. ब्राउजर सेटिंगमध्ये चालू करा.',
    'toolkit.voiceReadingSummary': 'फसवणूक जोखीम सारांश जोर से वाचत आहे...',
      'toolkit.voiceReadingDone': 'व्हॉइस सारांश पूर्ण. विवरणांसाठी वरील पहा.',
    'hero.eyebrow': 'डिजिटल इंडिया, सुरक्षित इंडिया',
    'hero.title': 'गाव आणि छोट्या व्यवसायांमध्ये वाढतोय सायलेंट डिजिटल फसवणूक धोका',
    'hero.text':
      'फेक UPI स्क्रीनशॉट, QR स्कॅम आणि बनावट कॉल्समुळे दुकानदारांची रोजची कमाई धोक्यात येते. हा प्लॅटफॉर्म धोका आणि बचावाचे सोपे, व्यावहारिक उपाय सांगतो.',
    'hero.problemBtn': 'समस्या समजा',
    'hero.trainingBtn': 'दुकानदार प्रशिक्षण',
    'problem.title': 'नेमके काय घडत आहे',
    'problem.card1.title': 'फेक UPI पेमेंट स्क्रीनशॉट',
    'problem.card1.text': 'ठग एडिट केलेले स्क्रीनशॉट दाखवतात आणि खरे पैसे न येताच माल घेऊन जातात.',
    'problem.card2.title': 'QR कोड स्कॅम',
    'problem.card2.text': 'पैसे मिळवण्यासाठी QR स्कॅन करा असे सांगितले जाते, पण स्कॅन केल्यावर उलट तुमच्याच खात्यातून पैसे जातात.',
    'problem.card3.title': 'बनावट बँक अधिकाऱ्यांचे कॉल',
    'problem.card3.text': 'ठग बँक कर्मचारी असल्याचे सांगून OTP, UPI PIN किंवा फोन एक्सेस मागतात आणि पैसे काढतात.',
    'serious.title': 'हे गंभीर का आहे',
    'serious.card1.title': 'विश्वास आहे, सुरक्षा प्रशिक्षण कमी आहे',
    'serious.card1.text': 'लोक डिजिटल पेमेंटवर विश्वास ठेवतात, पण फसवणुकीची लक्षणे ओळखण्याचे प्रशिक्षण नसते.',
    'serious.card2.title': 'दैनंदिन उत्पन्नावर थेट परिणाम',
    'serious.card2.text': 'छोटे व्यवसाय कमी नफ्यावर चालतात. एक फसवणूक अनेक दिवसांची कमाई घेऊन जाऊ शकते.',
    'impact.title': 'खरा परिणाम',
    'impact.item1': 'कष्टाची बचत गमावली जाते',
    'impact.item2': 'डिजिटल व्यवहारांबद्दल भीती आणि अविश्वास वाढतो',
    'impact.item3': 'डिजिटल पेमेंटचा प्रसार मंदावतो',
    'solutions.title': 'ही समस्या सोडवण्यासाठी प्रभावी उपाय',
    'solutions.card1.title': '1) AI फसवणूक शोध अॅप',
    'solutions.card1.text': 'संशयास्पद कॉल आणि SMS लगेच ओळखा, धोकादायक संदेश आधीच थांबवा.',
    'solutions.card1.li1': 'कॉल लेबलिंग: संशयित / सत्यापित',
    'solutions.card1.li2': 'स्थानिक संदर्भासह SMS स्कॅम फिल्टर',
    'solutions.card1.li3': 'इमर्जन्सी ब्लॉक आणि रिपोर्ट बटण',
    'solutions.card2.title': '2) स्थानिक भाषेतील जागरूकता प्रणाली',
    'solutions.card2.text': 'हिंदी आणि प्रादेशिक भाषांमध्ये छोटे व्हिडिओ, ऑडिओ संदेश आणि पोस्टरद्वारे माहिती द्या.',
    'solutions.card2.li1': 'गावनिहाय भाषा सानुकूलन',
    'solutions.card2.li2': 'खऱ्या फसवणुकीची सोपी उदाहरणे',
    'solutions.card2.li3': 'साप्ताहिक फसवणूक सूचना',
    'solutions.card3.title': '3) व्हॉइस-आधारित व्यवहार पडताळणी',
    'solutions.card3.text': 'भरणा आला की नाही हे पटकन समजण्यासाठी स्पष्ट व्हॉइस अलर्ट वापरा.',
    'solutions.card3.li1': 'पेमेंट मिळाल्याची व्हॉइस पुष्टी',
    'solutions.card3.li2': 'पेमेंट न सापडल्याची चेतावणी',
    'solutions.card3.li3': 'कमी साक्षर वापरकर्त्यांसाठी उपयुक्त',
    'solutions.card4.title': '4) दुकानदार सुरक्षा प्रशिक्षण',
    'solutions.card4.text': 'सोपे आणि वारंवार वापरता येणारे नियम शिकवा, जेणेकरून फसवणूक पटकन ओळखता येईल.',
    'solutions.card4.li1': 'फक्त स्क्रीनशॉटवर कधीही विश्वास ठेवू नका',
    'solutions.card4.li2': 'OTP, UPI PIN किंवा रिमोट एक्सेस कधीही शेअर करू नका',
    'solutions.card4.li3': 'पेमेंट नेहमी अॅप किंवा SMS मध्ये पडताळा',
    'rules.title': 'प्रत्येक दुकानासाठी सोपे सुरक्षा नियम',
    'rules.li1': 'माल देण्यापूर्वी आपल्या अॅपमध्ये पेमेंट स्थिती तपासा.',
    'rules.li2': 'ग्राहक पैसे देत असेल तर ग्राहक तुमचा QR स्कॅन करतो. पैसे घेण्यासाठी अनोळखी QR स्वतः स्कॅन करू नका.',
    'rules.li3': 'OTP, PIN, कार्ड माहिती किंवा स्क्रीन एक्सेस कधीही शेअर करू नका.',
    'rules.li4': 'दबाव टाकणारे संशयास्पद कॉल लगेच ब्लॉक आणि रिपोर्ट करा.',
    'rules.cta': 'मुख्य धोके पुन्हा पहा',
    'resources.title': 'पोस्टर डाउनलोड आणि प्रिंट करण्यायोग्य हँडआउट',
    'resources.text': 'गाव सभा, बाजार परिसर आणि दुकानदार प्रशिक्षणासाठी हे साहित्य वापरा.',
    'resources.posterEn': 'इंग्रजी पोस्टर डाउनलोड',
    'resources.posterHi': 'हिंदी पोस्टर डाउनलोड',
    'resources.printBtn': 'प्रशिक्षण हँडआउट प्रिंट करा',
    'handout.title': 'दुकानदार सुरक्षा हँडआउट',
    'handout.subtitle': 'दुकान उघडण्यापूर्वी दररोज मोठ्याने वाचा:',
    'handout.li1': 'बँक कॉलरला सुद्धा OTP किंवा PIN देऊ नका.',
    'handout.li2': 'UPI स्क्रीनशॉट पुरावा नाही. अॅप किंवा SMS पुष्टीच पुरावा आहे.',
    'handout.li3': 'कोणी म्हणाले स्कॅन करून पैसे घ्या, तर आधी थांबा आणि पडताळा.',
    'handout.li4': 'संशयास्पद कॉल आणि SMS त्वरित रिपोर्ट करा.',
    'quiz.title': 'फसवणूक सुरक्षा क्विझ',
    'quiz.intro': '2 मिनिटांच्या चॅटबॉट क्विझमधून प्रत्यक्ष परिस्थितीची तयारी करा.',
    'quiz.restart': 'क्विझ पुन्हा सुरू करा',
    'quiz.welcome': 'नमस्कार. 3 छोट्या प्रश्नांतून तुमची फसवणूक जागरूकता तपासूया.',
    'quiz.correct': 'बरोबर. ही सुरक्षित प्रतिक्रिया आहे.',
    'quiz.wrong': 'हा असुरक्षित पर्याय आहे. दबावाखाली कृती करू नका.',
    'quiz.result': 'क्विझ पूर्ण झाली. तुमचा गुण {score}/{total} आहे.',
    'footer.text': 'सेफपे ग्राम जनजागृती उपक्रम | गाव, दुकानदार आणि डिजिटल विश्वासाची सुरक्षा',
  },
};

const extraI18n = {
  en: {
    'resources.posterKn': 'Download Kannada Poster',
    'toolkit.title': 'Public Fraud Check Tool',
    'toolkit.intro': 'Paste suspicious SMS or call message text and get an instant risk check with practical next steps.',
    'toolkit.scanTitle': 'Scam Message Scanner',
    'toolkit.inputLabel': 'Paste SMS/WhatsApp text or caller message',
    'toolkit.inputPlaceholder': 'Example: Your KYC expired. Click this link and share OTP to avoid account block.',
    'toolkit.scanBtn': 'Analyze Risk',
    'toolkit.reportTitle': 'Quick Complaint Draft',
    'toolkit.reportText': 'Generate a structured complaint summary that can be shared with cyber helpline and local police.',
    'toolkit.typeLabel': 'Fraud type',
    'toolkit.notesLabel': 'What happened',
    'toolkit.notesPlaceholder': 'Time, amount, phone number, UPI ID, and any screenshot details',
    'toolkit.buildBtn': 'Generate Complaint Text',
    'toolkit.copyBtn': 'Copy Text',
    'toolkit.emptyInput': 'Please paste a message before analyzing.',
    'toolkit.resultLow': 'Low to medium risk. Still verify using your official app and bank channels only.',
    'toolkit.resultHigh': 'High fraud risk detected. Do not click links, do not share OTP/PIN, and report immediately.',
    'toolkit.signals': 'Detected warning signals:',
    'toolkit.none': 'No major keyword signal found. Stay alert and verify through official channels.',
    'toolkit.reportHeader': 'Cyber Fraud Complaint Draft',
    'toolkit.copySuccess': 'Complaint text copied.',
    'toolkit.copyFail': 'Copy failed. Please copy manually.',
    'emergency.title': 'India Emergency Actions (If Fraud Happens)',
    'emergency.nowTitle': 'Do This Immediately',
    'emergency.step1': 'Call Cyber Crime Helpline 1930 as fast as possible.',
    'emergency.step2': 'Report at cybercrime portal and save complaint ID.',
    'emergency.step3': 'Ask your bank to freeze suspicious beneficiary transaction.',
    'emergency.portalBtn': 'Open cybercrime.gov.in',
    'emergency.checklistTitle': 'Public Safety Checklist',
    'emergency.checklistText': 'Mark these as done and keep this page open during incident response.',
    'emergency.item1': 'Bank informed',
    'emergency.item2': '1930 called',
    'emergency.item3': 'Portal complaint submitted',
    'emergency.item4': 'Evidence saved (screenshots/call logs)',
    'emergency.oneTapTitle': 'One-Tap Emergency Mode',
    'emergency.oneTapText': 'Runs SMS alert + complaint draft + helpline call trigger in one guided flow.',
    'emergency.oneTapBtn': 'Run One-Tap Emergency',
    'emergency.oneTapIdle': 'Press the button to start emergency sequence.',
    'emergency.oneTapRunning': 'Running emergency sequence...',
    'emergency.oneTapNeedText': 'Add suspicious message text in scanner or incident notes before running one-tap mode.',
    'emergency.oneTapStepComplaint': 'Complaint draft generated.',
    'emergency.oneTapStepSmsSent': 'SMS alert sent in {mode} mode with {risk} risk band.',
    'emergency.oneTapStepSmsSkip': 'SMS step skipped: add a valid 10-digit mobile number to use SMS fallback.',
    'emergency.oneTapStepSmsFail': 'SMS step failed; continue with helpline and portal reporting immediately.',
    'emergency.oneTapStepCall': 'Helpline call trigger launched for 1930.',
    'emergency.oneTapComplete': 'Emergency sequence completed. Continue bank freeze and portal complaint.',
    'offline.title': 'Works in Low Connectivity',
    'offline.card1.title': 'Cached Guidance',
    'offline.card1.text': 'Key instructions and posters stay available on the device after the first visit.',
    'offline.card2.title': 'Voice-First Help',
    'offline.card2.text': 'Users can play spoken safety alerts without needing to read long text.',
    'offline.card3.title': 'Delayed Sync',
    'offline.card3.text': 'If the network returns later, reports and analytics can sync to the backend.',
    'report.type.upi': 'UPI Screenshot Fraud',
    'report.type.qr': 'QR Scam',
    'report.type.bank': 'Fake Bank Call',
    'report.type.other': 'Other',
    'toolkit.stateLabel': 'State',
    'toolkit.districtLabel': 'District',
    'toolkit.statePlaceholder': 'Karnataka',
    'toolkit.districtPlaceholder': 'Bengaluru Urban',
    'toolkit.voiceBtn': 'Play Voice Alert',
    'toolkit.smsLabel': 'Mobile number for SMS fallback alert',
    'toolkit.smsPlaceholder': '10-digit number',
    'toolkit.smsBtn': 'Send SMS Alert',
    'toolkit.smsNeedPhone': 'Please enter a valid 10-digit mobile number.',
    'toolkit.smsNeedText': 'Please analyze or paste suspicious text before sending SMS alert.',
    'toolkit.smsSending': 'Sending SMS alert...',
    'toolkit.smsSentMock': 'SMS fallback prepared in local mode. Risk level: {risk}. Connect SMS provider for live delivery.',
    'toolkit.smsSentLive': 'SMS alert sent. Risk level: {risk}. Ask user to call 1930 if fraud is active.',
    'toolkit.smsFailed': 'SMS alert failed. Please retry or call 1930 immediately.',
    'toolkit.apiDown': 'Live API unavailable. Showing local quick analysis fallback.',
    'toolkit.voiceInputBtn': '🎤 Speak Fraud Details',
    'toolkit.voiceListening': 'Listening... speak now',
    'toolkit.voiceProcessing': 'Processing voice...',
    'toolkit.voiceSuccess': 'Voice input added to message field.',
    'toolkit.voiceError': 'Could not hear you. Try again or type manually.',
    'toolkit.voiceUnsupported': 'Voice input not supported on this browser.',
    'toolkit.voiceNoPermission': 'Microphone access denied. Enable in browser settings.',
    'toolkit.voiceReadingSummary': 'Reading fraud risk summary aloud...',
      'toolkit.voiceReadingDone': 'Voice summary complete. Review above for details.',
    'analytics.title': 'Live Fraud Trend Dashboard',
    'analytics.text': 'This dashboard summarizes reported risk checks to identify high-risk patterns by location.',
    'analytics.refreshBtn': 'Refresh Analytics',
    'analytics.loading': 'Loading analytics...',
    'analytics.error': 'Could not load analytics. Please start the backend server and retry.',
    'studio.title': 'Rapid Action Studio',
    'studio.intro': 'A new simulation workspace for shopkeepers and vendors: mix warning signals, estimate danger level, and get instant action steps.',
    'studio.controlsTitle': 'Signal Mixer',
    'studio.controlsText': 'Select every warning sign present in the current incident.',
    'studio.signal.screenshot': 'Fake screenshot shown',
    'studio.signal.otp': 'OTP/PIN requested',
    'studio.signal.qr': 'Asked to scan QR to receive money',
    'studio.signal.link': 'Suspicious link shared',
    'studio.signal.call': 'Caller claiming bank official',
    'studio.signal.remote': 'Remote access app requested',
    'studio.runBtn': 'Generate Action Plan',
    'studio.resetBtn': 'Reset',
    'studio.outputTitle': 'Live Response Plan',
    'studio.riskIdle': 'Waiting for signal input',
    'studio.riskLow': 'Low risk simulation',
    'studio.riskMedium': 'Medium risk simulation',
    'studio.riskHigh': 'High risk simulation',
    'studio.idleText': 'Select signals and press Generate Action Plan.',
    'studio.offlineNote': 'This planner runs on-device and still works in offline mode for low-network villages.',
  },
  hi: {
    'resources.posterKn': 'कन्नड़ पोस्टर डाउनलोड',
    'toolkit.title': 'पब्लिक फ्रॉड चेक टूल',
    'toolkit.intro': 'संदिग्ध SMS या कॉल संदेश पेस्ट करें और तुरंत जोखिम जांच व अगले कदम पाएं।',
    'toolkit.scanTitle': 'स्कैम मैसेज स्कैनर',
    'toolkit.inputLabel': 'SMS/WhatsApp या कॉल संदेश पेस्ट करें',
    'toolkit.inputPlaceholder': 'उदाहरण: आपका KYC समाप्त हो गया है, लिंक खोलें और OTP साझा करें।',
    'toolkit.scanBtn': 'जोखिम जांचें',
    'toolkit.reportTitle': 'त्वरित शिकायत ड्राफ्ट',
    'toolkit.reportText': 'साइबर हेल्पलाइन और पुलिस के लिए संरचित शिकायत टेक्स्ट तैयार करें।',
    'toolkit.typeLabel': 'फ्रॉड प्रकार',
    'toolkit.notesLabel': 'क्या हुआ',
    'toolkit.notesPlaceholder': 'समय, राशि, फोन नंबर, UPI ID और स्क्रीनशॉट जानकारी लिखें',
    'toolkit.buildBtn': 'शिकायत टेक्स्ट बनाएं',
    'toolkit.copyBtn': 'टेक्स्ट कॉपी करें',
    'toolkit.emptyInput': 'कृपया पहले संदेश पेस्ट करें।',
    'toolkit.resultLow': 'कम से मध्यम जोखिम। फिर भी केवल आधिकारिक ऐप/बैंक से सत्यापन करें।',
    'toolkit.resultHigh': 'उच्च फ्रॉड जोखिम मिला। लिंक न खोलें, OTP/PIN साझा न करें, तुरंत रिपोर्ट करें।',
    'toolkit.signals': 'मिले चेतावनी संकेत:',
    'toolkit.none': 'कोई बड़ा कीवर्ड संकेत नहीं मिला। फिर भी सतर्क रहें।',
    'toolkit.reportHeader': 'साइबर फ्रॉड शिकायत ड्राफ्ट',
    'toolkit.copySuccess': 'शिकायत टेक्स्ट कॉपी हो गया।',
    'toolkit.copyFail': 'कॉपी नहीं हो सका। कृपया मैन्युअली कॉपी करें।',
    'emergency.title': 'भारत आपातकालीन कार्रवाई (फ्रॉड होने पर)',
    'emergency.nowTitle': 'तुरंत यह करें',
    'emergency.step1': 'जितनी जल्दी हो सके साइबर हेल्पलाइन 1930 पर कॉल करें।',
    'emergency.step2': 'cybercrime पोर्टल पर शिकायत करें और शिकायत ID सुरक्षित रखें।',
    'emergency.step3': 'बैंक से संदिग्ध लाभार्थी ट्रांजैक्शन फ्रीज करने को कहें।',
    'emergency.portalBtn': 'cybercrime.gov.in खोलें',
    'emergency.checklistTitle': 'पब्लिक सेफ्टी चेकलिस्ट',
    'emergency.checklistText': 'इन्हें पूरा होते ही टिक करें और घटना के समय यह पेज खुला रखें।',
    'emergency.item1': 'बैंक को सूचित किया',
    'emergency.item2': '1930 पर कॉल किया',
    'emergency.item3': 'पोर्टल शिकायत दर्ज की',
    'emergency.item4': 'साक्ष्य सुरक्षित किए (स्क्रीनशॉट/कॉल लॉग)',
    'report.type.upi': 'UPI स्क्रीनशॉट फ्रॉड',
    'report.type.qr': 'QR स्कैम',
    'report.type.bank': 'फर्जी बैंक कॉल',
    'report.type.other': 'अन्य',
    'toolkit.stateLabel': 'राज्य',
    'toolkit.districtLabel': 'जिला',
    'toolkit.statePlaceholder': 'कर्नाटक',
    'toolkit.districtPlaceholder': 'बेंगलुरु अर्बन',
    'toolkit.voiceBtn': 'वॉइस अलर्ट सुनें',
    'toolkit.smsLabel': 'SMS फॉलबैक अलर्ट के लिए मोबाइल नंबर',
    'toolkit.smsPlaceholder': '10 अंकों का नंबर',
    'toolkit.smsBtn': 'SMS अलर्ट भेजें',
    'toolkit.smsNeedPhone': 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
    'toolkit.smsNeedText': 'SMS भेजने से पहले संदिग्ध टेक्स्ट पेस्ट/स्कैन करें।',
    'toolkit.smsSending': 'SMS अलर्ट भेजा जा रहा है...',
    'toolkit.smsSentMock': 'लोकल मोड में SMS फॉलबैक तैयार है। जोखिम स्तर: {risk}. लाइव डिलीवरी के लिए SMS provider जोड़ें।',
    'toolkit.smsSentLive': 'SMS अलर्ट भेज दिया गया। जोखिम स्तर: {risk}. सक्रिय फ्रॉड पर तुरंत 1930 कॉल करें।',
    'toolkit.smsFailed': 'SMS अलर्ट विफल। दोबारा प्रयास करें या तुरंत 1930 कॉल करें।',
    'analytics.title': 'लाइव फ्रॉड ट्रेंड डैशबोर्ड',
    'analytics.text': 'यह डैशबोर्ड लोकेशन के अनुसार जोखिम पैटर्न दिखाता है।',
    'analytics.refreshBtn': 'डैशबोर्ड रिफ्रेश करें',
  },
  mr: {
    'resources.posterKn': 'कन्नड पोस्टर डाउनलोड',
    'toolkit.title': 'सार्वजनिक फसवणूक तपासणी साधन',
    'toolkit.intro': 'संशयास्पद SMS किंवा कॉल मेसेज पेस्ट करा आणि लगेच जोखीम तपासणी मिळवा.',
    'toolkit.scanTitle': 'स्कॅम संदेश स्कॅनर',
    'toolkit.inputLabel': 'SMS/WhatsApp किंवा कॉल संदेश पेस्ट करा',
    'toolkit.inputPlaceholder': 'उदा: तुमचे KYC संपले आहे, लिंक उघडा आणि OTP शेअर करा.',
    'toolkit.scanBtn': 'जोखीम तपासा',
    'toolkit.reportTitle': 'त्वरित तक्रार मसुदा',
    'toolkit.reportText': 'सायबर हेल्पलाईन आणि पोलिसांसाठी संरचित तक्रार मजकूर तयार करा.',
    'toolkit.typeLabel': 'फसवणूक प्रकार',
    'toolkit.notesLabel': 'काय झाले',
    'toolkit.notesPlaceholder': 'वेळ, रक्कम, फोन नंबर, UPI ID आणि स्क्रीनशॉट माहिती लिहा',
    'toolkit.buildBtn': 'तक्रार मजकूर तयार करा',
    'toolkit.copyBtn': 'मजकूर कॉपी करा',
    'toolkit.emptyInput': 'कृपया आधी संदेश पेस्ट करा.',
    'toolkit.resultLow': 'कमी ते मध्यम जोखीम. तरी अधिकृत अॅप/बँकमार्फत पडताळणी करा.',
    'toolkit.resultHigh': 'उच्च फसवणूक जोखीम आढळली. लिंक उघडू नका, OTP/PIN देऊ नका, त्वरित रिपोर्ट करा.',
    'toolkit.signals': 'आढळलेले चेतावणी संकेत:',
    'toolkit.none': 'मोठे कीवर्ड संकेत आढळले नाहीत. तरी सतर्क रहा.',
    'toolkit.reportHeader': 'सायबर फसवणूक तक्रार मसुदा',
    'toolkit.copySuccess': 'तक्रार मजकूर कॉपी झाला.',
    'toolkit.copyFail': 'कॉपी अयशस्वी. कृपया हाताने कॉपी करा.',
    'emergency.title': 'भारत आपत्कालीन कृती (फसवणूक झाल्यास)',
    'emergency.nowTitle': 'ताबडतोब हे करा',
    'emergency.step1': 'शक्य तितक्या लवकर सायबर हेल्पलाईन 1930 वर कॉल करा.',
    'emergency.step2': 'cybercrime पोर्टलवर तक्रार करा आणि तक्रार ID जतन करा.',
    'emergency.step3': 'बँकेला संशयित लाभार्थी व्यवहार फ्रीझ करण्यास सांगा.',
    'emergency.portalBtn': 'cybercrime.gov.in उघडा',
    'emergency.checklistTitle': 'सार्वजनिक सुरक्षा चेकलिस्ट',
    'emergency.checklistText': 'कृती पूर्ण झाल्यावर टिक करा आणि घटना हाताळताना हे पेज खुले ठेवा.',
    'emergency.item1': 'बँकेला माहिती दिली',
    'emergency.item2': '1930 वर कॉल केला',
    'emergency.item3': 'पोर्टल तक्रार नोंदवली',
    'emergency.item4': 'पुरावे जतन केले (स्क्रीनशॉट/कॉल लॉग)',
    'report.type.upi': 'UPI स्क्रीनशॉट फसवणूक',
    'report.type.qr': 'QR स्कॅम',
    'report.type.bank': 'बनावट बँक कॉल',
    'report.type.other': 'इतर',
    'toolkit.stateLabel': 'राज्य',
    'toolkit.districtLabel': 'जिल्हा',
    'toolkit.statePlaceholder': 'कर्नाटक',
    'toolkit.districtPlaceholder': 'बेंगळुरू अर्बन',
    'toolkit.voiceBtn': 'व्हॉइस अलर्ट ऐका',
    'toolkit.smsLabel': 'SMS फॉलबॅक अलर्टसाठी मोबाईल नंबर',
    'toolkit.smsPlaceholder': '10 अंकी नंबर',
    'toolkit.smsBtn': 'SMS अलर्ट पाठवा',
    'toolkit.smsNeedPhone': 'कृपया वैध 10 अंकी मोबाईल नंबर टाका.',
    'toolkit.smsNeedText': 'SMS पाठवण्यापूर्वी संशयास्पद मजकूर पेस्ट/स्कॅन करा.',
    'toolkit.smsSending': 'SMS अलर्ट पाठवला जात आहे...',
    'toolkit.smsSentMock': 'लोकल मोडमध्ये SMS फॉलबॅक तयार आहे. जोखीम स्तर: {risk}. लाइव डिलिव्हरीसाठी SMS provider जोडा.',
    'toolkit.smsSentLive': 'SMS अलर्ट पाठवला. जोखीम स्तर: {risk}. सक्रिय फसवणूक असल्यास त्वरित 1930 वर कॉल करा.',
    'toolkit.smsFailed': 'SMS अलर्ट अयशस्वी. पुन्हा प्रयत्न करा किंवा त्वरित 1930 वर कॉल करा.',
    'analytics.title': 'लाईव्ह फसवणूक ट्रेंड डॅशबोर्ड',
    'analytics.text': 'हा डॅशबोर्ड स्थानानुसार जोखीम नमुने दाखवतो.',
    'analytics.refreshBtn': 'डॅशबोर्ड रिफ्रेश करा',
  },
  kn: {
    'nav.lang': 'ಭಾಷೆ',
    'nav.cta': 'ಪರಿಹಾರಗಳನ್ನು ನೋಡಿ',
    'toolkit.voiceInputBtn': '🎤 ವಿವರಣೆ ಹೇಳಿ',
    'toolkit.voiceListening': 'ಕೇಳುತ್ತಿದೆ... ಹೇಳಿ',
    'toolkit.voiceProcessing': 'ವಾಕ್ ಪ್ರಸಂಸ್ಕರಣ ಚಲಿಸುತ್ತಿದೆ...',
    'toolkit.voiceSuccess': 'ನಿಮ್ಮ ವಾಕ್ ಮೆಸೇಜ್ ಕ್ಷೇತ್ರಗೆ ಸೇರಿಸಲಾಯಿತು.',
    'toolkit.voiceError': 'ನಿಮ್ಮ ವಾಕ್ ಕೇಳಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.',
    'toolkit.voiceUnsupported': 'ಈ ಬ್ರೌಜರ್ ವಾಕ್ ಇನ್‌ಪುಟ್ ಬೆಂಬಲ ಮಾಡುವುದಿಲ್ಲ.',
    'toolkit.voiceNoPermission': 'ಮೈಕ್ರೋಫೋನ್ ಪ್ರವೇಶ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಬ್ರೌಜರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಸಕ್ರಿಯಗೊಳಿಸಿ.',
    'toolkit.voiceReadingSummary': 'ವಂಚನೆ ಅಪಾಯ ಸಾರಾಂಶವನ್ನು ಜೋರಾಗಿ ಓದುತ್ತಿದೆ...',
    'toolkit.voiceReadingDone': 'ವಾಕ್ ಸಾರಾಂಶ ಪೂರ್ಣ. ವಿವರಗಳಿಗೆ ಮೇಲೆ ನೋಡಿ.',
    'hero.eyebrow': 'ಡಿಜಿಟಲ್ ಇಂಡಿಯಾ, ಸುರಕ್ಷಿತ ಇಂಡಿಯಾ',
    'hero.title': 'ಗ್ರಾಮಗಳು ಮತ್ತು ಸಣ್ಣ ವ್ಯವಹಾರಗಳಲ್ಲಿ ಹೆಚ್ಚುತ್ತಿದೆ ಮೌನ ಡಿಜಿಟಲ್ ವಂಚನೆ',
    'hero.text': 'ನಕಲಿ UPI ಸ್ಕ್ರೀನ್‌ಶಾಟ್, QR ವಂಚನೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಹೆಸರಿನಲ್ಲಿ ಬರುವ ಮೋಸ ಕರೆಗಳು ಅಂಗಡಿಗಾರರ ದಿನನಿತ್ಯದ ಆದಾಯಕ್ಕೆ ಹೊಡೆತ ನೀಡುತ್ತಿವೆ.',
    'hero.problemBtn': 'ಸಮಸ್ಯೆ ತಿಳಿಯಿರಿ',
    'hero.trainingBtn': 'ಅಂಗಡಿಗಾರರ ತರಬೇತಿ',
    'problem.title': 'ಏನು ನಡೆಯುತ್ತಿದೆ',
    'problem.card1.title': 'ನಕಲಿ UPI ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್',
    'problem.card1.text': 'ಸಂಪಾದಿತ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೋರಿಸಿ ಹಣ ಬಂದಂತೆ ನಂಬಿಸಿ ಸರಕು ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ.',
    'problem.card2.title': 'QR ಕೋಡ್ ವಂಚನೆ',
    'problem.card2.text': 'ಹಣ ಪಡೆಯಲು QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಎಂದು ಹೇಳುತ್ತಾರೆ; ಆದರೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಹೋಗಬಹುದು.',
    'problem.card3.title': 'ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿಗಳ ಹೆಸರಿನ ಮೋಸ ಕರೆ',
    'problem.card3.text': 'OTP, UPI PIN ಅಥವಾ ಫೋನ್ ಪ್ರವೇಶ ಕೇಳಿ ಹಣ ಕಳವು ಮಾಡಲಾಗುತ್ತದೆ.',
    'serious.title': 'ಇದು ಗಂಭೀರ ಯಾಕೆ',
    'impact.title': 'ನಿಜವಾದ ಪರಿಣಾಮ',
    'solutions.title': 'ಈ ಸಮಸ್ಯೆ ತಡೆಗಟ್ಟುವ ಪರಿಹಾರಗಳು',
    'rules.title': 'ಪ್ರತಿ ಅಂಗಡಿಗೆ ಸರಳ ಭದ್ರತಾ ನಿಯಮಗಳು',
    'rules.li1': 'ಸರಕು ಕೊಡುವ ಮೊದಲು ನಿಮ್ಮದೇ ಆಪ್‌ನಲ್ಲಿ ಪಾವತಿ ಪರಿಶೀಲಿಸಿ.',
    'rules.li2': 'ಗ್ರಾಹಕ ಹಣ ಕೊಡುತ್ತಿದ್ದರೆ ಗ್ರಾಹಕನೇ ನಿಮ್ಮ QR ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಕು; ನೀವು ಅಜ್ಞಾತ QR ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ.',
    'rules.li3': 'OTP, PIN, ಕಾರ್ಡ್ ವಿವರಗಳು ಅಥವಾ ಸ್ಕ್ರೀನ್ ಪ್ರವೇಶ ಎಂದಿಗೂ ಹಂಚಬೇಡಿ.',
    'rules.li4': 'ಸಂದೇಹಾಸ್ಪದ ಕರೆಗಳನ್ನು ತಕ್ಷಣ ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ವರದಿ ಮಾಡಿ.',
    'rules.cta': 'ಮுக்கிய ಅಪಾಯಗಳನ್ನು ಮತ್ತೆ ನೋಡಿ',
    'resources.title': 'ಪೋಸ್ಟರ್ ಡೌನ್‌ಲೋಡ್ ಮತ್ತು ಮುದ್ರಿಸಬಹುದಾದ ಹ್ಯಾಂಡೌಟ್',
    'resources.text': 'ಗ್ರಾಮ ಸಭೆ, ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಅಂಗಡಿಗಳಲ್ಲಿ ಈ ಸಾಮಗ್ರಿಗಳನ್ನು ಬಳಸಿ.',
    'resources.posterEn': 'ಇಂಗ್ಲಿಷ್ ಪೋಸ್ಟರ್ ಡೌನ್‌ಲೋಡ್',
    'resources.posterHi': 'ಹಿಂದಿ ಪೋಸ್ಟರ್ ಡೌನ್‌ಲೋಡ್',
    'resources.posterKn': 'ಕನ್ನಡ ಪೋಸ್ಟರ್ ಡೌನ್‌ಲೋಡ್',
    'resources.printBtn': 'ಹ್ಯಾಂಡೌಟ್ ಮುದ್ರಿಸಿ',
    'handout.title': 'ಅಂಗಡಿಗಾರರ ಭದ್ರತಾ ಹ್ಯಾಂಡೌಟ್',
    'handout.subtitle': 'ಅಂಗಡಿ ತೆರೆಯುವ ಮುನ್ನ ಪ್ರತಿದಿನ ಓದಿ:',
    'handout.li1': 'ಬ್ಯಾಂಕ್ ಕರೆ ಎಂದರೂ OTP ಅಥವಾ PIN ಹಂಚಬೇಡಿ.',
    'handout.li2': 'UPI ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಸಾಕ್ಷಿ ಅಲ್ಲ. ಆಪ್/SMS ದೃಢೀಕರಣವೇ ಸಾಕ್ಷಿ.',
    'handout.li3': 'ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಹಣ ಪಡೆಯಿರಿ ಎಂದರೆ ಮೊದಲು ಪರಿಶೀಲಿಸಿ.',
    'handout.li4': 'ಸಂದೇಹಾಸ್ಪದ ಕರೆ/SMS ತಕ್ಷಣ ವರದಿ ಮಾಡಿ.',
    'toolkit.title': 'ಸಾರ್ವಜನಿಕ ವಂಚನೆ ಪರಿಶೀಲನಾ ಸಾಧನ',
    'toolkit.intro': 'ಸಂದೇಹಾಸ್ಪದ ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ ತಕ್ಷಣದ ಅಪಾಯ ವಿಶ್ಲೇಷಣೆ ಪಡೆಯಿರಿ.',
    'toolkit.scanTitle': 'ವಂಚನೆ ಸಂದೇಶ ಸ್ಕ್ಯಾನರ್',
    'toolkit.inputLabel': 'SMS/WhatsApp ಅಥವಾ ಕರೆ ಸಂದೇಶ ಅಂಟಿಸಿ',
    'toolkit.inputPlaceholder': 'ಉದಾಹರಣೆ: ನಿಮ್ಮ KYC ಮುಗಿದಿದೆ, ಲಿಂಕ್ ತೆರೆಯಿರಿ ಮತ್ತು OTP ಹಂಚಿ.',
    'toolkit.scanBtn': 'ಅಪಾಯ ಪರಿಶೀಲಿಸಿ',
    'toolkit.reportTitle': 'ತ್ವರಿತ ದೂರು ಮಸೂದೆ',
    'toolkit.reportText': 'ಸೈಬರ್ ಸಹಾಯವಾಣಿ ಮತ್ತು ಪೋಲಿಸ್‌ಗಾಗಿ ಸಂರಚಿತ ದೂರು ಪಠ್ಯ ಸಿದ್ಧಗೊಳಿಸಿ.',
    'toolkit.typeLabel': 'ವಂಚನೆ ಪ್ರಕಾರ',
    'toolkit.notesLabel': 'ಏನು ನಡೆದಿದೆ',
    'toolkit.notesPlaceholder': 'ಸಮಯ, ಮೊತ್ತ, ಫೋನ್ ಸಂಖ್ಯೆ, UPI ID ಮತ್ತು ಸಾಕ್ಷ್ಯ ವಿವರಗಳನ್ನು ಬರೆಯಿರಿ',
    'toolkit.buildBtn': 'ದೂರು ಪಠ್ಯ ರಚಿಸಿ',
    'toolkit.copyBtn': 'ಪಠ್ಯ ನಕಲಿಸಿ',
    'toolkit.emptyInput': 'ದಯವಿಟ್ಟು ಮೊದಲು ಸಂದೇಶ ಅಂಟಿಸಿ.',
    'toolkit.resultLow': 'ಕಡಿಮೆ ರಿಂದ ಮಧ್ಯಮ ಅಪಾಯ. ಆದರೂ ಅಧಿಕೃತ ಚಾನೆಲ್‌ಗಳಲ್ಲಿ ಮಾತ್ರ ಪರಿಶೀಲಿಸಿ.',
    'toolkit.resultHigh': 'ಹೆಚ್ಚು ವಂಚನೆ ಅಪಾಯ ಕಂಡುಬಂದಿದೆ. ಲಿಂಕ್ ತೆರೆಯಬೇಡಿ, OTP/PIN ಹಂಚಬೇಡಿ.',
    'toolkit.signals': 'ಕಂಡುಬಂದ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು:',
    'toolkit.none': 'ದೊಡ್ಡ ಕೀವರ್ಡ್ ಸೂಚನೆ ಕಂಡುಬಂದಿಲ್ಲ. ಆದರೂ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ.',
    'toolkit.reportHeader': 'ಸೈಬರ್ ವಂಚನೆ ದೂರು ಮಸೂದೆ',
    'toolkit.copySuccess': 'ದೂರು ಪಠ್ಯ ನಕಲಿಸಲಾಗಿದೆ.',
    'toolkit.copyFail': 'ನಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೈಯಾರೆ ನಕಲಿಸಿ.',
    'emergency.title': 'ಭಾರತ ತುರ್ತು ಕ್ರಮಗಳು (ವಂಚನೆ ನಡೆದರೆ)',
    'emergency.nowTitle': 'ತಕ್ಷಣ ಇದು ಮಾಡಿ',
    'emergency.step1': 'ಸಾಧ್ಯವಾದಷ್ಟು ಬೇಗ 1930 ಸೈಬರ್ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ.',
    'emergency.step2': 'cybercrime ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ನೀಡಿ ಮತ್ತು ದೂರು ID ಉಳಿಸಿ.',
    'emergency.step3': 'ಸಂದೇಹಾಸ್ಪದ ಲಾಭಾರ್ಥಿ ವ್ಯವಹಾರವನ್ನು ಫ್ರೀಜ್ ಮಾಡಲು ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ.',
    'emergency.portalBtn': 'cybercrime.gov.in ತೆರೆಯಿರಿ',
    'emergency.checklistTitle': 'ಸಾರ್ವಜನಿಕ ಭದ್ರತಾ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ',
    'emergency.checklistText': 'ಪ್ರತಿ ಕ್ರಮ ಪೂರ್ಣವಾದಾಗ ಟಿಕ್ ಮಾಡಿ.',
    'emergency.item1': 'ಬ್ಯಾಂಕ್‌ಗೆ ಮಾಹಿತಿ ನೀಡಲಾಗಿದೆ',
    'emergency.item2': '1930 ಗೆ ಕರೆ ಮಾಡಲಾಗಿದೆ',
    'emergency.item3': 'ಪೋರ್ಟಲ್ ದೂರು ಸಲ್ಲಿಸಲಾಗಿದೆ',
    'emergency.item4': 'ಸಾಕ್ಷ್ಯಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ (ಸ್ಕ್ರೀನ್‌ಶಾಟ್/ಕಾಲ್ ಲಾಗ್)',
    'report.type.upi': 'UPI ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ವಂಚನೆ',
    'report.type.qr': 'QR ವಂಚನೆ',
    'report.type.bank': 'ನಕಲಿ ಬ್ಯಾಂಕ್ ಕರೆ',
    'report.type.other': 'ಇತರೆ',
    'toolkit.stateLabel': 'ರಾಜ್ಯ',
    'toolkit.districtLabel': 'ಜಿಲ್ಲೆ',
    'toolkit.statePlaceholder': 'ಕರ್ನಾಟಕ',
    'toolkit.districtPlaceholder': 'ಬೆಂಗಳೂರು ಅರ್ಬನ್',
    'toolkit.voiceBtn': 'ವಾಯ್ಸ್ ಎಲರ್ಟ್ ಕೇಳಿ',
    'toolkit.smsLabel': 'SMS ಫಾಲ್‌ಬ್ಯಾಕ್ ಎಲರ್ಟ್‌ಗಾಗಿ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    'toolkit.smsPlaceholder': '10 ಅಂಕೆಯ ಸಂಖ್ಯೆ',
    'toolkit.smsBtn': 'SMS ಎಲರ್ಟ್ ಕಳುಹಿಸಿ',
    'toolkit.smsNeedPhone': 'ದಯವಿಟ್ಟು ಸರಿಯಾದ 10 ಅಂಕೆಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    'toolkit.smsNeedText': 'SMS ಕಳುಹಿಸುವ ಮೊದಲು ಅನುಮಾನಾಸ್ಪದ ಪಠ್ಯವನ್ನು ಪೇಸ್ಟ್ ಅಥವಾ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.',
    'toolkit.smsSending': 'SMS ಎಲರ್ಟ್ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...',
    'toolkit.smsSentMock': 'ಲೋಕಲ್ ಮೋಡ್‌ನಲ್ಲಿ SMS ಫಾಲ್‌ಬ್ಯಾಕ್ ಸಿದ್ಧವಾಗಿದೆ. ಅಪಾಯ ಮಟ್ಟ: {risk}. ಲೈವ್ ಡೆಲಿವರಿಗಾಗಿ SMS provider ಸಂಪರ್ಕಿಸಿ.',
    'toolkit.smsSentLive': 'SMS ಎಲರ್ಟ್ ಕಳುಹಿಸಲಾಗಿದೆ. ಅಪಾಯ ಮಟ್ಟ: {risk}. ಸಕ್ರಿಯ ವಂಚನೆ ಇದ್ದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
    'toolkit.smsFailed': 'SMS ಎಲರ್ಟ್ ವಿಫಲವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
    'analytics.title': 'ಲೈವ್ ವಂಚನೆ ಪ್ರವೃತ್ತಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    'analytics.text': 'ಈ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಸ್ಥಳಾವಾರು ಅಪಾಯ ಮಾದರಿಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.',
    'analytics.refreshBtn': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನವೀಕರಿಸಿ',
    'quiz.title': 'ವಂಚನೆ ಭದ್ರತಾ ಕ್ವಿಜ್',
    'quiz.intro': '2 ನಿಮಿಷದ ಪ್ರಶ್ನೆಗಳಿಂದ ನಿಮ್ಮ ಜಾಗೃತಿಯನ್ನು ಪರೀಕ್ಷಿಸಿ.',
    'quiz.restart': 'ಕ್ವಿಜ್ ಮರುಪ್ರಾರಂಭಿಸಿ',
    'quiz.welcome': 'ನಮಸ್ಕಾರ. 3 ಪ್ರಶ್ನೆಗಳೊಂದಿಗೆ ನಿಮ್ಮ ವಂಚನೆ ಜಾಗೃತಿಯನ್ನು ಪರೀಕ್ಷಿಸೋಣ.',
    'quiz.correct': 'ಸರಿಯಾಗಿದೆ. ಇದು ಸುರಕ್ಷಿತ ಆಯ್ಕೆ.',
    'quiz.wrong': 'ಇದು ಅಪಾಯಕರ ಆಯ್ಕೆ. ಒತ್ತಡಕ್ಕೆ ಒಳಗಾಗಬೇಡಿ.',
    'quiz.result': 'ಕ್ವಿಜ್ ಪೂರ್ಣಗೊಂಡಿತು. ನಿಮ್ಮ ಅಂಕ {score}/{total}.',
    'footer.text': 'ಸೇಫ್ಪೇ ಗ್ರಾಮ ಜಾಗೃತಿ ಉಪಕ್ರಮ | ಗ್ರಾಮ, ಅಂಗಡಿಗಾರರು ಮತ್ತು ಡಿಜಿಟಲ್ ನಂಬಿಕೆಯ ರಕ್ಷಣೆ',
  },
};

Object.keys(extraI18n).forEach((lang) => {
  i18n[lang] = {
    ...(lang === 'kn' ? i18n.en : i18n[lang]),
    ...extraI18n[lang],
  };
});

const quizBank = {
  en: [
    {
      question: 'A customer shows a payment screenshot but your app has no credit. What should you do?',
      options: ['Give goods quickly', 'Verify in your own app and SMS first'],
      answer: 1,
    },
    {
      question: 'Someone says "scan this QR to receive money." What is the safe response?',
      options: ['Scan immediately', 'If customer pays you, customer scans your QR. Do not scan unknown QR to receive money'],
      answer: 1,
    },
    {
      question: 'A caller claims to be bank support and asks for OTP. What should you do?',
      options: ['Share OTP to fix account', 'Hang up and report the call'],
      answer: 1,
    },
  ],
  hi: [
    {
      question: 'ग्राहक स्क्रीनशॉट दिखाता है, लेकिन आपके ऐप में पेमेंट नहीं आया। आप क्या करेंगे?',
      options: ['सामान दे देंगे', 'अपने ऐप और SMS में पेमेंट जांचेंगे'],
      answer: 1,
    },
    {
      question: 'कोई कहता है QR स्कैन करो और पैसे मिलेंगे। सुरक्षित प्रतिक्रिया क्या है?',
      options: ['तुरंत स्कैन करेंगे', 'अगर ग्राहक भुगतान कर रहा है तो वही आपका QR स्कैन करेगा, आप अनजान QR स्कैन नहीं करेंगे'],
      answer: 1,
    },
    {
      question: 'फर्जी बैंक कॉलर OTP मांगे तो क्या करना चाहिए?',
      options: ['OTP साझा कर देंगे', 'कॉल काटकर रिपोर्ट करेंगे'],
      answer: 1,
    },
  ],
  mr: [
    {
      question: 'ग्राहक स्क्रीनशॉट दाखवतो पण तुमच्या अॅपमध्ये पेमेंट दिसत नाही. काय कराल?',
      options: ['माल देऊन टाकू', 'स्वतःच्या अॅप आणि SMS मध्ये पेमेंट तपासू'],
      answer: 1,
    },
    {
      question: 'कोणी म्हणते QR स्कॅन करा आणि पैसे मिळतील. सुरक्षित प्रतिक्रिया कोणती?',
      options: ['लगेच स्कॅन करू', 'ग्राहक पैसे देत असेल तर तो तुमचा QR स्कॅन करेल, तुम्ही अनोळखी QR स्कॅन करणार नाही'],
      answer: 1,
    },
    {
      question: 'बनावट बँक कॉलर OTP मागतो, तर काय कराल?',
      options: ['OTP शेअर करू', 'कॉल बंद करून रिपोर्ट करू'],
      answer: 1,
    },
  ],
  kn: [
    {
      question: 'ಗ್ರಾಹಕ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೋರಿಸಿದ್ದಾನೆ, ಆದರೆ ನಿಮ್ಮ ಆಪ್‌ನಲ್ಲಿ ಹಣ ಕಾಣುತ್ತಿಲ್ಲ. ನೀವು ಏನು ಮಾಡುತ್ತೀರಿ?',
      options: ['ಸರಕು ಕೊಡುತ್ತೇನೆ', 'ನನ್ನ ಆಪ್ ಮತ್ತು SMS ನಲ್ಲಿ ಮೊದಲು ಪರಿಶೀಲಿಸುತ್ತೇನೆ'],
      answer: 1,
    },
    {
      question: 'ಯಾರೋ ಹೇಳುತ್ತಾರೆ: QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿದರೆ ಹಣ ಸಿಗುತ್ತದೆ. ಸುರಕ್ಷಿತ ಉತ್ತರ ಯಾವುದು?',
      options: ['ತಕ್ಷಣ ಸ್ಕ್ಯಾನ್ ಮಾಡುತ್ತೇನೆ', 'ಗ್ರಾಹಕ ಹಣ ಕೊಡುತ್ತಿದ್ದರೆ ಅವನೇ ನನ್ನ QR ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಕು, ನಾನು ಅಜ್ಞಾತ QR ಸ್ಕ್ಯಾನ್ ಮಾಡುವುದಿಲ್ಲ'],
      answer: 1,
    },
    {
      question: 'ಬ್ಯಾಂಕ್ ಹೆಸರಿನಲ್ಲಿ ಕರೆ ಮಾಡಿ OTP ಕೇಳಿದರೆ ಏನು ಮಾಡಬೇಕು?',
      options: ['OTP ಹೇಳುತ್ತೇನೆ', 'ಕಾಲ್ ಮುಚ್ಚಿ ತಕ್ಷಣ ವರದಿ ಮಾಡುತ್ತೇನೆ'],
      answer: 1,
    },
  ],
};

const langSelect = document.querySelector('#lang-select');
const printButton = document.querySelector('#print-handout');
const translatableNodes = document.querySelectorAll('[data-i18n]');
const placeholderNodes = document.querySelectorAll('[data-i18n-placeholder]');

const quizChat = document.querySelector('#quiz-chat');
const quizOptions = document.querySelector('#quiz-options');
const quizRestart = document.querySelector('#quiz-restart');
const connectivityBadge = document.querySelector('#connectivity-badge');

const scamInput = document.querySelector('#scam-input');
const analyzeScamButton = document.querySelector('#analyze-scam');
const scamResult = document.querySelector('#scam-result');

const reportType = document.querySelector('#report-type');
const reportNotes = document.querySelector('#report-notes');
const buildReportButton = document.querySelector('#build-report');
const copyReportButton = document.querySelector('#copy-report');
const reportOutput = document.querySelector('#report-output');
const userState = document.querySelector('#user-state');
const userDistrict = document.querySelector('#user-district');
const playVoiceAlertButton = document.querySelector('#play-voice-alert');
const smsPhoneInput = document.querySelector('#sms-phone');
const sendSmsAlertButton = document.querySelector('#send-sms-alert');
const smsStatus = document.querySelector('#sms-status');

const refreshAnalyticsButton = document.querySelector('#refresh-analytics');
const analyticsOutput = document.querySelector('#analytics-output');
const runStudioButton = document.querySelector('#run-studio');
const resetStudioButton = document.querySelector('#reset-studio');
const signalCheckboxes = document.querySelectorAll('#signal-grid input[type="checkbox"]');
const studioRiskPill = document.querySelector('#studio-risk-pill');
const studioPlan = document.querySelector('#studio-plan');

const incidentCheckboxes = document.querySelectorAll('#incident-checklist input[type="checkbox"]');
const oneTapEmergencyButton = document.querySelector('#one-tap-emergency');
const oneTapStatus = document.querySelector('#one-tap-status');

const quizState = {
  language: 'en',
  index: 0,
  score: 0,
};

function getText(language, key) {
  return i18n[language]?.[key] ?? i18n.en[key] ?? key;
}

function formatText(template, values = {}) {
  return Object.keys(values).reduce((output, key) => {
    return output.replaceAll(`{${key}}`, String(values[key]));
  }, template);
}

function applyLanguage(language) {
  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = getText(language, key);
  });

  placeholderNodes.forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    node.setAttribute('placeholder', getText(language, key));
  });

  setReportTypeLabels(language);
  if (scamResult?.dataset.state) {
    scamResult.textContent = getText(language, scamResult.dataset.state);
  }

  document.documentElement.lang = language;
}

function setReportTypeLabels(language) {
  const labels = {
    'UPI Screenshot': getText(language, 'report.type.upi'),
    'QR Scam': getText(language, 'report.type.qr'),
    'Bank Call': getText(language, 'report.type.bank'),
    Other: getText(language, 'report.type.other'),
  };

  [...reportType.options].forEach((option) => {
    option.textContent = labels[option.value] ?? option.value;
  });
}

function analyzeFraudText(text) {
  const raw = text.toLowerCase();
  const checks = [
    { pattern: /(otp|pin|upi pin)/i, label: 'OTP/PIN request', score: 3 },
    { pattern: /(kyc|account block|account suspended|urgent)/i, label: 'Urgent account warning', score: 2 },
    { pattern: /(click|link|http|bit\.ly|tinyurl)/i, label: 'Suspicious link language', score: 2 },
    { pattern: /(scan.*receive|receive.*scan|qr)/i, label: 'QR receive-money trap', score: 2 },
    { pattern: /(remote|anydesk|screenshare|install app)/i, label: 'Remote access request', score: 3 },
    { pattern: /(winner|lottery|reward|cashback now)/i, label: 'Too-good-to-be-true offer', score: 1 },
  ];

  const hits = checks.filter((item) => item.pattern.test(raw));
  const score = hits.reduce((total, item) => total + item.score, 0);
  return { hits, score };
}

async function analyzeFraudViaApi(text, language) {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text,
      language,
      state: userState.value.trim() || 'Unknown',
      district: userDistrict.value.trim() || 'Unknown',
    }),
  });

  if (!response.ok) {
    throw new Error('Analyze API failed');
  }

  return response.json();
}

async function sendSmsAlertViaApi(phone, text, language) {
  const response = await fetch('/api/sms-alert', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      phone,
      text,
      language,
      state: userState.value.trim() || 'Unknown',
      district: userDistrict.value.trim() || 'Unknown',
    }),
  });

  if (!response.ok) {
    throw new Error('SMS alert API failed');
  }

  return response.json();
}

function renderScamResult(language, analysis) {
  const highRisk = analysis.score >= 4 || analysis.riskBand === 'high';
  const stateKey = highRisk ? 'toolkit.resultHigh' : 'toolkit.resultLow';
  const labels = (analysis.signals || analysis.hits?.map((item) => item.label) || []).map((hit) => `- ${hit}`).join('\n');
  const signalsLine = labels
    ? `${getText(language, 'toolkit.signals')}\n${labels}`
    : getText(language, 'toolkit.none');

  scamResult.classList.remove('safe', 'risky');
  scamResult.classList.add(highRisk ? 'risky' : 'safe');
  scamResult.dataset.state = stateKey;
  scamResult.textContent = `${getText(language, stateKey)}\n\n${signalsLine}`;
}

async function buildComplaintText(language) {
  const now = new Date().toLocaleString('en-IN');
  const draft = [
    getText(language, 'toolkit.reportHeader'),
    `Time: ${now}`,
    `Type: ${reportType.options[reportType.selectedIndex].textContent}`,
    `Details: ${reportNotes.value.trim() || '-'}`,
    'Action requested: Freeze suspicious transaction and register cyber complaint.',
    'Important: I can share screenshots, call logs, transaction ID, and UPI details as evidence.',
  ].join('\n');

  reportOutput.textContent = draft;

  try {
    await fetch('/api/incidents', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        incidentType: reportType.value,
        notes: reportNotes.value.trim(),
        language,
        state: userState.value.trim() || 'Unknown',
        district: userDistrict.value.trim() || 'Unknown',
      }),
    });
  } catch {
    // Keep UX non-blocking even if API is unavailable.
  }
}

async function refreshAnalytics(language) {
  analyticsOutput.textContent = getText(language, 'analytics.loading');

  try {
    const response = await fetch('/api/analytics?days=30');
    if (!response.ok) {
      throw new Error('Analytics API failed');
    }

    const data = await response.json();
    const topStates = data.topStates.map(([name, count]) => `- ${name}: ${count}`).join('\n') || '-';
    const topDistricts = data.topDistricts.map(([name, count]) => `- ${name}: ${count}`).join('\n') || '-';

    analyticsOutput.textContent = [
      `Total events (last ${data.days} days): ${data.total}`,
      `High risk: ${data.byRisk.high} | Medium: ${data.byRisk.medium} | Low: ${data.byRisk.low}`,
      '',
      'Top states:',
      topStates,
      '',
      'Top districts:',
      topDistricts,
    ].join('\n');
  } catch {
    analyticsOutput.textContent = getText(language, 'analytics.error');
  }
}

function speakAlert(language, text) {
  if (!('speechSynthesis' in window)) {
    return;
  }

  const codeMap = {
    en: 'en-IN',
    hi: 'hi-IN',
    mr: 'mr-IN',
    kn: 'kn-IN',
  };

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = codeMap[language] || 'en-IN';
  utterance.rate = 0.95;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function startVoiceInput(language) {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    voiceStatus.textContent = getText(language, 'toolkit.voiceUnsupported');
    voiceStatus.classList.add('risky');
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  const langMap = {
    en: 'en-IN',
    hi: 'hi-IN',
    mr: 'mr-IN',
    kn: 'kn-IN',
  };

  recognition.language = langMap[language] || 'en-IN';
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  voiceStatus.classList.remove('safe', 'risky');
  voiceStatus.textContent = getText(language, 'toolkit.voiceListening');
  voiceStatus.classList.add('safe');
  voiceInputButton.disabled = true;

  let finalTranscript = '';

  recognition.onresult = (event) => {
    let interimTranscript = '';
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript += transcript + ' ';
      } else {
        interimTranscript += transcript;
      }
    }

    voiceStatus.textContent = getText(language, 'toolkit.voiceProcessing');
  };

  recognition.onerror = (event) => {
    voiceStatus.classList.remove('safe');
    voiceStatus.classList.add('risky');
    if (event.error === 'no-speech') {
      voiceStatus.textContent = getText(language, 'toolkit.voiceError');
    } else if (event.error === 'network') {
      voiceStatus.textContent = getText(language, 'toolkit.voiceError');
    } else if (event.error === 'permission-denied') {
      voiceStatus.textContent = getText(language, 'toolkit.voiceNoPermission');
    } else {
      voiceStatus.textContent = getText(language, 'toolkit.voiceError');
    }
    voiceInputButton.disabled = false;
  };

  recognition.onend = () => {
    voiceInputButton.disabled = false;
    if (finalTranscript.trim()) {
      scamInput.value = (scamInput.value + ' ' + finalTranscript).trim();
      voiceStatus.classList.remove('risky');
      voiceStatus.classList.add('safe');
      voiceStatus.textContent = getText(language, 'toolkit.voiceSuccess');
    }
  };

  recognition.start();
}

function formatRiskLine(score, language) {
  const risk = score >= 7 ? 'high' : score >= 4 ? 'medium' : 'low';
  const key = risk === 'high' ? 'studio.riskHigh' : risk === 'medium' ? 'studio.riskMedium' : 'studio.riskLow';
  return {
    risk,
    label: getText(language, key),
  };
}

function buildStudioPlan(language) {
  const selected = [...signalCheckboxes].filter((input) => input.checked);
  const score = selected.reduce((sum, input) => sum + Number(input.dataset.risk || 0), 0);
  const riskData = formatRiskLine(score, language);

  studioRiskPill.classList.remove('low', 'medium', 'high');
  studioRiskPill.classList.add(riskData.risk);
  studioRiskPill.textContent = riskData.label;

  const selectedSignals = selected.length
    ? selected.map((input) => `- ${input.parentElement.textContent.trim()}`).join('\n')
    : '- No warning signal selected';

  const actionLines = [];
  actionLines.push('Priority actions:');
  actionLines.push('- Verify payment only in your own bank app.');
  if (score >= 4) {
    actionLines.push('- Stop transaction and avoid clicking any link.');
    actionLines.push('- Do not share OTP, UPI PIN, or remote access.');
  }
  if (score >= 7) {
    actionLines.push('- Trigger emergency flow now: call 1930 and inform bank immediately.');
  }
  actionLines.push('- Save screenshots, UPI ID, caller number, and time for complaint evidence.');

  studioPlan.textContent = [
    `Signal score: ${score}/14`,
    `Risk band: ${riskData.label}`,
    '',
    'Detected signals:',
    selectedSignals,
    '',
    ...actionLines,
  ].join('\n');
}

function resetStudio(language) {
  signalCheckboxes.forEach((input) => {
    input.checked = false;
  });
  studioRiskPill.classList.remove('low', 'medium', 'high');
  studioRiskPill.textContent = getText(language, 'studio.riskIdle');
  studioPlan.textContent = getText(language, 'studio.idleText');
}

function renderOneTapStatus(lines) {
  if (!oneTapStatus) {
    return;
  }
  oneTapStatus.textContent = lines.join('\n');
}

function markChecklistItem(itemKey) {
  const target = [...incidentCheckboxes].find((checkbox) => checkbox.dataset.item === itemKey);
  if (!target) {
    return;
  }
  target.checked = true;
}

async function runOneTapEmergencyFlow(language) {
  const lines = [getText(language, 'emergency.oneTapRunning')];
  renderOneTapStatus(lines);

  const incidentText = scamInput.value.trim() || reportNotes.value.trim();
  if (!incidentText) {
    lines.push(`- ${getText(language, 'emergency.oneTapNeedText')}`);
    renderOneTapStatus(lines);
    return;
  }

  await buildComplaintText(language);
  lines.push(`- ${getText(language, 'emergency.oneTapStepComplaint')}`);
  markChecklistItem('portal');
  renderOneTapStatus(lines);

  const phone = (smsPhoneInput?.value || '').trim();
  if (/^\d{10}$/.test(phone)) {
    try {
      const smsResult = await sendSmsAlertViaApi(phone, incidentText, language);
      const smsLine = formatText(getText(language, 'emergency.oneTapStepSmsSent'), {
        mode: smsResult.mode || 'mock',
        risk: String(smsResult.riskBand || 'medium').toUpperCase(),
      });
      lines.push(`- ${smsLine}`);
    } catch {
      lines.push(`- ${getText(language, 'emergency.oneTapStepSmsFail')}`);
    }
  } else {
    lines.push(`- ${getText(language, 'emergency.oneTapStepSmsSkip')}`);
  }
  renderOneTapStatus(lines);

  markChecklistItem('helpline');
  persistChecklistState();
  window.location.href = 'tel:1930';
  lines.push(`- ${getText(language, 'emergency.oneTapStepCall')}`);
  lines.push(`- ${getText(language, 'emergency.oneTapComplete')}`);
  renderOneTapStatus(lines);
}

function updateConnectivityBadge() {
  if (!connectivityBadge) {
    return;
  }

  const isOnline = navigator.onLine;
  connectivityBadge.textContent = getText(quizState.language, isOnline ? 'connectivity.online' : 'connectivity.offline');
  connectivityBadge.classList.toggle('offline', !isOnline);
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) {
    return;
  }

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js').catch(() => {
      // Non-blocking: offline support is best-effort.
    });
  });
}

function loadChecklistState() {
  const saved = localStorage.getItem('incidentChecklist');
  if (!saved) {
    return;
  }

  const state = JSON.parse(saved);
  incidentCheckboxes.forEach((checkbox) => {
    const key = checkbox.dataset.item;
    checkbox.checked = Boolean(state[key]);
  });
}

function persistChecklistState() {
  const state = {};
  incidentCheckboxes.forEach((checkbox) => {
    state[checkbox.dataset.item] = checkbox.checked;
  });
  localStorage.setItem('incidentChecklist', JSON.stringify(state));
}

function addChatLine(role, text) {
  const line = document.createElement('p');
  line.className = `chat-line ${role}`;
  line.textContent = text;
  quizChat.appendChild(line);
  quizChat.scrollTop = quizChat.scrollHeight;
}

function renderQuestion() {
  const set = quizBank[quizState.language] ?? quizBank.en;
  const current = set[quizState.index];

  if (!current) {
    const resultTemplate = getText(quizState.language, 'quiz.result');
    addChatLine('bot', formatText(resultTemplate, { score: quizState.score, total: set.length }));
    quizOptions.innerHTML = '';
    quizRestart.hidden = false;
    return;
  }

  addChatLine('bot', current.question);
  quizOptions.innerHTML = '';

  current.options.forEach((option, optionIndex) => {
    const optionButton = document.createElement('button');
    optionButton.type = 'button';
    optionButton.className = 'quiz-option';
    optionButton.textContent = option;

    optionButton.addEventListener('click', () => {
      addChatLine('user', option);

      if (optionIndex === current.answer) {
        quizState.score += 1;
        addChatLine('bot', getText(quizState.language, 'quiz.correct'));
      } else {
        addChatLine('bot', getText(quizState.language, 'quiz.wrong'));
      }

      quizState.index += 1;
      renderQuestion();
    });

    quizOptions.appendChild(optionButton);
  });
}

function startQuiz() {
  quizState.index = 0;
  quizState.score = 0;
  quizChat.innerHTML = '';
  quizRestart.hidden = true;

  addChatLine('bot', getText(quizState.language, 'quiz.welcome'));
  renderQuestion();
}

langSelect.addEventListener('change', (event) => {
  quizState.language = event.target.value;
  applyLanguage(quizState.language);
  updateConnectivityBadge();
  startQuiz();
});

if (printButton) {
  printButton.addEventListener('click', () => {
    window.print();
  });
}

analyzeScamButton?.addEventListener('click', async () => {
  const language = quizState.language;
  const text = scamInput.value.trim();

  if (!text) {
    scamResult.classList.remove('safe', 'risky');
    scamResult.dataset.state = 'toolkit.emptyInput';
    scamResult.textContent = getText(language, 'toolkit.emptyInput');
    return;
  }

  try {
    const analysis = await analyzeFraudViaApi(text, language);
    renderScamResult(language, analysis);
  } catch {
    const fallbackAnalysis = analyzeFraudText(text);
    renderScamResult(language, fallbackAnalysis);
    scamResult.textContent = `${getText(language, 'toolkit.apiDown')}\n\n${scamResult.textContent}`;
  }
});

buildReportButton?.addEventListener('click', async () => {
  await buildComplaintText(quizState.language);
});

copyReportButton?.addEventListener('click', async () => {
  const message = reportOutput.textContent.trim();
  if (!message) {
    await buildComplaintText(quizState.language);
  }

  try {
    await navigator.clipboard.writeText(reportOutput.textContent);
    copyReportButton.textContent = getText(quizState.language, 'toolkit.copySuccess');
    setTimeout(() => {
      copyReportButton.textContent = getText(quizState.language, 'toolkit.copyBtn');
    }, 1500);
  } catch {
    copyReportButton.textContent = getText(quizState.language, 'toolkit.copyFail');
    setTimeout(() => {
      copyReportButton.textContent = getText(quizState.language, 'toolkit.copyBtn');
    }, 1500);
  }
});

playVoiceAlertButton?.addEventListener('click', () => {
  const language = quizState.language;
  const text = scamResult.textContent.trim() || getText(language, 'toolkit.resultLow');
  speakAlert(language, text);
});

voiceInputButton?.addEventListener('click', () => {
  const language = quizState.language;
  startVoiceInput(language);
});

sendSmsAlertButton?.addEventListener('click', async () => {
  const language = quizState.language;
  const phone = (smsPhoneInput?.value || '').trim();
  const text = scamInput?.value.trim() || '';

  smsStatus.classList.remove('safe', 'risky');

  if (!/^\d{10}$/.test(phone)) {
    smsStatus.textContent = getText(language, 'toolkit.smsNeedPhone');
    return;
  }

  if (!text) {
    smsStatus.textContent = getText(language, 'toolkit.smsNeedText');
    return;
  }

  smsStatus.textContent = getText(language, 'toolkit.smsSending');

  try {
    const result = await sendSmsAlertViaApi(phone, text, language);
    const riskBand = String(result.riskBand || 'medium').toUpperCase();
    const key = result.mode === 'live' ? 'toolkit.smsSentLive' : 'toolkit.smsSentMock';
    const isRisky = riskBand === 'HIGH';
    smsStatus.classList.add(isRisky ? 'risky' : 'safe');
    smsStatus.textContent = formatText(getText(language, key), { risk: riskBand });
  } catch {
    smsStatus.classList.add('risky');
    smsStatus.textContent = getText(language, 'toolkit.smsFailed');
  }
});

refreshAnalyticsButton?.addEventListener('click', () => {
  refreshAnalytics(quizState.language);
});

runStudioButton?.addEventListener('click', () => {
  buildStudioPlan(quizState.language);
});

resetStudioButton?.addEventListener('click', () => {
  resetStudio(quizState.language);
});

oneTapEmergencyButton?.addEventListener('click', async () => {
  const language = quizState.language;
  oneTapEmergencyButton.disabled = true;

  try {
    await runOneTapEmergencyFlow(language);
  } finally {
    oneTapEmergencyButton.disabled = false;
  }
});

incidentCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener('change', persistChecklistState);
});

quizRestart.addEventListener('click', startQuiz);

loadChecklistState();

applyLanguage('en');
resetStudio('en');
renderOneTapStatus([getText('en', 'emergency.oneTapIdle')]);
updateConnectivityBadge();
window.addEventListener('online', updateConnectivityBadge);
window.addEventListener('offline', updateConnectivityBadge);
registerServiceWorker();
startQuiz();
refreshAnalytics('en');
