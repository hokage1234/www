import { NewsItem, Match, Player } from '../types';

export const LATEST_NEWS: NewsItem[] = [
  {
    id: 1,
    title: "Wygrana w derbach powiatu!",
    date: "2023-10-15",
    excerpt: "Nasi zawodnicy pokazali charakter i w trudnym meczu wyjazdowym pokonali rywali 2:0.",
    content: `
# Wielkie emocje w Sztumie

To był mecz, na który wszyscy czekali. Olimpia od pierwszych minut narzuciła swój styl gry.

## Przebieg spotkania
1. **15 min** - Pierwsza bramka strzelona przez kapitana.
2. **60 min** - Czerwona kartka dla przeciwnika.
3. **88 min** - Decydujące trafienie na 2:0.

Dziękujemy kibicom za wspaniały doping!
    `,
    image: "https://picsum.photos/800/600?random=1",
    tags: ["Seniorzy", "Mecz", "Zwycięstwo"]
  },
  {
    id: 2,
    title: "Nabór do sekcji juniorskiej",
    date: "2023-10-10",
    excerpt: "Zapraszamy wszystkich chętnych z roczników 2010-2015 na otwarte treningi.",
    content: "Szczegóły naboru pojawią się wkrótce. Zapraszamy w czwartki o 17:00.",
    image: "https://picsum.photos/800/600?random=2",
    tags: ["Akademia", "Ogłoszenie"]
  },
  {
    id: 3,
    title: "Nowy sponsor strategiczny",
    date: "2023-10-01",
    excerpt: "Miło nam poinformować, że do grona przyjaciół Olimpii dołączyła lokalna firma budowlana.",
    content: "Wsparcie lokalnego biznesu jest kluczowe dla rozwoju sportu w Sztumie.",
    image: "https://picsum.photos/800/600?random=3",
    tags: ["Klub", "Sponsorzy"]
  }
];

export const RECENT_MATCH: Match = {
  id: 101,
  opponent: "Powiśle Dzierzgoń",
  date: "2023-10-15",
  isHome: false,
  score: "2:0"
};

export const NEXT_MATCH: Match = {
  id: 102,
  opponent: "Grom Nowy Staw",
  date: "2023-10-22",
  time: "15:00",
  isHome: true,
  score: null
};

export const SENIORS: Player[] = [
  { id: 1, name: "Piotr Nowak", position: "Bramkarz", number: 1 },
  { id: 2, name: "Kamil Kowalski", position: "Obrońca", number: 4 },
  { id: 3, name: "Michał Wiśniewski", position: "Pomocnik", number: 10 },
  { id: 4, name: "Tomasz Zieliński", position: "Napastnik", number: 9 },
  // ... more placeholders
];

export const JUNIORS: Player[] = [
  { id: 50, name: "Adam Młody", position: "Bramkarz", number: 12 },
  { id: 51, name: "Kacper Szybki", position: "Napastnik", number: 11 },
];

export const SCHEDULE: Match[] = [
  RECENT_MATCH,
  NEXT_MATCH,
  { id: 103, opponent: "Rodło Kwidzyn", date: "2023-10-29", time: "14:00", isHome: false },
  { id: 104, opponent: "Pomezania Malbork", date: "2023-11-05", time: "13:00", isHome: true },
];