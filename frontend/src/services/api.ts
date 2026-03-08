/**
 * API service for communicating with the backend
 */

import { Expense, ExpenseFormData } from "../types";

const API_BASE_URL = "http://localhost:3000/api";

/**
 * Fetch all expenses
 */
export async function fetchExpenses(): Promise<Expense[]> {
  const response = await fetch(`${API_BASE_URL}/expenses`);
  if (!response.ok) {
    throw new Error("Failed to fetch expenses");
  }
  return response.json();
}

/**
 * Fetch expenses for a specific year and month
 */
export async function getExpenses(
  year: number,
  month: number,
): Promise<Expense[]> {
  const response = await fetch(
    `${API_BASE_URL}/expenses?year=${year}&month=${month}`,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch expenses");
  }
  return response.json();
}

/**
 * Fetch all categories
 */
export async function fetchCategories(): Promise<
  Array<{ id: number; name: string }>
> {
  const response = await fetch(`${API_BASE_URL}/categories`);
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  return response.json();
}

/**
 * Create a new category
 */
export async function createCategory(name: string): Promise<{ id: number; name: string }> {
  const response = await fetch(`${API_BASE_URL}/categories`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ category: { name } }),
  });

  if (!response.ok) {
    let errorMessage = "Failed to create category";
    try {
      const body = await response.json();
      if (Array.isArray(body?.errors) && body.errors.length > 0) {
        errorMessage = body.errors.join(", ");
      }
    } catch {
      // keep default message
    }
    throw new Error(errorMessage);
  }

  return response.json();
}

/**
 * Create a new expense
 */
export async function createExpense(data: ExpenseFormData): Promise<Expense> {
  const expenseData = {
    description: data.description,
    amount: data.amount,
    category: data.category,
    date: data.date,
  };

  const response = await fetch(`${API_BASE_URL}/expenses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ expense: expenseData }),
  });

  if (!response.ok) {
    let errorMessage = "Failed to create expense";
    try {
      const body = await response.json();
      if (Array.isArray(body?.errors) && body.errors.length > 0) {
        errorMessage = body.errors.join(", ");
      }
    } catch {
      // keep default message
    }
    throw new Error(errorMessage);
  }

  return response.json();
}

/**
 * Update an existing expense
 */
export async function updateExpense(
  id: number,
  data: Partial<ExpenseFormData>,
): Promise<Expense> {
  const payload: Record<string, unknown> = { ...data };

  const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ expense: payload }),
  });

  if (!response.ok) {
    let errorMessage = "Failed to update expense";
    try {
      const body = await response.json();
      if (Array.isArray(body?.errors) && body.errors.length > 0) {
        errorMessage = body.errors.join(", ");
      }
    } catch {
      // keep default message
    }
    throw new Error(errorMessage);
  }

  return response.json();
}

/**
 * Delete an expense
 */
export async function deleteExpense(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
    method: "DELETE",
  });

  // Treat missing rows as already deleted to keep UI consistent.
  if (response.status === 404) {
    return;
  }

  if (!response.ok) {
    throw new Error("Failed to delete expense");
  }
}
