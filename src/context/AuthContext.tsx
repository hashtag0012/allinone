'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'customer' | 'partner' | 'admin';

export interface UserProfile {
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  firmName?: string;
  firmType?: string;
  phone?: string;
}

export interface PartnerRequest {
  id: string;
  userName: string;
  userEmail: string;
  phone: string;
  firmName: string;
  firmType: 'hotel' | 'gondola' | 'restaurant' | 'cab' | 'activities';
  address: string;
  description: string;
  status: 'pending' | 'accepted' | 'rejected';
  submittedAt: string;
  commissionRate: number; // e.g. 10%
  totalBookings: number;
  totalEarnings: number;
  commissionOwed: number;
  commissionPaid: number;
}

export interface BookingRecord {
  id: string;
  listingTitle: string;
  category: string;
  customerName: string;
  customerEmail: string;
  partnerEmail: string;
  partnerPhone: string;
  amount: number;
  commissionAmount: number;
  status: 'confirmed' | 'completed' | 'cancelled';
  date: string;
}

interface AuthContextType {
  user: UserProfile | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  partnerRequests: PartnerRequest[];
  bookings: BookingRecord[];
  submitPartnerRequest: (req: Omit<PartnerRequest, 'id' | 'status' | 'submittedAt' | 'totalBookings' | 'totalEarnings' | 'commissionOwed' | 'commissionPaid' | 'commissionRate'>) => void;
  approvePartnerRequest: (requestId: string) => void;
  rejectPartnerRequest: (requestId: string) => void;
  terminatePartner: (requestId: string) => void;
  markCommissionPaid: (partnerEmail: string, amount: number) => void;
  createBooking: (booking: Omit<BookingRecord, 'id' | 'status' | 'date'>) => BookingRecord;
}

const ADMIN_EMAILS = ['team.allingo@gmail.com', 'hashimadil001@gmail.com'];

const INITIAL_REQUESTS: PartnerRequest[] = [
  {
    id: 'req-1',
    userName: 'Khurshid Ahmed',
    userEmail: 'khurshid@grandkaisar.com',
    phone: '+91 94190 12345',
    firmName: 'Hotel Grand Kaisar',
    firmType: 'hotel',
    address: 'Rajbagh, Srinagar',
    description: 'Premier 4-star luxury stay with authentic Wazwan dining.',
    status: 'accepted',
    submittedAt: '2026-08-20',
    commissionRate: 10,
    totalBookings: 14,
    totalEarnings: 105000,
    commissionOwed: 1050,
    commissionPaid: 9450,
  },
  {
    id: 'req-2',
    userName: 'Tariq Hussain',
    userEmail: 'tariq@gundolagulmarg.com',
    phone: '+91 99065 67890',
    firmName: 'Gulmarg Gondola Express Pass',
    firmType: 'gondola',
    address: 'Gondola Station, Gulmarg',
    description: 'Official Phase 1 & Phase 2 express pass issuer.',
    status: 'accepted',
    submittedAt: '2026-08-21',
    commissionRate: 8,
    totalBookings: 28,
    totalEarnings: 84000,
    commissionOwed: 1680,
    commissionPaid: 5040,
  },
  {
    id: 'req-3',
    userName: 'Sajad Bhat',
    userEmail: 'sajad@applehaven.com',
    phone: '+91 97970 99887',
    firmName: 'Apple Haven Resort',
    firmType: 'hotel',
    address: 'Tangmarg Road, Gulmarg',
    description: 'Boutique eco-resort amidst apple orchards.',
    status: 'pending',
    submittedAt: '2026-08-23',
    commissionRate: 10,
    totalBookings: 0,
    totalEarnings: 0,
    commissionOwed: 0,
    commissionPaid: 0,
  }
];

