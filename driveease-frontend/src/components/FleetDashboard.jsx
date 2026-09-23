import React, { useState, useEffect } from 'react';
import { vehicleService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Car, Search, Filter, Plus, CalendarCheck, Zap, Shield, Sparkles, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

export default function FleetDashboard({ onBookVehicle, onOpenAddVehicle, onOpenAuth }) {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchVehicles();
  }, [statusFilter]);

  const fetchVehicles = async () => {
    setLoading(true);
    setError('');
    try {
      const statusParam = statusFilter === 'ALL' ? '' : statusFilter;
      const data = await vehicleService.getAll(statusParam);
      setVehicles(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load fleet vehicles. Please verify microservices and Gateway are running.');
    } finally {
      setLoading(false);
    }
  };

  // Filter by search query
  const filteredVehicles = vehicles.filter((v) => {
    const q = searchQuery.toLowerCase();
    return (
      v.make.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q) ||
      v.licensePlate.toLowerCase().includes(q)
    );
  });

  const getCategoryBadgeClass = (category) => {
    switch (category?.toUpperCase()) {
      case 'ELECTRIC':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
      case 'SUV':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'SEDAN':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'TRUCK':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'LUXURY':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  const getStatusBadge = (status) => {
    switch (status?.toUpperCase()) {
      case 'AVAILABLE':
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center space-x-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>Available</span>
          </span>
        );
      case 'BOOKED':
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>Booked</span>
          </span>
        );
      case 'MAINTENANCE':
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center space-x-1">
            <AlertTriangle className="w-3 h-3" />
            <span>Maintenance</span>
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-800 text-slate-400 border border-slate-700">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950 border border-slate-800 p-8 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Enterprise Fleet Management Platform</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight leading-tight">
            Explore & Reserve Premium Vehicles
          </h1>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            Real-time fleet tracking and seamless microservices booking engine powered by Spring Cloud & Gateway.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {isAuthenticated ? (
              <button
                onClick={onOpenAddVehicle}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:brightness-110 active:scale-95 transition-all flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Vehicle</span>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:brightness-110 active:scale-95 transition-all flex items-center space-x-2"
              >
                <span>Sign In to Book Vehicles</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80">
        
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by make, model, category, or license plate..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 transition-all"
          />
        </div>

        {/* Status Filter Pills */}
        <div className="flex items-center space-x-1 overflow-x-auto pb-1 md:pb-0">
          <Filter className="w-4 h-4 text-slate-500 mr-2 shrink-0 hidden sm:block" />
          {['ALL', 'AVAILABLE', 'BOOKED', 'MAINTENANCE'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                statusFilter === status
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {status === 'ALL' ? 'All Fleet' : status.charAt(0) + status.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Error Notice */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center space-x-3">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 animate-pulse">
              <div className="h-40 bg-slate-800/60 rounded-xl"></div>
              <div className="h-5 bg-slate-800/60 rounded w-2/3"></div>
              <div className="h-4 bg-slate-800/60 rounded w-1/2"></div>
              <div className="h-10 bg-slate-800/60 rounded-xl"></div>
            </div>
          ))}
        </div>
      ) : filteredVehicles.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/40 border border-slate-800/60 rounded-3xl">
          <Car className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h4 className="text-lg font-bold text-slate-300">No Vehicles Found</h4>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            {searchQuery ? `No vehicles matched "${searchQuery}". Try clearing filters.` : 'No vehicles currently match the selected status filter.'}
          </p>
        </div>
      ) : (
        /* Vehicle Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-xl hover:shadow-2xl transition-all group flex flex-col justify-between"
            >
              <div>
                {/* Visual Header / Mock Image Card */}
                <div className="relative h-44 rounded-xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 border border-slate-800/80 flex flex-col items-center justify-center p-4 overflow-hidden mb-4 group-hover:border-slate-700 transition-colors">
                  <div className="absolute top-3 left-3">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border uppercase tracking-wider ${getCategoryBadgeClass(vehicle.category)}`}>
                      {vehicle.category}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    {getStatusBadge(vehicle.status)}
                  </div>

                  {/* Icon Representation */}
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all">
                    {vehicle.category?.toUpperCase() === 'ELECTRIC' ? (
                      <Zap className="w-10 h-10" />
                    ) : (
                      <Car className="w-10 h-10" />
                    )}
                  </div>

                  <span className="mt-2 text-xs font-mono font-semibold text-slate-400 bg-slate-900/90 px-2.5 py-0.5 rounded border border-slate-800">
                    {vehicle.licensePlate}
                  </span>
                </div>

                {/* Vehicle Details */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">{vehicle.make}</span>
                    <h3 className="text-xl font-extrabold text-slate-100 group-hover:text-white transition-colors">
                      {vehicle.model}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-black text-slate-100">${vehicle.dailyRate}</span>
                    <span className="text-[11px] text-slate-400 block font-medium">/ day</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-slate-800/80">
                {vehicle.status === 'AVAILABLE' ? (
                  <button
                    onClick={() => {
                      if (!isAuthenticated) {
                        onOpenAuth();
                      } else {
                        onBookVehicle(vehicle);
                      }
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Reserve Vehicle</span>
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full py-2.5 rounded-xl bg-slate-800 text-slate-500 font-bold text-xs cursor-not-allowed opacity-60 flex items-center justify-center space-x-2"
                  >
                    <span>Unavailable</span>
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
