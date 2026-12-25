export const HOSPITAL_INFO = {
  name: 'Aarogya Multispeciality Hospital',
  shortName: 'Aarogya',
  tagline: 'Coordinated multispeciality hospital care',
  demoBanner:
    'Illustrative demo website: doctor profiles, credentials, tariffs, addresses, and testimonials are fictional placeholders.',
  address: {
    line1: '142 Residency Road Extension, Sector IV (Fictional Demo Campus)',
    line2: 'Bengaluru 560038, Karnataka',
    hours: 'Outpatient Clinics: Mon to Sat, 08:00 to 20:00 | Emergency & Trauma: Open 24 hours',
  },
  phones: {
    emergencyDisplay: '+91 8000 108 911',
    emergencyHref: 'tel:+918000108911',
    appointmentsDisplay: '+91 8000 240 500',
    appointmentsHref: 'tel:+918000240500',
    whatsappNumber: '919000012345',
    whatsappDisplay: '+91 90000 12345',
  },
  email: 'appointments@aarogya-demo.example',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Departments', href: '#departments' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Patient Information', href: '#patient-info' },
  { label: 'Contact', href: '#contact' },
];

export const OVERVIEW_STATS = [
  {
    value: '320',
    unit: 'Beds',
    label: 'Illustrative inpatient and intensive care capacity',
  },
  {
    value: '14',
    unit: 'Specialities',
    label: 'Coordinated medical and surgical departments',
  },
  {
    value: '8',
    unit: 'Theatres',
    label: 'HEPA-filtered modular surgical suites',
  },
  {
    value: '24/7',
    unit: 'Emergency',
    label: 'Trauma triage, cath lab, and acute stroke readiness',
  },
];

