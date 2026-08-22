import certFinal from '/assets/Final Certificate.jpg';
import certSecondary from '/assets/certi.png';

export const certificatesData = [
  {
    id: "cert-final",
    title: "Java & Full Stack Development Certification",
    issuer: "Professional Certification Program",
    date: "Completed",
    image: certFinal,
    description: "Comprehensive professional certification validating expertise in Core Java, Advanced Java, Spring Framework, Hibernate, REST APIs, and database engineering.",
    skills: ["Core Java", "Spring Framework", "Hibernate", "REST APIs", "MySQL"]
  },
  {
    id: "cert-secondary",
    title: "Software Engineering & Java Development",
    issuer: "Technical Training & Certification",
    date: "Completed",
    image: certSecondary,
    description: "Certification covering software engineering principles, Java web development, OOP design patterns, and full-stack integration.",
    skills: ["Java Web Development", "JSP & Servlets", "OOP Architecture", "Database Systems"]
  }
];
