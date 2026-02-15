export interface NewsItem {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  content: string; // Markdown content
  image: string;
  tags: string[];
}

export interface Player {
  id: number;
  name: string;
  position: 'Bramkarz' | 'Obrońca' | 'Pomocnik' | 'Napastnik';
  number: number;
  image?: string;
}

export interface Match {
  id: number;
  opponent: string;
  date: string; // ISO string or formatted date
  time?: string;
  isHome: boolean;
  score?: string; // e.g. "2:1", null if future
  logo?: string;
}

export interface Coach {
  role: string;
  name: string;
  phone: string;
  email: string;
}