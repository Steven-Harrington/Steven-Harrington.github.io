export interface Project {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  tech: string[];
  images?: ProjectImage[];
  coverImage?: ProjectImage;
  githubUrl?: string;
  liveUrl?: string;
  videoEmbedUrl?: string;
  walkthroughUrl?: string;
  highlights: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}


export const projects: Project[] = [
  {
    id: 'chicago-crimes',
    title: 'Chicago Crimes 2025 Database & Analytics GUI',
    subtitle: 'COS 380 Database Final',
    summary:
      'Automated Python ETL pipeline and desktop GUI backed by MySQL with stored procedures, analytical views, and 3-tier role-based access control.',
    tech: ['Python', 'Pandas', 'NumPy', 'MySQL', 'SQL', 'ttkbootstrap'],
    images: [
      {
        src: 'images/chicago-crimes/views_dashboard.png',
        alt: 'Chicago Crimes analytics GUI showing an analytical view of crime records',
        caption: 'Analytical views and tables',
      },
      {
        src: 'images/chicago-crimes/EER%20Diagram.png',
        alt: 'Entity-relationship diagram for the Chicago Crimes database',
        caption: 'Chicago Crimes database entity-relationship diagram',
      },
      {
        src: 'images/chicago-crimes/procedures_tab.png',
        alt: 'Chicago Crimes GUI showing stored procedure controls and results',
        caption: 'Stored procedures and query results',
      },
    ],
    githubUrl: 'https://github.com/Steven-Harrington/Chicago-Crimes-2025-Database-GUI', // Replace with your repo URL
    highlights: [
      'Developed an automated Python ETL pipeline using Pandas and NumPy to clean, validate, and load municipal crime datasets into a normalized MySQL schema.',
      'Designed analytical SQL views, parameterized stored procedures, and a 3-tier role-based access control system (db_admin, data_analyst, standard_user).',
      'Built an interactive ttkbootstrap desktop GUI enabling non-technical users to filter records, run analytical queries, and generate reports without writing raw SQL.'
    ]
  },
  {
    id: 'spec-effect',
    title: 'Spec Effect: Online Laptop Database',
    subtitle: 'COS 420 Team Software Engineering Project',
    summary:
      'Responsive full-stack catalog web app for searching, filtering, and comparing laptop specifications with an admin dashboard for glossary management.',
    tech: ['React', 'TypeScript', 'Firebase Firestore', 'CSS'],
    images: [
      {
        src: 'images/spec-effect/search_filter.png',
        alt: 'Spec Effect laptop catalog with search and filtering controls',
        caption: 'Laptop search and filters',
      },
      {
        src: 'images/spec-effect/Individual_computer_specs.png',
        alt: 'Spec Effect laptop details page showing the Dell G15-5525 specifications',
        caption: 'Individual laptop specifications',
      },
      {
        src: 'images/spec-effect/Glossary.png',
        alt: 'Spec Effect glossary page with a table of contents for computer hardware terms',
        caption: 'Hardware glossary',
      },
    ],
    githubUrl: 'https://github.com/COS420-S2025/Team-E', // Replace with your repo URL
    liveUrl: 'https://cos420-s2025.github.io/Team-E',   // Replace with your live GitHub Pages URL
    highlights: [
      'Collaborated in an agile software engineering team to build a responsive web application for browsing laptops and comparing hardware specifications.',
      'Engineered multi-attribute search and filtering components powered by Firebase Firestore queries.',
      'Built an administrative interface for managing laptop and glossary entries alongside reusable About and footer layout components.'
    ]
  },
  {
    id: 'pantry-sync',
    title: 'PantrySync: Multi-Tenant Household, Meal & Pet Tracker',
    subtitle: 'Full-Stack Database Application (In Progress)',
    summary:
      '13-table 3NF MySQL system with audit triggers, LAG() restock forecasting, editable B/L/D meal calendar, and multi-pet care logs.',
    tech: ['MySQL', 'SQL', 'Python', 'FastAPI', 'React', 'TypeScript'],
    images: [
      {
        src: 'images/pantry-sync/EERD_diagram.png',
        alt: 'Entity-relationship diagram for the PantrySync household, meal, and pet tracking database',
        caption: 'PantrySync database entity-relationship diagram',
      },
    ],
    githubUrl: 'https://github.com', // Replace with your pantry-sync repo URL
    highlights: [
      'Architected a 13-table Third Normal Form (3NF) multi-tenant MySQL database supporting isolated household workspaces and per-household RBAC roles.',
      'Implemented tamper-evident AFTER UPDATE audit triggers, LAG() window functions for restock cadence forecasting, and UNION ALL views to unify shopping lists.',
      'Designed an editable Breakfast/Lunch/Dinner weekly meal calendar with recipe ingredient tracking and multi-pet feeding/care logs.'
    ]
  },
  {
    id: 'circus-platformer',
    title: 'Circus-Themed 2D Action Platformer',
    subtitle: 'COS 312 / COS 412 Game Showcase',
    summary:
      'Multi-level Unity platformer featuring custom Blender sprites/animations, inventory and checkpoint systems, and a rubber-banding void boss chase.',
    tech: ['C#', 'Unity', 'Blender'],
    coverImage: {
      src: 'images/circus-platformer/Circus.png',
      alt: 'Fractured Circus game cover',
      caption: 'Fractured Circus cover image',
    },
    videoEmbedUrl: 'https://www.youtube.com/embed/8ixHmi65F-A?si=TtpK_YeDl4ahqetC',
    walkthroughUrl: 'https://www.youtube.com/embed/UcG2y1KMtjo?si=AI1if04mEst4adsN',
    highlights: [
      'Modeled and animated custom 2D/3D circus-themed characters, enemies, and environmental hazards in Blender.',
      'Implemented core gameplay systems in C# including a main menu, onboarding tutorial level, dynamic inventory, enemy loot drops, checkpoints, and HUD progress bars.',
      'Engineered a kill-count enemy damage scaler, dual damage/healing sky projectiles, and a final boss chase level with a rubber-banding void hazard.'
    ]
  },
];