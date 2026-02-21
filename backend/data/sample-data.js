// Sample seed data for local development.
const categories = [
  {
    id: 1,
    name: "World",
    slug: "world",
    description: "Global reporting on policy, diplomacy, and climate."
  },
  {
    id: 2,
    name: "Technology",
    slug: "technology",
    description: "Product launches, AI research, and digital culture."
  },
  {
    id: 3,
    name: "Business",
    slug: "business",
    description: "Markets, startups, leadership, and the modern workplace."
  },
  {
    id: 4,
    name: "Science",
    slug: "science",
    description: "Space, medicine, and discoveries shaping the future."
  },
  {
    id: 5,
    name: "Culture",
    slug: "culture",
    description: "Design, books, film, and the creative economy."
  }
];

const authors = [
  {
    id: 1,
    name: "Avery Chen",
    bio: "Covers technology and climate with a focus on human impact.",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    email: "avery.chen@northwind.news",
    twitter: "@averyreports"
  },
  {
    id: 2,
    name: "Jonas Patel",
    bio: "Business editor tracking markets, startups, and leadership strategy.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    email: "jonas.patel@northwind.news",
    twitter: "@jonasbrief"
  },
  {
    id: 3,
    name: "Maya Rivers",
    bio: "Science reporter covering space exploration and medical breakthroughs.",
    avatar: "https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?auto=format&fit=crop&w=400&q=80",
    email: "maya.rivers@northwind.news",
    twitter: "@mayarivers"
  },
  {
    id: 4,
    name: "Leo Martinez",
    bio: "Culture writer focused on design, film, and the creative economy.",
    avatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80",
    email: "leo.martinez@northwind.news",
    twitter: "@leoculture"
  }
];

