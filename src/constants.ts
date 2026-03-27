import { NewsItem, Message, CarModel } from './types';

export const NEWS_ITEMS: NewsItem[] = [
  // ── AI Feed ──────────────────────────────────────────────────────────────
  {
    id: '1',
    title: "Gemma: Google's new open-weight models designed for ethical AI scaling",
    excerpt: "Google has released a series of open models derived from the same technology used to create Gemini. These models focus on safety-first architectural designs while maintaining state-of-the-art performance.",
    source: "DeepMind",
    time: "8h ago",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
    category: "AI",
    readTime: "8 min",
    url: "https://deepmind.google/technologies/gemma/",
    isAiSummarized: true
  },
  {
    id: '2',
    title: "The rise of Sovereign AI clouds in the EU",
    excerpt: "European nations are rapidly deploying localized AI infrastructure to ensure data sovereignty and reduce reliance on hyperscalers.",
    source: "TechCrunch",
    time: "2h ago",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1000",
    category: "AI",
    readTime: "5 min",
    url: "https://techcrunch.com"
  },
  {
    id: '3',
    title: "Neuralink's first human patient controls mouse with mind",
    excerpt: "Elon Musk confirms the first human recipient of a brain-chip implant has fully recovered and can move a cursor around the screen.",
    source: "Wired",
    time: "5h ago",
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=1000",
    category: "AI",
    readTime: "4 min",
    url: "https://www.wired.com"
  },
  {
    id: '10',
    title: "OpenAI's o3 model sets new records on scientific reasoning benchmarks",
    excerpt: "OpenAI's latest reasoning model outperforms human PhD-level experts on chemistry, biology and mathematics benchmarks, raising fresh questions about the pace of AI capability gains.",
    source: "MIT Technology Review",
    time: "12h ago",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1000",
    category: "AI",
    readTime: "6 min",
    url: "https://www.technologyreview.com"
  },
  {
    id: '11',
    title: "Anthropic introduces Claude's new extended thinking mode",
    excerpt: "Anthropic has released an upgrade to Claude that enables the model to reason through complex, multi-step problems before answering, dramatically improving accuracy on hard tasks.",
    source: "Anthropic",
    time: "1d ago",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1000",
    category: "AI",
    readTime: "5 min",
    url: "https://www.anthropic.com"
  },
  {
    id: '12',
    title: "AI agents are now booking flights, filing taxes and writing code autonomously",
    excerpt: "A wave of consumer AI agents is moving from demos to real-world deployment, completing multi-step tasks in browsers and apps without human intervention.",
    source: "The Atlantic",
    time: "1d ago",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1000",
    category: "AI",
    readTime: "7 min",
    url: "https://www.theatlantic.com"
  },
  {
    id: '13',
    title: "Meta's Llama 4 sets open-source performance record",
    excerpt: "Meta's newest open-weight model closes the gap with proprietary frontier models, scoring higher than GPT-4o on several reasoning and coding evaluations.",
    source: "VentureBeat",
    time: "2d ago",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&q=80&w=1000",
    category: "AI",
    readTime: "4 min",
    url: "https://venturebeat.com"
  },
  {
    id: '14',
    title: "EU AI Act enforcement begins: what it means for startups",
    excerpt: "The first binding obligations of the EU AI Act came into force this month, requiring high-risk AI systems to undergo conformity assessments before reaching European markets.",
    source: "Politico",
    time: "2d ago",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000",
    category: "AI",
    readTime: "6 min",
    url: "https://www.politico.eu"
  },

  // ── World News ────────────────────────────────────────────────────────────
  {
    id: '4',
    title: "G7 leaders agree on new framework for global AI governance",
    excerpt: "Finance ministers and central bank governors from the G7 nations have reached a landmark agreement on coordinated AI policy, setting baseline safety standards for frontier models.",
    source: "Reuters",
    time: "1h ago",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&q=80&w=1000",
    category: "World",
    readTime: "6 min",
    url: "https://www.reuters.com"
  },
  {
    id: '5',
    title: "Europe's energy grid hits 60% renewable milestone for first time",
    excerpt: "The European power grid ran on over 60% renewable energy for an entire week, driven by record wind and solar output across Germany, Spain, and the Nordic countries.",
    source: "BBC News",
    time: "3h ago",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=1000",
    category: "World",
    readTime: "4 min",
    url: "https://www.bbc.com/news"
  },
  {
    id: '6',
    title: "IMF revises global growth forecast upward citing tech sector resilience",
    excerpt: "The International Monetary Fund raised its 2026 global GDP growth projection to 3.4%, pointing to stronger-than-expected performance in the technology and semiconductor sectors.",
    source: "Financial Times",
    time: "6h ago",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=1000",
    category: "World",
    readTime: "5 min",
    url: "https://www.ft.com"
  },
  {
    id: '15',
    title: "Japan and South Korea sign historic bilateral defence pact",
    excerpt: "Tokyo and Seoul have finalised a landmark security agreement that enables real-time intelligence sharing and joint military exercises, the deepest cooperation between the two nations in decades.",
    source: "Al Jazeera",
    time: "4h ago",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=1000",
    category: "World",
    readTime: "5 min",
    url: "https://www.aljazeera.com"
  },
  {
    id: '16',
    title: "India surpasses China as world's largest manufacturing hub",
    excerpt: "New World Bank data shows India's manufacturing output has overtaken China's for the first time, driven by electronics, pharmaceuticals and a rapidly expanding semiconductor industry.",
    source: "The Economist",
    time: "8h ago",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1000",
    category: "World",
    readTime: "7 min",
    url: "https://www.economist.com"
  },
  {
    id: '17',
    title: "UN Climate Summit reaches binding carbon pricing agreement",
    excerpt: "Over 140 nations have signed a binding framework to set a minimum price on carbon emissions by 2028, a breakthrough that climate advocates describe as the most significant step since the Paris Agreement.",
    source: "Guardian",
    time: "10h ago",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1000",
    category: "World",
    readTime: "6 min",
    url: "https://www.theguardian.com"
  },
  {
    id: '18',
    title: "Brazil's Amazon deforestation falls to record low in 2025",
    excerpt: "Satellite data confirms that deforestation of the Brazilian Amazon fell to its lowest level in recorded history last year, following aggressive enforcement of environmental protection laws.",
    source: "National Geographic",
    time: "1d ago",
    image: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&q=80&w=1000",
    category: "World",
    readTime: "4 min",
    url: "https://www.nationalgeographic.com"
  },
  {
    id: '19',
    title: "WHO declares end to mpox global health emergency",
    excerpt: "The World Health Organization has officially declared the end of the mpox public health emergency of international concern, citing a sustained decline in case numbers across all affected regions.",
    source: "Reuters",
    time: "1d ago",
    image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=1000",
    category: "World",
    readTime: "3 min",
    url: "https://www.reuters.com"
  },

  // ── Car News ──────────────────────────────────────────────────────────────
  {
    id: '7',
    title: "Porsche unveils all-electric 911 with 700km range",
    excerpt: "Porsche has officially revealed the fully electric 911 successor, featuring a solid-state battery pack delivering 700km of range and a 0-100 km/h time of under 2.5 seconds.",
    source: "Car and Driver",
    time: "4h ago",
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1000",
    category: "Cars",
    readTime: "5 min",
    url: "https://www.caranddriver.com"
  },
  {
    id: '8',
    title: "Tesla Full Self-Driving achieves Level 4 approval in three US states",
    excerpt: "Regulators in California, Texas, and Florida have granted conditional Level 4 autonomous driving approval to Tesla's FSD system, allowing driverless operation on approved highway routes.",
    source: "The Verge",
    time: "2h ago",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1000",
    category: "Cars",
    readTime: "6 min",
    url: "https://www.theverge.com"
  },
  {
    id: '9',
    title: "Solid-state batteries set to hit mass production in 2027",
    excerpt: "Toyota and Samsung SDI have jointly announced they will begin mass-producing solid-state EV batteries in 2027, promising a step-change in energy density and charging speed.",
    source: "Electrek",
    time: "7h ago",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1000",
    category: "Cars",
    readTime: "4 min",
    url: "https://electrek.co"
  },
  {
    id: '20',
    title: "BMW unveils the M5 Hybrid with 750hp and 100km electric range",
    excerpt: "BMW's new M5 combines a twin-turbo V8 with an electric motor for a combined 750hp output, while offering 100km of pure-electric range for city driving.",
    source: "Top Gear",
    time: "5h ago",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1000",
    category: "Cars",
    readTime: "4 min",
    url: "https://www.topgear.com"
  },
  {
    id: '21',
    title: "Waymo expands robotaxi service to 10 new US cities",
    excerpt: "Alphabet's Waymo has announced it will extend its commercial robotaxi service to ten additional American cities by the end of 2026, doubling its current footprint.",
    source: "Ars Technica",
    time: "9h ago",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1000",
    category: "Cars",
    readTime: "5 min",
    url: "https://arstechnica.com"
  },
  {
    id: '22',
    title: "Formula 1 confirms full switch to sustainable fuel in 2026",
    excerpt: "Formula 1 has confirmed that all teams will run on 100% sustainable fuel from the 2026 season, a major step in motorsport's journey to net-zero carbon emissions by 2030.",
    source: "Autosport",
    time: "11h ago",
    image: "https://images.unsplash.com/photo-1558618047-f4e90b8dec44?auto=format&fit=crop&q=80&w=1000",
    category: "Cars",
    readTime: "3 min",
    url: "https://www.autosport.com"
  },
  {
    id: '23',
    title: "Rivian R2 becomes best-selling EV pickup in North America",
    excerpt: "Rivian's more affordable R2 has overtaken the Ford F-150 Lightning in North American EV pickup sales, buoyed by its competitive price point and 560km range.",
    source: "Motor Trend",
    time: "1d ago",
    image: "https://images.unsplash.com/photo-1589824690021-3b6d3c2cdc0c?auto=format&fit=crop&q=80&w=1000",
    category: "Cars",
    readTime: "4 min",
    url: "https://www.motortrend.com"
  },
  {
    id: '24',
    title: "EU mandates vehicle-to-grid (V2G) capability for all new EVs by 2028",
    excerpt: "New EU regulations require all electric vehicles sold in Europe from 2028 to support bidirectional charging, enabling cars to feed surplus energy back into the grid.",
    source: "Electrek",
    time: "1d ago",
    image: "https://images.unsplash.com/photo-1606813905310-98e07c2b6a4d?auto=format&fit=crop&q=80&w=1000",
    category: "Cars",
    readTime: "5 min",
    url: "https://electrek.co"
  }
];

