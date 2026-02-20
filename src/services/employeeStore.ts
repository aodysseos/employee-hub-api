import type { Employee, CreateEmployeeInput, UpdateEmployeeInput } from '../types';
import { seedEmployees } from '../data/seed';

/**
 * In-memory store for employees. Pre-loaded with seed data.
 * All CRUD methods are for you to implement — see the phase tasks.
 */
export class EmployeeStore {
  private employees: Employee[] = [...seedEmployees];

  /** Return all employees. Used by GET /api/employees. */
  getAll(): Employee[] {
    // TODO [Phase 1, Task 3]: Return the in-memory employees array.
    return [];
  }

  /** Find one employee by id. Return undefined if not found. */
  getById(id: string): Employee | undefined {
    return this.employees.find((employee) => employee.id === id);
  }

  /**
   * Create a new employee. Generate a unique id (e.g. crypto.randomUUID()),
   * set isActive to true, then add to the array and return the new employee.
   */
  createEmployee(input: CreateEmployeeInput): Employee {
    // TODO [Phase 2, Task 1]: Generate id, set isActive: true, push to array, return.
    throw new Error('Not implemented');
  }

  /**
   * Update an existing employee by id. Merge the updates into the existing object.
   * Return the updated employee, or null if not found.
   */
  updateEmployee(id: string, updates: UpdateEmployeeInput): Employee | null {
    // TODO [Phase 2, Task 3]: Find by id, merge updates, return updated employee or null.
    return null;
  }

  /**
   * Remove an employee by id. Return true if removed, false if not found.
   */
  deleteEmployee(id: string): boolean {
    // TODO [Phase 2, Task 5]: Remove from array, return true/false.
    return false;
  }
}

// Single shared instance for the app
export const employeeStore = new EmployeeStore();
