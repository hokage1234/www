import { Coach } from './types';

export const CLUB_NAME = "Olimpia Sztum";
export const FACEBOOK_URL = "https://www.facebook.com/olimpiaasztum";
export const STANDINGS_URL = "https://www.pomorskifutbol.pl/liga.php?id=4024";
export const GALLERY_DRIVE_URL = "https://drive.google.com/drive/u/0/folders/placeholder-id"; // Placeholder

export const NAV_LINKS = [
  { label: 'Start', path: '/' },
  { label: 'Aktualności', path: '/aktualnosci' },
  { label: 'Drużyna', path: '/druzyna' },
  { label: 'Tabela', path: '/tabela' },
  { label: 'Terminarz', path: '/terminarz' },
  { label: 'Galeria', path: '/galeria' },
  { label: 'Kontakt', path: '/kontakt' },
];

export const COACHES: Coach[] = [
  {
    role: "Trener Seniorów",
    name: "Jan Kowalski",
    phone: "500 123 456",
    email: "trener.senior@olimpiasztum.pl"
  },
  {
    role: "Trener Juniorów",
    name: "Adam Nowak",
    phone: "600 987 654",
    email: "trener.junior@olimpiasztum.pl"
  }
];

export const CLUB_CONTACT = {
  address: "ul. Kochanowskiego 1, 82-400 Sztum",
  email: "klub@olimpiasztum.pl",
  nip: "000-000-00-00",
  regon: "000000000"
};