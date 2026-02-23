// Profile
export interface PersonalProfile {
  name: string;
  age: string;
  email: string;
  profilePicture: string | null;
}

// songs
export interface FavoriteSong {
  id: string;
  title: string;
  artist?: string;
}

// Payment
export interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}