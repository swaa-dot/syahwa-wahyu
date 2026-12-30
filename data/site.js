// All portfolio copy lives in this file.
// This site is public: keep phone numbers, private email addresses, grades,
// client names under NDA and credentials out of here.

export const site = {
  name: "Syahwa Wahyu",
  role: "Software Engineer",
  title: "Syahwa Wahyu | Software Engineer",
  description:
    "Portfolio of Syahwa Wahyu, a software engineer building Laravel and PostgreSQL applications with fast, responsive interfaces.",
  intro:
    "I'm a Software Engineering student in Malang, Indonesia. I build reporting systems, platforms and point-of-sale apps with Laravel and PostgreSQL.",
  links: {
    linkedin: "https://www.linkedin.com/in/syahwa-wahyu-a81616330/",
    instagram: "https://www.instagram.com/syahwe33/",
    scholar: "https://scholar.google.com/citations?hl=en&user=gyEztYUAAAAJ",
  },
};

// Links shown in the Contact section, in order.
export const contactLinks = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "instagram", label: "Instagram" },
  { key: "scholar", label: "Google Scholar" },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const about = {
  paragraphs: [
    "I work on the backend and the frontend as one flow: from the PostgreSQL schema, to the API endpoints, to the screens rendered with Blade, Tailwind CSS and Alpine.js.",
    "I like work that people use right away, such as a dashboard for tracking partners, a report export or a cashier receipt. I write tests and Postman collections so every feature is easy to verify.",
  ],
  facts: [
    { label: "Focus", value: "Next.js and PostgreSQL" },
    { label: "Frontend", value: "Blade, Tailwind CSS, Alpine.js, Vite" },
    { label: "Mobile", value: "Flutter" },
    { label: "Languages", value: "Indonesian, English (A2, elementary)" },
  ],
  // The project count is filled in by About.js.
  stats: [
    { key: "projects", value: 0, unit: "", label: "Projects written up below" },
    { key: "months", value: 6, unit: "months", label: "Internship at Kreasi Bali Sasmita" },
    { key: "since", value: 2023, unit: "", label: "Started studying software engineering" },
  ],
};

// The layers of the 3D stack (components/BuildStory.js), bottom to top. Each one has a drawing in that file.
export const flow = [
  {
    step: "Schema",
    tool: "PostgreSQL",
    text: "The tables come first. In Blue Cycle Gas that included making sign-in work with UUID primary keys.",
  },
  {
    step: "Endpoint",
    tool: "Laravel",
    text: "Then the API, with one consistent response format, feature tests and a Postman collection to check it.",
  },
  {
    step: "Screen",
    tool: "Blade, Tailwind CSS, Alpine.js",
    text: "Last, the part people use: tables they can sort and filter, report exports and receipts.",
  },
];

