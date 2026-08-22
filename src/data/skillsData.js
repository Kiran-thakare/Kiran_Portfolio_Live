export const skillCategories = [
  { id: "all", label: "All Skills" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "database", label: "Database" },
  { id: "tools", label: "Tools & DevOps" }
];

export const skillsData = [
  // Backend
  {
    name: "Core Java",
    category: "backend", iconName: "Coffee", level: "Expert",
    description: "OOP, Collections, Multithreading, Streams, Exception Handling",
    detailedTopics: ["OOP Principles", "Java Collections", "Generics", "Streams API", "Multithreading", "Concurrency", "Exception Handling", "Lambdas", "Functional Interfaces"]
  },
  {
    name: "Advanced Java",
    category: "backend", iconName: "Server", level: "Advanced",
    description: "JSP, Servlets, Filters, JSTL, MVC Pattern",
    detailedTopics: ["JSP & JSTL", "Servlets", "Filters & Listeners", "MVC Architecture", "Session Management", "Request Dispatching"]
  },
  {
    name: "Spring Framework",
    category: "backend", iconName: "Layers", level: "Advanced",
    description: "IoC Container, Dependency Injection, AOP, Bean Lifecycle",
    detailedTopics: ["IoC & DI", "AOP", "Bean Scopes", "Spring Context", "Application Events", "Profiles"]
  },
  {
    name: "Spring MVC",
    category: "backend", iconName: "LayoutGrid", level: "Advanced",
    description: "Controllers, View Resolvers, Model Binding, REST Endpoints",
    detailedTopics: ["@Controller", "Model & ModelMap", "View Resolvers", "Request Mapping", "Form Validation", "Interceptors"]
  },
  {
    name: "Spring Boot",
    category: "backend", iconName: "Zap", level: "Advanced",
    description: "Auto-configuration, Spring Data JPA, Actuator, Microservices",
    detailedTopics: ["Auto-config", "Spring Data JPA", "Actuator", "Embedded Server", "Properties & YAML", "Microservices", "Starters"]
  },
  {
    name: "Spring Security",
    category: "backend", iconName: "ShieldCheck", level: "Intermediate",
    description: "Authentication, Authorization, JWT, Role-Based Access",
    detailedTopics: ["JWT Tokens", "Form Login", "OAuth2", "RBAC", "CSRF Protection", "Password Encoding"]
  },
  {
    name: "RESTful APIs",
    category: "backend", iconName: "Network", level: "Advanced",
    description: "API Architecture, JSON Serialization, HTTP Verbs, Status Codes",
    detailedTopics: ["HTTP Methods", "Status Codes", "JSON/XML", "API Versioning", "HATEOAS", "OpenAPI/Swagger", "Pagination"]
  },
  {
    name: "Hibernate / ORM",
    category: "backend", iconName: "DatabaseBackup", level: "Advanced",
    description: "Entity Mapping, HQL, Criteria API, Caching, Lazy Loading",
    detailedTopics: ["@Entity Mapping", "HQL / JPQL", "Criteria API", "Lazy Loading", "L1 & L2 Cache", "Cascade Types"]
  },
  {
    name: "JDBC",
    category: "backend", iconName: "Cable", level: "Advanced",
    description: "Connection Pooling, PreparedStatements, Transaction Management",
    detailedTopics: ["PreparedStatement", "Connection Pooling", "Transactions", "ResultSet Handling", "Batch Updates"]
  },

  // Frontend
  {
    name: "React",
    category: "frontend", iconName: "Atom", level: "Advanced",
    description: "Hooks, Functional Components, State Management, Router, Lifecycle",
    detailedTopics: ["Functional Components", "useState / useEffect", "useRef / useMemo", "React Router", "Context API", "Custom Hooks", "Code Splitting"]
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend", iconName: "FileCode", level: "Advanced",
    description: "Async/Await, Promises, DOM Manipulation, Modules, Closures",
    detailedTopics: ["ES6+ Syntax", "Async/Await", "Promises", "Closures", "Event Loop", "Modules (ESM)", "Destructuring", "Spread/Rest"]
  },
  {
    name: "HTML5",
    category: "frontend", iconName: "Globe", level: "Advanced",
    description: "Semantic Markup, Forms, Accessibility (a11y), SEO Best Practices",
    detailedTopics: ["Semantic Elements", "Forms & Validation", "Canvas API", "Accessibility", "SEO Meta Tags", "Web Storage"]
  },
  {
    name: "CSS3",
    category: "frontend", iconName: "Palette", level: "Advanced",
    description: "Flexbox, CSS Grid, Media Queries, Custom Properties, Glassmorphism",
    detailedTopics: ["Flexbox", "CSS Grid", "Custom Properties", "Media Queries", "Animations & Keyframes", "Glassmorphism", "CSS Variables"]
  },
  {
    name: "AJAX",
    category: "frontend", iconName: "RefreshCw", level: "Advanced",
    description: "Asynchronous HTTP Requests, JSON Parsing, Non-blocking UI",
    detailedTopics: ["XMLHttpRequest", "Fetch API", "JSON Parsing", "Non-blocking UI", "Error Handling"]
  },
  {
    name: "jQuery",
    category: "frontend", iconName: "Code2", level: "Advanced",
    description: "DOM Traversal, Event Handling, Animation Effects, AJAX Helpers",
    detailedTopics: ["DOM Manipulation", "Event Delegation", "AJAX Helpers", "Deferred Objects", "jQuery UI", "Plugins"]
  },

  // Database
  {
    name: "MySQL",
    category: "database", iconName: "Database", level: "Advanced",
    description: "Complex Queries, Joins, Indexes, Stored Procedures, Transactions",
    detailedTopics: ["Complex JOINs", "Indexes & Optimization", "Stored Procedures", "Triggers", "Transactions", "Views", "Full-Text Search"]
  },
  {
    name: "MongoDB",
    category: "database", iconName: "HardDrive", level: "Familiar",
    description: "Document Collections, NoSQL Schema Design, Aggregation Pipeline",
    detailedTopics: ["Document Model", "Aggregation Pipeline", "Indexes", "Schema Design", "MongoDriver"]
  },

  // Tools
  {
    name: "Git",
    category: "tools", iconName: "GitBranch", level: "Advanced",
    description: "Branching, Merging, Rebase, Commit History, Git Flow",
    detailedTopics: ["Branching Strategies", "Merge & Rebase", "Cherry-pick", "Git Flow", "Stash", "Tags & Releases"]
  },
  {
    name: "GitHub",
    category: "tools", iconName: "Github", level: "Advanced",
    description: "Code Collaboration, Pull Requests, Issue Tracking, CI/CD",
    detailedTopics: ["Pull Requests", "Code Review", "GitHub Actions", "Issues & Milestones", "GitHub Pages"]
  },
  {
    name: "Maven",
    category: "tools", iconName: "PackageCheck", level: "Advanced",
    description: "Dependency Management, Build Lifecycle, Plugins, pom.xml",
    detailedTopics: ["pom.xml", "Dependency Management", "Build Lifecycle", "Plugins", "Multi-module Projects", "Repository Management"]
  }
];
