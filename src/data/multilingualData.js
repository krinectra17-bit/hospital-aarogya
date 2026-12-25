export const LANGUAGES = [
  { id: 'en', label: 'English' },
  { id: 'mr', label: 'मराठी' },
  { id: 'hi', label: 'हिंदी' },
];

export const RATE_LIST_UI = {
  en: {
    backHome: 'Back to Hospital Home',
    title: 'Multilingual Hospital Rate List',
    subtitle:
      'Sample consultation charges and treatment-wise tariffs across nine clinical categories. Provided strictly for website demonstration.',
    noticeBanner:
      'ILLUSTRATIVE DEMO PRICE – NOT ACTUAL HOSPITAL RATES. Aarogya Multispeciality Hospital is a fictional demo brand; these figures are sample placeholders and not verified billing rates.',
    rateTag: 'ILLUSTRATIVE DEMO PRICE – NOT ACTUAL HOSPITAL RATES.',
    jumpHeading: 'Categories A to I',
    colService: 'Consultation / Treatment',
    colDescription: 'Scope & Details',
    colRate: 'Sample Charge',
    colStatus: 'Rate Classification',
    colAction: 'Action',
    bookCta: 'Request appointment',
    disclaimerFoot:
      'Legal Disclaimer: Every rate shown above is an illustrative demonstration placeholder. No real clinical pricing, insurance coverage guarantee, or statutory billing commitment is implied.',
  },
  mr: {
    backHome: 'मुख्य रुग्णालय पृष्ठावर परत जा',
    title: 'बहुभाषिक रुग्णालय दरपत्रक (Rate List)',
    subtitle:
      'नऊ वैद्यकीय विभागांमधील तपासणी शुल्क आणि उपचारनिहाय नमुना दर. हे दर केवळ वेबसाइट प्रात्यक्षिकासाठी दिले आहेत.',
    noticeBanner:
      'ILLUSTRATIVE DEMO PRICE – NOT ACTUAL HOSPITAL RATES. प्रात्यक्षिक नमुना दर – हे वास्तविक रुग्णालय दर नाहीत. आरोग्य मल्टीस्पेशालिटी हॉस्पिटल हा एक काल्पनिक डेमो ब्रँड आहे.',
    rateTag: 'प्रात्यक्षिक नमुना दर – हे वास्तविक रुग्णालय दर नाहीत (ILLUSTRATIVE DEMO PRICE – NOT ACTUAL HOSPITAL RATES.)',
    jumpHeading: 'श्रेणी A ते I',
    colService: 'तपासणी / उपचार सेवा',
    colDescription: 'सेवेचे स्वरूप व माहिती',
    colRate: 'नमुना शुल्क',
    colStatus: 'दर वर्गीकरण',
    colAction: 'कृती',
    bookCta: 'भेट निश्चित करा',
    disclaimerFoot:
      'कायदेशीर अस्वीकरण: येथे दर्शवलेले सर्व दर केवळ प्रात्यक्षिक नमुना आहेत. हे वास्तविक रुग्णालयाचे दरपत्रक किंवा वैधानिक बिलिंग हमी नाही.',
  },
  hi: {
    backHome: 'मुख्य अस्पताल पृष्ठ पर लौटें',
    title: 'बहुभाषी अस्पताल दर सूची (Rate List)',
    subtitle:
      'नौ चिकित्सा श्रेणियों के अंतर्गत परामर्श शुल्क और उपचार-वार उदाहरणार्थ दरें। यह जानकारी केवल वेबसाइट प्रदर्शन के लिए है।',
    noticeBanner:
      'ILLUSTRATIVE DEMO PRICE – NOT ACTUAL HOSPITAL RATES. उदाहरणार्थ डेमो मूल्य – ये वास्तविक अस्पताल की दरें नहीं हैं। आरोग्य मल्टीस्पेशलिटी हॉस्पिटल एक काल्पनिक डेमो ब्रांड है।',
    rateTag: 'उदाहरणार्थ डेमो मूल्य – ये वास्तविक अस्पताल की दरें नहीं हैं (ILLUSTRATIVE DEMO PRICE – NOT ACTUAL HOSPITAL RATES.)',
    jumpHeading: 'श्रेणियां A से I',
    colService: 'परामर्श / उपचार सेवा',
    colDescription: 'विवरण एवं शामिल जांच',
    colRate: 'नमुना शुल्क',
    colStatus: 'दर वर्गीकरण',
    colAction: 'कार्रवाई',
    bookCta: 'अपॉइंटमेंट अनुरोध करें',
    disclaimerFoot:
      'कानूनी अस्वीकरण: ऊपर दिखाई गई सभी दरें केवल उदाहरणार्थ डेमो प्लेसहोल्डर हैं। यह वास्तविक अस्पताल शुल्क या आधिकारिक बिलिंग प्रतिबद्धता नहीं है।',
  },
};

