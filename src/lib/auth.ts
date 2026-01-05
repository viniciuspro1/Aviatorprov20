// This is a mock authentication system.
// In a real application, this would be replaced with a proper authentication service.

export interface User {
  name: string;
  email: string;
  password?: string;
  isAdmin?: boolean;
}

export interface Credentials {
  email: string;
  password?: string;
}

export const ADMIN_EMAIL = "admin@aviator.com";

const USERS_STORAGE_KEY = "aviator-users";

const getStoredUsers = (): User[] => {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const storedUsers = localStorage.getItem(USERS_STORAGE_KEY);
    if (storedUsers) {
      return JSON.parse(storedUsers);
    }
  } catch (error) {
    console.error("Failed to parse users from localStorage", error);
  }
  return [];
};

const setStoredUsers = (users: User[]) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
};

// Initialize with a default admin user if no users exist
if (typeof window !== "undefined" && !localStorage.getItem(USERS_STORAGE_KEY)) {
  const defaultUsers: User[] = [
    { name: "Admin", email: ADMIN_EMAIL, password: "password", isAdmin: true },
  ];
  setStoredUsers(defaultUsers);
}

export const getUsers = (): User[] => {
  return getStoredUsers();
};

export const addUser = (user: User): boolean => {
  const users = getStoredUsers();
  const existingUser = users.find((u) => u.email === user.email);
  if (existingUser) {
    return false; // User already exists
  }
  const newUser = { ...user, isAdmin: user.email === ADMIN_EMAIL };
  const updatedUsers = [...users, newUser];
  setStoredUsers(updatedUsers);
  return true;
};

export const validateUser = async (credentials: Credentials): Promise<User | null> => {
  const users = getStoredUsers();
  const user = users.find(
    (u) => u.email === credentials.email && u.password === credentials.password
  );

  if (user) {
    // Return user object without password
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  return null;
};
