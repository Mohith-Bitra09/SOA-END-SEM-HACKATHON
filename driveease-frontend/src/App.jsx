import React, { useState } from 'react';
import Navbar from './components/Navbar';
import FleetDashboard from './components/FleetDashboard';
import BookingHistory from './components/BookingHistory';
import AuthModal from './components/AuthModal';
import BookingModal from './components/BookingModal';
import AddVehicleModal from './components/AddVehicleModal';
import { useAuth } from './context/AuthContext';
import { Car, Shield, Cpu, Zap, Layers, Server } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState('fleet');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAddVehicleOpen, setIsAddVehicleOpen] = useState(false);
  const [selectedVehicleForBooking, setSelectedVehicleForBooking] = useState(null);

  const { isAuthenticated } = useAuth();

  const handleBookVehicle = (vehicle) => {
    setSelectedVehicleForBooking(vehicle);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onOpenAddVehicle={() => setIsAddVehicleOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Main Content Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-grow">
        {currentTab === 'fleet' ? (
          <FleetDashboard
            onBookVehicle={handleBookVehicle}
            onOpenAddVehicle={() => setIsAddVehicleOpen(true)}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        ) : (
          <BookingHistory />
        )}
      </main>

      {/* Architecture Highlights Footer */}
      <footer className="bg-slate-900/60 border-t border-slate-800/80 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex items-center space-x-3">
              <Server className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-200 block">Eureka Discovery</span>
                <span className="text-[10px] text-slate-500">Port 8761</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Layers className="w-5 h-5 text-teal-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-200 block">Spring Cloud Gateway</span>
                <span className="text-[10px] text-slate-500">Port 8080</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-cyan-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-200 block">JWT Authentication</span>
                <span className="text-[10px] text-slate-500">User Service (Port 8081)</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Cpu className="w-5 h-5 text-purple-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-slate-200 block">OpenFeign Inter-Service</span>
                <span className="text-[10px] text-slate-500">Booking ↔ Vehicle Service</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
            <span>© 2026 DriveEase Fleet Microservices Platform. Built with Spring Boot & React.</span>
            <span className="font-mono text-[11px] text-emerald-400">Gateway API: http://localhost:8080/api</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <AddVehicleModal
        isOpen={isAddVehicleOpen}
        onClose={() => setIsAddVehicleOpen(false)}
        onSuccess={() => {
          // Trigger refresh if needed
          window.location.reload();
        }}
      />

      <BookingModal
        vehicle={selectedVehicleForBooking}
        isOpen={!!selectedVehicleForBooking}
        onClose={() => setSelectedVehicleForBooking(null)}
        onSuccess={() => {
          setCurrentTab('bookings');
        }}
      />

    </div>
  );
}
