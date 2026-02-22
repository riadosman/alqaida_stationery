// الدور أو الصلاحية داخل النظام
export type UserRole =
  | "admin"
  | "employee"
  | "manager"
  | "student"
  | "customer";

// حالة الحساب
export type UserStatus = "active" | "inactive" | "suspended" | "pending";

// معلومات المستخدم الأساسية
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  passwordHash: string; // لا يتم تخزين كلمة المرور كنص صريح
  role: UserRole;
  status: UserStatus;
  createdAt: Date;
  updatedAt?: Date;
  lastLogin?: Date;
}

// معلومات الملف الشخصي (اختياري)
export interface UserProfile {
  userId: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
  avatarUrl?: string;
  birthDate?: Date;
}

// بيانات تسجيل الدخول (التي يرسلها المستخدم)
export interface LoginRequest {
  email: string;
  password: string;
}

// استجابة تسجيل الدخول من السيرفر
export interface LoginResponse {
  success: boolean;
  token?: string; // JWT أو أي نوع توكن
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: UserRole;
  };
  error?: string;
}

// طلب إنشاء حساب جديد
export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
}

// استجابة التسجيل
export interface RegisterResponse {
  success: boolean;
  userId?: string;
  error?: string;
}
