import { RequestHandler } from "express";
import {
  AuthResponse,
  RegisterRequest,
  LoginRequest,
  User,
  CurrentUserResponse,
} from "@shared/api";

// Simple in-memory user store (replace with database in production)
const users: Map<string, { id: string; email: string; password: string; firstName: string; lastName: string; role: string; createdAt: string }> = new Map();

// Simple token store (replace with proper JWT in production)
const tokens: Map<string, { userId: string; expiresAt: number }> = new Map();

// Generate a simple ID
function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// Generate a simple token
function generateToken(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// Simple password hashing (in production, use bcryptjs)
function hashPassword(password: string): string {
  return Buffer.from(password).toString("base64");
}

function comparePassword(password: string, hash: string): boolean {
  return Buffer.from(password).toString("base64") === hash;
}

export const handleRegister: RequestHandler = (req, res) => {
  const { email, password, firstName, lastName, role } = req.body as RegisterRequest;

  // Validation
  if (!email || !password || !firstName || !lastName || !role) {
    res.status(400).json({
      success: false,
      message: "Missing required fields",
    } as AuthResponse);
    return;
  }

  // Check if user already exists
  const existingUser = Array.from(users.values()).find(u => u.email === email);
  if (existingUser) {
    res.status(400).json({
      success: false,
      message: "Email already registered",
    } as AuthResponse);
    return;
  }

  // Create new user
  const userId = generateId();
  const hashedPassword = hashPassword(password);
  const user = {
    id: userId,
    email,
    password: hashedPassword,
    firstName,
    lastName,
    role,
    createdAt: new Date().toISOString(),
  };

  users.set(userId, user);

  // Generate token
  const token = generateToken();
  tokens.set(token, {
    userId,
    expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  });

  const userResponse: User = {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role as any,
    createdAt: user.createdAt,
  };

  res.status(201).json({
    success: true,
    message: "Registration successful",
    user: userResponse,
    token,
  } as AuthResponse);
};

export const handleLogin: RequestHandler = (req, res) => {
  const { email, password } = req.body as LoginRequest;

  // Validation
  if (!email || !password) {
    res.status(400).json({
      success: false,
      message: "Email and password are required",
    } as AuthResponse);
    return;
  }

  // Find user
  const user = Array.from(users.values()).find(u => u.email === email);
  if (!user) {
    res.status(401).json({
      success: false,
      message: "Invalid email or password",
    } as AuthResponse);
    return;
  }

  // Check password
  if (!comparePassword(password, user.password)) {
    res.status(401).json({
      success: false,
      message: "Invalid email or password",
    } as AuthResponse);
    return;
  }

  // Generate token
  const token = generateToken();
  tokens.set(token, {
    userId: user.id,
    expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  });

  const userResponse: User = {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role as any,
    createdAt: user.createdAt,
  };

  res.json({
    success: true,
    message: "Login successful",
    user: userResponse,
    token,
  } as AuthResponse);
};

export const handleCurrentUser: RequestHandler = (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    res.json({
      user: null,
    } as CurrentUserResponse);
    return;
  }

  const tokenData = tokens.get(token);
  if (!tokenData || tokenData.expiresAt < Date.now()) {
    tokens.delete(token);
    res.json({
      user: null,
    } as CurrentUserResponse);
    return;
  }

  const user = users.get(tokenData.userId);
  if (!user) {
    res.json({
      user: null,
    } as CurrentUserResponse);
    return;
  }

  const userResponse: User = {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role as any,
    createdAt: user.createdAt,
  };

  res.json({
    user: userResponse,
  } as CurrentUserResponse);
};

export const handleLogout: RequestHandler = (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (token) {
    tokens.delete(token);
  }

  res.json({
    success: true,
    message: "Logout successful",
  });
};
