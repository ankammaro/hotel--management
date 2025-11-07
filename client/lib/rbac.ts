import { UserRole } from "@shared/api";

/**
 * Check if user has required role
 */
export function hasRole(userRole: UserRole, requiredRoles: UserRole[]): boolean {
  return requiredRoles.includes(userRole);
}

/**
 * Check if user can perform action
 */
export const permissions = {
  // Dashboard
  canViewDashboard: (role: UserRole) => ["admin", "manager", "staff"].includes(role),

  // Rooms
  canViewRooms: (role: UserRole) => ["admin", "manager", "staff"].includes(role),
  canAddRooms: (role: UserRole) => ["admin", "staff"].includes(role),
  canEditRooms: (role: UserRole) => ["admin", "staff"].includes(role),
  canDeleteRooms: (role: UserRole) => ["admin"].includes(role),

  // Bookings
  canViewAllBookings: (role: UserRole) => ["admin", "manager"].includes(role),
  canViewOwnBookings: (role: UserRole) => ["guest"].includes(role),
  canCreateBooking: (role: UserRole) => ["guest", "admin", "manager"].includes(role),
  canEditBooking: (role: UserRole) => ["admin", "manager"].includes(role),
  canDeleteBooking: (role: UserRole) => ["admin"].includes(role),

  // Payments
  canMakePayment: (role: UserRole) => ["guest"].includes(role),
  canViewPayments: (role: UserRole) => ["admin", "manager"].includes(role),

  // Ratings
  canGiveRating: (role: UserRole) => ["guest"].includes(role),

  // Room Allocation
  canAllocateRooms: (role: UserRole) => ["admin", "staff"].includes(role),

  // Guests
  canManageGuests: (role: UserRole) => ["admin"].includes(role),
  canViewGuests: (role: UserRole) => ["admin"].includes(role),

  // Settings
  canAccessSettings: (role: UserRole) => ["admin", "manager", "staff", "guest"].includes(role),
};
