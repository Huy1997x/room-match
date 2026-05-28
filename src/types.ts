export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  bio: string;
  avatar: string;
  verified: boolean;
  budget: number;
  locationPref: string;
  amenitiesPref: string[];
  rentalType: 'private_room' | 'sharemate' | 'all';
  tags: string[];
  matchScore?: number;
}

export interface Room {
  id: string;
  title: string;
  price: number; // in VND or USD depending on representation, we will support customizable display or show Vietnamese VND and USD
  priceFormatted: string;
  area: number; // sqm
  address: string;
  district: string;
  distanceToCenter: number; // km
  images: string[];
  amenities: string[];
  realityScore: number; // match similarity percentage (e.g., 95%)
  isVerified: boolean;
  isReady: boolean; // Sẵn sàng dọn vào
  description: string;
  landlord: {
    name: string;
    avatar: string;
    description: string;
    rating: number;
    responseTime: string;
  };
  details: {
    contractMin: string;
    deposit: string;
    electricity: string;
    water?: string;
    wifi?: string;
  };
  rating: number;
  reviews: Array<{
    id: string;
    userName: string;
    userAvatar: string;
    rating: number;
    date: string;
    comment: string;
  }>;
  coordinates: {
    x: number; // mock placement ratio
    y: number;
  };
}

export interface MatchRecord {
  id: string;
  room: Room;
  matchedAt: string;
  status: 'connected' | 'pending'; // Đã kết nối or Đang chờ
  lastMessage?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string; // 'user' or 'landlord'
  text: string;
  timestamp: string;
  isRead?: boolean;
}

export interface ChatConversation {
  id: string;
  landlordName: string;
  landlordAvatar: string;
  roomTitle: string;
  messages: ChatMessage[];
  status: 'online' | 'offline';
}
