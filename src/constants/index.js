const BASE = import.meta.env.BASE_URL;
export const myProjects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description:
      "Facilitates purchases from international websites like Amazon and eBay, allowing customers to shop from these sites and have products delivered domestically.",
    subDescription: [
      "Built a scalable application with React.js, Node.js, Express, and MongoDB, integrating global platforms like Amazon for domestic delivery.",
      "Implemented secure authentication and database management using JWT and MongoDB.",
      "Designed a responsive frontend with Tailwind CSS, enhancing user experience.",
      "Added payment systems, localization, and product filtering for functionality improvements.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/accessories.jpg",
    tags: [
      {
        id: 1,
        name: "React.js",
        path: "/assets/logos/react.svg",
      },
      {
        id: 2,
        name: "Node.js",
        path: "/assets/logos/node.svg",
      },
      {
        id: 3,
        name: "Express.js",
        path: "/assets/logos/express.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 2,
    title: "Authentication & Authorization System",
    description:
      "A secure authentication and authorization system using Auth0 for seamless user management.",
    subDescription: [
      "Integrated Auth0 for authentication, supporting OAuth, JWT, and multi-factor authentication.",
      "Implemented role-based access control (RBAC) for fine-grained user permissions.",
      "Developed a React-based frontend with Tailwind CSS for a sleek user experience.",
      "Connected to a secure SQLite database for user data storage.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/auth-system.jpg",
    tags: [
      {
        id: 1,
        name: "Auth0",
        path: "/assets/logos/auth0.svg",
      },
      {
        id: 2,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 3,
        name: "SQLite",
        path: "/assets/logos/sqlite.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 3,
    title: "Phishing Website Detection",
    description:
      "A machine learning-based system that detects and prevents phishing websites by analyzing URLs and website features for malicious patterns",
    subDescription: [
      "Developed a phishing detection system using Python, Scikit-learn, and Flask to classify websites as legitimate or malicious",
      "Extracted and analyzed URL & HTML features (length, special characters, SSL, domain age) for accurate classification.",
      "Implemented machine learning models (Logistic Regression, Random Forest, SVM) to achieve high detection accuracy.",
      "Deployed with Flask and integrated into a web interface, allowing users to input URLs and get real-time phishing detection results.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/phishing.jpg",
    tags: [
      {
        id: 1,
        name: "Python",
        path: "/assets/logos/python.svg",
      },
      {
        id: 2,
        name: "Django",
        path: "/assets/logos/django.svg",
      },
      {
        id: 3,
        name: "SQLite",
        path: "/assets/logos/sqlite.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 4,
    title: "C++ Game Engine",
    description:
      "A lightweight C++ game engine designed for 2D and 3D game development.",
    subDescription: [
      "Built a powerful rendering engine using OpenGL and C++.",
      "Developed a physics engine with collision detection and particle effects.",
      "Implemented a scripting system for easy game customization.",
      "Optimized performance with multi-threading and efficient memory management.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/game-engine.jpg",
    tags: [
      {
        id: 1,
        name: "C++",
        path: "/assets/logos/cplusplus.svg",
      },
      {
        id: 2,
        name: "C#",
        path: "/assets/logos/csharp.svg",
      },
      {
        id: 3,
        name: "Git",
        path: "/assets/logos/git.svg",
      },
      {
        id: 4,
        name: "Microsoft",
        path: "/assets/logos/microsoft.svg",
      },
    ],
  },
  {
    id: 5,
    title: "Farmer's Smart Assistant Platform",
    description:
      "The web application that provides real-time crop prices, weather updates, and local agri-resource discovery to support farmers in making informed decisions.",
    subDescription: [
      "Integrated Agmarknet API to provide farmers with up-to-date crop prices for better selling decisions.",
      "Utilized OpenWeatherMap API to deliver accurate, location-based weather updates crucial for crop planning.",
      "Helps farmers find nearby markets, suppliers, and services with an interactive, user-friendly dashboard",
      "Built with MERN stack + Tailwind CSS for a responsive, modern UI and seamless data flow.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/farmer.jpg",
    tags: [
      {
        id: 1,
        name: "React.js",
        path: "/assets/logos/react.svg",
      },
      {
        id: 2,
        name: "Node.js",
        path: "/assets/logos/nodejs.svg",
      },
      {
        id: 3,
        name: "Tailwind CSS",
        path: "/assets/logos/tailwindcss.svg",
      },
      {
        id: 4,
        name: "Vite.js",
        path: "/assets/logos/vitejs.svg",
      },
    ],
  },
  {
    id: 6,
    title: "Online Learning Platform",
    description:
      "A web application that allows users to enroll in courses, watch video lectures, and take quizzes.",
    subDescription: [
      "Built using Blazor WebAssembly for a seamless SPA experience.",
      "Implemented video streaming with Azure Media Services.",
      "Added a quiz system with dynamic question generation and real-time grading.",
      "Integrated Stripe API for secure payment processing.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/elearning.jpg",
    tags: [
      {
        id: 1,
        name: "javascript",
        path: "/assets/logos/javascript.svg",
      },
      {
        id: 2,
        name: "node",
        path: "/assets/logos/node.svg",
      },
      {
        id: 3,
        name: "Express",
        path: "/assets/logos/express.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
];

export const mySocials = [
  {
    name: "Github",
    href: "https://github.com/ksnekar2021",
    icon: "/assets/socials/github.png",
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/kartik-nekar-58a770239/",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/nekarkartik2025/?hl=en",
    icon: "/assets/socials/instagram.svg",
  },
];

export const experiences = [
  {
    title: "Full stack Developer Intern",
    job: "Edubridge Private Limited",
    date: "Feb 2025-May 2025",
    contents: [
      "Developed and maintained full-stack web applications using Java, Spring Boot, React.js, and REST APIs, ensuring scalability and performance.",
      "Integrated third-party APIs and databases (MySQL/MongoDB) to enable dynamic, data-driven features and improve application functionality.",
      "Enhanced UI/UX by implementing responsive, mobile-friendly interfaces with Tailwind CSS/Bootstrap, boosting user engagement.",
      "Optimized backend logic by writing reusable code, improving query performance, and reducing response time by streamlining API endpoints.",
      "Collaborated in an Agile environment, participating in code reviews, version control (Git/GitHub), and sprint planning to deliver project milestones on time.",
    ],
  },
  {
    title: "Freelance Developer",
    job: "Self-Employed",
    date: "May 2025-Present",
    contents: [
      "Created a personal portfolio using Three.js, React, Vite, and WebAPI to showcase technical expertise.",
      "Continuously enhancing technical skills and expanding expertise in modern web development and back-end technologies.",
    ],
  },
];
export const reviews = [
  {
    name: "Java",
    body: "developed this skill from my intermediate college days",
    img: "https://robohash.org/java",
  },
  {
    name: "React.js",
    body: "Built dynamic, responsive user interfaces using React.js with reusable components.",
    img: "https://robohash.org/react",
  },
  {
    name: "Springboot",
    body: "Developed robust backend services and RESTful APIs using Spring Boot framework",
    img: "https://robohash.org/springboot",
  },
  {
    name: "MySql",
    body: "Designed and optimized SQL queries for efficient data storage and retrieval.",
    img: "https://robohash.org/MySql",
  },
  {
    name: "Python",
    body: "Developed automation scripts and data-driven applications using Python programming language",
    img: "https://robohash.org/python",
  },
  {
    name: "DSA",
    body: "Solved complex problems by applying efficient data structures and algorithms.",
    img: "https://robohash.org/dsa",
  },
  {
    name: "Javascript",
    body: "Built interactive, dynamic web applications using modern JavaScript features and logic.",
    img: "https://robohash.org/javascript",
  },
  {
    name: "UI/UX",
    body: "Designed intuitive, user-friendly interfaces ensuring seamless navigation and accessibility.",
    img: "https://robohash.org/uiux",
  },
];
