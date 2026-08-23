'use client';

import React from 'react';
import { useMarketplace } from '@/context/MarketplaceContext';
import { Building2, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import { BookingStatus } from '@/types';

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  accepted: 'bg-blue-50 text-blue-700 border-blue-200',
  confirmed: 'bg-green-50 text-green-700 border-green-200',
  completed: 'bg-[#E6EEE8] text-[#173F32] border-[#173F32]/20',
  rejected: 'bg-red-50 text-red-700 border-red-200',
  cancelled: 'bg-gray-100 text-gray-500 border-gray-200',
};

export default function ProviderDashboardPage() {
  const { currentUser, bookings, updateBookingStatus, providers } = useMarketplace();

  const myProvider = providers.find(p => p.email === currentUser?.email || p.managerId === currentUser?.id) || providers[0] || {
    id: 'prov-1', businessName: 'Royal Dal Heritage Houseboats', category: 'Stays', destination: 'Srinagar', commissionRate: 0.08
  };
  const myCategory = myProvider?.category || 'Stays';
  const providerBookings = bookings.filter(b => b.providerId === myProvider.id || b.category === myCategory);

  const totalPayout = providerBookings.filter(b => ['accepted','confirmed','completed'].includes(b.bookingStatus)).reduce((s, b) => s + b.providerPayout, 0);
  const pending = providerBookings.filter(b => b.bookingStatus === 'pending');

  return (
    <div className="bg-[#F5F1E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Business header */}
        <div className="bg-white rounded-2xl border border-[#E1DDD4] p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-bold text-[#173F32] bg-[#E6EEE8] px-2.5 py-1 rounded-full uppercase tracking-wider">{myCategory} Manager</span>
              <span className="text-[11px] font-bold text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-full flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Verified
              </span>
            </div>
            <h1 className="text-xl font-black text-[#1B1D1B] tracking-tight">{myProvider.businessName}</h1>
            <p className="text-sm text-[#6F716C] mt-1">{currentUser?.name} · {myProvider.destination} · Commission: {(myProvider.commissionRate * 100)}%</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-[#F5F1E8] rounded-xl p-4 border border-[#E1DDD4] text-center min-w-[110px]">
              <div className="text-[10px] text-[#6F716C] uppercase font-bold tracking-wider mb-1">Payout estimate</div>
              <div className="text-xl font-black text-[#173F32]">₹{totalPayout.toLocaleString('en-IN')}</div>
            </div>
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 text-center min-w-[100px]">
              <div className="text-[10px] text-amber-700 uppercase font-bold tracking-wider mb-1">Pending</div>
              <div className="text-xl font-black text-amber-700">{pending.length}</div>
            </div>
          </div>
        </div>

        {/* Bookings table */}
        <div className="bg-white rounded-2xl border border-[#E1DDD4] overflow-hidden">
          <div className="p-5 border-b border-[#E1DDD4] flex items-center justify-between">
            <h2 className="font-bold text-[#1B1D1B] text-base">Customer bookings ({providerBookings.length})</h2>
            <span className="text-xs text-[#6F716C]">Commission rate: <strong className="text-[#173F32]">{(myProvider.commissionRate * 100)}%</strong></span>
          </div>

          {providerBookings.length === 0 ? (
            <div className="p-12 text-center text-[#6F716C] text-sm">No bookings received yet for this business.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F5F1E8] border-b border-[#E1DDD4]">
                  <tr>
                    {['Ref', 'Customer', 'Service', 'Date', 'Customer total', 'Your payout', 'Status', 'Actions'].map(h => (
                      <th key={h} className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6F716C]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E1DDD4]">
                  {providerBookings.map(b => (
                    <tr key={b.id} className="hover:bg-[#F5F1E8] transition-colors">
                      <td className="px-4 py-3 font-mono text-xs font-bold text-[#173F32]">{b.id}</td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#1B1D1B] text-xs">{b.customerName}</div>
                        <div className="text-[10px] text-[#6F716C]">{b.customerPhone}</div>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#1B1D1B] max-w-[180px] truncate">{b.listingTitle}</td>
                      <td className="px-4 py-3 text-xs text-[#6F716C]">{b.startDate}</td>
                      <td className="px-4 py-3 text-xs font-bold text-[#1B1D1B]">₹{b.customerTotal.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3 text-xs font-bold text-[#173F32]">₹{b.providerPayout.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full border ${STATUS_STYLES[b.bookingStatus] || 'bg-gray-50 text-gray-500 border-gray-200'}`}>
                          {b.bookingStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          {b.bookingStatus === 'pending' && (
                            <>
                              <button onClick={() => updateBookingStatus(b.id, 'accepted')} className="bg-[#173F32] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg hover:bg-[#2A6048] transition-colors">Accept</button>
                              <button onClick={() => updateBookingStatus(b.id, 'rejected')} className="bg-red-50 text-red-600 border border-red-200 text-[11px] font-bold px-2.5 py-1 rounded-lg hover:bg-red-100 transition-colors">Reject</button>
                            </>
                          )}
                          {b.bookingStatus === 'accepted' && (
                            <button onClick={() => updateBookingStatus(b.id, 'confirmed')} className="bg-blue-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg hover:bg-blue-700 transition-colors">Confirm</button>
                          )}
                          {b.bookingStatus === 'confirmed' && (
                            <button onClick={() => updateBookingStatus(b.id, 'completed')} className="bg-[#E6EEE8] text-[#173F32] border border-[#173F32]/20 text-[11px] font-bold px-2.5 py-1 rounded-lg hover:bg-[#173F32] hover:text-white transition-colors">Complete</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
