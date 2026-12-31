export type ProjectScreenshot = { file: string; caption: string; portrait?: boolean };
export type PortfolioProject = {
  id: string; name: string; subtitle: string; category: string; description: string;
  features: string[]; tags: string; screenshots: ProjectScreenshot[];
  docs?: { url: string; label: string }; live?: string; repo?: string; privateRepo?: boolean;
  install?: { url: string; label: string };
  download?: { file: string; label: string; size: string; url?: string };
};
export const projects: PortfolioProject[] = [
  {
    id: "islam-space-orchestrator",
    name: "AI Code Repair Team",
    subtitle: "Seven agents that find, fix and test your code · Islam Space Orchestrator",
    category: "Developer Tools · Multi-Agent AI",
    description: "Most AI tools ask you to trust their code. This one shows its evidence. Seven specialised agents review a project for bugs, security holes and slow code, then write the fixes. The app checks the code before and after, shows every changed line, and saves nothing without your approval. On a small demo shop with planted bugs, one run raised the grade from 25 to 100 for less than one cent. This is my independent edition of an idea that began as a school team project.",
    features: [
      "Seven agents with separate jobs: logic, security, speed, structure, repair, tests, and a final judge",
      "Safe saving: exact preview, explicit approval, restore point, and undo",
      "Runs the project's own tests in a locked Docker container with no internet",
      "One engine, four ways to use it: terminal, web dashboard, CI, and VS Code",
      "Published on PyPI, with more than 190 automated tests",
      "Full documentation in three languages, with automated tests that keep its commands in step with the code"
    ],
    tags: "Python · FastAPI · Textual · Tree-sitter · Docker · SQLite · Multi-agent AI",
    screenshots: [
      { file: "islam-space/agents-live.jpg", caption: "Agents at work — four reviewers read the code at the same time and report to the orchestrator." },
      { file: "islam-space/report.jpg", caption: "The report — five files fixed, and the grade went from 25 to 100." },
      { file: "islam-space/documentation.jpg", caption: "Documentation home — real bugs the agents found, each one beside its fix." },
      { file: "islam-space/changes.jpg", caption: "Every changed line — a hard-coded admin password and weak password storage are replaced." },
      { file: "islam-space/save-preview.jpg", caption: "Nothing is saved without approval — the exact files and line counts come first." },
      { file: "islam-space/terminal.jpg", caption: "The same system in the terminal — choose a project, check that AI is on, and start." },
      { file: "islam-space/project-map.jpg", caption: "Project map of the system's own source — what depends on a file, and what a change could affect." }
    ],
    docs: { url: "https://eng-islam-mohamed.github.io/islam-space-orchestrator/", label: "37 pages in English, French, and Arabic" },
    repo: "https://github.com/eng-Islam-Mohamed/islam-space-orchestrator",
    install: { url: "https://pypi.org/project/islam-space-orchestrator/", label: "pip install islam-space-orchestrator" }
  },
  {
    id: "air-writing",
    name: "Air Writing",
    subtitle: "Children learn English by writing in the air · Built for my father's classes",
    category: "Education · Computer Vision",
    description: "My father teaches English to young pupils, and writing the same letters on paper again and again is boring at that age. So here they stand up, raise one finger and write in the air. An ordinary webcam follows the hand and draws the line on the ruled lines my father uses in class. Then the program checks every letter: the good ones turn green, and it says what is wrong with the others. The same hand plays the thirteen classroom games he made: close two fingers on a word, carry it, and let it go. Try it in your browser. There is nothing to install, and the camera picture never leaves your device.",
    features: [
      "Follows the left or right hand with a normal webcam, also when it moves too fast for the hand tracker alone",
      "Checks separate and joined letters with geometry only, and says why: \"It looks the other way. Turn it around.\"",
      "A red pen shows each letter in the order and direction taught at school",
      "Thirteen classroom games, played by taking words with two fingers",
      "A child's voice, made by a computer, that says the words and cheers",
      "Works on an office computer without a graphics card"
    ],
    tags: "JavaScript · MediaPipe · Computer vision · Canvas · Node.js",
    screenshots: [
      { file: "air-writing/writing.jpg", caption: "Writing in the air — the finger moves, and the line appears on the teacher's ruled lines. A drawn hand stands in for the pupil in these pictures." },
      { file: "air-writing/correct.jpg", caption: "Every letter is clear — the word turns green and the stars fly." },
      { file: "air-writing/again.jpg", caption: "One wrong letter — the pupil wrote b instead of d, so only that letter is red." },
      { file: "air-writing/game.jpg", caption: "A classroom game — the hand carries the word \"apple\" to its topic." },
      { file: "air-writing/games.jpg", caption: "The games — thirteen, made by my father for his own classes." },
      { file: "air-writing/start.jpg", caption: "The start page — write in the air, or play games." }
    ],
    live: "https://air-writing-studio.vercel.app/",
    repo: "https://github.com/eng-Islam-Mohamed/air-writing"
  },
  {
    id: "asciilive-rust",
    name: "AsciiLive in Rust",
    subtitle: "An ASCII wallpaper app for Windows, rebuilt to need 29 MB of memory instead of 769 MB",
    category: "Windows · Systems Programming",
    description: "AsciiLive draws moving wallpapers with nothing but text characters. The original app runs every wallpaper in a browser engine, which takes a lot of memory for something that sits behind your icons. I rebuilt the Windows app in Rust with its own drawing engine, so the wallpapers need no browser. On my PC with two monitors, the same wallpaper went from 769 MB to 29 MB, and from eight processes to one. All 118 wallpapers of the original run without changes. The original AsciiLive, its wallpapers and its gallery are by Samet Azak (CC BY-NC-SA 4.0).",
    features: [
      "About 26 times less memory: 29 MB instead of 769 MB in the same test",
      "One process instead of eight, no work for the graphics chip instead of about 37 %, and a 6 MB download instead of 55 MB",
      "Only the characters that changed are drawn again, straight into the window behind the icons",
      "A small stand-in for the browser runs the original scripts, also 3D scenes and videos, which need more memory",
      "Rests while windows cover the desktop: 0 % processor time",
      "The price of the change: the processor now draws the picture and uses 34–39 % of one core instead of 24 %"
    ],
    tags: "Rust · Win32 · GDI · Direct3D 11 · Media Foundation · Chakra · QuickJS · WebView2",
    screenshots: [
      { file: "asciilive-rust/cherry-blossom.jpg", caption: "Cherry blossom — a moving wallpaper made only of characters, drawn by the Rust version." },
      { file: "asciilive-rust/memory.jpg", caption: "Before and after — the same wallpaper and settings, measured on my PC with two monitors." },
      { file: "asciilive-rust/two-monitors.jpg", caption: "Two monitors, two wallpapers, one process." },
      { file: "asciilive-rust/characters.jpg", caption: "Up close — every colour and shadow is a letter or a sign, with its own glow." },
      { file: "asciilive-rust/neon-city.jpg", caption: "Neon city — a flight between the houses, calculated and drawn without a browser." },
      { file: "asciilive-rust/gallery.jpg", caption: "The gallery of the original app — it works with the Rust version as it is." }
    ],
    docs: { url: "https://github.com/eng-Islam-Mohamed/AsciiLive/blob/feat/rust-native-host/rust/README.md", label: "How it works, all numbers, and the limits" },
    repo: "https://github.com/eng-Islam-Mohamed/AsciiLive/tree/feat/rust-native-host"
  },
  {
    id: "3d-phone-city",
    name: "3D Phone City",
    subtitle: "A phone shop you enter through the phone itself · Concept for M.Store",
    category: "Web · 3D E-commerce",
    description: "It starts like every new phone: you pull off the protective film. Then the phone opens, and you fall into a city at night, built on its circuit board, with the shop's tower in the middle. Each service becomes something you can see. Your old phone turns into light and the new one is built from it, and the 24-month guarantee is a tower with one floor for each month. I designed it as a concept for M.Store, a phone shop in Sidi Yahia, Algiers. The phone is a demonstration model, the prices are samples, and the order form sends nothing.",
    features: [
      "A protective film that follows the mouse or the finger, bends and peels off",
      "The phone, the city, the towers and the map are all drawn by code: one 1.1 MB page with no 3D model files",
      "Trade-in estimate: choose the old phone and its condition, and see what is left to pay",
      "Liquid metal runs over the phone when the colour changes",
      "Choose one of 58 wilayas, and a pulse of light travels there along copper lines",
      "Sound effects made live by the browser, with no audio files",
      "French and Arabic with a right-to-left layout, on phone and computer"
    ],
    tags: "Three.js · WebGL · GLSL shaders · GSAP · Web Audio · JavaScript",
    screenshots: [
      { file: "3d-phone-city/city.jpg", caption: "Inside the phone — a city on the circuit board, with the shop's tower under the charging coil." },
      { file: "3d-phone-city/film.jpg", caption: "The first screen — pull the orange corner and the protective film peels off." },
      { file: "3d-phone-city/inside.jpg", caption: "The phone opens — cameras, battery, charging coil and circuit board, each in its place." },
      { file: "3d-phone-city/trade-in.jpg", caption: "Trade-in — the old phone turns into light, and the new one is built from it." },
      { file: "3d-phone-city/colour.jpg", caption: "A new colour — liquid metal runs over the phone." },
      { file: "3d-phone-city/guarantee.jpg", caption: "The guarantee — a tower of 24 floors, one for each month." },
      { file: "3d-phone-city/delivery.jpg", caption: "Delivery — the light leaves Algiers and the chosen wilaya lights up." }
    ],
    live: "https://3d-phone-city.vercel.app/",
    repo: "https://github.com/eng-Islam-Mohamed/3d-phone-city",
    privateRepo: true
  },
  {
    id: "3d-dress-boutique",
    name: "3D Dress Boutique",
    subtitle: "An online shop where clothes move like real fabric · Concept for Nihad Mode",
    category: "Web · 3D E-commerce",
    description: "Product photos are flat. Here, seven pieces hang from a rail in the clouds and swing when you push them. Open one and it turns in front of a mirror that shows its back, then changes colour, shows which sizes are left, and goes to the basket. I designed it as a concept for Nihad Mode, a women's clothing shop in Birtouta, Algeria. The pieces, prices and stock are samples, and the order form sends nothing.",
    features: [
      "Clothes cut from flat patterns and simulated as cloth, then packed into one 3.5 MB page",
      "A rail that swings live, and a mirror that shows the back of every piece",
      "Colours, sizes, stock, basket, and a cash-on-delivery form for 58 wilayas",
      "French and Arabic with a right-to-left layout, on phone and computer"
    ],
    tags: "Three.js · WebGL · GLSL shaders · GSAP · JavaScript · Python · C",
    screenshots: [
      { file: "3d-dress-boutique/rail.jpg", caption: "The shop — seven pieces on a rail in the clouds, in front of the shop's name." },
      { file: "3d-dress-boutique/mirror.jpg", caption: "One piece up close — the mirror shows its back, and the label holds colours, sizes and price." },
      { file: "3d-dress-boutique/basket.jpg", caption: "The basket — the picture shows the colour that was chosen." },
      { file: "3d-dress-boutique/arabic.jpg", caption: "The same shop in Arabic, laid out from right to left." }
    ],
    live: "https://3d-dress-boutique.vercel.app/",
    repo: "https://github.com/eng-Islam-Mohamed/3d-dress-boutique",
    privateRepo: true
  },
  {
    id: "3d-menswear-runway",
    name: "3D Menswear Runway",
    subtitle: "Outfits walk out of a wall of 1,320 shoe boxes · Concept for San Lorenzo 92",
    category: "Web · 3D E-commerce",
    description: "The shop's name is built from 1,320 shoe boxes. Scroll once and the wall opens: mannequins walk out one after another, and the boxes build a new scene around each outfit. An outfit can come apart into its sewing pattern, change colour and sew itself back together. I designed it as a concept for San Lorenzo 92, a menswear shop in Aïn Beïda, Algeria. The pieces, prices and stock are samples, and the order form sends nothing.",
    features: [
      "1,320 moving boxes that become a wall, a corridor, a tunnel and a map",
      "Outfits that open into their pattern pieces, and a sneaker that opens into sole, upper, tongue and laces",
      "A map of Algeria made of boxes: choose one of 58 wilayas and the order travels there",
      "French and Arabic with a right-to-left layout, on phone and computer"
    ],
    tags: "Three.js · WebGL · GLSL shaders · GSAP · JavaScript · Python · C",
    screenshots: [
      { file: "3d-menswear-runway/runway.jpg", caption: "The runway — the next outfit walks in while the boxes build a corridor." },
      { file: "3d-menswear-runway/box-wall.jpg", caption: "The first screen — the shop's name, written with shoe boxes." },
      { file: "3d-menswear-runway/pattern.jpg", caption: "One outfit as its sewing pattern — every piece it is made of." },
      { file: "3d-menswear-runway/sneaker.jpg", caption: "The sneaker taken apart — sole, upper, tongue and laces." },
      { file: "3d-menswear-runway/delivery.jpg", caption: "Delivery — the box leaves Aïn Beïda and lands in the chosen wilaya." }
    ],
    live: "https://3d-menswear-runway.vercel.app/",
    repo: "https://github.com/eng-Islam-Mohamed/3d-menswear-runway",
    privateRepo: true
  },
  {
    id: "3d-cafe-galaxy",
    name: "3D Café Galaxy",
    subtitle: "A café menu where every treat is a planet · Concept for Venato House",
    category: "Web · 3D Restaurant Experience",
    description: "It starts with a cup of coffee that you can stir. Scroll and the cup becomes a galaxy with five planets from the menu: iced latte, gelato, chocolate fondant, tiramisu and mojito. The last stop is the café itself, on its own small planet, where the lights come on at night. I designed it as a concept for Venato House, a café and restaurant in Bab Ezzouar, Algiers. The menu and prices are samples, and the reservation form sends nothing.",
    features: [
      "Live fluid simulation: stir the coffee and the name swirls, then flows back into place",
      "Hold a button to pour the sauce, and it runs down the gelato",
      "An hour slider that changes the light and says whether the café is open",
      "Table and event reservation that writes the message for the café",
      "French and Arabic with a right-to-left layout, on phone and computer"
    ],
    tags: "Three.js · WebGL · GLSL shaders · GSAP · JavaScript · Python · C",
    screenshots: [
      { file: "3d-cafe-galaxy/galaxy.jpg", caption: "The cup becomes a galaxy — a gold vein leads to five planets from the menu." },
      { file: "3d-cafe-galaxy/stir.jpg", caption: "The first screen — the name is cream on coffee, and the mouse stirs it." },
      { file: "3d-cafe-galaxy/gelato.jpg", caption: "Gelato — choose the flavour, then pour the sauce yourself." },
      { file: "3d-cafe-galaxy/tiramisu.jpg", caption: "Tiramisu — one slice taken out shows every layer." },
      { file: "3d-cafe-galaxy/cafe.jpg", caption: "The café on its own planet at nine in the evening — the lights are on." }
    ],
    live: "https://3d-cafe-galaxy.vercel.app/",
    repo: "https://github.com/eng-Islam-Mohamed/3d-cafe-galaxy",
    privateRepo: true
  },
  {
    id: "pandas-pink-store",
    name: "Panda’s Pink Store",
    subtitle: "Custom Sticker Storefront",
    category: "Web · E-commerce",
    description: "An Arabic storefront for an Algerian sticker studio. Shoppers can explore sticker collections in 3D, preview a design, and request a custom order with an optional reference image.",
    features: [
      "Right-to-left storefront with an interactive 3D collection browser",
      "Sticker sheet previews and a list view for browsing collections",
      "Custom order form with quantity, design notes, and reference image upload"
    ],
    tags: "React · Vite · Three.js · GSAP · Firebase",
    screenshots: [
      { file: "pandas-pink-store/storefront.jpg", caption: "Storefront home with Arabic navigation and a direct path to custom orders." },
      { file: "pandas-pink-store/collections.jpg", caption: "Interactive 3D ribbon for browsing and previewing sticker collections." },
      { file: "pandas-pink-store/custom-order.jpg", caption: "Order builder with selectable sticker sheets and a product preview." },
      { file: "pandas-pink-store/order-form.jpg", caption: "Custom order form with quantity, design notes, and an optional reference image." }
    ],
    live: "https://pandas-pink-store-live.vercel.app/",
    repo: "https://github.com/eng-Islam-Mohamed/pandas-pink-store",
    privateRepo: true
  },
  {
    id: "math-agent",
    name: "Math Agent",
    subtitle: "AI Mathematics Laboratory",
    category: "Web · AI Education",
    description: "The original Maths AI Agent interface is live for text, photo, and voice math problems. It extracts a question, routes it by difficulty, and provides eight solution modes with curriculum, explanation, tutor, student-attempt, and whiteboard controls. Results include rendered formulas, a separate AI review, and a downloadable PDF. The local Python project also includes optional Gmail and Google Sheets delivery.",
    features: [
      "Live text, photo, and voice math input",
      "Eight solution modes, tutor hints, student-attempt diagnosis, and teacher guidance",
      "Rendered LaTeX, separate AI review, PDF download, and a three-solves-per-IP limit every ten minutes"
    ],
    tags: "Next.js · TypeScript · Python · FastAPI · LangGraph · AI",
    screenshots: [
      { file: "math-agent-original-home.png", caption: "Original Math Agent interface — text entry and configurable solution modes." },
      { file: "math-agent-original-photo.png", caption: "Photo input — upload a picture of a mathematics problem." },
      { file: "math-agent-original-result.png", caption: "Worked solution — reasoning, final answer, and a separate AI review." },
      { file: "math-agent-original-mobile.png", caption: "Mobile view — the original interface adapts to a narrow screen.", portrait: true },
      { file: "math-agent-proof-2026.png", caption: "Proof mode — a contradiction proof with rendered LaTeX and direct PDF download." },
      { file: "math-agent-diagnosis-2026.png", caption: "Mistake diagnosis — first wrong step, corrected reasoning, and whiteboard feedback." },
      { file: "math-agent-teacher-2026.png", caption: "Teacher mode — grading focus, misconceptions, discussion prompt, and tutor path." },
      { file: "math-agent-arabic-2026.png", caption: "Arabic solution — right-to-left explanation and mathematics rendering." }
    ],
    live: "https://math-agent-demo.vercel.app",
    repo: "https://github.com/eng-Islam-Mohamed/math-agent"
  },
  {
    "id": "ai-opportunity-hunter",
    "name": "AI Opportunity Hunter",
    "subtitle": "Evidence-Based B2B Opportunity Intelligence",
    "category": "Web · AI",
    "description": "A private research workspace that helps service providers turn a target market and an offer into a ranked shortlist of potential business opportunities. The public interactive demo illustrates how evidence, a detected problem, and a practical proposed service come together in a clear opportunity brief.",
    "features": [
      "Market and service focused opportunity discovery",
      "Ranked shortlists with evidence, scores, and recommended offers",
      "Opportunity dossiers that explain the reasoning behind each lead"
    ],
    "tags": "Next.js · B2B intelligence · AI · Research workflow",
    "screenshots": [
      {
        "file": "opportunity-hunter/home.png",
        "caption": "Landing page — introduce the evidence-first approach to B2B opportunity research."
      },
      {
        "file": "opportunity-hunter/demo.png",
        "caption": "Interactive demo — an illustrative ranked shortlist with detected problems, recommended offers, and scores."
      }
    ],
    "live": "https://ai-opportunity-hunter-gules.vercel.app/"
  },
  {
    "id": "worldlens",
    "name": "WorldLens",
    "subtitle": "Multilingual Country Explorer",
    "category": "Web · AI",
    "description": "Explore countries in any language. WorldLens uses AI to resolve native names, abbreviations, and imperfect spelling, then presents geographic facts in a clear editorial atlas.",
    "features": [
      "Multilingual country search and typo interpretation",
      "Structured country profiles from local reference data",
      "Interactive maps with Leaflet"
    ],
    "tags": "Next.js · TypeScript · AI · Leaflet",
    "screenshots": [
      {
        "file": "worldlens.png",
        "caption": "Editorial landing experience — a clear, multilingual gateway to country discovery."
      },
      {
        "file": "worldlens-features.png",
        "caption": "Core experience — natural-language search, structured facts, and geographic context."
      },
      {
        "file": "worldlens-workflow.png",
        "caption": "AI country finder — search with native scripts, local names, abbreviations, or imperfect spelling."
      }
    ],
    "live": "https://world-between-your-hands.vercel.app",
    "repo": "https://github.com/eng-Islam-Mohamed/Worldlens"
  },
  {
    "id": "chronolivre",
    "name": "ChronoLivre",
    "subtitle": "AI History Research Library",
    "category": "Web · AI",
    "description": "A history research workspace that turns questions into organized historical dossiers with timelines, context, and connected topics.",
    "features": [
      "Structured historical dossiers and timelines",
      "Connected people, events, and subjects",
      "Comparison views and a personal research library"
    ],
    "tags": "Next.js · TypeScript · React · AI",
    "screenshots": [
      {
        "file": "chronolivre.png",
        "caption": "Home — explore people, civilizations, and turning points."
      },
      {
        "file": "chronolivre-search.png",
        "caption": "Search workspace — natural-language questions and suggested research paths."
      },
      {
        "file": "chronolivre-detail.png",
        "caption": "Historical dossier — an existing capture of the research view."
      },
      {
        "file": "chronolivre-compare.png",
        "caption": "Compare workspace — organize two topics side by side."
      }
    ],
    "live": "https://chronolivre-ai.vercel.app",
    "repo": "https://github.com/eng-Islam-Mohamed/History"
  },
  {
    "id": "sanad",
    "name": "Sanad",
    "subtitle": "Hadith Verification App",
    "category": "Android · Research",
    "description": "An Arabic Android application for checking ahadith nabawiya before sharing them. Enter a hadith or part of it to look up its grading, source, and explanation in a clear interface.",
    "features": [
      "Hadith lookup with source and grading information",
      "Text, voice, and image OCR entry options",
      "Guest access and saved favorites with account sign-in"
    ],
    "tags": "Android · Arabic UI · Hadith research · OCR",
    "screenshots": [
      {
        "file": "sanad/welcome.png",
        "caption": "Welcome — sign in, create an account, or continue as a guest.",
        "portrait": true
      },
      {
        "file": "sanad/verification.png",
        "caption": "Verification home — text, voice, and image entry options.",
        "portrait": true
      },
      {
        "file": "sanad/result.png",
        "caption": "Verification results — matched narration, grading, and source context.",
        "portrait": true
      },
      {
        "file": "sanad/explanation.png",
        "caption": "Source details — references and an explanation of the narration.",
        "portrait": true
      },
      {
        "file": "sanad/reading-dark.png",
        "caption": "Reading mode — focused Arabic text in a dark theme.",
        "portrait": true
      }
    ],
    "download": {
      "file": "sanad.apk",
      "label": "Download Sanad for Android",
      "size": "59.2 MB",
      "url": "https://github.com/eng-Islam-Mohamed/Portfolio/releases/download/portfolio-apps-v1/sanad.apk"
    }
  },
  {
    "id": "wasslago",
    "name": "Wasslago",
    "subtitle": "Client & Translator Platform",
    "category": "Web · Marketplace",
    "description": "A translation services platform connecting clients with professional translators. Clients can explore translator profiles and prepare document translation requests in a guided workflow.",
    "features": [
      "Professional translator profiles and language information",
      "Document requests with source and target languages",
      "Translation workflows, messaging, and request management"
    ],
    "tags": "Next.js · TypeScript · Translation workflows",
    "screenshots": [
      {
        "file": "wasslago/home.png",
        "caption": "Official website — connect directly with certified translators and choose a language pair."
      },
      {
        "file": "wasslago/services.png",
        "caption": "Translation services — practical use cases for work, study, immigration, and official documents."
      },
      {
        "file": "wasslago/solutions.png",
        "caption": "Platform values — direct communication, secure payments, flexible access, and digital or physical delivery."
      },
      {
        "file": "wasslago/clients.png",
        "caption": "Client experience — immediate access to independent certified translators."
      },
      {
        "file": "wasslago/trust.png",
        "caption": "Customer trust — verified reviews and service-quality highlights."
      },
      {
        "file": "wasslago-request.jpg",
        "caption": "Client workspace — guided translation request with language and service choices."
      },
      {
        "file": "wasslago-profile.jpg",
        "caption": "Translator profile — languages, availability, and service information."
      },
      {
        "file": "wasslago-mobile.jpg",
        "caption": "Responsive client workflow — translation requests remain clear and usable on mobile.",
        "portrait": true
      }
    ],
    "live": "https://www.wasslago.com/ar/",
    "repo": "https://github.com/eng-Islam-Mohamed/wasslago-app",
    "privateRepo": true
  },
  {
    "id": "leadagent",
    "name": "LeadAgent",
    "subtitle": "AI Dental Lead Follow-Up System",
    "category": "Web · AI Automation",
    "description": "An AI lead follow-up system for dental clinics, pairing a patient-facing appointment request website with automated lead qualification, replies, and follow-up workflows.",
    "features": [
      "Patient-facing clinic and appointment request interface",
      "AI lead qualification and customer reply workflows",
      "Scheduled follow-ups, lead status tracking, and owner notifications"
    ],
    "tags": "Next.js · TypeScript · n8n · AI automation",
    "screenshots": [
      {
        "file": "leadagent-home.png",
        "caption": "Patient website — Bright Smile dental clinic consultation page."
      },
      {
        "file": "leadagent-request.png",
        "caption": "Appointment request — the patient entry point for the follow-up system."
      }
    ],
    "live": "https://leadpagent-patient.vercel.app/clinics/bright-smile"
  },
  {
    "id": "quantum-tutor",
    "name": "Quantum Tutor",
    "subtitle": "AI Quantum Mechanics Tutor",
    "category": "Web · AI Education",
    "description": "An AI tutoring interface for quantum mechanics, designed for derivations, conceptual explanations, and equation walkthroughs. Session context and formula-rich reports support continued learning.",
    "features": [
      "Conversational questions and step-by-step explanations",
      "Session memory and multilingual responses",
      "LaTeX formula rendering and optional emailed reports"
    ],
    "tags": "JavaScript · HTML · CSS · MathJax · AI agent",
    "screenshots": [
      {
        "file": "quantum-home.png",
        "caption": "Local app preview — animated quantum waves and tutor introduction."
      },
      {
        "file": "quantum-assistant.png",
        "caption": "Local app preview — the tutor workspace and suggested questions."
      }
    ],
    "repo": "https://github.com/eng-Islam-Mohamed/Quantum-Tutor",
    "privateRepo": true
  },
  {
    "id": "outsider",
    "name": "The Outsider Game",
    "subtitle": "Arabic Social Deduction Party Game",
    "category": "Android · Game",
    "description": "A Flutter party game based on برا السالفة. Players share clues, vote, and uncover the outsider, with Arabic-first play, multilingual interfaces, and multiplayer room support.",
    "features": [
      "Local party rounds with private role cards and voting",
      "Multilingual interface and topic translation",
      "Online multiplayer rooms and customizable themes"
    ],
    "tags": "Flutter · Dart · Android · Multiplayer",
    "screenshots": [
      {
        "file": "outsider/home.png",
        "caption": "Home — start a party round, choose a mode, or join an online room.",
        "portrait": true
      },
      {
        "file": "outsider/categories.png",
        "caption": "Category selection — choose the theme for the next round.",
        "portrait": true
      },
      {
        "file": "outsider/role-reveal.png",
        "caption": "Private role card — reveal each player's role before the round.",
        "portrait": true
      },
      {
        "file": "outsider/voting.png",
        "caption": "Voting phase — players choose who they suspect is the outsider.",
        "portrait": true
      },
      {
        "file": "outsider/guess.png",
        "caption": "Outsider's guess — choose the secret word from the answer wall.",
        "portrait": true
      },
      {
        "file": "outsider/results.png",
        "caption": "Results — reveal the outcome of the round.",
        "portrait": true
      }
    ],
    "repo": "https://github.com/eng-Islam-Mohamed/The-Impostor",
    "download": {
      "file": "the-outsider.apk",
      "label": "Download The Outsider for Android",
      "size": "69.1 MB",
      "url": "https://github.com/eng-Islam-Mohamed/Portfolio/releases/download/portfolio-apps-v1/the-outsider.apk"
    }
  },
  {
    "id": "vault",
    "name": "My Vault",
    "subtitle": "AI Personal Knowledge Vault",
    "category": "Web & Mobile · RAG",
    "description": "A personal knowledge vault for images, files, and notes, available on web and mobile. Its AI assistant uses retrieval-augmented generation (RAG) to help answer questions about stored content.",
    "features": [
      "Organized storage for images, documents, and notes",
      "Categories, tags, search, and saved content",
      "AI questions grounded in vault content through RAG"
    ],
    "tags": "Flutter · Dart · Web & Mobile · AI · RAG",
    "screenshots": [
      {
        "file": "vault/home-demo.png",
        "caption": "Isolated local demo — vault home with sample content."
      },
      {
        "file": "vault/mobile.png",
        "caption": "Isolated local demo — responsive layout on a mobile screen.",
        "portrait": true
      }
    ],
    "repo": "https://github.com/eng-Islam-Mohamed/vault",
    "privateRepo": true
  }
];
