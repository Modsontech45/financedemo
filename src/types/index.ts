export interface User {
  id: string;
  username: string;
  email: string;
  companyName: string;
  country: string;
  phone: string;
  role: 'admin' | 'viewer';
  isVerified: boolean;
  createdAt: string;
}

export interface Transaction {
  id: string;
  date: string;
  name: string;
  amount: number;
  type: 'income' | 'expense';
  comment: string;
  createdAt: string;
}

export interface Report {
  id: string;
  title: string;
  type: 'pdf' | 'text';
  content?: string;
  fileUrl?: string;
  uploadDate: string;
  keywords: string[];
}

export interface Subscription {
  id: string;
  plan: 'free' | 'pro' | 'enterprise';
  expirationDate: string;
  isActive: boolean;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (data: SignupData) => Promise<void>;
  isLoading: boolean;
}

export interface SignupData {
  username: string;
  companyName: string;
  country: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface TransactionFormData {
  date: string;
  name: string;
  amount: number;
  type: 'income' | 'expense';
  comment: string;
}