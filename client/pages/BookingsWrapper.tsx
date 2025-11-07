import { useAuth } from "@/hooks/useAuth";
import GuestBooking from "./GuestBooking";
import Bookings from "./Bookings";

export default function BookingsWrapper() {
  const { user } = useAuth();

  if (user?.role === "guest") {
    return <GuestBooking />;
  }

  return <Bookings />;
}