export const MULTILINGUAL_RATE_CATEGORIES = [
  {
    id: 'cat-a',
    code: 'A',
    departmentId: 'general-medicine',
    title: {
      en: 'A. Consultation',
      mr: 'A. बाह्यरुग्ण सल्लामसलत (Consultation)',
      hi: 'A. बाह्य रोगी परामर्श (Consultation)',
    },
    items: [
      {
        id: 'gen-physician',
        price: '₹600',
        name: {
          en: 'General Physician Consultation',
          mr: 'जनरल फिजिशियन सल्लामसलत',
          hi: 'जनरल फिजिशियन परामर्श',
        },
        description: {
          en: 'Initial clinical history review, vitals evaluation, and outpatient treatment advice.',
          mr: 'प्राथमिक आरोग्य तपासणी, रक्तदाब व लक्षणांचे मूल्यांकन आणि बाह्यरुग्ण सल्ला.',
          hi: 'प्राथमिक स्वास्थ्य जांच, लक्षणों का मूल्यांकन और ओपीडी उपचार सलाह।',
        },
      },
      {
        id: 'specialist-consult',
        price: '₹1,100',
        name: {
          en: 'Specialist Consultation',
          mr: 'तज्ज्ञ डॉक्टर सल्लामसलत',
          hi: 'विशेषज्ञ चिकित्सक परामर्श',
        },
        description: {
          en: 'Focused consultation with a super-specialist consultant and diagnostic review.',
          mr: 'विभागप्रमुख किंवा तज्ज्ञ डॉक्टरांमार्फत सखोल तपासणी आणि अहवाल परीक्षण.',
          hi: 'संबंधित विभाग के वरिष्ठ विशेषज्ञ द्वारा विस्तृत जांच और रिपोर्ट समीक्षा।',
        },
      },
      {
        id: 'followup-consult',
        price: '₹400',
        name: {
          en: 'Follow-up Consultation',
          mr: 'फॉलो-अप तपासणी सल्ला',
          hi: 'फॉलो-अप (अनुवर्ती) परामर्श',
        },
        description: {
          en: 'Scheduled review within 7 days of primary OPD visit to evaluate test results and recovery.',
          mr: 'पहिल्या भेटीनंतर ७ दिवसांच्या आत तपासणी अहवाल पाहणे व औषधोपचार आढावा.',
          hi: 'प्रारंभिक ओपीडी विजिट के 7 दिनों के भीतर जांच रिपोर्ट और स्वास्थ्य प्रगति की समीक्षा।',
        },
      },
    ],
  },
  {
    id: 'cat-b',
    code: 'B',
    departmentId: 'cardiology',
    title: {
      en: 'B. Cardiology',
      mr: 'B. हृदयरोग विभाग (Cardiology)',
      hi: 'B. हृदय रोग विभाग (Cardiology)',
    },
    items: [
      {
        id: 'ecg',
        price: '₹450',
        name: {
          en: 'ECG',
          mr: 'ईसीजी (ECG - हृदय विद्युत आलेख)',
          hi: 'ईसीजी (ECG - हृदय विद्युत जांच)',
        },
        description: {
          en: '12-lead digital resting electrocardiogram tracing with screening interpretation.',
          mr: 'हृदयाच्या ठोक्यांची १२-लीड डिजिटल ईसीजी तपासणी व प्राथमिक निरीक्षण.',
          hi: 'हृदय की लय और गति की 12-लीड डिजिटल ईसीजी जांच एवं रिपोर्ट।',
        },
      },
      {
        id: '2d-echo',
        price: '₹2,600',
        name: {
          en: '2D Echo',
          mr: '२डी इको (2D Echocardiography)',
          hi: '2डी इको (2D Echocardiography)',
        },
        description: {
          en: 'Colour Doppler echocardiography assessing heart chambers, valves, and pumping function.',
          mr: 'हृदयाचे कप्पे, झडपा आणि कार्यक्षमतेची कलर डॉपलर २डी इको तपासणी.',
          hi: 'हृदय के कक्षों, वाल्व और पंपिंग क्षमता की कलर डॉपलर 2डी इको जांच।',
        },
      },
      {
        id: 'cardiac-consult',
        price: '₹1,200',
        name: {
          en: 'Cardiac Consultation',
          mr: 'हृदयरोग तज्ज्ञ सल्लामसलत',
          hi: 'हृदय रोग विशेषज्ञ परामर्श',
        },
        description: {
          en: 'Comprehensive cardiologist evaluation for chest discomfort, hypertension, or rhythm care.',
          mr: 'छातीत दुखणे, उच्च रक्तदाब किंवा हृदयरोग जोखमीसाठी हृदयरोग तज्ज्ञांचा सल्ला.',
          hi: 'सीने में तकलीफ, उच्च रक्तचाप या हृदय जोखिम के लिए कार्डियोलॉजिस्ट परामर्श।',
        },
      },
    ],
  },
  {
    id: 'cat-c',
    code: 'C',
    departmentId: 'orthopaedics',
    title: {
      en: 'C. Orthopaedics',
      mr: 'C. अस्थिरोग विभाग (Orthopaedics)',
      hi: 'C. हड्डी एवं जोड़ रोग विभाग (Orthopaedics)',
    },
    items: [
      {
        id: 'xray',
        price: '₹650',
        name: {
          en: 'X-Ray',
          mr: 'डिजिटल एक्स-रे (X-Ray)',
          hi: 'डिजिटल एक्स-रे (X-Ray)',
        },
        description: {
          en: 'Single-region digital bone or joint radiograph (AP/Lateral view) with radiologist note.',
          mr: 'हाड किंवा सांध्याचा डिजिटल एक्स-रे (एपी/लॅटरल) व रेडिओलॉजिस्ट अहवाल.',
          hi: 'हड्डी या जोड़ का डिजिटल एक्स-रे (एपी/लैटरल) और रेडियोलॉजिस्ट रिपोर्ट।',
        },
      },
      {
        id: 'fracture-consult',
        price: '₹1,050',
        name: {
          en: 'Fracture Consultation',
          mr: 'अस्थिभंग (फ्रॅक्चर) सल्लामसलत',
          hi: 'फ्रैक्चर (हड्डी टूटने) का परामर्श',
        },
        description: {
          en: 'Orthopaedic trauma assessment, alignment check, and splint/cast planning (consumables extra).',
          mr: 'हाड मोडल्यास अस्थिरोग तज्ज्ञांकडून तपासणी आणि प्लास्टर/बँडेज नियोजन (साहित्य स्वतंत्र).',
          hi: 'चोट या फ्रैक्चर की विशेषज्ञ जांच और प्लास्टर/सपोर्ट योजना (सामग्री शुल्क अलग)।',
        },
      },
      {
        id: 'joint-consult',
        price: '₹1,100',
        name: {
          en: 'Joint Consultation',
          mr: 'सांधेदुखी व सांधेरोपण सल्ला',
          hi: 'जोड़ों के दर्द एवं प्रत्यारोपण परामर्श',
        },
        description: {
          en: 'Specialist evaluation for knee, hip, or shoulder arthritis and mobility rehabilitation.',
          mr: 'गुडघे, खुबा किंवा खांद्याच्या सांधेदुखीसाठी तपासणी व फिजिओथेरपी मार्गदर्शन.',
          hi: 'घुटने, कूल्हे या कंधे के गठिया और गतिशीलता पुनर्वास के लिए विशेषज्ञ परामर्श।',
        },
      },
    ],
  },
  {
    id: 'cat-d',
    code: 'D',
    departmentId: 'gynaecology',
    title: {
      en: 'D. Gynaecology',
      mr: 'D. स्त्रीरोग व प्रसूती विभाग (Gynaecology)',
      hi: 'D. स्त्री एवं प्रसूति रोग विभाग (Gynaecology)',
    },
    items: [
      {
        id: 'gynaec-consult',
        price: '₹950',
        name: {
          en: 'Gynaec Consultation',
          mr: 'स्त्रीरोग तज्ज्ञ सल्लामसलत',
          hi: 'स्त्री रोग विशेषज्ञ परामर्श',
        },
        description: {
          en: 'Outpatient antenatal, menstrual, hormonal, or preventive gynaecological consultation.',
          mr: 'गर्भधारणा, मासिक पाळी, संप्रेरक संतुलन आणि महिला आरोग्यविषयक तज्ज्ञ सल्ला.',
          hi: 'गर्भावस्था जांच, मासिक धर्म, हार्मोनल स्वास्थ्य और महिला रोग परामर्श।',
        },
      },
      {
        id: 'ultrasound',
        price: '₹1,800',
        name: {
          en: 'Ultrasound',
          mr: 'सोनोग्राफी / अल्ट्रासाऊंड (Ultrasound)',
          hi: 'अल्ट्रासाउंड / सोनोग्राफी (Ultrasound)',
        },
        description: {
          en: 'Diagnostic pelvic or obstetric ultrasound scan conducted by a qualified sonologist.',
          mr: 'गर्भाशय किंवा प्रसूतीपूर्व तपासणीसाठी सोनोग्राफी स्कॅन आणि छापील अहवाल.',
          hi: 'पेल्विक या प्रसूति जांच के लिए डायग्नोस्टिक अल्ट्रासाउंड स्कैन एवं रिपोर्ट।',
        },
      },
      {
        id: 'womens-health',
        price: '₹1,500',
        name: {
          en: "Basic Women's Health Services",
          mr: 'मूलभूत महिला आरोग्य सेवा पॅकेज',
          hi: 'बुनियादी महिला स्वास्थ्य सेवाएं',
        },
        description: {
          en: 'Outpatient cervical screening consultation, anaemia check, and wellness counselling.',
          mr: 'गर्भाशय मुख तपासणी सल्ला, हिमोग्लोबिन तपासणी आणि प्रतिबंधात्मक आरोग्य मार्गदर्शन.',
          hi: 'सर्वाइकल स्क्रीनिंग परामर्श, हीमोग्लोबिन जांच और निवारक स्वास्थ्य मार्गदर्शन।',
        },
      },
    ],
  },
  {
    id: 'cat-e',
    code: 'E',
    departmentId: 'dermatology',
    title: {
      en: 'E. Dermatology',
      mr: 'E. त्वचाविकार विभाग (Dermatology)',
      hi: 'E. चर्म एवं त्वचा रोग विभाग (Dermatology)',
    },
    items: [
      {
        id: 'skin-consult',
        price: '₹850',
        name: {
          en: 'Skin Consultation',
          mr: 'त्वचाविकार तज्ज्ञ सल्लामसलत',
          hi: 'त्वचा रोग विशेषज्ञ परामर्श',
        },
        description: {
          en: 'Clinical dermatology check-up for allergies, eczema, fungal conditions, and hair health.',
          mr: 'त्वचेची अ‍ॅलर्जी, इसब, बुरशीजन्य संसर्ग आणि केस गळतीवर तज्ज्ञ डॉक्टरांचा सल्ला.',
          hi: 'त्वचा एलर्जी, एक्जिमा, संक्रमण और बालों की समस्याओं के लिए विशेषज्ञ जांच।',
        },
      },
      {
        id: 'acne-consult',
        price: '₹950',
        name: {
          en: 'Acne Treatment Consultation',
          mr: 'मुरुम व डाग उपचार सल्ला',
          hi: 'मुंहासे (Acne) उपचार परामर्श',
        },
        description: {
          en: 'Targeted skin assessment for hormonal or persistent acne and topical regimen planning.',
          mr: 'चेहऱ्यावरील मुरुमे, डाग आणि त्वचेच्या प्रकारानुसार वैद्यकीय उपचार नियोजन.',
          hi: 'मुंहासों के कारणों का आकलन और त्वचा के अनुसार चिकित्सीय उपचार योजना।',
        },
      },
      {
        id: 'skin-procedures',
        price: '₹2,200',
        name: {
          en: 'Skin Procedures',
          mr: 'त्वचाविषयक बाह्यरुग्ण प्रक्रिया',
          hi: 'त्वचा संबंधी माइनर प्रक्रियाएं',
        },
        description: {
          en: 'Illustrative outpatient dermatology procedure charge (skin tag removal or biopsy bay).',
          mr: 'चामखीळ काढणे किंवा स्किन बायोप्सीसारख्या छोट्या बाह्यरुग्ण प्रक्रियांसाठी नमुना दर.',
          hi: 'स्किन टैग हटाने या बायोप्सी जैसी छोटी ओपीडी प्रक्रियाओं का उदाहरणार्थ शुल्क।',
        },
      },
    ],
  },
  {
    id: 'cat-f',
    code: 'F',
    departmentId: 'paediatrics',
    title: {
      en: 'F. Paediatrics',
      mr: 'F. बालरोग विभाग (Paediatrics)',
      hi: 'F. बाल रोग विभाग (Paediatrics)',
    },
    items: [
      {
        id: 'child-consult',
        price: '₹950',
        name: {
          en: 'Child Consultation',
          mr: 'बालरोग तज्ज्ञ तपासणी सल्ला',
          hi: 'बाल रोग विशेषज्ञ परामर्श',
        },
        description: {
          en: 'Outpatient paediatric check-up covering growth monitoring, nutrition, and acute illness.',
          mr: 'लहान मुलांची वाढ, पोषण, ताप किंवा श्वसन तक्रारींसाठी बालरोग तज्ज्ञ तपासणी.',
          hi: 'बच्चों के विकास, पोषण, बुखार या मौसमी बीमारियों के लिए बाल रोग जांच।',
        },
      },
      {
        id: 'vaccination-charges',
        price: '₹350',
        name: {
          en: 'Vaccination Administration Charges',
          mr: 'लसीकरण प्रशासन सेवा शुल्क',
          hi: 'टीकाकरण प्रशासन शुल्क (वैक्सीन अलग)',
        },
        description: {
          en: 'Cold-chain verified nursing administration & schedule record update (vaccine vial charged separately).',
          mr: 'शीत साखळीत जतन केलेल्या लसीचे सुरक्षित इंजेक्शन व लसीकरण नोंद अद्ययावत करणे (लस शुल्क स्वतंत्र).',
          hi: 'सुरक्षित नर्सिंग टीकाकरण और टीका रिकॉर्ड अपडेट (वैक्सीन की कीमत अलग से देय)।',
        },
      },
    ],
  },
  {
    id: 'cat-g',
    code: 'G',
    departmentId: 'general-medicine',
    title: {
      en: 'G. General Diagnostics',
      mr: 'G. सामान्य प्रयोगशाळा तपासण्या (Diagnostics)',
      hi: 'G. सामान्य पैथोलॉजी एवं जांच (Diagnostics)',
    },
    items: [
      {
        id: 'cbc',
        price: '₹400',
        name: {
          en: 'CBC',
          mr: 'सीबीसी रक्त तपासणी (CBC)',
          hi: 'सीबीसी रक्त जांच (Complete Blood Count)',
        },
        description: {
          en: 'Complete Blood Count measuring haemoglobin, white blood cells, and platelet levels.',
          mr: 'हिमोग्लोबिन, पांढऱ्या पेशी आणि प्लेटलेट्स मोजण्यासाठी संपूर्ण रक्त तपासणी.',
          hi: 'हीमोग्लोबिन, श्वेत रक्त कणिकाओं और प्लेटलेट्स की संपूर्ण रक्त जांच।',
        },
      },
      {
        id: 'blood-sugar',
        price: '₹220',
        name: {
          en: 'Blood Sugar',
          mr: 'रक्तातील साखर तपासणी (Blood Sugar)',
          hi: 'ब्लड शुगर (रक्त शर्करा) जांच',
        },
        description: {
          en: 'Fasting or post-prandial venous blood glucose estimation via automated analyser.',
          mr: 'उपाशीपोटी किंवा जेवणानंतरची रक्तातील साखरेची अचूक प्रयोगशाळा तपासणी.',
          hi: 'खाली पेट या भोजन के बाद रक्त में ग्लूकोज के स्तर की प्रयोगशाला जांच।',
        },
      },
      {
        id: 'thyroid-profile',
        price: '₹750',
        name: {
          en: 'Thyroid Profile',
          mr: 'थायरॉईड तपासणी (T3, T4, TSH)',
          hi: 'थायरॉइड प्रोफाइल (T3, T4, TSH)',
        },
        description: {
          en: 'Standard outpatient thyroid hormone panel assessing T3, T4, and TSH levels.',
          mr: 'थायरॉईड ग्रंथीच्या कार्याचे मूल्यांकन करण्यासाठी टी३, टी४ आणि टीएसएच तपासणी.',
          hi: 'थायरॉइड ग्रंथि के संतुलन की जांच के लिए T3, T4 और TSH पैनल।',
        },
      },
      {
        id: 'urine-test',
        price: '₹280',
        name: {
          en: 'Urine Test',
          mr: 'मूत्र तपासणी (Urine Routine)',
          hi: 'यूरिन रूटीन एवं माइक्रोस्कोपी जांच',
        },
        description: {
          en: 'Routine physical, chemical, and microscopic urinalysis for infection or metabolic screening.',
          mr: 'मूत्रमार्गाचा संसर्ग व प्राथमिक तपासणीसाठी संपूर्ण मूत्र विश्लेषण.',
          hi: 'संक्रमण या सामान्य स्वास्थ्य जांच के लिए यूरिन का रासायनिक और सूक्ष्म परीक्षण।',
        },
      },
    ],
  },
  {
    id: 'cat-h',
    code: 'H',
    departmentId: 'dentistry',
    title: {
      en: 'H. Dental',
      mr: 'H. दंत चिकित्सा विभाग (Dental)',
      hi: 'H. दंत चिकित्सा विभाग (Dental)',
    },
    items: [
      {
        id: 'dental-consult',
        price: '₹500',
        name: {
          en: 'Dental Consultation',
          mr: 'दंत तपासणी व सल्लामसलत',
          hi: 'दंत चिकित्सक परामर्श',
        },
        description: {
          en: 'Oral cavity examination, caries assessment, and gum hygiene consultation.',
          mr: 'दातांची कीड, हिरड्यांचे आरोग्य आणि तोंडाची संपूर्ण दंत तपासणी.',
          hi: 'दांतों में कैविटी, मसूड़ों के स्वास्थ्य और मौखिक जांच का परामर्श।',
        },
      },
      {
        id: 'dental-scaling',
        price: '₹1,200',
        name: {
          en: 'Scaling',
          mr: 'दातांची स्वच्छता व स्केलिंग (Scaling)',
          hi: 'दांतों की सफाई एवं स्केलिंग (Scaling)',
        },
        description: {
          en: 'Ultrasonic plaque and tartar removal with routine polishing for healthy gums.',
          mr: 'अल्ट्रासोनिक यंत्राद्वारे दातांवरील किटण व डाग स्वच्छ करण्याची प्रक्रिया.',
          hi: 'अल्ट्रासोनिक तकनीक से दांतों की पपड़ी, प्लाक और दाग हटाने की सफाई।',
        },
      },
      {
        id: 'tooth-extraction',
        price: '₹1,400',
        name: {
          en: 'Tooth Extraction',
          mr: 'दात काढण्याची प्रक्रिया (Extraction)',
          hi: 'दांत निकालने की प्रक्रिया (Extraction)',
        },
        description: {
          en: 'Simple non-surgical extraction under local anaesthesia (impacted wisdom tooth excluded).',
          mr: 'स्थानिक भूल देऊन खराब झालेला दात सुरक्षितपणे काढण्याची साधी प्रक्रिया.',
          hi: 'लोकल एनेस्थीसिया के साथ सामान्य खराब दांत को सुरक्षित रूप से निकालना।',
        },
      },
    ],
  },
  {
    id: 'cat-i',
    code: 'I',
    departmentId: 'neurology',
    title: {
      en: 'I. Neurology',
      mr: 'I. मज्जारोग विभाग (Neurology)',
      hi: 'I. तंत्रिका रोग विभाग (Neurology)',
    },
    items: [
      {
        id: 'neuro-consult',
        price: '₹1,400',
        name: {
          en: 'Neurology Consultation',
          mr: 'मेंदू व मज्जारोग तज्ज्ञ सल्ला',
          hi: 'न्यूरोलॉजी (मस्तिष्क एवं तंत्रिका) परामर्श',
        },
        description: {
          en: 'Specialist evaluation for migraine, seizures, stroke follow-up, and spine nerve symptoms.',
          mr: 'अर्धशिशी, फिट्स, पक्षाघात आणि मणक्याच्या नसांच्या तक्रारींसाठी तज्ज्ञ तपासणी.',
          hi: 'माइग्रेन, दौरे, स्ट्रोक फॉलो-अप और नसों से जुड़ी समस्याओं का विशेषज्ञ मूल्यांकन।',
        },
      },
      {
        id: 'eeg',
        price: '₹2,400',
        name: {
          en: 'EEG',
          mr: 'ईईजी (EEG - मेंदू विद्युत तपासणी)',
          hi: 'ईईजी (EEG - मस्तिष्क विद्युत जांच)',
        },
        description: {
          en: 'Digital electroencephalogram recording brainwave activity for seizure and sleep clinics.',
          mr: 'मेंदूतील विद्युत लहरींची नोंद घेणारी डिजिटल ईईजी तपासणी व रिपोर्ट.',
          hi: 'मस्तिष्क की विद्युत तरंगों की रिकॉर्डिंग के लिए डिजिटल ईईजी जांच एवं रिपोर्ट।',
        },
      },
    ],
  },
];

