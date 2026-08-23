'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const { user, partnerRequests, approvePartnerRequest, rejectPartnerRequest, terminatePartner, markCommissionPaid, bookings } = useAuth();
  const [activeTab, setActiveTab] = useState<'requests' | 'partners' | 'commissions' | 'bookings'>('requests');
  const [paymentAmount, setPaymentAmount] = useState<{ [email: string]: string }>({});

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#090D14] text-white flex items-center justify-center p-6 font-metronome">
        <div className="max-w-md w-full bg-[#111827] border border-white/10 rounded-2xl p-8 text-center space-y-4 shadow-2xl">
          <h1 className="text-xl font-light text-white tracking-wider">Access Restricted</h1>
          <p className="text-xs text-gray-400 leading-relaxed">
            Admin privileges required. Please sign in with an authorized administrator account.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-block bg-white hover:bg-gray-200 text-black text-xs font-semibold px-6 py-2.5 rounded-lg transition-colors"
            >
              Return to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pendingRequests = partnerRequests.filter(r => r.status === 'pending');
  const activePartners = partnerRequests.filter(r => r.status === 'accepted');
  const totalCommissionOwed = activePartners.reduce((acc, p) => acc + p.commissionOwed, 0);

  const handleSettlePayment = (email: string) => {
    const amt = parseFloat(paymentAmount[email] || '0');
    if (amt > 0) {
      markCommissionPaid(email, amt);
      setPaymentAmount({ ...paymentAmount, [email]: '' });
    }
  };

  return (
    <div className="min-h-screen bg-[#090D14] text-gray-200 font-metronome pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Minimal Dark Admin Header */}
        <div className="border-b border-white/10 pb-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block">ALLINGO OS / ADMIN</span>
            <h1 className="text-2xl font-light text-white tracking-tight">System Control Panel</h1>
          </div>

          <div className="flex items-center gap-6 text-xs text-gray-400">
            <div>
              <span className="block text-[10px] uppercase text-gray-500">Pending</span>
              <span className="text-sm font-semibold text-white">{pendingRequests.length}</span>
            </div>
            <div className="w-px h-6 bg-white/10" />
            <div>
              <span className="block text-[10px] uppercase text-gray-500">Partners</span>
              <span className="text-sm font-semibold text-white">{activePartners.length}</span>
            </div>
            <div className="w-px h-6 bg-white/10" />
            <div>
              <span className="block text-[10px] uppercase text-gray-500">Commission Due</span>
              <span className="text-sm font-semibold text-white">₹{totalCommissionOwed.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Minimal Tab Bar */}
        <div className="flex items-center gap-1 border-b border-white/10 pb-px mb-8 overflow-x-auto">
          {[
            { id: 'requests', label: `Applications (${pendingRequests.length})` },
            { id: 'partners', label: `Active Partners (${activePartners.length})` },
            { id: 'commissions', label: 'Commission Ledger' },
            { id: 'bookings', label: `Bookings (${bookings.length})` },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`text-xs px-4 py-2.5 rounded-t-lg transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#111827] text-white border-t border-x border-white/10 font-medium'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Partner Applications */}
        {activeTab === 'requests' && (
          <div className="space-y-4">
            {pendingRequests.length === 0 ? (
              <div className="bg-[#111827] border border-white/10 rounded-xl p-8 text-center text-xs text-gray-500">
                No pending partner applications.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pendingRequests.map(req => (
                  <div key={req.id} className="bg-[#111827] border border-white/10 rounded-xl p-5 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-gray-400 tracking-wider">
                          {req.firmType}
                        </span>
                        <h3 className="text-base font-medium text-white">{req.firmName}</h3>
                      </div>
                      <span className="text-[10px] font-mono text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded border border-yellow-400/20">
                        PENDING
                      </span>
                    </div>

                    <div className="space-y-1 text-xs text-gray-400 bg-black/40 p-3 rounded-lg border border-white/5 font-mono">
                      <p><span className="text-gray-500">Applicant:</span> {req.userName} ({req.userEmail})</p>
                      <p><span className="text-gray-500">Phone:</span> {req.phone}</p>
                      <p><span className="text-gray-500">Location:</span> {req.address}</p>
                      <p><span className="text-gray-500">Description:</span> {req.description}</p>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => approvePartnerRequest(req.id)}
                        className="flex-1 bg-white hover:bg-gray-200 text-black text-xs font-semibold py-2 rounded-lg transition-colors"
                      >
                        Accept Application
                      </button>
                      <button
                        onClick={() => rejectPartnerRequest(req.id)}
                        className="bg-white/5 hover:bg-white/10 text-gray-400 border border-white/10 text-xs px-4 py-2 rounded-lg transition-colors"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Active Partners & Termination */}
        {activeTab === 'partners' && (
          <div className="bg-[#111827] border border-white/10 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-black/40 text-gray-400 font-mono text-[10px] uppercase tracking-wider border-b border-white/10">
                  <tr>
                    <th className="p-3.5">Firm</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Contact</th>
                    <th className="p-3.5">Location</th>
                    <th className="p-3.5">Bookings</th>
                    <th className="p-3.5">Commission Owed</th>
                    <th className="p-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-gray-300">
                  {activePartners.map(p => (
                    <tr key={p.id} className="hover:bg-white/[0.02]">
                      <td className="p-3.5 font-medium text-white">{p.firmName}</td>
                      <td className="p-3.5 font-mono text-[11px] text-gray-400">{p.firmType}</td>
                      <td className="p-3.5">
                        <div>{p.userName}</div>
                        <div className="text-[11px] text-gray-500 font-mono">{p.phone}</div>
                      </td>
                      <td className="p-3.5 text-gray-400">{p.address}</td>
                      <td className="p-3.5 font-mono">{p.totalBookings}</td>
                      <td className="p-3.5 font-mono text-white">₹{p.commissionOwed.toLocaleString()}</td>
                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => terminatePartner(p.id)}
                          className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-[11px] font-mono px-3 py-1.5 rounded transition-colors"
                        >
                          Terminate Partner
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Commission Ledger */}
        {activeTab === 'commissions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activePartners.map(p => (
              <div key={p.id} className="bg-[#111827] border border-white/10 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <h3 className="text-sm font-medium text-white">{p.firmName}</h3>
                  <span className="text-[11px] font-mono text-gray-400">Rate: {p.commissionRate}%</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs font-mono bg-black/40 p-3 rounded-lg border border-white/5">
                  <div>
                    <span className="text-[10px] text-gray-500 block">Earnings</span>
                    <span className="text-white">₹{p.totalEarnings.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 block">Owed</span>
                    <span className="text-white">₹{p.commissionOwed.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 block">Paid</span>
                    <span className="text-gray-400">₹{p.commissionPaid.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="number"
                    placeholder="Amount ₹"
                    value={paymentAmount[p.userEmail] || ''}
                    onChange={e => setPaymentAmount({ ...paymentAmount, [p.userEmail]: e.target.value })}
                    className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-white/30 font-mono"
                  />
                  <button
                    onClick={() => handleSettlePayment(p.userEmail)}
                    className="bg-white hover:bg-gray-200 text-black text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors shrink-0"
                  >
                    Record Payment
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Bookings */}
        {activeTab === 'bookings' && (
          <div className="bg-[#111827] border border-white/10 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-black/40 text-gray-500 text-[10px] uppercase tracking-wider border-b border-white/10">
                  <tr>
                    <th className="p-3.5">ID</th>
                    <th className="p-3.5">Listing</th>
                    <th className="p-3.5">Customer</th>
                    <th className="p-3.5">Partner</th>
                    <th className="p-3.5">Phone</th>
                    <th className="p-3.5">Amount</th>
                    <th className="p-3.5">Commission</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-gray-300">
                  {bookings.map(b => (
                    <tr key={b.id} className="hover:bg-white/[0.02]">
                      <td className="p-3.5 text-gray-500">{b.id}</td>
                      <td className="p-3.5 text-white font-sans">{b.listingTitle}</td>
                      <td className="p-3.5">{b.customerName}</td>
                      <td className="p-3.5 text-gray-400">{b.partnerEmail}</td>
                      <td className="p-3.5 text-white">{b.partnerPhone}</td>
                      <td className="p-3.5 text-white">₹{b.amount.toLocaleString()}</td>
                      <td className="p-3.5 text-gray-400">₹{b.commissionAmount.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
