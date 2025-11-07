/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * User types for role-based access control
 */
export type UserRole = "admin" | "manager" | "staff" | "guest";

/**
 * User object
 */
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  createdAt: string;
}

/**
 * Request body for registration
 */
export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

/**
 * Request body for login
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Response for login/register
 */
export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

/**
 * Current user response
 */
export interface CurrentUserResponse {
  user: User | null;
}
