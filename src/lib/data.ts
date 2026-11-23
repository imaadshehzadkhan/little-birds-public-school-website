// ─────────────────────────────────────────────
//  LBPS – Placeholder Data
//  Replace with real content when available
// ─────────────────────────────────────────────

export const schoolInfo = {
  name:      "Little Buds Public School",
  shortName: "LBPS",
  tagline:   "For a Prosperous Future",
  address:   "Palpora, Pattan, Baramulla, J&K – 193121",
  phone:     "+91 88991 99441",
  email:     "info@lbps.edu.in",
  website:   "www.lbps.edu.in",
  mapSrc:    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3298.5!2d74.3208!3d34.1620!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e1f45b2e5a0001%3A0x0!2zUGF0dGFuLCBKYW1tdSAmIEthc2htaXIsIEluZGlh!5e0!3m2!1sen!2sin!4v1723547800000!5m2!1sen!2sin",
  mapLink:   "https://maps.app.goo.gl/xupXZJVWmWshQy6P7",
  socials: {
    facebook:  "#",
    twitter:   "#",
    instagram: "#",
    youtube:   "#",
  },
  established: "2005",
};

export const stats = [
  { label: "Students Enrolled", value: 1200, suffix: "+" },
  { label: "Qualified Teachers",value: 80,   suffix: "+" },
  { label: "Years of Excellence",value: 20,  suffix: "+" },
  { label: "Awards Won",         value: 45,  suffix: "+" },
];

export const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about/our-story",
    children: [
      { label: "Our Story",          href: "/about/our-story" },
      { label: "Vision and Mission", href: "/about/vision-mission" },
      { label: "Leadership",         href: "/about/leadership" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions/process",
    children: [
      { label: "Admission Process",   href: "/admissions/process" },
      { label: "Apply Online",        href: "/admissions/apply" },
      { label: "Application Status",  href: "/admissions/status" },
    ],
  },
  {
    label: "School",
    href: "/school/rules",
    children: [
      { label: "Rules and Regulations",   href: "/school/rules" },
      { label: "Downloads",               href: "/resources" },
      { label: "Parent-Student Speak",    href: "/school/parent-student-speak" },
    ],
  },
  {
    label: "Events & News",
    href: "/events/school-events",
    children: [
      { label: "School Events",   href: "/events/school-events" },
      { label: "Announcements",   href: "/events/announcements" },
    ],
  },
  {
    label: "Campus",
    href: "/campus/facilities",
    children: [
      { label: "Facilities & Infrastructure", href: "/campus/facilities" },
      { label: "Faculty",                     href: "/campus/faculty" },
      { label: "Sports & Activities",         href: "/campus/sports" },
      { label: "Transport",                   href: "/campus/transport" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "All Resources",      href: "/resources" },
      { label: "Assignments",        href: "/resources" },
      { label: "Syllabus Downloads", href: "/resources" },
      { label: "Study Material",     href: "/resources" },
    ],
  },
  { label: "Careers", href: "/careers" },
  { label: "Login",   href: "/login" },
  { label: "Contact", href: "/contact" },
];


export const offerings = [
  {
    icon:  "GraduationCap",
    title: "Quality Education",
    desc:  "CBSE-aligned curriculum taught by experienced and passionate educators committed to academic excellence.",
    color: "blue",
  },
  {
    icon:  "Microscope",
    title: "Modern Science Labs",
    desc:  "Fully equipped Physics, Chemistry, and Biology laboratories fostering hands-on scientific inquiry.",
    color: "gold",
  },
  {
    icon:  "BookOpen",
    title: "Rich Library",
    desc:  "A vast collection of books, journals, and digital resources to fuel curiosity and independent learning.",
    color: "red",
  },
  {
    icon:  "Trophy",
    title: "Sports & Athletics",
    desc:  "State-of-the-art sports facilities for cricket, football, volleyball, athletics, and indoor games.",
    color: "blue",
  },
  {
    icon:  "Palette",
    title: "Arts & Culture",
    desc:  "Music, dance, drama, and fine arts programs that nurture creativity and self-expression.",
    color: "gold",
  },
  {
    icon:  "Monitor",
    title: "Digital Learning",
    desc:  "Smart classrooms with interactive boards and a computer lab with high-speed internet access.",
    color: "red",
  },
];

export const activities = [
  { title: "Annual Sports Day",      img: "sports",    tag: "Sports" },
  { title: "Science Exhibition",     img: "science",   tag: "Academics" },
  { title: "Cultural Festival",      img: "cultural",  tag: "Culture" },
  { title: "Art & Craft Workshop",   img: "art",       tag: "Arts" },
  { title: "Debate Competition",     img: "debate",    tag: "Communication" },
  { title: "Nature Camp & Trekking", img: "camp",      tag: "Adventure" },
];

