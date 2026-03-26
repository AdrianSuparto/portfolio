export interface Attachment {
  label: string;
  file: string; // filename inside public/projects/<slug>/
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string[];  // paragraphs
  keyContributions: string[];
  tags: string[];
  images: string[];
  link?: string;
  linkLabel?: string;
  attachments?: Attachment[];
}

export const projects: Project[] = [
  {
    slug: 'house-price-prediction',
    title: 'House Price Prediction System (Surabaya)',
    shortDescription:
      'Machine learning system to predict house prices in Surabaya using historical data and regression models.',
    fullDescription: [
      'Developed a machine learning–based system to predict house prices in Surabaya using historical housing data. The project aimed to analyze property features and estimate prices based on key attributes such as location, building size, land area, and number of rooms.',
      'The system was built using Python and common data science libraries, including data preprocessing, model training, and evaluation to produce accurate price predictions.',
    ],
    keyContributions: [
      'Collected and prepared housing dataset for model training.',
      'Performed data cleaning and preprocessing.',
      'Implemented machine learning models for price prediction.',
      'Evaluated model performance using regression metrics.',
      'Visualized data trends and prediction results.',
    ],
    tags: ['Python', 'Machine Learning', 'Scikit-Learn', 'Pandas', 'Data Science'],
    images: [],
    link: 'https://colab.research.google.com/drive/13zhKOjAWWrn4azSTzK7NOJZ5uejtukzK?usp=sharing',
    linkLabel: 'Open in Colab',
  },
  {
    slug: 'indonesian-news-ir',
    title: 'Indonesian News Information Retrieval System',
    shortDescription:
      'IR system with synonym-based query expansion using TF-IDF and Cosine Similarity on 32,000+ Indonesian news articles.',
    fullDescription: [
      'Developed an Indonesian news information retrieval system that improves search relevance using preprocessing and synonym-based query expansion. The system applies TF-IDF weighting and Cosine Similarity to measure the relevance between user queries and news documents.',
      'The dataset consists of more than 32,000 Indonesian news titles collected from multiple news portals. A manual synonym dictionary based on the Indonesian dictionary (KBBI) was used to expand query terms and improve search accuracy.',
      'Evaluation using Precision@20 showed a significant improvement, increasing the average precision from 0.51 without query expansion to 0.725 with synonym expansion, demonstrating the effectiveness of semantic-based query expansion in Indonesian text retrieval.',
    ],
    keyContributions: [
      'Implemented text preprocessing including case folding, tokenization, stopword removal, and stemming.',
      'Built an information retrieval system using TF-IDF and Cosine Similarity.',
      'Developed synonym-based query expansion using a manual Indonesian synonym dictionary.',
      'Evaluated system performance using Precision@20.',
      'Analyzed the impact of query expansion on search relevance.',
    ],
    tags: ['Python', 'NLP', 'TF-IDF', 'Information Retrieval', 'Text Processing'],
    images: [],
    attachments: [{ label: 'Research Article (PDF)', file: 'Article.pdf' }],
  },
  {
    slug: 'layanku',
    title: 'LayanKu — Service Marketplace UI/UX',
    shortDescription:
      'UI/UX prototype of a mobile service marketplace designed for a design competition using Figma.',
    fullDescription: [
      'Designed the UI/UX prototype of LayanKu, a mobile service marketplace application aimed at helping users find and offer microservices more easily. The project was created for a UI/UX design competition and focused on improving accessibility, usability, and job opportunities through an intuitive mobile interface.',
    ],
    keyContributions: [
      'Conducted user analysis and problem identification related to microservice employment.',
      'Designed user flows, information architecture, and wireframes.',
      'Created interactive UI prototypes using Figma.',
      'Developed features such as service search, booking, payment, chat, and rating systems.',
      'Collaborated in a small team to produce a complete design proposal for competition submission.',
    ],
    tags: ['UI/UX', 'Figma', 'Mobile Design', 'Prototyping'],
    images: ['Thumbnail.jpg'],
    link: 'https://www.figma.com/proto/TEq7gxWqPepyQ31sSVvE4e/LayanKu-Mobile-Design-Invention-By-Team-H-1',
    linkLabel: 'View Prototype',
    attachments: [{ label: 'Wireframe (PDF)', file: 'Wireframe.pdf' }],
  },
  {
    slug: 'mindscape-library',
    title: 'MindscapeLibrary — Academic Journal App',
    shortDescription:
      'Flutter mobile app for students to search, read, and bookmark academic journal references with a built-in PDF viewer.',
    fullDescription: [
      'Developed a mobile application using Flutter to help students easily search, read, and manage academic journal references in one platform. The application was designed to improve accessibility and efficiency in finding academic resources.',
    ],
    keyContributions: [
      'Designed and implemented the journal search and discovery feature.',
      'Developed a bookmark system for saving important references.',
      'Integrated a built-in PDF viewer for direct journal reading.',
      'Implemented theme customization for improved user experience.',
      'Built a responsive and user-friendly interface using Flutter.',
    ],
    tags: ['Flutter', 'Dart', 'Mobile App', 'PDF Viewer'],
    images: ['Home.jpg', 'Search.jpg', 'Bookmark.jpg', 'ViewDocument.jpg', 'DarkMode.jpg'],
  },
  {
    slug: 'oil-palm-detection',
    title: 'Oil Palm Fruit Maturity Detection (YOLOv11)',
    shortDescription:
      'YOLOv11-nano object detection model for classifying oil palm fruit ripeness with Class-Balanced Focal Loss on 9,500+ images.',
    fullDescription: [
      'Developed an object detection model to classify oil palm fruit maturity levels using the YOLOv11-nano architecture. This research focuses on addressing class imbalance issues by integrating Class-Balanced Focal Loss into the training process.',
      'The model was trained on a real plantation dataset containing more than 9,500 images across five maturity categories. Multiple loss function variants were evaluated, including Binary Cross-Entropy, CB-Focal, CB-Sigmoid, and CB-Softmax, to analyze their impact on detection performance and class balance.',
      'This project is part of an ongoing research study on deep learning–based agricultural object detection and model optimization under imbalanced datasets.',
    ],
    keyContributions: [
      'Implemented oil palm fruit detection using YOLOv11-nano.',
      'Applied class-imbalance handling techniques using CB-Focal.',
      'Conducted comparative experiments with multiple loss functions.',
      'Performed training, evaluation, and performance analysis.',
    ],
    tags: ['Python', 'YOLOv11', 'Computer Vision', 'Deep Learning', 'PyTorch'],
    images: ['anotated-oil-palm-fruit-ripeness.jpg', 'detect-ripeness.jpg', 'Visual-complexity-in-dataset.jpg'],
  },
  {
    slug: 'online-student-registration',
    title: 'Online Student Registration System',
    shortDescription:
      'Laravel & MySQL web app for student admission management with multi-role authentication, form uploads, and status tracking.',
    fullDescription: [
      'Developed a web-based student admission management system with multi-role functionality for administrators and applicants. The application was built using Laravel and MySQL to streamline the online registration and verification process.',
    ],
    keyContributions: [
      'Implemented multi-role authentication for admin and applicant users.',
      'Developed online registration forms with document upload features.',
      'Built real-time registration status tracking.',
      'Created announcement management features for administrators.',
      'Implemented role-based access control using Laravel policies.',
      'Designed responsive user interfaces using Bootstrap.',
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'Full Stack'],
    images: [
      'landingpage.png',
      'formpendaftaranmahasiswa.png',
      'daftarmahasiswaterdaftar.png',
      'register.png',
      'registersuccess.png',
      'statuspendaftaranmahasiswa.png',
      'CRUDpengumuman.png',
      'detailpengumuman.png',
      'editprofil.png',
      'pengumumanrolemahasiswa.png',
      'verifikasiakun.png',
      'verifikasiakunsuccess.png',
      'verifikasiakunwarning.png',
      'verifikasipendaftaranmahasiswabaru.png',
      'Loginerror.png',
      'registererror.png',
      'logout.png',
    ],
  },
  {
    slug: 'rfid-attendance',
    title: 'RFID-Based Automatic Attendance System',
    shortDescription:
      'Laravel web app integrated with RFID Mifare reader for automatic attendance tracking, built as a community service project for a high school.',
    fullDescription: [
      'Developed a web-based automatic attendance system using RFID technology to demonstrate a digital alternative to manual attendance in a high school environment. The system was built with Laravel and integrated with an RFID reader using Flazz cards to record student attendance automatically and store the data in a local database.',
      'The project was implemented as part of a community service activity, including system development, demonstration, and educational sessions for students about contactless attendance technology.',
    ],
    keyContributions: [
      'Developed a web-based attendance application using Laravel.',
      'Integrated RFID Mifare 13.56 MHz reader for automatic attendance input.',
      'Built modules for student database, attendance records, and leave management.',
      'Implemented automatic attendance recording through RFID card scanning.',
      'Created attendance data export features for administrative purposes.',
      'Participated in system demonstration and technology education sessions for students.',
    ],
    tags: ['Laravel', 'PHP', 'RFID', 'IoT', 'MySQL'],
    images: ['RfidInputPage.jpg', 'AttendanceDatabase.jpg', 'StudentDatabase.jpg'],
    attachments: [{ label: 'Research Article (PDF)', file: 'Artikel.pdf' }],
  },
  {
    slug: 'scholar-seeker',
    title: 'ScholarSeeker — Scholarship Search Platform',
    shortDescription:
      'Web platform centralizing scholarship search, filtering, profile management, and guidance for students.',
    fullDescription: [
      'Developed a web-based scholarship search platform to help students find and manage scholarship opportunities more efficiently in one centralized system.',
    ],
    keyContributions: [
      'Implemented scholarship search and filtering functionality.',
      'Designed user profile management features.',
      'Developed a tips and guidance section to support scholarship applicants.',
      'Built a user-friendly interface to improve accessibility and user experience.',
      'Contributed to system design, feature development, and testing.',
    ],
    tags: ['Web Development', 'Laravel', 'PHP', 'MySQL'],
    images: ['landingPage.jpg', 'Dashboard.jpg', 'Create.jpg', 'SignUp.jpg', 'Notification.jpg'],
  },
  {
    slug: 'serve-u',
    title: 'Serve-U — Mobile Service Marketplace',
    shortDescription:
      'Flutter + Firebase mobile marketplace with real-time chat, booking, and payment built with the RAD methodology.',
    fullDescription: [
      'Developed a mobile service marketplace application to help users find and book various services efficiently. The application was built using Flutter and Firebase, following the Rapid Application Development (RAD) methodology to accelerate the development cycle.',
    ],
    keyContributions: [
      'Implemented service search, booking, and order management features.',
      'Developed real-time in-app communication between users and service providers.',
      'Designed and integrated a simulated online payment workflow.',
      'Built responsive and user-friendly interfaces using Flutter.',
      'Managed user, service, and review data using Firebase.',
      'Collaborated with a development team to test features and fix bugs during a three-month development cycle.',
    ],
    tags: ['Flutter', 'Firebase', 'Dart', 'Mobile App', 'Real-time'],
    images: ['LandingPage.jpg', 'LandingPage2.jpg', 'HomePage.jpg', 'Login.jpg', 'Registration.jpg', 'OneClickSignIn(GoogleAccount).jpg'],
  },
  {
    slug: 'sipacak',
    title: 'SIPACAK — Aquatic Sports Management System',
    shortDescription:
      'Laravel web system for managing athlete data and aquatic sports events in South Sumatra with multi-role access for clubs and provincial authorities.',
    fullDescription: [
      'Developed a web-based information system for managing athlete data and aquatic sports events in South Sumatra. The system was designed to replace manual data recording processes that caused delays in data retrieval, verification, and coordination among clubs, regional administrators, and provincial authorities.',
      'The application, named SIPACAK, provides features for athlete registration, championship management, and event result recording. It was built using Laravel with a role-based access control system and developed using an iterative development methodology.',
    ],
    keyContributions: [
      'Developed a web-based athlete and event management system using Laravel.',
      'Implemented role-based access for clubs, city/regency admins, and provincial admins.',
      'Built modules for athlete registration, championship management, and result recording.',
      'Designed database structure and system diagrams (ERD, Use Case, Activity Diagram).',
      'Implemented authentication and multi-role dashboard features.',
      'Conducted functional testing and usability evaluation using SUS.',
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'Role-based Access', 'Full Stack'],
    images: [],
    attachments: [
      { label: 'HKI Certificate (PDF)', file: 'HKI.pdf' },
      { label: 'Manual Book SIPACAK (PDF)', file: 'Manual Book SIPACAK.pdf' },
    ],
  },
  {
    slug: 'sawitscan',
    title: 'SawitScan — Oil Palm Fruit Maturity Detection',
    shortDescription:
      'Flutter mobile application using YOLOv11 and TensorFlow Lite for on-device offline detection of oil palm fruit ripeness.',
    fullDescription: [
      'SawitScan is a modern, AI-powered Flutter mobile application designed to detect and classify the ripeness level of oil palm fruits (kelapa sawit). The application leverages a custom-trained YOLOv11-nano model converted to TensorFlow Lite, enabling fast and accurate on-device detection without requiring an internet connection.',
      'Built with a focus on performance and usability, SawitScan adopts a capture-to-analyze approach. Users can capture new images or upload from the gallery to instantly detect and classify fruits into five categories: Unripe, Underripe, Ripe, Flower, and Abnormal, with all history saved locally via SQLite.',
    ],
    keyContributions: [
      'Developed cross-platform mobile app using Flutter.',
      'Integrated YOLOv11 custom-trained model via TensorFlow Lite for on-device inference.',
      'Implemented capture-to-analyze and gallery image detection features.',
      'Built local data persistence for scan history using SQLite.',
      'Optimized the inference pipeline to ensure stable performance on mobile devices.',
    ],
    tags: ['Flutter', 'YOLOv11', 'TensorFlow Lite', 'SQLite', 'Mobile App', 'AI'],
    images: [
      '1Home.jpeg',
      '2Camera.jpeg',
      '3ChooseMedia.jpeg',
      '4HistoryScan.jpeg',
      '4Result.jpeg',
      '5Result.jpeg',
      '6Result.jpeg',
      '7Delete.jpeg',
    ],
  },
];
