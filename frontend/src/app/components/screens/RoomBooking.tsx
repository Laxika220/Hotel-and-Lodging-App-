import { useState } from "react";
import { Search, Filter, Calendar, Users, Bed, Wifi, Coffee, Tv, Wind, QrCode, CreditCard, CheckCircle } from "lucide-react";

const roomCategories = [
  { id: 1, name: "Deluxe Suite", price: 299, beds: "King Bed", capacity: 2, available: 5, image: "🏨", amenities: ["WiFi", "AC", "TV", "Coffee"] },
  { id: 2, name: "Executive Room", price: 199, beds: "Queen Bed", capacity: 2, available: 8, image: "🛏️", amenities: ["WiFi", "AC", "TV"] },
  { id: 3, name: "Family Suite", price: 399, beds: "2 Queen Beds", capacity: 4, available: 3, image: "🏡", amenities: ["WiFi", "AC", "TV", "Coffee", "Kitchen"] },
  { id: 4, name: "Presidential Suite", price: 799, beds: "King Bed + Sofa", capacity: 3, available: 1, image: "👑", amenities: ["WiFi", "AC", "TV", "Coffee", "Jacuzzi", "Butler"] },
  { id: 5, name: "Standard Room", price: 129, beds: "Double Bed", capacity: 2, available: 12, image: "🛌", amenities: ["WiFi", "TV"] },
  { id: 6, name: "Business Suite", price: 249, beds: "King Bed", capacity: 2, available: 6, image: "💼", amenities: ["WiFi", "AC", "TV", "Coffee", "Desk"] },
];

export function RoomBooking() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Room Booking</h1>
          <p className="text-slate-600 mt-1">Search and book available rooms</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/30">
          <QrCode className="w-4 h-4" />
          QR Check-in
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-2">Search Rooms</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by room type..."
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Check-in</label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Check-out</label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Guests</label>
            <input
              type="number"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              min="1"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
      </div>

      {/* Room Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {roomCategories.map((room) => (
          <div
            key={room.id}
            className={`bg-white rounded-xl border-2 transition-all hover:shadow-xl cursor-pointer ${
              selectedRoom === room.id ? "border-amber-500 shadow-lg" : "border-slate-200"
            }`}
            onClick={() => setSelectedRoom(room.id)}
          >
            {/* Room Image */}
            <div className="h-48 bg-gradient-to-br from-amber-100 to-amber-200 rounded-t-xl flex items-center justify-center text-6xl">
              {room.image}
            </div>

            {/* Room Details */}
            <div className="p-5 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-lg text-slate-900">{room.name}</h3>
                  <p className="text-sm text-slate-600">{room.beds}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-amber-600">${room.price}</p>
                  <p className="text-xs text-slate-500">per night</p>
                </div>
              </div>

              {/* Amenities */}
              <div className="flex flex-wrap gap-2">
                {room.amenities.map((amenity) => (
                  <span key={amenity} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-md">
                    {amenity}
                  </span>
                ))}
              </div>

              {/* Capacity & Availability */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Users className="w-4 h-4" />
                  <span>Up to {room.capacity} guests</span>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  room.available > 5 ? "bg-green-100 text-green-700" :
                  room.available > 0 ? "bg-amber-100 text-amber-700" :
                  "bg-red-100 text-red-700"
                }`}>
                  {room.available} available
                </div>
              </div>

              {/* Book Button */}
              <button
                className={`w-full py-2 rounded-lg font-medium transition-all ${
                  selectedRoom === room.id
                    ? "bg-amber-500 text-white hover:bg-amber-600 shadow-lg shadow-amber-500/30"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {selectedRoom === room.id ? "Selected - Continue" : "Select Room"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Smart Suggestions */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold">AI Smart Recommendation</h3>
            <p className="text-sm text-blue-100">Based on your preferences and booking history</p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <p className="text-sm">
            We recommend the <span className="font-bold">Executive Room</span> for your {guests}-guest stay.
            It offers the best value with premium amenities and has {roomCategories[1].available} rooms available for your dates.
          </p>
        </div>
      </div>

      {/* Booking Summary (if room selected) */}
      {selectedRoom && (
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h3 className="font-bold text-lg text-slate-900 mb-4">Booking Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-600">Room Type:</span>
              <span className="font-medium text-slate-900">
                {roomCategories.find((r) => r.id === selectedRoom)?.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Price per night:</span>
              <span className="font-medium text-slate-900">
                ${roomCategories.find((r) => r.id === selectedRoom)?.price}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Number of nights:</span>
              <span className="font-medium text-slate-900">2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Guests:</span>
              <span className="font-medium text-slate-900">{guests}</span>
            </div>
            <div className="border-t border-slate-200 pt-3 flex justify-between">
              <span className="font-bold text-slate-900">Total Amount:</span>
              <span className="text-2xl font-bold text-amber-600">
                ${(roomCategories.find((r) => r.id === selectedRoom)?.price || 0) * 2}
              </span>
            </div>
            <button className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg font-medium shadow-lg shadow-amber-500/50 hover:shadow-xl transition-all flex items-center justify-center gap-2">
              <CreditCard className="w-5 h-5" />
              Proceed to Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
