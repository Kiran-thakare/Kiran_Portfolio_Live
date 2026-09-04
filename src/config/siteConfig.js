const baseUrl = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/';
const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

export const siteConfig = {
  name: "Kiran Popat Thakare",
  shortName: "Kiran Thakare",
  role: "Full Stack Java Developer",
  company: "NJ Group (Finlogic Technology Pvt Ltd)",
  joiningDate: "30-10-2025",
  formattedJoinDate: "October 2025",
  status: "Full Stack Java Developer at NJ Group",
  email: "kiranthakare227@gmail.com",
  phone: "+91 95614 29714",
  location: {
    label: "Gujarat / Maharashtra, India",
    city: "Surat / Mumbai Region",
    country: "India",
    latitude: 21.1702,
    longitude: 72.8311,
    zoom: 8
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/kiran-thakare-963677270/",
    github: "https://github.com/Kiran-thakare",
    twitter: "https://twitter.com/k_thakare1727",
    instagram: "https://www.instagram.com/kiran_07__/"
  },
  resume: {
    primaryPdf: `${cleanBase}assets/Kiran_Popat_Thakare_Resume.pdf`,
    backupPdf: `${cleanBase}assets/Kiran-P-Thakare.pdf`,
    legacyPdf: `${cleanBase}assets/Kiran%20Thakare%20Java%20Developer.pdf`,
    fileName: "Kiran_Popat_Thakare_Resume.pdf"
  },
  bio: {
    greeting: "Hello, I'm",
    headline: "Architecting Robust Enterprise Java Backends & Fluid React Interfaces",
    summary: "I am Kiran Popat Thakare, a Full Stack Java Developer at NJ Group (Finlogic Technology Pvt Ltd). I specialize in developing end-to-end enterprise web applications, high-throughput REST APIs with Spring Boot, secure data layers with MySQL/Hibernate, and responsive, interactive frontend experiences using React."
  },
  education: [
    {
      degree: "M.Sc. Information Technology",
      field: "Information Technology",
      description: "Advanced computing, distributed software architecture, database management systems, and enterprise design patterns."
    },
    {
      degree: "B.Sc. Information Technology",
      field: "Information Technology",
      description: "Core computer science fundamentals, Object-Oriented Programming, data structures, algorithms, and web application development."
    }
  ]
};
