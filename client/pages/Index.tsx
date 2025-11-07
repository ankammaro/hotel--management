import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import {
  Users,
  DoorOpen,
  BookOpen,
  TrendingUp,
  Calendar,
  MapPin,
  Star,
  ArrowRight,
} from "lucide-react";
import { useState, useEffect } from "react";

interface Booking {
  id: string;
  guest: string;
  room: string;
  checkIn: string;
  checkOut: string;
  status: "confirmed" | "pending" | "completed";
}

interface Room {
  id: string;
  number: string;
  type: string;
  price: number;
  status: "available" | "occupied" | "maintenance";
  rating: number;
}

export default function Index() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [stats, setStats] = useState({
    totalGuests: 0,
    occupiedRooms: 0,
    todayBookings: 0,
    revenue: 0,
  });

  useEffect(() => {
    // Simulate loading data from API
    setBookings([
      {
        id: "1",
        guest: "John Doe",
        room: "301",
        checkIn: "2024-01-15",
        checkOut: "2024-01-20",
        status: "confirmed",
      },
      {
        id: "2",
        guest: "Jane Smith",
        room: "205",
        checkIn: "2024-01-16",
        checkOut: "2024-01-18",
        status: "confirmed",
      },
      {
        id: "3",
        guest: "Mike Johnson",
        room: "412",
        checkIn: "2024-01-17",
        checkOut: "2024-01-22",
        status: "pending",
      },
    ]);

    setRooms([
      {
        id: "1",
        number: "301",
        type: "Deluxe Suite",
        price: 250,
        status: "occupied",
        rating: 4.8,
      },
      {
        id: "2",
        number: "205",
        type: "Standard Room",
        price: 120,
        status: "occupied",
        rating: 4.5,
      },
      {
        id: "3",
        number: "401",
        type: "Presidential Suite",
        price: 450,
        status: "available",
        rating: 4.9,
      },
      {
        id: "4",
        number: "102",
        type: "Standard Room",
        price: 120,
        status: "available",
        rating: 4.3,
      },
    ]);

    setStats({
      totalGuests: 47,
      occupiedRooms: 18,
      todayBookings: 5,
      revenue: 8750,
    });
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
      case "occupied":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "completed":
        return "bg-blue-100 text-blue-700";
      case "available":
        return "bg-blue-100 text-blue-700";
      case "maintenance":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const StatCard = ({
    icon: Icon,
    label,
    value,
    color,
  }: {
    icon: any;
    label: string;
    value: string | number;
    color: string;
  }) => (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-sm font-medium mb-1">
            {label}
          </p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
        </div>
        <div className={`${color} p-4 rounded-lg`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="p-6 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome to HotelPro
          </h1>
          <p className="text-muted-foreground">
            Manage your hotel efficiently with real-time insights and analytics
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Users}
            label="Total Guests"
            value={stats.totalGuests}
            color="bg-blue-100 text-primary-500"
          />
          <StatCard
            icon={DoorOpen}
            label="Occupied Rooms"
            value={`${stats.occupiedRooms}/30`}
            color="bg-green-100 text-green-600"
          />
          <StatCard
            icon={Calendar}
            label="Today's Bookings"
            value={stats.todayBookings}
            color="bg-accent-100 text-accent-600"
          />
          <StatCard
            icon={TrendingUp}
            label="Revenue Today"
            value={`$${stats.revenue}`}
            color="bg-purple-100 text-purple-600"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Bookings */}
          <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">
                Recent Bookings
              </h2>
              <Link
                to="/bookings"
                className="text-primary-500 hover:text-primary-600 font-medium flex items-center gap-2"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors duration-200"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">
                      {booking.guest}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Room {booking.room}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-foreground">
                      {booking.checkIn} to {booking.checkOut}
                    </p>
                    <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(booking.status)}`}>
                      {booking.status.charAt(0).toUpperCase() +
                        booking.status.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Available Rooms */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">
                Featured Rooms
              </h2>
              <Link
                to="/rooms"
                className="text-primary-500 hover:text-primary-600 font-medium flex items-center gap-2"
              >
                All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {rooms.slice(0, 3).map((room) => (
                <div
                  key={room.id}
                  className="p-4 border border-border rounded-lg hover:shadow-md transition-shadow duration-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-foreground">
                        Room {room.number}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {room.type}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(room.status)}`}>
                      {room.status.charAt(0).toUpperCase() +
                        room.status.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <p className="font-bold text-primary-600">${room.price}</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-accent-500 fill-accent-500" />
                      <span className="text-xs font-semibold text-foreground">
                        {room.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/bookings"
              className="bg-white/20 hover:bg-white/30 rounded-lg p-4 transition-colors duration-200"
            >
              <p className="font-semibold mb-2">New Booking</p>
              <p className="text-sm opacity-90">
                Create a new guest reservation
              </p>
            </Link>
            <Link
              to="/rooms"
              className="bg-white/20 hover:bg-white/30 rounded-lg p-4 transition-colors duration-200"
            >
              <p className="font-semibold mb-2">Manage Rooms</p>
              <p className="text-sm opacity-90">Update room availability</p>
            </Link>
            <Link
              to="/guests"
              className="bg-white/20 hover:bg-white/30 rounded-lg p-4 transition-colors duration-200"
            >
              <p className="font-semibold mb-2">Guest List</p>
              <p className="text-sm opacity-90">View all registered guests</p>
            </Link>
            <Link
              to="/settings"
              className="bg-white/20 hover:bg-white/30 rounded-lg p-4 transition-colors duration-200"
            >
              <p className="font-semibold mb-2">Settings</p>
              <p className="text-sm opacity-90">Configure hotel preferences</p>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
