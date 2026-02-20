/**
 * Shared TypeScript interfaces for the Employee Hub API.
 * These types ensure consistency across routes, services, and clients.
 */

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  role: string;
  startDate: string;
  isActive: boolean;
}

export interface CreateEmployeeInput {
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  role: string;
  startDate: string;
}

export interface UpdateEmployeeInput {
  firstName?: string;
  lastName?: string;
  email?: string;
  department?: string;
  role?: string;
  isActive?: boolean;
}

export interface ApiError {
  status: number;
  message: string;
  details?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
}

export interface WebhookConfig {
  url: string;
  event: 'employee.created' | 'employee.updated' | 'employee.deleted';
}
