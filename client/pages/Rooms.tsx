import Layout from "@/components/Layout";
import { useState } from "react";
import {
  Search,
  Plus,
  Filter,
  Star,
  MapPin,
  Users,
  Edit2,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Room {
  id: string;
  number: string;
  type: string;
  floor: number;
  capacity: number;
  price: number;
  status: "available" | "occupied" | "maintenance";
  amenities: string[];
  rating: number;
  reviews: number;
  image: string;
}

export default function Rooms() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [rooms, setRooms] = useState<Room[]>([
    {
      id: "1",
      number: "101",
      type: "Standard Room",
      floor: 1,
      capacity: 2,
      price: 120,
      status: "available",
      amenities: ["WiFi", "AC", "TV", "Bathroom"],
      rating: 4.5,
      reviews: 28,
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    },
    {
      id: "2",
      number: "102",
      type: "Standard Room",
      floor: 1,
      capacity: 2,
      price: 120,
      status: "occupied",
      amenities: ["WiFi", "AC", "TV", "Bathroom"],
      rating: 4.3,
      reviews: 24,
      image: "https://images.unsplash.com/photo-1618905949841-90dcf2d721c5?w=500&h=400&fit=crop",
    },
    {
      id: "3",
      number: "205",
      type: "Deluxe Suite",
      floor: 2,
      capacity: 4,
      price: 250,
      status: "occupied",
      amenities: ["WiFi", "AC", "TV", "Bathroom", "Minibar", "Balcony"],
      rating: 4.8,
      reviews: 45,
      image: "https://images.unsplash.com/photo-1591825481567-e8f7e4efad2d?w=500&h=400&fit=crop",
    },
    {
      id: "4",
      number: "301",
      type: "Deluxe Suite",
      floor: 3,
      capacity: 4,
      price: 250,
      status: "available",
      amenities: ["WiFi", "AC", "TV", "Bathroom", "Minibar", "Balcony"],
      rating: 4.7,
      reviews: 38,
      image: "https://images.unsplash.com/photo-1578500494198-246f612d782b?w=500&h=400&fit=crop",
    },
    {
      id: "5",
      number: "401",
      type: "Presidential Suite",
      floor: 4,
      capacity: 6,
      price: 450,
      status: "available",
      amenities: [
        "WiFi",
        "AC",
        "TV",
        "Bathroom",
        "Kitchen",
        "Lounge",
        "Balcony",
      ],
      rating: 4.9,
      reviews: 52,
      image: "https://images.unsplash.com/photo-1512453453508-cc5a7ad0aa00?w=500&h=400&fit=crop",
    },
    {
      id: "6",
      number: "412",
      type: "Presidential Suite",
      floor: 4,
      capacity: 6,
      price: 450,
      status: "maintenance",
      amenities: [
        "WiFi",
        "AC",
        "TV",
        "Bathroom",
        "Kitchen",
        "Lounge",
        "Balcony",
      ],
      rating: 4.9,
      reviews: 45,
      image: "https://images.unsplash.com/photo-1548371528-67922f18b725?w=500&h=400&fit=crop",
    },
  ]);

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch =
      room.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterStatus === "all" || room.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-700 border-green-300";
      case "occupied":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "maintenance":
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
            Room Management
          </h1>
          <p className="text-muted-foreground">
            Manage all hotel rooms, view availability and amenities
          </p>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search rooms by number or type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-card"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200">
            <Plus className="w-5 h-5" />
            Add Room
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {["all", "available", "occupied", "maintenance"].map((status) => (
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
              {status !== "all" && ` (${rooms.filter((r) => r.status === status).length})`}
            </button>
          ))}
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {/* Room Image */}
              <div className="relative h-40 bg-muted overflow-hidden">
                <img
                  src={room.image}
                  alt={room.type}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Header with Status */}
              <div className="p-6 border-b border-border">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-3xl font-bold text-foreground">
                      {room.number}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Floor {room.floor}
                    </p>
                  </div>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-semibold border",
                    getStatusColor(room.status)
                  )}>
                    {room.status.charAt(0).toUpperCase() +
                      room.status.slice(1)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {room.type}
                </h3>
              </div>

              {/* Room Details */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-5 h-5" />
                    <span>{room.capacity} Guests</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-5 h-5" />
                    <span>Floor {room.floor}</span>
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">
                    Amenities
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {room.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="text-xs px-2 py-1 bg-muted rounded-full text-muted-foreground"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Rating and Price */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-accent-500 fill-accent-500" />
                      <span className="font-semibold text-foreground">
                        {room.rating}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      ({room.reviews} reviews)
                    </span>
                  </div>
                  <p className="text-lg font-bold text-primary-600">
                    ${room.price}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 py-4 bg-muted/30 flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted text-foreground transition-colors duration-200">
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-red-50 text-foreground transition-colors duration-200">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No rooms found matching your criteria
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
