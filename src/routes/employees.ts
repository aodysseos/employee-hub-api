import { Router, Request, Response } from 'express';
import { employeeStore } from '../services/employeeStore';
import type { CreateEmployeeInput } from '../types';

export const employeesRouter = Router();

/**
 * GET /api/employees — Return all employees as JSON.
 * Later (Phase 3): add query params for filtering and pagination.
 */
employeesRouter.get('/', (_req: Request, res: Response): void => {
  // TODO [Phase 1, Task 4]: Use employeeStore.getAll() and res.json() to return the list.
});

/**
 * GET /api/employees/:id — Return one employee by id.
 * Use req.params.id to get the id from the URL. Return 404 if not found.
 */
employeesRouter.get('/:id', (req: Request, res: Response): void => {
  // TODO [Phase 1, Task 6]: Get id from req.params.id, use employeeStore.getById(id).
  // If not found, res.status(404).json({ message: '...' }). Otherwise res.json(employee).
});

/**
 * POST /api/employees — Create a new employee.
 * Read the body from req.body (type it as CreateEmployeeInput), call createEmployee(), return 201 with the new employee.
 */
employeesRouter.post('/', (req: Request, res: Response): void => {
  // TODO [Phase 2, Task 2]: req.body, createEmployee(), res.status(201).json(employee).
});

/**
 * PUT /api/employees/:id — Full update (replace) an employee.
 * Return 404 if not found, 200 with updated employee on success.
 */
employeesRouter.put('/:id', (req: Request, res: Response): void => {
  // TODO [Phase 2, Task 4]: Get id from params, updates from body, updateEmployee(), 404 or 200.
});

/**
 * DELETE /api/employees/:id — Remove an employee.
 * Return 204 No Content on success, 404 if not found.
 */
employeesRouter.delete('/:id', (req: Request, res: Response): void => {
  // TODO [Phase 2, Task 5]: deleteEmployee(), 204 on success (no body), 404 if not found.
});
