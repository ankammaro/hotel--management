import Layout from "@/components/Layout";
import { useState } from "react";
import {
  Search,
  Plus,
  Calendar,
  User,
  DoorOpen,
  Phone,
  Mail,
  Edit2,
  Trash2,
  Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Booking {
  id: string;
  guest: string;
  email: string;
  phone: string;
  room: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  totalPrice: number;
  status: "confirmed" | "pending" | "completed" | "cancelled";
  notes: string;
}

export default function Bookings() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "BK001",
      guest: "John Doe",
      email: "john@example.com",
      phone: "+1 (555) 123-4567",
      room: "301",
      roomType: "Deluxe Suite",
      checkIn: "2024-01-15",
      checkOut: "2024-01-20",
      nights: 5,
      totalPrice: 1250,
      status: "confirmed",
      notes: "Early check-in requested",
    },
    {
      id: "BK002",
      guest: "Jane Smith",
      email: "jane@example.com",
      phone: "+1 (555) 234-5678",
      room: "205",
      roomType: "Standard Room",
      checkIn: "2024-01-16",
      checkOut: "2024-01-18",
      nights: 2,
      totalPrice: 240,
      status: "pending",
      notes: "Special occasion - Anniversary",
    },
    {
      id: "BK003",
      guest: "Mike Johnson",
      email: "mike@example.com",
      phone: "+1 (555) 345-6789",
      room: "412",
      roomType: "Presidential Suite",
      checkIn: "2024-01-17",
      checkOut: "2024-01-22",
      nights: 5,
      totalPrice: 2250,
      status: "confirmed",
      notes: "VIP guest - Business visit",
    },
    {
      id: "BK004",
      guest: "Sarah Williams",
      email: "sarah@example.com",
      phone: "+1 (555) 456-7890",
      room: "102",
      roomType: "Standard Room",
      checkIn: "2024-01-10",
      checkOut: "2024-01-14",
      nights: 4,
      totalPrice: 480,
      status: "completed",
      notes: "Enjoyed stay",
    },
    {
      id: "BK005",
      guest: "Robert Brown",
      email: "robert@example.com",
      phone: "+1 (555) 567-8901",
      room: "401",
      roomType: "Presidential Suite",
      checkIn: "2024-01-20",
      checkOut: "2024-01-25",
      nights: 5,
      totalPrice: 2250,
      status: "pending",
      notes: "Confirmed via phone",
    },
    {
      id: "BK006",
      guest: "Emily Davis",
      email: "emily@example.com",
      phone: "+1 (555) 678-9012",
      room: "205",
      roomType: "Deluxe Suite",
      checkIn: "2024-01-08",
      checkOut: "2024-01-10",
      nights: 2,
      totalPrice: 500,
      status: "cancelled",
      notes: "Cancelled due to personal reasons",
    },
  ]);

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.guest.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.room.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterStatus === "all" || booking.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-700 border-green-300";
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "completed":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <Layout>
      <div className="p-6 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Bookings Management
          </h1>
          <p className="text-muted-foreground">
            View and manage all guest reservations
          </p>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by guest name, booking ID, or room..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-card"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200">
            <Plus className="w-5 h-5" />
            New Booking
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {["all", "confirmed", "pending", "completed", "cancelled"].map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-colors duration-200",
                  filterStatus === status
                    ? "bg-primary-600 text-white"
                    : "bg-card border border-border text-foreground hover:bg-muted"
                )}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
                {status !== "all" && ` (${bookings.filter((b) => b.status === status).length})`}
              </button>
            )
          )}
        </div>

        {/* Bookings Table - Desktop */}
        <div className="hidden md:block bg-card border border-border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Booking ID
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Guest
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Room
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Check-in / Check-out
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Total
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Status
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-t border-border hover:bg-muted/30 transition-colors duration-200"
                >
                  <td className="px-6 py-4">
                    <p className="font-semibold text-foreground">
                      {booking.id}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-foreground">
                        {booking.guest}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {booking.email}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-foreground">
                        {booking.room}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {booking.roomType}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-foreground">
                      {booking.checkIn} to {booking.checkOut}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {booking.nights} nights
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-primary-600">
                      ${booking.totalPrice}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-block px-3 py-1 rounded-full text-xs font-semibold border",
                      getStatusColor(booking.status)
                    )}>
                      {booking.status.charAt(0).toUpperCase() +
                        booking.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
                        <Eye className="w-4 h-4 text-foreground" />
                      </button>
                      <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
                        <Edit2 className="w-4 h-4 text-foreground" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg transition-colors duration-200">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bookings Cards - Mobile */}
        <div className="md:hidden space-y-4">
          {filteredBookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-card border border-border rounded-lg p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-foreground">
                    {booking.guest}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Booking ID: {booking.id}
                  </p>
                </div>
                <span className={cn(
                  "px-2 py-1 rounded-full text-xs font-semibold border",
                  getStatusColor(booking.status)
                )}>
                  {booking.status.charAt(0).toUpperCase() +
                    booking.status.slice(1)}
                </span>
              </div>

              <div className="space-y-2 mb-3 pb-3 border-t border-border">
                <div className="flex items-center gap-2 text-sm mt-2">
                  <DoorOpen className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground">Room {booking.room}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground">
                    {booking.checkIn} to {booking.checkOut}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <p className="font-semibold text-primary-600">
                  ${booking.totalPrice}
                </p>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
                    <Edit2 className="w-4 h-4 text-foreground" />
                  </button>
                  <button className="p-2 hover:bg-red-50 rounded-lg transition-colors duration-200">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBookings.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No bookings found matching your criteria
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