export const PATIENT_RIGHTS_CHARTER = {
  en: {
    heading: 'Patient Rights & Responsibilities Charter',
    subheading:
      'Illustrative patient charter outlining care expectations, consent standards, privacy, and shared hospital responsibilities.',
    rightsHeading: 'Your Rights as a Patient',
    responsibilitiesHeading: 'Patient & Family Responsibilities',
    rights: [
      'Receive respectful, compassionate clinical care regardless of age, background, gender, or financial status.',
      'Be informed in plain language about your diagnosis, proposed investigations, treatment alternatives, and expected recovery.',
      'Give informed written consent prior to any surgical, diagnostic, or high-risk medical intervention, or decline recommended care.',
      'Receive a clear itemised estimate before planned procedures and transparent billing breakdowns during inpatient stays.',
      'Expect strict confidentiality of medical records, diagnostic images, and personal health communications.',
      'Request a second clinical opinion or access copies of your discharge summary and diagnostic reports without delay.',
    ],
    responsibilities: [
      'Share complete and accurate details of your medical history, current medications, allergies, and prior hospitalisations.',
      'Follow agreed clinical instructions, medication schedules, and scheduled follow-up reviews, or inform your doctor if unable to comply.',
      'Ask questions whenever a treatment instruction, medication dose, or consent document feels unclear.',
      'Respect hospital infection-control protocols, visiting hours, and quiet zones meant for resting ICU and ward patients.',
      'Treat doctors, nurses, allied health staff, and fellow patients with courtesy and patience.',
      'Settle estimated deposits and verified hospital invoices transparently as briefed during admission.',
    ],
  },
  mr: {
    heading: 'रुग्णांचे हक्क आणि जबाबदाऱ्या सनद',
    subheading:
      'रुग्णांची काळजी, संमती, गोपनीयता आणि परस्पर सहकार्याचे प्रात्यक्षिक रुग्णालय मार्गदर्शक तत्त्वे.',
    rightsHeading: 'रुग्ण म्हणून तुमचे हक्क',
    responsibilitiesHeading: 'रुग्ण व नातेवाईकांच्या जबाबदाऱ्या',
    rights: [
      'वय, लिंग, पार्श्वभूमी किंवा आर्थिक स्थितीचा भेदभाव न करता सन्मानपूर्वक व सहानुभूतीपूर्ण वैद्यकीय उपचार मिळण्याचा हक्क.',
      'निदान, सुचवलेल्या तपासण्या, उपचारांचे पर्याय आणि अपेक्षित बरे होण्याचा कालावधी साध्या भाषेत समजावून घेण्याचा हक्क.',
      'कोणत्याही शस्त्रक्रियेपूर्वी किंवा मोठ्या तपासणीपूर्वी लेखी संमती देण्याचा किंवा उपचार नाकारण्याचा हक्क.',
      'नियोजित उपचारांपूर्वी खर्चाचा स्पष्ट अंदाज आणि रुग्णालयात दाखल असताना सविस्तर बिल तपशील मिळण्याचा हक्क.',
      'वैद्यकीय नोंदी, तपासणी अहवाल आणि वैयक्तिक आरोग्य माहितीची संपूर्ण गोपनीयता राखली जाण्याचा हक्क.',
      'दुसरे वैद्यकीय मत (Second Opinion) घेण्याचा आणि डिस्चार्ज सारांश व अहवालांच्या प्रती वेळेत मिळवण्याचा हक्क.',
    ],
    responsibilities: [
      'पूर्वीचे आजार, सध्या सुरू असलेली औषधे, अ‍ॅलर्जी आणि मागील शस्त्रक्रियांची संपूर्ण व अचूक माहिती डॉक्टरांना देणे.',
      'डॉक्टरांनी दिलेल्या औषधांच्या वेळा आणि फॉलो-अप सूचनांचे पालन करणे, किंवा अडचण असल्यास त्वरित कळवणे.',
      'औषधांचे प्रमाण, उपचार पद्धती किंवा संमतीपत्रातील कोणतीही बाब अस्पष्ट वाटल्यास मोकळेपणाने प्रश्न विचारणे.',
      'रुग्णालयाचे संसर्ग नियंत्रण नियम, भेटीच्या वेळा आणि अतिदक्षता विभागातील (ICU) शांतता पाळणे.',
      'डॉक्टर, परिचारिका, कर्मचारी आणि इतर रुग्णांशी सौजन्याने व संयमाने वागणे.',
      'भरती प्रक्रियेनुसार अंदाजित अनामत रक्कम व प्रमाणित रुग्णालय बिलांची वेळेवर पूर्तता करणे.',
    ],
  },
  hi: {
    heading: 'रोगी अधिकार एवं उत्तरदायित्व चार्टर',
    subheading:
      'उपचार अपेक्षाओं, सूचित सहमति, गोपनीयता और अस्पताल में पारस्परिक सहयोग का उदाहरणार्थ रोगी चार्टर।',
    rightsHeading: 'एक रोगी के रूप में आपके अधिकार',
    responsibilitiesHeading: 'रोगी एवं परिवार के उत्तरदायित्व',
    rights: [
      'आयु, पृष्ठभूमि, लिंग या आर्थिक स्थिति के भेदभाव के बिना सम्मानजनक और संवेदनशील चिकित्सा देखभाल पाने का अधिकार।',
      'अपने निदान, प्रस्तावित जांचों, उपचार के विकल्पों और संभावित रिकवरी के बारे में सरल भाषा में जानकारी पाने का अधिकार।',
      'किसी भी सर्जरी या बड़े परीक्षण से पहले सूचित लिखित सहमति देने, या सुझाए गए उपचार को अस्वीकार करने का अधिकार।',
      'नियोजित प्रक्रिया से पहले स्पष्ट खर्च का अनुमान और भर्ती के दौरान विस्तृत आइटमाइज्ड बिल प्राप्त करने का अधिकार।',
      'चिकित्सा रिकॉर्ड, जांच रिपोर्ट और व्यक्तिगत स्वास्थ्य जानकारी की पूर्ण गोपनीयता बनाए रखने का अधिकार।',
      'दूसरी चिकित्सकीय राय (Second Opinion) लेने तथा डिस्चार्ज सारांश व रिपोर्ट की प्रतियां समय पर प्राप्त करने का अधिकार।',
    ],
    responsibilities: [
      'अपने पूर्व रोगों, वर्तमान दवाओं, एलर्जी और पिछली सर्जरी का पूरा एवं सही विवरण चिकित्सक के साथ साझा करना।',
      'निर्धारित दवाओं, उपचार निर्देशों और फॉलो-अप अपॉइंटमेंट का पालन करना, या असमर्थ होने पर डॉक्टर को सूचित करना।',
      'यदि कोई उपचार निर्देश, दवा की खुराक या सहमति पत्र स्पष्ट न लगे, तो बेझिझक प्रश्न पूछना।',
      'अस्पताल के संक्रमण नियंत्रण नियमों, मिलने के समय और आईसीयू तथा वार्ड की शांति का सम्मान करना।',
      'चिकित्सकों, नर्सिंग स्टाफ, कर्मचारियों और अन्य रोगियों के साथ विनम्रता और धैर्य से व्यवहार करना।',
      'भर्ती के समय बताई गई प्रक्रिया के अनुसार अनुमानित जमा राशि और सत्यापित अस्पताल बिल का समय पर भुगतान करना।',
    ],
  },
};