export const DEPARTMENTS = [
  {
    id: 'cardiology',
    name: 'Cardiology & Heart Care',
    wing: 'East Clinical Block, Level 2',
    summary:
      'Preventive cardiac assessment, coronary angiography, structural heart interventions, and post-operative rehabilitation under one clinical team.',
    conditions: [
      'Coronary artery disease and angina evaluation',
      'Heart rhythm disorders and pacemaker clinic',
      'Valvular heart conditions and heart failure follow-up',
      'Resistant hypertension and lipid risk management',
    ],
    diagnostics: [
      'Biplane Digital Cardiac Catheterization Lab',
      '3D Transthoracic and Stress Echocardiography',
      '24-Hour Holter and Ambulatory BP Monitoring',
    ],
    leadDoctorId: 'dr-deshmukh',
    imageKey: 'cardiology',
    imageAlt:
      'Cardiac catheterization suite with sterile procedure table, angiography C-arm, and vital sign monitors',
  },
  {
    id: 'neurology',
    name: 'Neurology & Neurosurgery',
    wing: 'North Tower, Level 4',
    summary:
      'Dedicated acute stroke triage, epilepsy monitoring, movement disorder clinics, and microsurgical cranial and spinal care.',
    conditions: [
      'Acute ischaemic stroke and neuro-vascular intervention',
      'Brain and spinal cord tumours requiring microsurgery',
      'Epilepsy, migraine, and peripheral nerve disorders',
      'Degenerative spine and disc compression care',
    ],
    diagnostics: [
      '3T Neuro MRI with MR Angiography',
      'Video EEG and Nerve Conduction Studio',
      'Neuronavigation-Assisted Operating Suite',
    ],
    leadDoctorId: 'dr-nair',
    imageKey: 'diagnostics',
    imageAlt:
      '3T MRI radiological imaging suite used for high-resolution neurological and spinal scans',
  },
  {
    id: 'orthopaedics',
    name: 'Orthopaedics & Joint Care',
    wing: 'South Pavilion, Level 1',
    summary:
      'Joint preservation, computer-navigated arthroplasty, sports ligament reconstruction, and inpatient physiotherapy.',
    conditions: [
      'Advanced knee and hip osteoarthritis',
      'ACL, meniscus, and rotator cuff sports injuries',
      'Complex orthopaedic trauma and fracture fixation',
      'Paediatric and adult spinal deformity assessment',
    ],
    diagnostics: [
      'Digital Low-Dose Standing Whole-Limb Radiography',
      'Arthroscopic Daycare Surgical Theatre',
      'Gait Analysis and Post-Surgical Rehab Gym',
    ],
    leadDoctorId: 'dr-malhotra',
    imageKey: 'icu',
    imageAlt:
      'Quiet inpatient recovery and post-operative monitoring suite with natural daylight',
  },
  {
    id: 'oncology',
    name: 'Oncology & Cancer Care',
    wing: 'West Clinical Wing, Level 3',
    summary:
      'Multidisciplinary tumour board planning combining medical oncology, targeted systemic therapy, and organ-preserving surgical oncology.',
    conditions: [
      'Breast, gastrointestinal, and thoracic malignancies',
      'Haematology-oncology and bone marrow evaluation',
      'Head, neck, and reconstructive tumour care',
      'Palliative symptom support and nutritional counselling',
    ],
    diagnostics: [
      'Dedicated Outpatient Chemotherapy Daycare Unit',
      'Image-Guided Core Biopsy and Histopathology',
      'Multidisciplinary Weekly Tumour Board Review',
    ],
    leadDoctorId: 'dr-rao',
    imageKey: 'diagnostics',
    imageAlt:
      'Precision radiological imaging room supporting oncology staging and treatment planning',
  },
  {
    id: 'paediatrics',
    name: 'Paediatrics & Neonatology',
    wing: 'Family Pavilion, Level 2',
    summary:
      'Newborn intensive support, childhood immunisation schedules, paediatric respiratory clinics, and developmental follow-up.',
    conditions: [
      'Premature and low-birth-weight neonatal support',
      'Paediatric asthma, allergies, and infectious care',
      'Childhood growth and developmental screening',
      'Adolescent preventive and nutritional medicine',
    ],
    diagnostics: [
      'Level-III Neonatal Intensive Care Bay (Illustrative)',
      'Paediatric Echocardiography and Lung Function',
      'Child-Friendly Daycare Observation Suite',
    ],
    leadDoctorId: 'dr-subramanian',
    imageKey: 'icu',
    imageAlt:
      'Clean glass-partitioned critical care bay built for quiet neonatal and family observation',
  },
  {
    id: 'emergency',
    name: 'Critical Care & Emergency',
    wing: 'Ground Floor, Direct Ambulance Bay',
    summary:
      'Immediate triage for cardiac, neurological, trauma, and acute medical emergencies backed by round-the-clock intensivist cover.',
    conditions: [
      'Acute chest pain and cardiac resuscitation',
      'Polytrauma, burns, and emergency surgical stabilisation',
      'Sepsis, acute respiratory distress, and toxicology',
      'Rapid stroke thrombolysis pathway activation',
    ],
    diagnostics: [
      'Triage-Adjacent CT and Bedside Point-of-Care Ultrasound',
      'Negative-Pressure Isolation and Resuscitation Bays',
      'Automated Blood Gas and Rapid Lab Pneumatic Dispatch',
    ],
    leadDoctorId: 'dr-kulkarni',
    imageKey: 'cardiology',
    imageAlt:
      'Rapid intervention procedure room connected directly to emergency critical care support',
  },
];

