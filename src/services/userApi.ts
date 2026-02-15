import type { User, UserId, UserValues } from '../types/user';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001';
const USERS_ENDPOINT = `${API_BASE_URL}/users`;

const parseJson = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    let message = 'An unexpected server error occurred.';

    try {
      const errorPayload = (await response.json()) as { message?: string };
      if (errorPayload.message) {
        message = errorPayload.message;
      }
    } catch {
      // Ignore parse failures and use default message.
    }

    throw new Error(message);
  }

  return (await response.json()) as T;
};

export const userApi = {
  async getUsers(): Promise<User[]> {
    const response = await fetch(USERS_ENDPOINT);
    return parseJson<User[]>(response);
  },

  async createUser(payload: UserValues): Promise<User> {
    const response = await fetch(USERS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    return parseJson<User>(response);
  },

  async updateUser(id: UserId, payload: UserValues): Promise<User> {
    const response = await fetch(`${USERS_ENDPOINT}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    return parseJson<User>(response);
  },

  async deleteUser(id: UserId): Promise<void> {
    const response = await fetch(`${USERS_ENDPOINT}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete user. Please try again.');
    }
  },
};
