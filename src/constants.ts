import { NewsItem, Message, CarModel } from './types';

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: '1',
    title: "Gemma: Google's new open-weight models designed for ethical AI scaling",
    excerpt: "Google has released a series of open models derived from the same technology used to create Gemini. These models focus on safety-first architectural designs while maintaining state-of-the-art performance.",
    source: "DeepMind",
    time: "8 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
    category: "AI",
    readTime: "8 min",
    isAiSummarized: true
  },
  {
    id: '2',
    title: "The rise of Sovereign AI clouds in the EU",
    excerpt: "European nations are rapidly deploying localized AI infrastructure to ensure data sovereignty and reduce reliance on hyperscalers.",
    source: "TechCrunch",
    time: "2h ago",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1000",
    category: "Tech",
    readTime: "5 min"
  },
  {
    id: '3',
    title: "Neuralink's first human patient controls mouse with mind",
    excerpt: "Elon Musk confirms the first human recipient of a brain-chip implant has fully recovered and can move a cursor around the screen.",
    source: "Wired",
    time: "5h ago",
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=1000",
    category: "Science",
    readTime: "4 min"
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
