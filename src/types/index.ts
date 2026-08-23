export type UserRole = 
  | 'CUSTOMER'
  | 'PROVIDER_MANAGER'
  | 'HOTEL_MANAGER'
  | 'CAB_MANAGER'
  | 'TICKET_MANAGER'
  | 'RESTAURANT_MANAGER'
  | 'ACTIVITY_MANAGER'
  | 'PLATFORM_ADMIN'
  | 'STAFF_SUPPORT';

export type ServiceCategory = 
  | 'Stays'
  | 'Cabs'
  | 'Activities'
  | 'Tickets'
  | 'Food'
  | 'Packages';

export type VerificationStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';

export type ListingStatus = 'DRAFT' | 'PENDING' | 'ACTIVE' | 'REJECTED' | 'HIDDEN';

export type BookingStatus = 
  | 'draft'
  | 'pending'
  | 'awaiting_provider'
  | 'accepted'
  | 'rejected'
  | 'confirmed'
  | 'completed'
  | 'cancelled'
  | 'refund_requested'
  | 'refunded';

export type PaymentStatus = 'not_paid' | 'payment_pending' | 'paid' | 'pay_at_provider' | 'refunded';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  roles: UserRole[];
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  avatar?: string;
  createdAt: string;
}

export interface Provider {
  id: string;
  businessName: string;
  category: ServiceCategory;
  ownerId: string;
  managerId: string;
  phone: string;
  email: string;
  address: string;
  destination: string; // Srinagar, Gulmarg, Pahalgam, Sonamarg, Doodhpathri, Yusmarg
  verificationStatus: VerificationStatus;
  commissionRate: number; // e.g. 0.08 for 8%
  payoutDetails: string;
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  listingId: string;
  title: string;
  type: string; // Room type, vehicle model, ticket tier, table section
  capacity: number;
  availableQuantity: number;
  price: number;
  currency: string;
  timeSlots?: string[];
}

export interface Listing {
  id: string;
  providerId: string;
  providerName: string;
  category: ServiceCategory;
  subCategory: string; // e.g., Houseboat, Airport Transfer, Gondola Ticket, Wazwan Dining
  title: string;
  description: string;
  destination: string;
  address: string;
  priceFrom: number;
  priceUnit: string; // 'per night', 'per trip', 'per person', 'per ticket', 'per table'
  currency: string;
  rating: number;
  reviewCount: number;
  images: string[];
  status: ListingStatus;
  featured: boolean;
  isVerified: boolean;
  inclusions: string[];
  importantInfo: string[];
  cancellationPolicy: string;
  inventory: InventoryItem[];
  createdAt: string;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  providerId: string;
  providerName: string;
  managerId: string;
  listingId: string;
  listingTitle: string;
  listingImage: string;
  category: ServiceCategory;
  startDate: string;
  endDate?: string;
  timeSlot?: string;
  quantity: number;
  guestCount: number;
  pickupLocation?: string;
  dropLocation?: string;
  basePrice: number;
  taxes: number;
  customerTotal: number;
  commissionRate: number;
  commissionAmount: number;
  providerPayout: number;
  bookingStatus: BookingStatus;
  paymentStatus: PaymentStatus;
  notes?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  bookingId: string;
  customerId: string;
  customerName: string;
  listingId: string;
  listingTitle: string;
  rating: number;
  comment: string;
  status: 'PUBLISHED' | 'PENDING' | 'FLAGGED';
  createdAt: string;
}

export interface Message {
  id: string;
  bookingId?: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  receiverId: string;
  body: string;
  createdAt: string;
}

export interface CommissionConfig {
  category: ServiceCategory;
  rate: number; // e.g., 0.08 for 8%
}

export interface DemoAccount {
  roleName: string;
  role: UserRole;
  email: string;
  password: string;
  name: string;
  avatar: string;
  description: string;
}
