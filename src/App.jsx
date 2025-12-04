import React, { useState } from 'react';
import {
  Menu,
  X,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  Loader,
  Check,
  AlertCircle
} from 'lucide-react';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [loading, setLoading] = useState(false);
  const [bookingStatus, setBookingStatus] = useState('');

  // Login form state
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  // Booking form state
  const [bookingData, setBookingData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    reservationDate: '',
    roomType: 'deluxe',
    guests: '1'
  });

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
  };

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({ ...prev, [name]: value }));
  };

  // Use Vite env var at build time (VITE_WEBHOOK_URL). Fallback to empty string.
  const webhookUrl = import.meta?.env?.VITE_WEBHOOK_URL || '';

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setBookingStatus('');

    try {
      if (!webhookUrl) {
        setBookingStatus('⚠️ Webhook URL not configured. Please add your webhook URL to test login.');
        setLoading(false);
        return;
      }

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'login',
          email: loginData.email,
          password: loginData.password,
          timestamp: new Date().toISOString()
        })
      });

      const result = await response.json();
      if (response.ok) {
        setBookingStatus(`✓ Login successful! Welcome back, ${loginData.email}`);
        setLoginData({ email: '', password: '' });
      } else {
        setBookingStatus(`✗ Login failed: ${result.message || 'Invalid credentials'}`);
      }
    } catch (error) {
      setBookingStatus(`✗ Connection error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setBookingStatus('');

    try {
      if (!webhookUrl) {
        setBookingStatus('⚠️ Webhook URL not configured. Please add your webhook URL to test booking.');
        setLoading(false);
        return;
      }

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'reservation',
          firstName: bookingData.firstName,
          lastName: bookingData.lastName,
          email: bookingData.email,
          address: bookingData.address,
          reservationDate: bookingData.reservationDate,
          roomType: bookingData.roomType,
          guests: parseInt(bookingData.guests),
          timestamp: new Date().toISOString()
        })
      });

      const result = await response.json();
      if (response.ok) {
        setBookingStatus(`✓ Booking confirmed! Reservation ID: ${result.reservationId || 'AURORA-' + Date.now()}`);
        setBookingData({
          firstName: '',
          lastName: '',
          email: '',
          address: '',
          reservationDate: '',
          roomType: 'deluxe',
          guests: '1'
        });
      } else {
        setBookingStatus(`✗ Booking failed: ${result.message || 'Please try again'}`);
      }
    } catch (error) {
      setBookingStatus(`✗ Connection error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={isDark ? 'bg-gray-950 text-white' : 'bg-white text-gray-900'}>
      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 backdrop-blur-md ${isDark ? 'bg-gray-950/90 border-gray-800' : 'bg-white/90 border-gray-200'} border-b transition-all duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg">
                AG
              </div>
              <span className="font-bold text-xl hidden sm:inline bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Aurora Grand</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8 items-center">
              <a href="#home" className="hover:text-purple-400 transition">Home</a>
              <a href="#rooms" className="hover:text-purple-400 transition">Rooms</a>
              <a href="#booking" className="hover:text-purple-400 transition">Booking</a>
              <a href="#contact" className="hover:text-purple-400 transition">Contact</a>
            </div>

            {/* Dark Mode Toggle & Menu */}
            <div className="flex items-center gap-4">
              <button onClick={() => setIsDark(!isDark)} className={`p-2 rounded-lg transition ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                {isDark ? '☀️' : '🌙'}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2 animate-in fade-in slide-in-from-top-2">
              <a href="#home" className="block py-2 hover:text-purple-400">Home</a>
              <a href="#rooms" className="block py-2 hover:text-purple-400">Rooms</a>
              <a href="#booking" className="block py-2 hover:text-purple-400">Booking</a>
              <a href="#contact" className="block py-2 hover:text-purple-400">Contact</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className={`min-h-screen pt-16 flex items-center justify-center relative overflow-hidden ${isDark ? 'bg-gradient-to-br from-gray-900 via-gray-950 to-purple-950' : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'}`}>
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-fade-in">
            Welcome to Aurora Grand Hotel
          </h1>
          <p className={`text-xl md:text-2xl mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'} animate-fade-in` } style={{animationDelay: '0.2s'}}>
            Experience luxury, comfort, and unforgettable memories
          </p>
          <a href="#booking" className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:scale-105 transition transform duration-300 animate-fade-in" style={{animationDelay: '0.4s'}}>
            Book Your Stay <ChevronRight className="inline ml-2" size={20} />
          </a>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className={`py-20 px-4 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Our Rooms
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Standard Room', price: '$89', desc: 'Comfortable and cozy', amenities: ['WiFi', 'AC', 'TV', 'Mini Bar'] },
              { name: 'Deluxe Suite', price: '$149', desc: 'Premium comfort', amenities: ['WiFi', 'AC', 'Smart TV', 'Hot Tub'] },
              { name: 'Royal Suite', price: '$299', desc: 'Ultimate luxury', amenities: ['WiFi', 'AC', '4K TV', 'Jacuzzi', 'Concierge'] }
            ].map((room, idx) => (
              <div key={idx} className={`group rounded-xl overflow-hidden backdrop-blur-sm transition transform duration-300 hover:scale-105 hover:shadow-2xl ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
                <div className={`h-48 bg-gradient-to-br ${idx === 0 ? 'from-blue-400 to-blue-600' : idx === 1 ? 'from-purple-400 to-purple-600' : 'from-pink-400 to-pink-600'} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{room.name}</h3>
                  <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{room.desc}</p>
                  <div className="mb-4">
                    {room.amenities.map((a, i) => <span key={i} className={`inline-block ${isDark ? 'bg-gray-700' : 'bg-gray-100'} rounded-full px-3 py-1 text-sm mr-2 mb-2`}>{a}</span>)}
                  </div>
                  <div className="text-3xl font-bold text-purple-400 mb-4">{room.price}<span className="text-sm text-gray-400">/night</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className={`py-20 px-4 ${isDark ? 'bg-gray-950' : 'bg-white'}`}>
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Make Your Reservation
          </h2>

          {/* Tab Buttons */}
          <div className="flex gap-4 mb-8 justify-center">
            <button
              onClick={() => { setActiveTab('login'); setBookingStatus(''); }}
              className={`px-6 py-2 rounded-lg font-semibold transition transform duration-300 ${activeTab === 'login' ? 'bg-gradient-to-r from-blue-500 to-purple-600 scale-105 shadow-lg' : isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              Login
            </button>
            <button
              onClick={() => { setActiveTab('booking'); setBookingStatus(''); }}
              className={`px-6 py-2 rounded-lg font-semibold transition transform duration-300 ${activeTab === 'booking' ? 'bg-gradient-to-r from-blue-500 to-purple-600 scale-105 shadow-lg' : isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              Book Now
            </button>
          </div>

          {/* Forms */}
          <div className={`rounded-xl backdrop-blur-sm p-8 ${isDark ? 'bg-gray-900 border border-gray-800' : 'bg-gray-50 border border-gray-200'}`}>
            {/* Login Form */}
            {activeTab === 'login' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={loginData.email}
                    onChange={handleLoginChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:border-purple-500 ${isDark ? 'bg-gray-800 border-gray-700 focus:bg-gray-750' : 'bg-white border-gray-300 focus:bg-gray-50'}`}
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:border-purple-500 ${isDark ? 'bg-gray-800 border-gray-700 focus:bg-gray-750' : 'bg-white border-gray-300 focus:bg-gray-50'}`}
                    placeholder="••••••••"
                  />
                </div>
                <button
                  onClick={handleLoginSubmit}
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-bold hover:shadow-lg hover:scale-105 transition transform duration-300 disabled:opacity-50"
                >
                  {loading ? <Loader className="inline animate-spin mr-2" size={20} /> : 'Sign In'}
                </button>
              </div>
            )}

            {/* Booking Form */}
            {activeTab === 'booking' && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={bookingData.firstName}
                      onChange={handleBookingChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:border-purple-500 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={bookingData.lastName}
                      onChange={handleBookingChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:border-purple-500 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={bookingData.email}
                    onChange={handleBookingChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:border-purple-500 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={bookingData.address}
                    onChange={handleBookingChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:border-purple-500 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
                    placeholder="123 Main Street, City"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Check-in Date</label>
                    <input
                      type="date"
                      name="reservationDate"
                      value={bookingData.reservationDate}
                      onChange={handleBookingChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:border-purple-500 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Number of Guests</label>
                    <select
                      name="guests"
                      value={bookingData.guests}
                      onChange={handleBookingChange}
                      className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:border-purple-500 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
                    >
                      {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Guest{n>1?'s':''}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Room Type</label>
                  <select
                    name="roomType"
                    value={bookingData.roomType}
                    onChange={handleBookingChange}
                    className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:border-purple-500 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}
                  >
                    <option value="standard">Standard Room - $89/night</option>
                    <option value="deluxe">Deluxe Suite - $149/night</option>
                    <option value="royal">Royal Suite - $299/night</option>
                  </select>
                </div>

                <button
                  onClick={handleBookingSubmit}
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-bold hover:shadow-lg hover:scale-105 transition transform duration-300 disabled:opacity-50"
                >
                  {loading ? <Loader className="inline animate-spin mr-2" size={20} /> : 'Complete Booking'}
                </button>
              </div>
            )}

            {/* Booking Status */}
            {bookingStatus && (
              <div className={`mt-6 p-4 rounded-lg flex items-start gap-3 animate-in fade-in slide-in-from-top-2 ${bookingStatus.startsWith('✓') ? isDark ? 'bg-green-900/30 border border-green-500/50' : 'bg-green-50 border border-green-300' : bookingStatus.startsWith('✗') ? isDark ? 'bg-red-900/30 border border-red-500/50' : 'bg-red-50 border border-red-300' : isDark ? 'bg-yellow-900/30 border border-yellow-500/50' : 'bg-yellow-50 border border-yellow-300'}`}>
                {bookingStatus.startsWith('✓') ? <Check className="text-green-500 flex-shrink-0 mt-0.5" /> : <AlertCircle className={bookingStatus.startsWith('✗') ? 'text-red-500' : 'text-yellow-500'} size={20} />}
                <div className={bookingStatus.startsWith('✓') ? 'text-green-200' : bookingStatus.startsWith('✗') ? 'text-red-200' : 'text-yellow-200'}>
                  {bookingStatus}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 px-4 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Get in Touch
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className={`rounded-xl p-6 text-center ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
              <MapPin className="mx-auto mb-4 text-purple-500" size={32} />
              <h3 className="font-bold text-lg mb-2">Address</h3>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>123 Luxury Avenue, Paradise City, PC 12345</p>
            </div>
            <div className={`rounded-xl p-6 text-center ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
              <Phone className="mx-auto mb-4 text-purple-500" size={32} />
              <h3 className="font-bold text-lg mb-2">Phone</h3>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>+1 (555) 123-4567</p>
            </div>
            <div className={`rounded-xl p-6 text-center ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
              <Mail className="mx-auto mb-4 text-purple-500" size={32} />
              <h3 className="font-bold text-lg mb-2">Email</h3>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>info@auroragrand.com</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6">
            <a href="#" className={`p-4 rounded-full transition hover:scale-110 ${isDark ? 'bg-gray-800 hover:bg-purple-600' : 'bg-gray-200 hover:bg-purple-500'}`}>
              <Facebook size={24} />
            </a>
            <a href="#" className={`p-4 rounded-full transition hover:scale-110 ${isDark ? 'bg-gray-800 hover:bg-purple-600' : 'bg-gray-200 hover:bg-purple-500'}`}>
              <Instagram size={24} />
            </a>
            <a href="#" className={`p-4 rounded-full transition hover:scale-110 ${isDark ? 'bg-gray-800 hover:bg-purple-600' : 'bg-gray-200 hover:bg-purple-500'}`}>
              <Twitter size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${isDark ? 'bg-gray-950 border-gray-800' : 'bg-gray-100 border-gray-200'} border-t py-8 px-4`}>
        <div className="max-w-6xl mx-auto text-center">
          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>© 2024 Aurora Grand Hotel. All rights reserved. | Luxury Hospitality at its Finest</p>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
