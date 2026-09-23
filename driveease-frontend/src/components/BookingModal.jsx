import React, { useState, useEffect } from 'react';
import { bookingService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { X, Calendar, DollarSign, Car, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

export default function BookingModal({ vehicle, isOpen, onClose, onSuccess }) {
  if (!isOpen || !vehicle) return null;

  const { user } = useAuth();

  // Get default dates (Today and Tomorrow)
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 2);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(todayStr);
  const [endDate, setEndDate] = useState(tomorrowStr);
  const [totalCost, setTotalCost] = useState(0);
  const [rentalDays, setRentalDays] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Recalculate total cost whenever dates change
  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = end.getTime() - start.getTime();
      let days = Math.ceil(diffTime / (1000 * 3600 * 24));
      
      if (isNaN(days) || days <= 0) {
        days = 1;
      }

      setRentalDays(days);
      const cost = days * (vehicle.dailyRate || 0);
      setTotalCost(cost.toFixed(2));
    }
  }, [startDate, endDate, vehicle]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        vehicleId: vehicle.id,
        username: user?.username || 'johndoe',
        startDate,
        endDate
      };

      await bookingService.create(payload);
      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);
        onClose();
        if (onSuccess) onSuccess();
      }, 1200);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || 'Failed to complete booking reservation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl shadow-emerald-950/40 relative">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-1 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-100">Reserve Vehicle</h3>
            <p className="text-xs text-slate-400">Complete your rental booking reservation</p>
          </div>
        </div>

        {/* Selected Vehicle Card Summary */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">{vehicle.make}</span>
              <h4 className="text-base font-extrabold text-slate-100">{vehicle.model}</h4>
              <span className="text-xs font-mono text-slate-500">{vehicle.licensePlate}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-base font-extrabold text-slate-100">${vehicle.dailyRate}</span>
            <span className="text-[10px] text-slate-400 block font-medium">/ day</span>
          </div>
        </div>

        {/* Error / Success Feedback */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center space-x-2 text-rose-400 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center space-x-2 text-emerald-400 text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Booking Confirmed! Vehicle status updated.</span>
          </div>
        )}

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Start Date</label>
              <input
                type="date"
                required
                min={todayStr}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">End Date</label>
              <input
                type="date"
                required
                min={startDate || todayStr}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60"
              />
            </div>
          </div>

          {/* Automatic Total Cost Calculation Breakdown */}
          <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>Rental Duration</span>
              </span>
              <span className="font-bold text-slate-200">{rentalDays} Day{rentalDays > 1 ? 's' : ''}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Daily Rate</span>
              <span className="font-semibold text-slate-300">${vehicle.dailyRate} / day</span>
            </div>
            <div className="border-t border-slate-800 pt-2 flex items-center justify-between text-sm font-extrabold text-slate-100">
              <span>Estimated Total</span>
              <span className="text-emerald-400 text-lg font-black">${totalCost}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:brightness-110 active:scale-[0.99] disabled:opacity-50 transition-all flex items-center justify-center space-x-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <span>Confirm Reservation (${totalCost})</span>
            )}
          </button>
        </form>

      </div>
    </div>
  );
}