export const MESSAGES: Message[] = [
  {
    id: '1',
    sender: "Marcus Sterling",
    avatar: "https://i.pravatar.cc/150?u=marcus",
    content: "The final deck for the Q4 projection is ready for review. I've highlighted the AI integration points we discussed yesterday.",
    time: "10:42 AM",
    source: 'Teams',
    isPriority: true,
    isAiSummarized: true
  },
  {
    id: '2',
    sender: "Elena Rodriguez",
    avatar: "https://i.pravatar.cc/150?u=elena",
    content: "Shared a photo of the new office layout. What do you think about the open collaboration zone?",
    time: "9:15 AM",
    source: 'WhatsApp'
  },
  {
    id: '3',
    sender: "Sarah J. Miller",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    subject: "Project Aurora: Revised Timeline",
    content: "Hi team, following up on the meeting notes. We've decided to push the beta launch by two weeks.",
    time: "8:30 AM",
    source: 'Gmail'
  }
];

export const CAR_MODELS: CarModel[] = [
  {
    id: 'tesla-model-3',
    name: "Model 3",
    brand: "Tesla",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1000",
    modelUrl: "https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/car-1/model.gltf",
    specs: {
      range: "602 km",
      acceleration: "3.3s 0-100",
      topSpeed: "261 km/h"
    }
  },
  {
    id: 'porsche-taycan',
    name: "Taycan",
    brand: "Porsche",
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1000",
    modelUrl: "https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/vintage-car/model.gltf",
    specs: {
      range: "512 km",
      acceleration: "2.8s 0-100",
      topSpeed: "260 km/h"
    }
  }
];
