import Layout from "@/components/Layout";
import { useState } from "react";
import { Search, Plus, DoorOpen, Calendar, Star } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface Room {
  id: string;
  number: string;
  type: string;
  price: number;
  status: "available" | "occupied";
  amenities: string[];
  rating: number;
  reviews: number;
  image: string;
}

interface Booking {
  id: string;
  room: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  totalPrice: number;
  status: "pending" | "confirmed" | "completed";
  rating?: number;
}

export default function GuestBooking() {
  const { user } = useAuth();
  const [bookingStep, setBookingStep] = useState<"browse" | "book" | "payment">(
    "browse"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [rating, setRating] = useState<{ [key: string]: number }>({});

  const [availableRooms] = useState<Room[]>([
    {
      id: "1",
      number: "101",
      type: "Standard Room",
      price: 120,
      status: "available",
      amenities: ["WiFi", "AC", "TV", "Bathroom"],
      rating: 4.5,
      reviews: 28,
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    },
    {
      id: "3",
      number: "301",
      type: "Deluxe Suite",
      price: 250,
      status: "available",
      amenities: ["WiFi", "AC", "TV", "Bathroom", "Minibar", "Balcony"],
      rating: 4.8,
      reviews: 45,
      image: "https://images.unsplash.com/photo-1591825481567-e8f7e4efad2d?w=500&h=400&fit=crop",
    },
    {
      id: "5",
      number: "401",
      type: "Presidential Suite",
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
  ]);

  const [myBookings] = useState<Booking[]>([
    {
      id: "GB001",
      room: "205",
      roomType: "Standard Room",
      checkIn: "2024-01-15",
      checkOut: "2024-01-20",
      nights: 5,
      totalPrice: 600,
      status: "completed",
      rating: 4.5,
    },
  ]);

  const filteredRooms = availableRooms.filter(
    (room) =>
      room.number.includes(searchQuery) || room.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  };

  const handleSubmitBooking = () => {
    if (!checkIn || !checkOut || !selectedRoom) {
      alert("Please select dates");
      return;
    }
    setBookingStep("payment");
  };

  const handlePayment = () => {
    alert("Payment processed successfully! Booking confirmed.");
    setBookingStep("browse");
    setSelectedRoom(null);
    setCheckIn("");
    setCheckOut("");
  };

  const handleRating = (bookingId: string, ratingValue: number) => {
    setRating((prev) => ({
      ...prev,
      [bookingId]: ratingValue,
    }));
    alert(`Rating submitted: ${ratingValue} stars`);
  };

  return (
    <Layout>
      <div className="p-6 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {bookingStep === "browse"
              ? "Book Your Room"
              : bookingStep === "book"
              ? "Review Your Booking"
              : "Complete Payment"}
          </h1>
          <p className="text-muted-foreground">
            {bookingStep === "browse"
              ? "Browse and book available rooms"
              : bookingStep === "book"
              ? "Confirm your booking details"
              : "Complete your payment to confirm reservation"}
          </p>
        </div>

        {/* Browse Step */}
        {bookingStep === "browse" && (
          <div className="space-y-8">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search rooms by number or type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-card"
              />
            </div>

            {/* Available Rooms */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Available Rooms
              </h2>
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

                    {/* Room Details */}
                    <div className="p-6">
                      <div className="mb-4">
                        <p className="text-3xl font-bold text-foreground">
                          {room.number}
                        </p>
                        <h3 className="text-lg font-semibold text-foreground">
                          {room.type}
                        </h3>
                      </div>

                      {/* Amenities */}
                      <div className="mb-4">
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
                      <div className="flex items-center justify-between pt-4 border-t border-border mb-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-accent-500 fill-accent-500" />
                          <span className="text-xs font-semibold text-foreground">
                            {room.rating} ({room.reviews} reviews)
                          </span>
                        </div>
                        <p className="text-lg font-bold text-primary-600">
                          ${room.price}/night
                        </p>
                      </div>

                      {/* Book Button */}
                      <button
                        onClick={() => {
                          setSelectedRoom(room);
                          setBookingStep("book");
                        }}
                        className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 rounded-lg transition-colors duration-200"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* My Previous Bookings */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                My Bookings
              </h2>
              <div className="space-y-4">
                {myBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="bg-card border border-border rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-foreground">
                          Room {booking.room}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {booking.roomType}
                        </p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-300">
                        {booking.status.charAt(0).toUpperCase() +
                          booking.status.slice(1)}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-foreground mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>
                          {booking.checkIn} to {booking.checkOut}
                        </span>
                      </div>
                      <p>${booking.totalPrice}</p>
                    </div>

                    {booking.status === "completed" && !booking.rating && (
                      <div className="pt-3 border-t border-border">
                        <p className="text-sm font-semibold text-foreground mb-2">
                          Rate this room:
                        </p>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => handleRating(booking.id, star)}
                              className="text-accent-500 hover:text-accent-600 transition-colors"
                            >
                              <Star
                                className="w-5 h-5 fill-current"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    {booking.rating && (
                      <div className="pt-3 border-t border-border">
                        <p className="text-sm text-muted-foreground">
                          Your rating: ⭐ {booking.rating} stars
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Booking Step */}
        {bookingStep === "book" && selectedRoom && (
          <div className="max-w-2xl mx-auto bg-card border border-border rounded-lg p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Booking Details
            </h2>

            {/* Room Info */}
            <div className="mb-6 pb-6 border-b border-border">
              <p className="text-sm text-muted-foreground mb-2">Selected Room</p>
              <p className="text-xl font-bold text-foreground">
                {selectedRoom.type} (Room {selectedRoom.number})
              </p>
              <p className="text-primary-600 font-semibold">
                ${selectedRoom.price}/night
              </p>
            </div>

            {/* Date Selection */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Check-in Date
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Check-out Date
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-background"
                />
              </div>
            </div>

            {/* Cost Summary */}
            {checkIn && checkOut && (
              <div className="mb-6 pb-6 border-b border-border bg-muted/30 p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-foreground">
                    {calculateNights()} night(s) × ${selectedRoom.price}
                  </span>
                  <span className="font-semibold text-foreground">
                    ${calculateNights() * selectedRoom.price}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border">
                  <span className="font-bold text-foreground">Total</span>
                  <span className="text-xl font-bold text-primary-600">
                    ${calculateNights() * selectedRoom.price}
                  </span>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setBookingStep("browse");
                  setSelectedRoom(null);
                  setCheckIn("");
                  setCheckOut("");
                }}
                className="flex-1 px-6 py-3 bg-muted text-foreground rounded-lg hover:bg-muted/80 font-semibold transition-colors duration-200"
              >
                Back
              </button>
              <button
                onClick={handleSubmitBooking}
                disabled={!checkIn || !checkOut}
                className="flex-1 px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white rounded-lg font-semibold transition-colors duration-200"
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        )}

        {/* Payment Step */}
        {bookingStep === "payment" && selectedRoom && (
          <div className="max-w-2xl mx-auto bg-card border border-border rounded-lg p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Payment Details
            </h2>

            {/* Order Summary */}
            <div className="mb-6 pb-6 border-b border-border">
              <p className="text-sm text-muted-foreground mb-4">
                Order Summary
              </p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-foreground">Room Type:</span>
                  <span className="font-semibold text-foreground">
                    {selectedRoom.type}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground">Dates:</span>
                  <span className="font-semibold text-foreground">
                    {checkIn} to {checkOut} ({calculateNights()} nights)
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border">
                  <span className="font-bold text-foreground">Total Amount:</span>
                  <span className="text-xl font-bold text-primary-600">
                    ${calculateNights() * selectedRoom.price}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={`${user?.firstName} ${user?.lastName}`}
                  disabled
                  className="w-full px-4 py-2 border border-border rounded-lg bg-muted text-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={user?.email}
                  disabled
                  className="w-full px-4 py-2 border border-border rounded-lg bg-muted text-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-background"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-background"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    placeholder="123"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-background"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setBookingStep("book")}
                className="flex-1 px-6 py-3 bg-muted text-foreground rounded-lg hover:bg-muted/80 font-semibold transition-colors duration-200"
              >
                Back
              </button>
              <button
                onClick={handlePayment}
                className="flex-1 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors duration-200"
              >
                Pay ${calculateNights() * selectedRoom.price}
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
