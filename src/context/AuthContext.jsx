import { createContext, useState, useEffect } from 'react';
import { initialUsers } from '../data/mockData';

// Create the Authentication Context
export const AuthContext = createContext();

const USERS_STORAGE_KEY = 'campusconnect_users';
const CURRENT_USER_STORAGE_KEY = 'campusconnect_current_user';

export function AuthProvider({ children }) {
  // Load registered users from localStorage, or fall back to sample mock users
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);
    return savedUsers ? JSON.parse(savedUsers) : initialUsers;
  });

  // Load the currently logged-in student from localStorage
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Keep localStorage synced whenever users list changes
  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  // Keep localStorage synced whenever currentUser changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
    }
  }, [currentUser]);

  // Log in an existing student using mock data / localStorage
  // Future integration: replace with fetch('/api/auth/login', { method: 'POST', ... })
  const login = (email, password) => {
    const matchedUser = users.find(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase() &&
        user.password === password
    );

    if (!matchedUser) {
      return {
        success: false,
        message: 'Invalid email or password. Please check your credentials.',
      };
    }

    // Store user profile without exposing password in active session state
    const safeUser = {
      id: matchedUser.id,
      name: matchedUser.name,
      usn: matchedUser.usn,
      email: matchedUser.email,
      department: matchedUser.department,
      semester: matchedUser.semester,
    };

    setCurrentUser(safeUser);
    return { success: true, message: 'Login successful!' };
  };

  // Register a new student in localStorage
  // Future integration: replace with fetch('/api/auth/register', { method: 'POST', ... })
  const register = (formData) => {
    const emailExists = users.some(
      (user) => user.email.toLowerCase() === formData.email.trim().toLowerCase()
    );

    if (emailExists) {
      return {
        success: false,
        message: 'An account with this email already exists.',
      };
    }

    const newUser = {
      id: Date.now(),
      name: formData.name.trim(),
      usn: formData.usn.trim().toUpperCase(),
      email: formData.email.trim(),
      password: formData.password,
      department: formData.department.trim(),
      semester: formData.semester.trim(),
    };

    setUsers((prevUsers) => [...prevUsers, newUser]);

    const safeUser = {
      id: newUser.id,
      name: newUser.name,
      usn: newUser.usn,
      email: newUser.email,
      department: newUser.department,
      semester: newUser.semester,
    };

    setCurrentUser(safeUser);
    return { success: true, message: 'Registration successful!' };
  };

  // Log out the current student
  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
