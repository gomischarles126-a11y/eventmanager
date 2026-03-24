export type EventCategory = 'conference' | 'concert' | 'sport' | 'festival' | 'workshop' | 'networking' | 'other';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: EventCategory;
  totalSpots: number;
  registeredSpots: number;
  imageUrl: string;
  organizerId: string;
  status: 'upcoming' | 'ongoing' | 'past' | 'cancelled';
  createdAt: string;
  price?: number;
}

export interface Participant {
  id: string;
  name: string;
  email: string;
  eventId: string;
  registeredAt: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  avatar?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'organizer' | 'attendee';
  avatarUrl?: string;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export interface EventCardProps {
  event: Event;
  onRegister?: (eventId: string) => void;
  variant?: 'public' | 'dashboard';
  registered?: boolean;
}

export interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  trend?: string;
  trendUp?: boolean;
}

export interface EventFormData {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: EventCategory;
  totalSpots: number;
  imageUrl: string;
  price: number;
}