export const leaderboard = [
  { rank: 1, name: "Aisha Bashir",   class: "Class 10",  score: 498, subject: "Science",    avatar: "AB" },
  { rank: 2, name: "Imran Wani",     class: "Class 10",  score: 495, subject: "Mathematics", avatar: "IW" },
  { rank: 3, name: "Zara Malik",     class: "Class 9",   score: 492, subject: "English",     avatar: "ZM" },
  { rank: 4, name: "Faisal Ahmed",   class: "Class 10",  score: 489, subject: "Social Sc.",  avatar: "FA" },
  { rank: 5, name: "Ruqaiya Noor",   class: "Class 9",   score: 487, subject: "Science",     avatar: "RN" },
];

export const notices = [
  {
    id: 1,
    date:     "July 15, 2026",
    category: "Admission",
    title:    "Admissions Open for Session 2026–27 – Apply Before August 15",
    urgent:   true,
  },
  {
    id: 2,
    date:     "July 12, 2026",
    category: "Exam",
    title:    "Unit Test Schedule for Classes 6–10 Released",
    urgent:   false,
  },
  {
    id: 3,
    date:     "July 10, 2026",
    category: "Event",
    title:    "Annual Sports Day to be Held on July 25 – All Students Must Participate",
    urgent:   false,
  },
  {
    id: 4,
    date:     "July 8, 2026",
    category: "Holiday",
    title:    "School Closed on July 16 on Account of Eid-ul-Adha",
    urgent:   false,
  },
  {
    id: 5,
    date:     "July 5, 2026",
    category: "Fee",
    title:    "Last Date to Submit Annual Fee Without Fine – July 20",
    urgent:   true,
  },
];

export const testimonials = [
  {
    name:   "Mrs. Fatima Rather",
    role:   "Parent of Class 8 Student",
    quote:  "LBPS has been a transformative experience for my daughter. The teachers are dedicated, and the environment is safe and nurturing. Her confidence has grown tremendously.",
    stars:  5,
    avatar: "FR",
  },
  {
    name:   "Mr. Abdul Rashid",
    role:   "Parent of Class 10 Student",
    quote:  "The school's focus on both academics and extracurriculars has helped my son become a well-rounded student. Excellent faculty and infrastructure.",
    stars:  5,
    avatar: "AR",
  },
  {
    name:   "Sana Mushtaq",
    role:   "Alumni (Batch 2023)",
    quote:  "My years at LBPS shaped me into who I am today. The values, discipline, and quality of education I received here laid the foundation for my success.",
    stars:  5,
    avatar: "SM",
  },
  {
    name:   "Mr. Tariq Bhat",
    role:   "Parent of Class 5 Student",
    quote:  "The smart classrooms and modern teaching methods at LBPS make learning fun and effective. My child looks forward to school every single day.",
    stars:  5,
    avatar: "TB",
  },
];

export const admissionSteps = [
  {
    step: "01",
    title:   "Enquire",
    desc:    "Visit the school office or contact us online to get details about admission requirements, fee structure, and available classes.",
    icon:    "Search",
  },
  {
    step: "02",
    title:   "Apply",
    desc:    "Fill out the admission form available at the school office or download it from our website. Attach required documents.",
    icon:    "FileText",
  },
  {
    step: "03",
    title:   "Assessment",
    desc:    "Students undergo a brief interaction and assessment to determine the appropriate class placement.",
    icon:    "ClipboardCheck",
  },
  {
    step: "04",
    title:   "Enroll",
    desc:    "Upon selection, complete the enrollment by submitting the fee and required documents. Welcome to the LBPS family!",
    icon:    "CheckCircle",
  },
];

export const galleryImages = [
  { alt: "Classroom learning",       size: "tall",   bg: "from-blue-400 to-blue-600" },
  { alt: "Science lab activities",   size: "normal", bg: "from-gold-400 to-gold-600" },
  { alt: "Annual sports day",        size: "normal", bg: "from-red-400 to-red-600" },
  { alt: "School building exterior", size: "wide",   bg: "from-primary-600 to-primary-900" },
  { alt: "Cultural programme",       size: "normal", bg: "from-purple-400 to-purple-600" },
  { alt: "Library reading session",  size: "tall",   bg: "from-teal-400 to-teal-600" },
  { alt: "Computer lab",             size: "normal", bg: "from-indigo-400 to-indigo-600" },
  { alt: "Students assembly",        size: "normal", bg: "from-amber-400 to-amber-600" },
  { alt: "Prize distribution",       size: "wide",   bg: "from-green-400 to-green-600" },
];
