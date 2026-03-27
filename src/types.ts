export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  source: string;
  time: string;
  image: string;
  category: 'AI' | 'World' | 'Cars';
  readTime: string;
  url: string;
  isPriority?: boolean;
  isAiSummarized?: boolean;
}

export interface Message {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  time: string;
  source: 'Teams' | 'WhatsApp' | 'Gmail';
  isPriority?: boolean;
  isAiSummarized?: boolean;
  subject?: string;
}

export interface CarModel {
  id: string;
  name: string;
  brand: string;
  image: string;
  modelUrl: string;
  specs: {
    range: string;
    acceleration: string;
    topSpeed: string;
  };
}
