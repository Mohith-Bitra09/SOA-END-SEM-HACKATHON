import React, { useState, useEffect } from 'react';
import { bookingService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, DollarSign, RotateCcw, AlertTriangle, CheckCircle2, XCircle, Car } from 'lucide-react';

export default function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState(null);

  const { user } = useAuth();

  useEffect(() => {
    if (user?.username) {
      fetchBookings();
    }
  }, [user]);

  const fetchBookings = async () => {
    setLoading(true);
    setError('');
    try {
      let data = [];
      if (user?.role === 'ROLE_ADMIN' || user?.role === 'ROLE_FLEET_MANAGER') {
        data = await bookingService.getAllBookings();
      } else {
        data = await bookingService.getUserBookings(user?.username);
      }
      setBookings(data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch booking history. Please ensure Gateway and Booking Service are running.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    setCancellingId(bookingId);
    try {
      await bookingService.cancel(bookingId);
      // Update state locally
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: 'CANCELLED' } : b))
      );
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.message || 'Failed to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status?.toUpperCase()) {
      case 'CONFIRMED':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center space-x-1.5 w-fit">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Active Reservation</span>
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center space-x-1.5 w-fit">
            <XCircle className="w-3.5 h-3.5" />
            <span>Cancelled / Returned</span>
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800/80">
        <div>
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Calendar className="w-4 h-4" />
            <span>Reservation Management</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">
            {user?.role === 'ROLE_ADMIN' || user?.role === 'ROLE_FLEET_MANAGER' ? 'All Platform Bookings' : 'My Booking History'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            View active reservations and manage vehicle returns
          </p>
        </div>

        <button
          onClick={fetchBookings}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs border border-slate-700 transition-colors flex items-center space-x-2 self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Refresh Bookings</span>
        </button>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center space-x-3">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-28 animate-pulse"></div>
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/40 border border-slate-800/60 rounded-3xl">
          <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h4 className="text-lg font-bold text-slate-300">No Reservations Found</h4>
          <p className="text-xs text-slate-500 mt-1">
            You haven't made any vehicle bookings yet. Browse the fleet and reserve your first ride!
          </p>
        </div>
      ) : (
        /* Bookings List */
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 sm:p-6 shadow-xl transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Car className="w-6 h-6" />
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800">
                      Booking #{booking.id}
                    </span>
                    <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800">
                      Vehicle ID: {booking.vehicleId}
                    </span>
                    {getStatusBadge(booking.status)}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
                    <span className="flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>Dates: <strong className="text-slate-100">{booking.startDate}</strong> to <strong className="text-slate-100">{booking.endDate}</strong></span>
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="flex items-center space-x-1">
                      <span className="text-slate-500">Renter:</span>
                      <strong className="text-emerald-400">{booking.username}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Price & Action Button */}
              <div className="flex items-center justify-between md:justify-end gap-6 pt-4 md:pt-0 border-t md:border-t-0 border-slate-800">
                <div className="text-left md:text-right">
                  <span className="text-xs text-slate-400 block font-medium">Total Rental Fee</span>
                  <span className="text-2xl font-black text-emerald-400">${booking.totalCost}</span>
                </div>

                {booking.status === 'CONFIRMED' && (
                  <button
                    onClick={() => handleCancelBooking(booking.id)}
                    disabled={cancellingId === booking.id}
                    className="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 font-bold text-xs transition-all flex items-center space-x-2 shrink-0 active:scale-95"
                  >
                    {cancellingId === booking.id ? (
                      <div className="w-4 h-4 border-2 border-rose-400 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Cancel & Return</span>
                      </>
                    )}
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
