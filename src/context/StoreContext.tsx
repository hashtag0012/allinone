'use client';

import { useState, useEffect } from 'react';
import { 
  Listing, 
  Booking, 
  Provider, 
  User, 
  Review, 
  CommissionConfig, 
  UserRole,
  BookingStatus,
  ServiceCategory
} from '@/types';
import { 
  DEMO_ACCOUNTS, 
  INITIAL_LISTINGS, 
  INITIAL_BOOKINGS, 
  INITIAL_PROVIDERS, 
  INITIAL_COMMISSIONS,
  INITIAL_REVIEWS 
} from '@/data/mockData';

const STORAGE_KEY_USER = 'allinone_currentUser';
const STORAGE_KEY_BOOKINGS = 'allinone_bookings';
const STORAGE_KEY_LISTINGS = 'allinone_listings';
const STORAGE_KEY_PROVIDERS = 'allinone_providers';
const STORAGE_KEY_COMMISSIONS = 'allinone_commissions';
const STORAGE_KEY_SAVED = 'allinone_savedListings';

export function useMarketplaceStore() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [commissions, setCommissions] = useState<CommissionConfig[]>([]);
  const [savedListingIds, setSavedListingIds] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Initialize data from LocalStorage or default mock state
    const loadedUserStr = localStorage.getItem(STORAGE_KEY_USER);
    if (loadedUserStr) {
      try { setCurrentUser(JSON.parse(loadedUserStr)); } catch (e) { console.error(e); }
    } else {
      // Default logged in as Customer for easy demo evaluation
      const defaultUser: User = {
        id: 'u-customer',
        name: 'Aamir Rashdi',
        email: 'customer@allinone.demo',
        phone: '+91 98765 43210',
        roles: ['CUSTOMER'],
        status: 'ACTIVE',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        createdAt: '2026-01-01'
      };
      setCurrentUser(defaultUser);
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(defaultUser));
    }

    const loadedBookings = localStorage.getItem(STORAGE_KEY_BOOKINGS);
    setBookings(loadedBookings ? JSON.parse(loadedBookings) : INITIAL_BOOKINGS);

    const loadedListings = localStorage.getItem(STORAGE_KEY_LISTINGS);
    setListings(loadedListings ? JSON.parse(loadedListings) : INITIAL_LISTINGS);

    const loadedProviders = localStorage.getItem(STORAGE_KEY_PROVIDERS);
    setProviders(loadedProviders ? JSON.parse(loadedProviders) : INITIAL_PROVIDERS);

    const loadedCommissions = localStorage.getItem(STORAGE_KEY_COMMISSIONS);
    setCommissions(loadedCommissions ? JSON.parse(loadedCommissions) : INITIAL_COMMISSIONS);

    const loadedSaved = localStorage.getItem(STORAGE_KEY_SAVED);
    setSavedListingIds(loadedSaved ? JSON.parse(loadedSaved) : ['list-1', 'list-4']);

    setIsLoaded(true);
  }, []);

  const saveState = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const loginAsDemoAccount = (email: string) => {
    const acc = DEMO_ACCOUNTS.find(a => a.email === email);
    if (acc) {
      const user: User = {
        id: `u-${acc.role.toLowerCase().replace('_manager', '')}`,
        name: acc.name,
        email: acc.email,
        phone: '+91 98765 43210',
        roles: [acc.role],
        status: 'ACTIVE',
        avatar: acc.avatar,
        createdAt: '2026-01-01'
      };
      setCurrentUser(user);
      saveState(STORAGE_KEY_USER, user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEY_USER);
  };

  const toggleSaveListing = (listingId: string) => {
    const updated = savedListingIds.includes(listingId)
      ? savedListingIds.filter(id => id !== listingId)
      : [...savedListingIds, listingId];
    setSavedListingIds(updated);
    saveState(STORAGE_KEY_SAVED, updated);
  };

  const createBooking = (newBookingData: Omit<Booking, 'id' | 'createdAt' | 'commissionRate' | 'commissionAmount' | 'providerPayout' | 'customerTotal'>) => {
    const commConfig = commissions.find(c => c.category === newBookingData.category);
    const commRate = commConfig ? commConfig.rate : 0.08;
    const base = newBookingData.basePrice;
    const commAmount = Math.round(base * commRate);
    const payout = Math.round(base - commAmount);
    const total = base + (newBookingData.taxes || 0);

    const newBooking: Booking = {
      ...newBookingData,
      id: `BK-KASH-${Math.floor(1000 + Math.random() * 9000)}`,
      commissionRate: commRate,
      commissionAmount: commAmount,
      providerPayout: payout,
      customerTotal: total,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    const updated = [newBooking, ...bookings];
    setBookings(updated);
    saveState(STORAGE_KEY_BOOKINGS, updated);
    return newBooking;
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    const updated = bookings.map(b => b.id === bookingId ? { ...b, bookingStatus: status } : b);
    setBookings(updated);
    saveState(STORAGE_KEY_BOOKINGS, updated);
  };

  const updateCommissionRate = (category: ServiceCategory, rate: number) => {
    const updated = commissions.map(c => c.category === category ? { ...c, rate } : c);
    setCommissions(updated);
    saveState(STORAGE_KEY_COMMISSIONS, updated);
  };

  const approveProvider = (providerId: string) => {
    const updated = providers.map(p => p.id === providerId ? { ...p, verificationStatus: 'APPROVED' as const } : p);
    setProviders(updated);
    saveState(STORAGE_KEY_PROVIDERS, updated);
  };

  const addProviderApplication = (data: Partial<Provider>) => {
    const newProv: Provider = {
      id: `prov-${Date.now()}`,
      businessName: data.businessName || 'New Kashmir Service',
      category: data.category || 'Stays',
      ownerId: currentUser?.id || 'u-new',
      managerId: currentUser?.id || 'u-new',
      phone: data.phone || '',
      email: data.email || '',
      address: data.address || '',
      destination: data.destination || 'Srinagar',
      verificationStatus: 'PENDING',
      commissionRate: 0.08,
      payoutDetails: data.payoutDetails || 'Pending approval',
      createdAt: new Date().toISOString().split('T')[0]
    };
    const updated = [newProv, ...providers];
    setProviders(updated);
    saveState(STORAGE_KEY_PROVIDERS, updated);
    return newProv;
  };

  return {
    currentUser,
    isLoaded,
    listings,
    bookings,
    providers,
    commissions,
    savedListingIds,
    loginAsDemoAccount,
    logout,
    toggleSaveListing,
    createBooking,
    updateBookingStatus,
    updateCommissionRate,
    approveProvider,
    addProviderApplication
  };
}