export const DOCTORS = [
  {
    id: 'dr-deshmukh',
    name: 'Dr. Ananya Deshmukh',
    qualification: 'MBBS, MD, DM (Cardiology) (Illustrative Demo)',
    departmentId: 'cardiology',
    departmentName: 'Cardiology & Heart Care',
    role: 'Senior Consultant, Interventional Cardiology',
    experience: '18 years illustrative clinical focus',
    opdSchedule: 'Mon, Wed, Fri | 09:30 to 13:30',
    languages: 'English, Hindi, Marathi',
    sampleFee: '₹1,200',
    focusAreas: [
      'Complex radial coronary interventions',
      'Heart failure and preventive cardiology clinics',
      'Women’s cardiovascular risk evaluation',
    ],
    bio: 'Illustrative demo profile representing a senior interventional cardiologist leading radial coronary procedures, lipid risk clinics, and structured post-discharge heart care.',
    imageKey: 'doctor1',
    imageAlt: 'Illustrative portrait of Dr. Ananya Deshmukh in a white clinical coat with stethoscope',
  },
  {
    id: 'dr-nair',
    name: 'Dr. Vikramaditya Nair',
    qualification: 'MBBS, MS, MCh (Neurosurgery) (Illustrative Demo)',
    departmentId: 'neurology',
    departmentName: 'Neurology & Neurosurgery',
    role: 'Chief Consultant, Brain & Spine Surgery',
    experience: '21 years illustrative clinical focus',
    opdSchedule: 'Tue, Thu, Sat | 10:00 to 14:00',
    languages: 'English, Malayalam, Hindi',
    sampleFee: '₹1,400',
    focusAreas: [
      'Microsurgical skull-base tumour resection',
      'Minimally invasive cervical and lumbar spine surgery',
      'Acute cerebrovascular emergency co-management',
    ],
    bio: 'Illustrative demo profile representing a lead neurosurgeon specialising in neuronavigation-guided cranial procedures and motion-preserving spine stabilisation.',
    imageKey: 'doctor2',
    imageAlt: 'Illustrative portrait of Dr. Vikramaditya Nair wearing glasses and a white medical coat',
  },
  {
    id: 'dr-subramanian',
    name: 'Dr. Meera Subramanian',
    qualification: 'MBBS, MD (Paediatrics), Fellowship Neonatology (Illustrative Demo)',
    departmentId: 'paediatrics',
    departmentName: 'Paediatrics & Neonatology',
    role: 'Head of Paediatrics & Neonatal Intensive Care',
    experience: '15 years illustrative clinical focus',
    opdSchedule: 'Mon to Sat | 09:00 to 13:00',
    languages: 'English, Tamil, Kannada',
    sampleFee: '₹950',
    focusAreas: [
      'High-risk preterm neonatal care and ventilation',
      'Paediatric respiratory and allergy management',
      'Developmental milestones and immunisation guidance',
    ],
    bio: 'Illustrative demo profile representing a paediatrician and neonatologist coordinating family-centred newborn critical care and outpatient preventive child health.',
    imageKey: 'doctor3',
    imageAlt: 'Illustrative portrait of Dr. Meera Subramanian in a white doctor coat',
  },
  {
    id: 'dr-malhotra',
    name: 'Dr. Arjun Malhotra',
    qualification: 'MBBS, MS (Orthopaedics) (Illustrative Demo)',
    departmentId: 'orthopaedics',
    departmentName: 'Orthopaedics & Joint Care',
    role: 'Senior Consultant, Joint Replacement & Sports Injury',
    experience: '16 years illustrative clinical focus',
    opdSchedule: 'Mon, Tue, Thu, Sat | 14:30 to 18:30',
    languages: 'English, Hindi, Punjabi',
    sampleFee: '₹1,100',
    focusAreas: [
      'Computer-assisted knee and hip arthroplasty',
      'Arthroscopic ACL and shoulder rotator cuff repair',
      'Early-mobilisation joint recovery protocols',
    ],
    bio: 'Illustrative demo profile representing an orthopaedic surgeon focused on precision joint replacement and arthroscopic sports reconstruction with guided physiotherapy.',
    imageKey: 'doctor4',
    imageAlt: 'Illustrative portrait of Dr. Arjun Malhotra in a white coat over a deep teal shirt',
  },
  {
    id: 'dr-rao',
    name: 'Dr. Kavita Rao',
    qualification: 'MBBS, MD, DM (Medical Oncology) (Illustrative Demo)',
    departmentId: 'oncology',
    departmentName: 'Oncology & Cancer Care',
    role: 'Lead Consultant, Medical Oncology',
    experience: '14 years illustrative clinical focus',
    opdSchedule: 'Tue, Wed, Fri | 11:00 to 16:00',
    languages: 'English, Kannada, Telugu',
    sampleFee: '₹1,300',
    focusAreas: [
      'Targeted systemic therapy and immunotherapy protocols',
      'Breast and gastrointestinal multidisciplinary care',
      'Supportive oncology and symptom relief planning',
    ],
    bio: 'Illustrative demo profile representing a medical oncologist chairing multidisciplinary tumour board consultations and evidence-based systemic care pathways.',
    imageKey: 'doctor5',
    imageAlt: 'Illustrative portrait of Dr. Kavita Rao in clinical coat in a modern hospital hallway',
  },
  {
    id: 'dr-kulkarni',
    name: 'Dr. Rohan Kulkarni',
    qualification: 'MBBS, MD (Emergency Medicine), IDCCM (Illustrative Demo)',
    departmentId: 'emergency',
    departmentName: 'Critical Care & Emergency',
    role: 'Clinical Director, Trauma & Critical Care',
    experience: '13 years illustrative clinical focus',
    opdSchedule: 'Daily Rotational ICU & Emergency Triage Cover',
    languages: 'English, Marathi, Hindi, Kannada',
    sampleFee: '₹1,000',
    focusAreas: [
      'Acute trauma resuscitation and airway management',
      'Sepsis bundles and multi-organ ICU monitoring',
      'Rapid stroke and myocardial infarction code pathways',
    ],
    bio: 'Illustrative demo profile representing a critical care specialist overseeing 24-hour emergency triage, ICU ventilator care, and rapid multidisciplinary escalation.',
    imageKey: 'doctor6',
    imageAlt: 'Illustrative portrait of Dr. Rohan Kulkarni in deep teal clinical attire and white coat',
  },
];

