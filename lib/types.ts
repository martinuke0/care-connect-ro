export type Caregiver = {
  id: string;
  name: string;
  city: string;
  rating: number;
  reviews: number;
  hourlyRate: number;
  skills: string[];
  languages: string[];
  verified: boolean;
  bio: string;
  available: boolean;
};

export type Booking = {
  id: string;
  caregiverId: string;
  familyName: string;
  service: string;
  date: string;
  hours: number;
  status: "pending" | "confirmed" | "completed";
};