// Each project follows STAR:
// situation = the context, task = my responsibility,
// action = the steps I took (a list), result = the outcome.
export const projects = [
  {
    slug: "blue-cycle-gas",
    title: "Blue Cycle Gas",
    status: "Completed",
    summary: "A sustainability reporting system with a partner dashboard and PDF report exports.",
    stack: ["Laravel", "PostgreSQL", "Sanctum", "Blade", "Tailwind CSS", "Alpine.js"],
    links: { live: "", repo: "" },
    star: {
      situation:
        "Sustainability data from partners had to be collected and presented as reports, while tracking partners and order status called for a dashboard that is easy to read.",
      task: "Build the API and partner dashboard, secure authentication, and provide report exports that can be tested.",
      action: [
        "Made Laravel Sanctum work with UUID primary keys through a custom token model.",
        "Built the admin settings endpoints for profile and password changes, with one consistent response format.",
        "Built a partner table with pagination, sorting and filters from reusable Blade components.",
        "Added order status badges and a View All modal with client-side filters.",
        "Put together a Postman collection for the export endpoints and fixed SQLite and PostgreSQL differences in the feature tests.",
      ],
      result:
        "UUID-based authentication runs reliably, the partner dashboard can be filtered and sorted, and the export endpoints have repeatable tests.",
    },
  },
  {
    slug: "ecosky",
    title: "EcoSky",
    status: "Completed",
    summary: "A circular economy platform for used cooking oil and hospitality partnerships in Bali.",
    stack: ["Laravel", "PostgreSQL", "dompdf", "Excel export", "WhatsApp Cloud API", "Alpine.js"],
    links: { live: "", repo: "" },
    star: {
      situation:
        "The platform needed ESG and carbon reports for its hospitality partners, plus a quick way for prospective partners to get in touch.",
      task: "Build the reporting module and its master data, provide PDF and Excel exports, and connect the site's call to action to WhatsApp Business.",
      action: [
        "Built the reports module together with its master data API.",
        "Created ESG and carbon report exports in PDF (dompdf) and Excel (maatwebsite/excel).",
        "Integrated the WhatsApp Business Cloud API into the call-to-action flow, with a floating button made in Blade and Alpine.js.",
        "Fixed the JSON-LD structured data for SEO and tidied up shared statistics logic in the controllers.",
      ],
      result:
        "Partners can download ESG and carbon reports in two formats, and prospective partners can reach the team in one click.",
    },
  },
  {
    slug: "pos-kasir",
    title: "POS Cashier",
    status: "In progress",
    summary: "A Laravel and Flutter cashier app that handles down payments, settlements and order edits.",
    stack: ["Laravel", "Flutter", "Blade", "ESC/POS"],
    links: { live: "", repo: "" },
    star: {
      situation:
        "Outlets take orders with a down payment, then need to settle them or add items to an existing order, with a clean receipt every time.",
      task: "Provide down payment receipts on web and mobile, support settling and editing orders, and control features per outlet.",
      action: [
        "Built the down payment receipt template in Blade with outlet branding, VAT, rounding, and revision or settlement details.",
        "Added settlement and add-item modes for existing orders to the Flutter POS screen, with tax settings per outlet.",
        "Brought the receipt to the mobile app in a thermal style so it matches the web version.",
        "Planned printing through Bluetooth ESC/POS printers, and used feature flags to enable features per outlet.",
      ],
      result:
        "Down payments, settlements and order edits are handled in one app, and mobile receipts match the web ones. Thermal printing is still in progress.",
    },
  },
  {
    slug: "kos-teduh",
    title: "Kos Teduh",
    status: "Completed",
    kind: "Project",
    summary: "A boarding house landing page with a cost calculator that writes the WhatsApp message for you.",
    stack: ["Next.js", "React", "JavaScript", "CSS", "JSON-LD"],
    links: {
      live: "https://kos-template-nu.vercel.app",
      repo: "https://github.com/swaa-dot/kos-teduh",
    },
    star: {
      situation:
        "Prospective tenants usually ask about price, facilities and availability one by one over chat, so owners answer the same questions again and again.",
      task: "Create a fast, easy-to-edit landing page that shows rooms and prices, then sends prospective tenants to WhatsApp with the message already filled in.",
      action: [
        "Built the site with the Next.js App Router and no extra UI library; every section is a Server Component.",
        "Made a rent calculator (room type, length of stay, discount, deposit) that composes the WhatsApp message automatically.",
        "Added a booking button to each room card and a floating WhatsApp button on mobile.",
        "Wrote the FAQ with the native HTML details element, without JavaScript.",
        "Added LodgingBusiness JSON-LD for local SEO and kept all content in a single data file.",
      ],
      result:
        "The site is live on Vercel. Only the mobile menu and the calculator use client-side JavaScript, with no third-party images or scripts.",
    },
  },
  {
    slug: "simple-web-weather",
    title: "Web Weather",
    status: "Completed",
    kind: "Project",
    summary: "A weather app powered by OpenWeatherMap, with city search and automatic location detection.",
    stack: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API", "Geolocation API"],
    links: { live: "", repo: "https://github.com/swaa-dot/simple-web-weather" },
    star: {
      situation:
        "I wanted a lightweight web app for checking the current weather, both where you are and in other cities, without a framework.",
      task: "Connect OpenWeatherMap's Geocoding and Current Weather APIs to a responsive interface.",
      action: [
        "Built city search on the Geocoding API, with a location picker when there are several matches.",
        "Added automatic location detection with the browser's Geolocation API.",
        "Displayed temperature in Celsius, humidity, wind speed, coordinates and an icon that matches the weather code.",
        "Handled loading states and error messages, and wrote the responsive layout in plain CSS.",
      ],
      result:
        "Anyone can check the weather by city name or current position on a single static page with no dependencies.",
    },
  },
];

export const skills = [
  { group: "Backend", items: ["Express", "Laravel", "REST API", "Laravel Sanctum", "PostgreSQL"] },
  { group: "Frontend", items: ["Blade", "Tailwind CSS", "Alpine.js", "Vite", "JavaScript", "Next.js"] },
  { group: "Mobile", items: ["Flutter"] },
  { group: "Tools", items: ["Git", "Postman", "Excel export", "Feature test"] },
];

export const experience = [
  {
    role: "Software Engineer Intern",
    org: "Kreasi Bali Sasmita",
    period: "January to June 2026",
    points: [
      "Built Laravel and PostgreSQL features for a reporting system.",
      "Put together interfaces with Blade, Tailwind CSS and Alpine.js.",
      "Wrote feature tests and Postman collections for the API endpoints.",
    ],
  },
];

export const education = [
  {
    role: "Software Engineering Student",
    org: "Institut Teknologi Sains dan Kesehatan RS dr Soepraoen Malang",
    period: "2023 to present",
    points: ["Member of the Informatics Student Association, in the publication and documentation division."],
  },
];

// Playlist for the music player.
// - Tracks with `synth` are synthesised in the browser (lib/synth.js): no files, no copyright issues.
// - To add your own, put a file in public/music/ and add
//   { title: "Title", artist: "Name", src: "/music/file.mp3", license: "CC0" }.
//   Only use CC0 / public domain tracks, or ones you have permission for.
export const music = [
  { title: "After School", artist: "Browser synth", synth: "resonansi", license: "Generated live, royalty-free", note: "Lo-fi, 82 bpm" },
  { title: "Rooftop Wind", artist: "Browser synth", synth: "orbit", license: "Generated live, royalty-free", note: "Ambient, 68 bpm" },
  { title: "Last Train", artist: "Browser synth", synth: "entropi", license: "Generated live, royalty-free", note: "Drone, 96 bpm" },
];