export const TREATMENTS_AND_FACILITIES = [
  {
    category: 'Cardiothoracic & Vascular',
    procedures: [
      'Radial coronary angiography and angioplasty',
      'Pacemaker and cardiac resynchronisation implants',
      'Minimally invasive valve repair and bypass care',
    ],
    infrastructure: 'Biplane Cath Lab & 18-bed Cardiac ICU (Demo Spec)',
  },
  {
    category: 'Neurosciences & Spine',
    procedures: [
      'Acute stroke thrombolysis and mechanical thrombectomy',
      'Microscopic cranial tumour resection',
      'Endoscopic lumbar discectomy and spine stabilisation',
    ],
    infrastructure: '3T MRI, Video EEG & Neuro-ICU Wing (Demo Spec)',
  },
  {
    category: 'Orthopaedics & Rehabilitation',
    procedures: [
      'Total knee and total hip replacement',
      'Arthroscopic ligament reconstruction',
      'Guided inpatient gait and mobility physiotherapy',
    ],
    infrastructure: 'Laminar-Flow Orthopaedic OT & Rehab Gym (Demo Spec)',
  },
  {
    category: 'Oncology & Daycare',
    procedures: [
      'Tumour board multidisciplinary care planning',
      'Outpatient systemic infusion and port care',
      'Organ-preserving onco-surgical procedures',
    ],
    infrastructure: '16-chair Chemo Daycare & Biosafety Pharmacy (Demo Spec)',
  },
  {
    category: 'Maternal, Newborn & Paediatrics',
    procedures: [
      'High-risk obstetric and fetal medicine monitoring',
      'Preterm neonatal intensive care support',
      'Paediatric respiratory and allergy management',
    ],
    infrastructure: 'Level-III NICU & Family Birth Suites (Demo Spec)',
  },
  {
    category: 'Diagnostics & Critical Care',
    procedures: [
      'High-resolution 3T MRI and 128-slice CT imaging',
      'Automated clinical biochemistry and microbiology',
      'Continuous 24-hour trauma and ventilator ICU',
    ],
    infrastructure: 'Central Diagnostic Wing & 24/7 Blood Component Bank (Demo Spec)',
  },
];

