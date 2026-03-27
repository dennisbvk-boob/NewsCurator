import { NewsItem, Message, CarModel } from './types';

export const NEWS_ITEMS: NewsItem[] = [
  // AI Feed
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
  // World News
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
  // Car News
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