const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: 'bk-101',
    listingTitle: 'Royal Houseboat Dal Lake',
    category: 'Stays',
    customerName: 'Aarav Sharma',
    customerEmail: 'aarav@gmail.com',
    partnerEmail: 'khurshid@grandkaisar.com',
    partnerPhone: '+91 94190 12345',
    amount: 7500,
    commissionAmount: 750,
    status: 'confirmed',
    date: '2026-08-22',
  },
  {
    id: 'bk-102',
    listingTitle: 'Gulmarg Gondola Phase 1 & 2',
    category: 'Gondola',
    customerName: 'Priya Verma',
    customerEmail: 'priya@gmail.com',
    partnerEmail: 'tariq@gundolagulmarg.com',
    partnerPhone: '+91 99065 67890',
    amount: 3000,
    commissionAmount: 240,
    status: 'confirmed',
    date: '2026-08-23',
  }
];

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [partnerRequests, setPartnerRequests] = useState<PartnerRequest[]>(INITIAL_REQUESTS);
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS);

  useEffect(() => {
    // Start strictly signed out by default
    setUser(null);
  }, []);

  const login = (email: string, name?: string) => {
    const isAdmin = ADMIN_EMAILS.map(e => e.toLowerCase()).includes(email.toLowerCase());
    const isPartner = partnerRequests.some(r => r.userEmail.toLowerCase() === email.toLowerCase() && r.status === 'accepted');
    const partnerInfo = partnerRequests.find(r => r.userEmail.toLowerCase() === email.toLowerCase());

    const role: UserRole = isAdmin ? 'admin' : isPartner ? 'partner' : 'customer';

    setUser({
      name: name || (isAdmin ? 'ALLINGO Admin' : email.split('@')[0]),
      email: email,
      role: role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      firmName: partnerInfo?.firmName,
      firmType: partnerInfo?.firmType,
      phone: partnerInfo?.phone,
    });
  };

  const logout = () => {
    setUser(null);
  };

  const submitPartnerRequest = (reqData: Omit<PartnerRequest, 'id' | 'status' | 'submittedAt' | 'totalBookings' | 'totalEarnings' | 'commissionOwed' | 'commissionPaid' | 'commissionRate'>) => {
    const newReq: PartnerRequest = {
      ...reqData,
      id: `req-${Date.now()}`,
      status: 'pending',
      submittedAt: new Date().toISOString().split('T')[0],
      commissionRate: 10,
      totalBookings: 0,
      totalEarnings: 0,
      commissionOwed: 0,
      commissionPaid: 0,
    };
    setPartnerRequests(prev => [newReq, ...prev]);
  };

  const approvePartnerRequest = (requestId: string) => {
    setPartnerRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        // Upgrade current user if it's them
        if (user && user.email.toLowerCase() === req.userEmail.toLowerCase()) {
          setUser({ ...user, role: 'partner', firmName: req.firmName, firmType: req.firmType });
        }
        return { ...req, status: 'accepted' };
      }
      return req;
    }));
  };

  const rejectPartnerRequest = (requestId: string) => {
    setPartnerRequests(prev => prev.map(req => req.id === requestId ? { ...req, status: 'rejected' } : req));
  };

  const terminatePartner = (requestId: string) => {
    setPartnerRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        if (user && user.email.toLowerCase() === req.userEmail.toLowerCase()) {
          setUser({ ...user, role: 'customer', firmName: undefined, firmType: undefined });
        }
        return { ...req, status: 'rejected' };
      }
      return req;
    }));
  };

  const markCommissionPaid = (partnerEmail: string, amount: number) => {
    setPartnerRequests(prev => prev.map(req => {
      if (req.userEmail.toLowerCase() === partnerEmail.toLowerCase()) {
        const newOwed = Math.max(0, req.commissionOwed - amount);
        const newPaid = req.commissionPaid + amount;
        return { ...req, commissionOwed: newOwed, commissionPaid: newPaid };
      }
      return req;
    }));
  };

  const createBooking = (bookingData: Omit<BookingRecord, 'id' | 'status' | 'date'>) => {
    const newBk: BookingRecord = {
      ...bookingData,
      id: `bk-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'confirmed',
      date: new Date().toISOString().split('T')[0],
    };

    setBookings(prev => [newBk, ...prev]);

    // Update partner commission metrics
    setPartnerRequests(prev => prev.map(req => {
      if (req.userEmail.toLowerCase() === bookingData.partnerEmail.toLowerCase()) {
        const totalBks = req.totalBookings + 1;
        const totalEarn = req.totalEarnings + bookingData.amount;
        const commOwed = req.commissionOwed + bookingData.commissionAmount;
        return { ...req, totalBookings: totalBks, totalEarnings: totalEarn, commissionOwed: commOwed };
      }
      return req;
    }));

    return newBk;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        partnerRequests,
        bookings,
        submitPartnerRequest,
        approvePartnerRequest,
        rejectPartnerRequest,
        terminatePartner,
        markCommissionPaid,
        createBooking,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
