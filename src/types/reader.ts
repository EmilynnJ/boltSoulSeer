export interface ReaderProfile {
  id: string;
  displayName: string;
  specialty: string;
  experience: string;
  rating: number;
  reviews: number;
  price: number;
  status: 'online' | 'offline' | 'in-session';
  description: string;
  skills: string[];
  imageUrl: string;
}

export interface ReaderCardProps {
  reader: ReaderProfile;
  onSelect?: (readerId: string) => void;
  showActions?: boolean;
  className?: string;
}

export interface ReaderProfileProps {
  readerId: string;
  onBack?: () => void;
}