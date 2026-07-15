import { createContext, useState, useCallback, useContext } from 'react';
import { users } from '../constants/users';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState([]);

  const login = useCallback((email, password) => {
    const found = users.find((u) => u.email === email) || registeredUsers.find((u) => u.email === email);
    if (!found) return { success: false, message: 'No account found with this email' };

    const loggedInUser = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: email.includes('admin') ? 'admin' : found.role || 'user',
      avatar: found.avatar || null,
      phone: found.phone || '',
      joinDate: found.joinDate || '',
    };

    setUser(loggedInUser);
    setIsAuthenticated(true);
    return { success: true, role: loggedInUser.role };
  }, [registeredUsers]);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  const register = useCallback((userData) => {
    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      role: userData.role || 'user',
      avatar: userData.avatar || null,
      phone: '',
      joinDate: new Date().toISOString().split('T')[0],
    };
    setRegisteredUsers((prev) => [...prev, newUser]);
    return { success: true };
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
