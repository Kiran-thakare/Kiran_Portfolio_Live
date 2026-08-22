import blogImg from '/assets/blogimage.jpg';
import ecommerceImg from '/assets/Ecommerce.jpg';
import notetakerImg from '/assets/notetaker.jpg';
import hospitalImg from '/assets/hospital.jpg';

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "enterprise", label: "Enterprise" },
  { id: "fullstack", label: "Full Stack" },
  { id: "spring", label: "Java & Spring" }
];

export const professionalProject = {
  id: "enterprise-fullstack",
  title: "Enterprise Full Stack Application",
  shortTitle: "NJ Group Enterprise System",
  image: null,
  category: "enterprise",
  shortTech: "Java • Spring Boot • React • MySQL",
  organization: "NJ Group (Finlogic Technology Pvt Ltd)",
  role: "Full Stack Java Developer",
  status: "Active Production",
  description: "Designed and engineered secure, high-throughput full-stack enterprise solutions for financial and digital operations. Implemented modular RESTful services with Spring Boot and Spring MVC, optimized relational MySQL database queries, and delivered interactive, accessible web interfaces leveraging React, JavaScript, and AJAX.",
  features: [
    "Modular RESTful API architecture handling high-volume transactions",
    "Dynamic, responsive user interface built with React & modern JavaScript",
    "Optimized MySQL database schema with Hibernate ORM caching",
    "Role-based access control and secure authentication workflows",
    "Asynchronous AJAX data updates for seamless user workflows"
  ],
  contribution: "Led the end-to-end development of critical backend microservices using Spring Boot, designed REST APIs, created reactive frontend views in React, and optimized complex SQL queries and database transactions.",
  architecture: {
    frontend: "React, JavaScript (ES6+), AJAX, HTML5, CSS3",
    backend: "Java, Spring Boot, Spring MVC, REST APIs",
    database: "MySQL, Hibernate ORM, JDBC",
    tools: "Maven, Git, GitHub"
  },
  technologies: [
    "Java",
    "Spring Boot",
    "Spring MVC",
    "REST APIs",
    "React",
    "JavaScript",
    "AJAX",
    "MySQL",
    "Hibernate",
    "Maven"
  ],
  isConfidential: true,
  confidentialNotice: "Proprietary Enterprise Project — Code repository & internal architecture are protected under company NDA."
};

export const personalProjects = [
  {
    id: "blog-app",
    title: "Full-Stack Blog Application",
    shortTitle: "Blog App",
    image: blogImg,
    category: "fullstack",
    shortTech: "Java • Spring Boot • MySQL",
    description: "A comprehensive blogging platform built with Java, Spring, and MySQL. Features user authentication, rich text article publishing, category tagging, commenting system, and responsive UI.",
    features: [
      "User authentication and profile management",
      "Rich-text article creation, editing, and deletion (CRUD)",
      "Category tagging, search, and dynamic filtering",
      "Interactive post comment section and like counters",
      "Responsive layout optimized for desktop and mobile devices"
    ],
    contribution: "Architected the complete MVC pipeline, implemented user authentication, designed the relational database schema in MySQL, and built responsive views.",
    architecture: {
      frontend: "JSP, HTML5, CSS3, JavaScript, Bootstrap",
      backend: "Java, Spring Boot, Servlets, JDBC",
      database: "MySQL",
      tools: "Maven, Git, GitHub"
    },
    technologies: ["Java", "Spring Boot", "JSP/Servlet", "MySQL", "Bootstrap", "JDBC"],
    githubUrl: "https://github.com/Kiran-thakare/BLOG-APP",
    liveDemoUrl: null,
    featured: true
  },
  {
    id: "ecommerce-platform",
    title: "E-Commerce Web Application",
    shortTitle: "E-Commerce",
    image: ecommerceImg,
    category: "fullstack",
    shortTech: "Java • Spring MVC • Hibernate",
    description: "An online store system providing product catalog browsing, cart management, checkout processing, order history, and administrative dashboard for inventory handling.",
    features: [
      "Dynamic product catalog with multi-category filtering",
      "Interactive shopping cart with real-time quantity updates",
      "Secure user checkout and order history tracking",
      "Admin portal for product management, stock alerts, and orders",
      "Optimized database queries with Hibernate ORM"
    ],
    contribution: "Developed the Spring MVC controllers, managed entity mappings using Hibernate, implemented session-based shopping cart logic, and built the inventory admin panel.",
    architecture: {
      frontend: "HTML5, CSS3, JavaScript, AJAX",
      backend: "Java, Spring MVC, Hibernate ORM",
      database: "MySQL",
      tools: "Maven, Git, GitHub"
    },
    technologies: ["Java", "Spring MVC", "Hibernate", "MySQL", "JavaScript", "HTML/CSS"],
    githubUrl: "https://github.com/Kiran-thakare/E-commerce",
    liveDemoUrl: null,
    featured: true
  },
  {
    id: "note-taker",
    title: "Interactive Note Taker App",
    shortTitle: "Note Taker",
    image: notetakerImg,
    category: "spring",
    shortTech: "Java • Hibernate • JSP",
    description: "A productivity web application designed to create, organize, edit, and categorize personal notes and task lists with persistent database storage.",
    features: [
      "Quick note creation with rich title and formatted body",
      "Real-time edit and delete capabilities with immediate feedback",
      "Date-stamped note organization and chronological sorting",
      "Persistent relational storage with Hibernate ORM",
      "Clean, distraction-free minimalist user interface"
    ],
    contribution: "Created the Java Servlet handlers, configured Hibernate session factories and mapping entities, and crafted the responsive user interface.",
    architecture: {
      frontend: "JSP, CSS3, JavaScript",
      backend: "Java, JSP / Servlets, Hibernate ORM",
      database: "MySQL",
      tools: "Maven, Git, GitHub"
    },
    technologies: ["Java", "JSP / Servlets", "Hibernate ORM", "MySQL", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/Kiran-thakare/Note_taker",
    liveDemoUrl: null,
    featured: false
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    shortTitle: "Hospital Management",
    image: hospitalImg,
    category: "enterprise",
    shortTech: "Java • Spring Boot • REST APIs",
    description: "A digital healthcare management solution for streamlining patient appointments, doctor schedules, medical records, and departmental workflows.",
    features: [
      "Patient registration, medical history, and profile records",
      "Doctor appointment scheduling and availability calendars",
      "Departmental record management and prescription logs",
      "RESTful API endpoints for external service integration",
      "Secure role-based dashboard for hospital administrators"
    ],
    contribution: "Designed and implemented the core REST API backend in Spring Boot, created patient-doctor relationship schemas in MySQL, and built the administration interface.",
    architecture: {
      frontend: "HTML5, CSS3, JavaScript, AJAX",
      backend: "Java, Spring Boot, REST APIs",
      database: "MySQL",
      tools: "Maven, Git, GitHub"
    },
    technologies: ["Java", "Spring Boot", "REST APIs", "MySQL", "HTML5", "CSS3"],
    githubUrl: "https://github.com/Kiran-thakare/Hospital_Management_System",
    liveDemoUrl: null,
    featured: false
  }
];