export const PRICING_CATEGORIES = [
  {
    id: 'consultations',
    label: 'Outpatient Consultations',
    rows: [
      {
        service: 'General Medicine & Family Outpatient Visit',
        department: 'Internal Medicine',
        includes: 'Clinical assessment and follow-up review within 7 days',
        charge: '₹700',
      },
      {
        service: 'Specialist Consultant OPD Visit',
        department: 'Paediatrics, Orthopaedics, OB-GYN',
        includes: 'Specialist examination and care plan documentation',
        charge: '₹950',
      },
      {
        service: 'Super-Specialist Senior Consultation',
        department: 'Cardiology, Neurosurgery, Oncology',
        includes: 'Comprehensive clinical review and prior report evaluation',
        charge: '₹1,200 to ₹1,400',
      },
      {
        service: 'Emergency Triage & Acute Stabilisation',
        department: 'Emergency Medicine (24/7)',
        includes: 'Initial triage vitals, physician evaluation, and acute bay care',
        charge: '₹1,100',
      },
    ],
  },
  {
    id: 'diagnostics',
    label: 'Diagnostics & Imaging',
    rows: [
      {
        service: '12-Lead Digital ECG',
        department: 'Cardiology Diagnostics',
        includes: 'Immediate tracing and physician screening note',
        charge: '₹450',
      },
      {
        service: '2D Echocardiography with Colour Doppler',
        department: 'Cardiology Diagnostics',
        includes: 'Chamber function, valve assessment, and printed report',
        charge: '₹2,600',
      },
      {
        service: '128-Slice CT Scan (Single Region, Plain)',
        department: 'Radiology & Imaging',
        includes: 'High-speed scan and radiologist consultation report',
        charge: '₹4,200',
      },
      {
        service: '3T MRI Brain or Spine (Plain)',
        department: 'Radiology & Imaging',
        includes: 'High-field imaging sequence and digital film access',
        charge: '₹7,500',
      },
    ],
  },
  {
    id: 'packages',
    label: 'Health Checks & Daycare',
    rows: [
      {
        service: 'Preventive Cardiac Risk Screening',
        department: 'Preventive Health',
        includes: 'ECG, 2D Echo, Lipid Profile, HbA1c, and Cardiologist review',
        charge: '₹4,500',
      },
      {
        service: 'Comprehensive Adult Wellness Panel',
        department: 'Internal Medicine',
        includes: 'CBC, Liver & Renal panel, Thyroid, Ultrasound Abdomen, OPD consult',
        charge: '₹3,900',
      },
      {
        service: 'Outpatient Chemotherapy Daycare Bay (Per Session)',
        department: 'Oncology Daycare',
        includes: 'Infusion chair, nursing monitoring, and hydration administration (drugs extra)',
        charge: '₹3,200',
      },
      {
        service: 'Diagnostic Upper GI Endoscopy (Daycare)',
        department: 'Gastroenterology',
        includes: 'Procedure bay, sedation monitoring, and gastroenterologist report',
        charge: '₹5,400',
      },
    ],
  },
];

export const PATIENT_RIGHTS = [
  'Receive respectful, compassionate clinical care regardless of age, background, gender, or financial status.',
  'Be informed in plain language about your diagnosis, proposed investigations, treatment alternatives, and expected recovery.',
  'Give informed written consent prior to any surgical, diagnostic, or high-risk medical intervention, or decline recommended care.',
  'Receive a clear itemised estimate before planned procedures and transparent billing breakdowns during inpatient stays.',
  'Expect strict confidentiality of medical records, diagnostic images, and personal health communications.',
  'Request a second clinical opinion or access copies of your discharge summary and diagnostic reports without delay.',
];

