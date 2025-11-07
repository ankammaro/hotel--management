import Layout from "@/components/Layout";
import { useState } from "react";
import { Search, Plus, Mail, Phone, MapPin, Trash2, Edit2, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  bookings: number;
  totalSpent: number;
  joinDate: string;
  status: "active" | "inactive";
}

export default function Guests() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [guests, setGuests] = useState<Guest[]>([
    {
      id: "G001",
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "+1 (555) 123-4567",
      country: "USA",
      bookings: 5,
      totalSpent: 3500,
      joinDate: "2024-01-01",
      status: "active",
    },
    {
      id: "G002",
      firstName: "Jane",
      lastName: "Smith",
      email: "jane@example.com",
      phone: "+1 (555) 234-5678",
      country: "Canada",
      bookings: 3,
      totalSpent: 1800,
      joinDate: "2024-01-15",
      status: "active",
    },
    {
      id: "G003",
      firstName: "Mike",
      lastName: "Johnson",
      email: "mike@example.com",
      phone: "+1 (555) 345-6789",
      country: "USA",
      bookings: 8,
      totalSpent: 5200,
      joinDate: "2023-12-10",
      status: "active",
    },
    {
      id: "G004",
      firstName: "Sarah",
      lastName: "Williams",
      email: "sarah@example.com",
      phone: "+1 (555) 456-7890",
      country: "UK",
      bookings: 2,
      totalSpent: 900,
      joinDate: "2024-02-01",
      status: "inactive",
    },
  ]);

  const filteredGuests = guests.filter((guest) => {
    const matchesSearch =
      guest.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guest.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guest.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === "all" || guest.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const activeGuests = guests.filter((g) => g.status === "active").length;
  const totalBookings = guests.reduce((sum, g) => sum + g.bookings, 0);
  const totalRevenue = guests.reduce((sum, g) => sum + g.totalSpent, 0);

  const handleDeleteGuest = (id: string) => {
    if (window.confirm("Are you sure you want to delete this guest?")) {
      setGuests(guests.filter((g) => g.id !== id));
    }
  };

  return (
    <Layout>
      <div className="p-6 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Guest Management
          </h1>
          <p className="text-muted-foreground">
            View and manage all your hotel guests
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm font-medium mb-1">
              Total Guests
            </p>
            <p className="text-3xl font-bold text-foreground">{guests.length}</p>
            <p className="text-xs text-primary-600 mt-2">
              {activeGuests} active
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm font-medium mb-1">
              Total Bookings
            </p>
            <p className="text-3xl font-bold text-foreground">{totalBookings}</p>
            <p className="text-xs text-primary-600 mt-2">
              Average: {(totalBookings / guests.length).toFixed(1)} per guest
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm font-medium mb-1">
              Total Revenue
            </p>
            <p className="text-3xl font-bold text-foreground">${totalRevenue}</p>
            <p className="text-xs text-primary-600 mt-2">
              Average: ${(totalRevenue / guests.length).toFixed(0)} per guest
            </p>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-card"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200">
            <Plus className="w-5 h-5" />
            Add Guest
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {["all", "active", "inactive"].map((status) => (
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
              {status !== "all" && ` (${guests.filter((g) => g.status === status).length})`}
            </button>
          ))}
        </div>

        {/* Guests Table - Desktop */}
        <div className="hidden md:block bg-card border border-border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Guest Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Phone
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Country
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Bookings
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Total Spent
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
              {filteredGuests.map((guest) => (
                <tr
                  key={guest.id}
                  className="border-t border-border hover:bg-muted/30 transition-colors duration-200"
                >
                  <td className="px-6 py-4">
                    <p className="font-semibold text-foreground">
                      {guest.firstName} {guest.lastName}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="w-4 h-4" />
                      <span className="text-sm">{guest.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      <span className="text-sm">{guest.phone}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{guest.country}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-foreground">{guest.bookings}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-primary-600">
                      ${guest.totalSpent}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "inline-block px-3 py-1 rounded-full text-xs font-semibold",
                        guest.status === "active"
                          ? "bg-green-100 text-green-700 border border-green-300"
                          : "bg-gray-100 text-gray-700 border border-gray-300"
                      )}
                    >
                      {guest.status.charAt(0).toUpperCase() +
                        guest.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
                        <Edit2 className="w-4 h-4 text-foreground" />
                      </button>
                      <button
                        onClick={() => handleDeleteGuest(guest.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors duration-200"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Guests Cards - Mobile */}
        <div className="md:hidden space-y-4">
          {filteredGuests.map((guest) => (
            <div
              key={guest.id}
              className="bg-card border border-border rounded-lg p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-foreground">
                    {guest.firstName} {guest.lastName}
                  </p>
                  <span
                    className={cn(
                      "inline-block mt-1 px-2 py-1 rounded-full text-xs font-semibold",
                      guest.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    )}
                  >
                    {guest.status.charAt(0).toUpperCase() +
                      guest.status.slice(1)}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
                    <Edit2 className="w-4 h-4 text-foreground" />
                  </button>
                  <button
                    onClick={() => handleDeleteGuest(guest.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors duration-200"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span>{guest.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>{guest.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{guest.country}</span>
                </div>
              </div>

              <div className="flex justify-between pt-3 border-t border-border mt-3">
                <div>
                  <p className="text-xs text-muted-foreground">Bookings</p>
                  <p className="font-semibold text-foreground">
                    {guest.bookings}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Spent</p>
                  <p className="font-semibold text-primary-600">
                    ${guest.totalSpent}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredGuests.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No guests found matching your criteria
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