export const HOSPITAL_REGISTRATION_DEMO = {
  heading: 'Hospital Registration & Statutory Placeholder',
  badge: 'ILLUSTRATIVE DEMO PLACEHOLDER – NOT AN OFFICIAL DOCUMENT',
  summary:
    'This display area illustrates how a hospital presents statutory clinical establishment details on its patient portal. No official regulatory compliance, government registration, or third-party accreditation is claimed by this fictional demonstration website.',
  certificateTitle: 'Illustrative Clinical Establishment Display (Demo Template)',
  fields: [
    { label: 'Hospital Brand (Demo)', value: 'Aarogya Multispeciality Hospital (Fictional)' },
    { label: 'Sample Reference ID', value: 'DEMO-REG-PLACEHOLDER-000 (Illustrative Only)' },
    { label: 'Registration Authority Field', value: '[Placeholder for State Clinical Establishment Authority]' },
    { label: 'Facility Classification', value: 'Multispeciality Tertiary Care Template (Demo)' },
    { label: 'Validity / Renewal Field', value: '[Placeholder Validity Window]' },
    { label: 'Verification Note', value: 'Not a real or verifiable statutory credential' },
  ],
};

export const TRANSPARENT_BILLING_DATA = {
  heading: 'Transparent Billing & Itemised Cost Information',
  intro:
    'Clear financial communication begins before admission. Below is our illustrative billing structure showing how outpatient charges, treatment estimates, and hospital invoices are structured.',
  itemisedParts: [
    {
      component: 'Consultation & Physician Visits',
      detail: 'Single transparent fee per OPD slot or scheduled inpatient clinical round.',
    },
    {
      component: 'Diagnostics & Laboratory Services',
      detail: 'Every scan, blood test, or cardiac investigation is billed strictly against published tariffs.',
    },
    {
      component: 'Bed, Nursing & Ward Utilities',
      detail: 'Categorised clearly by room tier (General Ward, Twin Sharing, Single Private, or ICU).',
    },
    {
      component: 'Surgical Theatre, Pharmacy & Consumables',
      detail: 'Itemised by individual implant, sterile pack, and pharmacy batch at standard printed rates.',
    },
  ],
  treatmentEstimates: [
    {
      treatment: 'Diagnostic Cardiology Package (ECG + 2D Echo + Consult)',
      setting: 'Outpatient Day Visit',
      range: '₹4,250 to ₹4,500 (Illustrative Demo)',
    },
    {
      treatment: 'Uncomplicated Laparoscopic Daycare Procedure (Template)',
      setting: '24-Hour Stay / General or Twin Ward',
      range: '₹42,000 to ₹58,000 (Illustrative Demo)',
    },
    {
      treatment: 'Orthopaedic Fracture Fixation (Routine Implant Template)',
      setting: '2 to 3 Day Stay',
      range: '₹55,000 to ₹78,000 (Illustrative Demo)',
    },
    {
      treatment: 'Targeted Systemic Oncology Daycare Infusion Bay',
      setting: 'Daycare Chair (Drugs Extra)',
      range: '₹3,200 per session (Illustrative Demo)',
    },
  ],
  commitments: [
    'Written pre-admission financial counselling prior to planned surgical admissions.',
    'Daily running inpatient cost summary provided upon family request at the billing desk.',
    'No unitemised miscellaneous bundles on final discharge billing summaries.',
  ],
  faqs: [
    {
      q: 'Why do final inpatient bills differ from outpatient consultation tariffs?',
      a: 'Outpatient consultations have fixed single-visit sample tariffs, whereas inpatient care varies with room category, length of ICU/ward stay, surgical consumables, and specific medicines prescribed.',
    },
    {
      q: 'Can families request an itemised bill copy before discharge?',
      a: 'Yes. In a transparent hospital billing workflow, patients and nominated family members can review running itemised summaries daily at the billing counter.',
    },
    {
      q: 'Are the rates shown on this website actual prices at Aarogya Hospital?',
      a: 'No. Aarogya Multispeciality Hospital is a fictional demonstration brand, and every price displayed across the site is an illustrative demo placeholder.',
    },
    {
      q: 'Does room category change consultation and diagnostic tariffs?',
      a: 'In transparent billing schedules, diagnostic tests remain clearly published while bed, nursing, and procedure package tiers adjust according to the chosen ward category.',
    },
  ],
};