export const PATIENT_RESPONSIBILITIES = [
  'Share complete and accurate details of your medical history, current medications, allergies, and prior hospitalisations.',
  'Follow agreed clinical instructions, medication schedules, and scheduled follow-up reviews, or inform your doctor if unable to comply.',
  'Ask questions whenever a treatment instruction, medication dose, or consent document feels unclear.',
  'Respect hospital infection-control protocols, visiting hours, and quiet zones meant for resting ICU and ward patients.',
  'Treat doctors, nurses, allied health staff, and fellow patients with courtesy and patience.',
  'Settle estimated deposits and verified hospital invoices transparently as briefed during admission.',
];

export const VISITOR_INFO = [
  { term: 'General Ward Visiting Hours', detail: 'Daily 11:00 to 13:00 and 17:00 to 19:00 (two visitors per patient).' },
  { term: 'Intensive Care (ICU) Briefing', detail: 'Daily family counselling at 11:30 and 18:00; one immediate relative inside bay.' },
  { term: 'Planned Admission Documents', detail: 'Photo ID, prior clinical records, active medication list, and insurance card if applicable.' },
  { term: '24-Hour Support Services', detail: 'In-house pharmacy, central laboratory, ambulance dispatch, and cafeteria open continuously.' },
];

export const INFRASTRUCTURE_HIGHLIGHTS = [
  {
    title: 'Critical Care & Glass-Partitioned ICU',
    spec: '48 single-isolation and multi-specialty ICU beds (Illustrative)',
    detail:
      'Designed around acoustic privacy, natural exterior light to reduce ICU delirium, continuous multiparameter telemetry, and negative-pressure isolation capability.',
    imageKey: 'icu',
    imageAlt: 'Modern glass-partitioned ICU room with bedside physiological monitor and daylight window',
  },
  {
    title: '3T MRI & Diagnostic Radiology Wing',
    spec: 'Wide-bore 3T MRI, 128-slice CT, and Digital Mammography',
    detail:
      'Low-noise wide-bore scanning bays paired with picture archiving so your treating specialist reviews scans within minutes of acquisition.',
    imageKey: 'diagnostics',
    imageAlt: '3T MRI diagnostic suite with glass control room observation window',
  },
  {
    title: 'Interventional Cath Lab & Modular OTs',
    spec: '8 HEPA-filtered operating suites with laminar airflow',
    detail:
      'Dedicated biplane angiography and positive-pressure surgical suites built to minimise airborne particulates during cardiac, neuro, and joint replacement surgery.',
    imageKey: 'cardiology',
    imageAlt: 'Interventional cardiology suite with overhead imaging arm and vital displays',
  },
];

export const DEMO_TESTIMONIALS = [
  {
    id: 'demo-note-1',
    patientLabel: 'Illustrative Demo Patient A.',
    department: 'Cardiology Outpatient Clinic (Demo Example)',
    quote:
      '“Every investigation was explained before it was scheduled, and the consultation fee matched the tariff sheet shown online.”',
  },
  {
    id: 'demo-note-2',
    patientLabel: 'Illustrative Demo Family B.',
    department: 'Paediatrics & Neonatology (Demo Example)',
    quote:
      '“Clear daily briefings from the neonatal team and calm visiting access helped our family feel supported throughout the stay.”',
  },
  {
    id: 'demo-note-3',
    patientLabel: 'Illustrative Demo Patient C.',
    department: 'Orthopaedics & Physiotherapy (Demo Example)',
    quote:
      '“Having imaging, surgical consultation, and guided rehab on the same floor made post-operative recovery straightforward to manage.”',
  },
];
