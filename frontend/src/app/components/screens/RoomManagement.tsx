import { useState } from "react";
import { DoorOpen, Search, Filter, Circle, AlertCircle, Wrench, Sparkles } from "lucide-react";

type RoomStatus = "available" | "occupied" | "reserved" | "cleaning" | "maintenance";

interface Room {
  id: number;
  number: string;
  floor: number;
  type: string;
  status: RoomStatus;
  guest?: string;
  checkOut?: string;
  price: number;
}

const rooms: Room[] = [
  { id: 1, number: "101", floor: 1, type: "Deluxe", status: "occupied", guest: "Sarah Johnson", checkOut: "May 10", price: 299 },
  { id: 2, number: "102", floor: 1, type: "Standard", status: "available", price: 129 },
  { id: 3, number: "103", floor: 1, type: "Executive", status: "cleaning", price: 199 },
  { id: 4, number: "104", floor: 1, type: "Deluxe", status: "reserved", guest: "Michael Chen", checkOut: "May 12", price: 299 },
  { id: 5, number: "201", floor: 2, type: "Suite", status: "occupied", guest: "Emma Davis", checkOut: "May 9", price: 399 },
  { id: 6, number: "202", floor: 2, type: "Executive", status: "available", price: 199 },
  { id: 7, number: "203", floor: 2, type: "Standard", status: "maintenance", price: 129 },
  { id: 8, number: "204", floor: 2, type: "Deluxe", status: "available", price: 299 },
  { id: 9, number: "301", floor: 3, type: "Presidential", status: "occupied", guest: "James Wilson", checkOut: "May 15", price: 799 },
  { id: 10, number: "302", floor: 3, type: "Suite", status: "cleaning", price: 399 },
  { id: 11, number: "303", floor: 3, type: "Executive", status: "available", price: 199 },
  { id: 12, number: "304", floor: 3, type: "Standard", status: "reserved", guest: "Lisa Brown", checkOut: "May 11", price: 129 },
];

const statusConfig: Record<RoomStatus, { label: string; color: string; bgColor: string; icon: any }> = {
  available: { label: "Available", color: "text-green-700", bgColor: "bg-green-100 border-green-300", icon: Circle },
  occupied: { label: "Occupied", color: "text-blue-700", bgColor: "bg-blue-100 border-blue-300", icon: DoorOpen },
  reserved: { label: "Reserved", color: "text-purple-700", bgColor: "bg-purple-100 border-purple-300", icon: AlertCircle },
  cleaning: { label: "Cleaning", color: "text-amber-700", bgColor: "bg-amber-100 border-amber-300", icon: Sparkles },
  maintenance: { label: "Maintenance", color: "text-red-700", bgColor: "bg-red-100 border-red-300", icon: Wrench },
};

export function RoomManagement() {
  const [selectedStatus, setSelectedStatus] = useState<RoomStatus | "all">("all");
  const [selectedFloor, setSelectedFloor] = useState<number | "all">("all");

  const filteredRooms = rooms.filter((room) => {
    if (selectedStatus !== "all" && room.status !== selectedStatus) return false;
    if (selectedFloor !== "all" && room.floor !== selectedFloor) return false;
    return true;
  });

  const statusCounts = {
    available: rooms.filter((r) => r.status === "available").length,
    occupied: rooms.filter((r) => r.status === "occupied").length,
    reserved: rooms.filter((r) => r.status === "reserved").length,
    cleaning: rooms.filter((r) => r.status === "cleaning").length,
    maintenance: rooms.filter((r) => r.status === "maintenance").length,
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Smart Room Management</h1>
          <p className="text-slate-600 mt-1">Monitor and manage all room statuses in real-time</p>
        </div>
        <button className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/30">
          Bulk Update
        </button>
      </div>

      {/* Status Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(statusConfig).map(([status, config]) => (
          <button
            key={status}
            onClick={() => setSelectedStatus(selectedStatus === status ? "all" : status as RoomStatus)}
            className={`p-4 rounded-xl border-2 transition-all ${
              selectedStatus === status
                ? `${config.bgColor} border-current shadow-lg`
                : "bg-white border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <config.icon className={`w-5 h-5 ${selectedStatus === status ? config.color : "text-slate-400"}`} />
              <span className={`text-2xl font-bold ${selectedStatus === status ? config.color : "text-slate-900"}`}>
                {statusCounts[status as RoomStatus]}
              </span>
            </div>
            <p className={`text-sm font-medium ${selectedStatus === status ? config.color : "text-slate-600"}`}>
              {config.label}
            </p>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 border border-slate-200">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-slate-400" />
            <span className="text-sm font-medium text-slate-700">Floor:</span>
          </div>
          <div className="flex gap-2">
            {["all", 1, 2, 3].map((floor) => (
              <button
                key={floor}
                onClick={() => setSelectedFloor(floor)}
                className={`px-4 py-1 rounded-lg text-sm font-medium transition-all ${
                  selectedFloor === floor
                    ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {floor === "all" ? "All Floors" : `Floor ${floor}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Room Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredRooms.map((room) => {
          const config = statusConfig[room.status];
          return (
            <div
              key={room.id}
              className={`p-5 rounded-xl border-2 transition-all hover:shadow-lg cursor-pointer ${config.bgColor}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">#{room.number}</h3>
                  <p className="text-sm text-slate-600">Floor {room.floor}</p>
                </div>
                <config.icon className={`w-6 h-6 ${config.color}`} />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Type:</span>
                  <span className="text-sm font-medium text-slate-900">{room.type}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Price:</span>
                  <span className="text-sm font-bold text-amber-600">${room.price}/night</span>
                </div>
              </div>

              {room.guest && (
                <div className="mt-3 pt-3 border-t border-current/20">
                  <p className="text-sm font-medium text-slate-900">{room.guest}</p>
                  <p className="text-xs text-slate-600">Check-out: {room.checkOut}</p>
                </div>
              )}

              <div className={`mt-3 px-3 py-2 rounded-lg text-center text-sm font-medium ${config.color} bg-white/50`}>
                {config.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Maintenance Requests */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="font-bold text-lg text-slate-900 mb-4">Pending Maintenance Requests</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-red-50 border border-red-100 rounded-lg">
            <div className="flex items-center gap-3">
              <Wrench className="w-5 h-5 text-red-600" />
              <div>
                <p className="font-medium text-slate-900">Room 203 - AC Repair</p>
                <p className="text-sm text-slate-600">Priority: High • Reported 2 hours ago</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all">
              Assign Technician
            </button>
          </div>
          <div className="flex items-center justify-between p-4 bg-amber-50 border border-amber-100 rounded-lg">
            <div className="flex items-center gap-3">
              <Wrench className="w-5 h-5 text-amber-600" />
              <div>
                <p className="font-medium text-slate-900">Room 305 - Plumbing Issue</p>
                <p className="text-sm text-slate-600">Priority: Medium • Reported 5 hours ago</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-all">
              Assign Technician
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
