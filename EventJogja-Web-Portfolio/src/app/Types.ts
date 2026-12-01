export type Page =
  | "home"
  | "events"
  | "event-detail"
  | "register"
  | "about"
  | "contact"
  | "admin";

export interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  price: string;
  priceNum: number;
  category: string;
  seats: number;
  seatsLeft: number;
  image: string;
  organizer: string;
  description: string;
  tags: string[];
}