const articles = [
  {
    id: 1,
    title: "Coastal cities unveil a shared plan for climate-resilient housing",
    slug: "coastal-cities-climate-housing",
    excerpt: "A new coalition is mapping flood-proof districts and financing long-term resilience.",
    content:
      "A regional coalition of coastal cities released a unified housing strategy today, aiming to protect residents from rising sea levels.\nThe plan combines updated zoning rules with infrastructure investments and a shared emergency response framework.\nOfficials said the effort is designed to keep affordable housing within reach while hardening critical neighborhoods against storms.",
    category_id: 1,
    author_id: 1,
    hero_image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-02-07T08:30:00.000Z",
    views: 642
  },
  {
    id: 2,
    title: "Inside the labs building quieter, faster urban air mobility",
    slug: "urban-air-mobility-labs",
    excerpt: "Researchers are testing propulsion systems that cut noise without sacrificing range.",
    content:
      "Engineers across three universities are collaborating on a quieter propulsion system for electric air taxis.\nThe prototype uses adaptive blades and real-time acoustics monitoring to reduce peak noise levels.\nA pilot program in two cities will evaluate how the aircraft performs in dense corridors.",
    category_id: 4,
    author_id: 3,
    hero_image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-02-06T16:15:00.000Z",
    views: 529
  },
  {
    id: 3,
    title: "Regional banks invest in automation to speed up small business lending",
    slug: "banks-automation-small-business",
    excerpt: "Automation tools are cutting approval times and improving underwriting transparency.",
    content:
      "Mid-sized banks are rolling out automated underwriting tools to serve small businesses more quickly.\nExecutives say the new systems offer clearer decisions while keeping human reviewers in the loop.\nIndustry analysts expect the changes to increase competition across regional markets.",
    category_id: 3,
    author_id: 2,
    hero_image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-02-06T11:00:00.000Z",
    views: 712
  },
  {
    id: 4,
    title: "A new playbook for ethical AI audits heads into public review",
    slug: "ethical-ai-audit-playbook",
    excerpt: "The proposal outlines accountability steps for model developers and buyers.",
    content:
      "Policy makers released a draft framework for auditing AI systems used in hiring, finance, and healthcare.\nThe playbook recommends independent evaluations, clearer documentation, and bias testing before deployment.\nPublic comments will be accepted for 45 days before the final version is published.",
    category_id: 2,
    author_id: 1,
    hero_image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-02-05T14:20:00.000Z",
    views: 934
  },
  {
    id: 5,
    title: "Design studios collaborate on a new wave of modular furniture",
    slug: "modular-furniture-wave",
    excerpt: "The collection focuses on circular materials and easy repairs.",
    content:
      "Five design studios announced a shared initiative to create modular furniture that can be repaired and reconfigured.\nThe lineup uses recycled aluminum and plant-based textiles to reduce waste.\nEarly prototypes will be showcased at spring design fairs in March.",
    category_id: 5,
    author_id: 4,
    hero_image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-02-05T10:40:00.000Z",
    views: 451
  },
  {
    id: 6,
    title: "Space agencies align on a shared data hub for lunar missions",
    slug: "lunar-mission-data-hub",
    excerpt: "The platform aims to reduce duplication and streamline research access.",
    content:
      "Multiple space agencies agreed to pool mission data into a shared digital repository.\nThe hub will house surface scans, rover telemetry, and mission timelines to aid international research.\nOfficials say the open approach can accelerate scientific collaboration on the moon.",
    category_id: 4,
    author_id: 3,
    hero_image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-02-04T18:05:00.000Z",
    views: 1033
  },
  {
    id: 7,
    title: "Global shipping firms test low-emission fuel corridors",
    slug: "shipping-low-emission-corridors",
    excerpt: "New routes aim to cut emissions without disrupting delivery schedules.",
    content:
      "Shipping companies are piloting low-emission fuel corridors across three major ports.\nThe initiative pairs new fuel blends with efficiency tools that optimize cargo routing.\nExecutives say the results could shape future regulations for maritime transport.",
    category_id: 1,
    author_id: 2,
    hero_image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-02-04T12:15:00.000Z",
    views: 587
  },
  {
    id: 8,
    title: "A startup studio bets on local media with a shared revenue model",
    slug: "startup-studio-local-media",
    excerpt: "The venture targets community outlets with modern publishing tools.",
    content:
      "A new startup studio is partnering with local newsrooms to provide shared technology and revenue support.\nThe model mixes subscription tooling with targeted sponsorships to stabilize small outlets.\nSeveral pilot cities have already signed agreements for 2026.",
    category_id: 3,
    author_id: 2,
    hero_image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-02-03T09:45:00.000Z",
    views: 468
  },
  {
    id: 9,
    title: "Researchers map coral recovery with new satellite imaging",
    slug: "coral-recovery-satellite",
    excerpt: "The system helps track reef health in near real time.",
    content:
      "Marine researchers have developed a satellite imaging tool that tracks coral recovery after heat events.\nThe team says the data can guide conservation funding and faster response planning.\nEarly pilots show the model can distinguish healthy reefs within days.",
    category_id: 4,
    author_id: 3,
    hero_image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-02-02T15:30:00.000Z",
    views: 822
  },
  {
    id: 10,
    title: "Editors pick: the books shaping the next decade of design",
    slug: "books-shaping-design",
    excerpt: "A curated list of new releases and classic references.",
    content:
      "Design editors reviewed this season's essential reads, from material innovation to urban planning.\nThe list includes interviews with authors who are redefining sustainable workflows.\nReaders can also explore bonus reading guides curated by local studios.",
    category_id: 5,
    author_id: 4,
    hero_image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-02-02T11:00:00.000Z",
    views: 376
  },
  {
    id: 11,
    title: "Workplace strategists outline the next phase of hybrid schedules",
    slug: "hybrid-work-schedules",
    excerpt: "Companies are balancing flexibility with clearer team rhythms.",
    content:
      "New surveys show that hybrid schedules are shifting toward consistent in-office anchor days.\nLeaders say the change helps coordination while still protecting focus time.\nAnalysts expect companies to refine policies throughout 2026.",
    category_id: 3,
    author_id: 2,
    hero_image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-02-01T13:40:00.000Z",
    views: 605
  },
  {
    id: 12,
    title: "City galleries blend immersive sound with modern art exhibitions",
    slug: "immersive-sound-galleries",
    excerpt: "Curators are using audio design to keep visitors engaged longer.",
    content:
      "Museums are pairing immersive soundscapes with modern art installations to deepen visitor engagement.\nCurators say the approach increases dwell time and creates new storytelling layers.\nSeveral exhibitions will tour internationally later this year.",
    category_id: 5,
    author_id: 4,
    hero_image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    published_at: "2026-01-31T09:20:00.000Z",
    views: 418
  }
];

const comments = [
  {
    id: 1,
    article_id: 4,
    name: "Priya",
    email: "priya@example.com",
    body: "Glad to see a focus on accountability frameworks.",
    created_at: "2026-02-05T17:00:00.000Z"
  },
  {
    id: 2,
    article_id: 4,
    name: "Marcus",
    email: "marcus@example.com",
    body: "Would love a public list of audit toolkits as well.",
    created_at: "2026-02-05T18:30:00.000Z"
  },
  {
    id: 3,
    article_id: 1,
    name: "Elena",
    email: "elena@example.com",
    body: "Infrastructure plus affordable housing is the right pairing.",
    created_at: "2026-02-07T12:15:00.000Z"
  },
  {
    id: 4,
    article_id: 6,
    name: "Drew",
    email: "drew@example.com",
    body: "Shared data will make research much faster.",
    created_at: "2026-02-04T20:45:00.000Z"
  }
];

module.exports = {
  categories,
  authors,
  articles,
  comments
};



