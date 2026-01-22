import { createContext, useContext, useState, useEffect } from 'react';
import { loginUser } from '../api'; // Ensure this path is correct!

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      // 1. Call the ACTUAL login API
      const data = await loginUser(credentials); 

      // 2. Save the TOKEN string specifically for the api utility
      if (data.token) {
        localStorage.setItem('token', data.token); 
      }
      
      // 3. Save the user profile (stripping sensitive data)
      const userProfile = { 
        name: data.name, 
        email: data.email, 
        role: data.role 
      };
      localStorage.setItem('user', JSON.stringify(userProfile));
      
      setUser(userProfile);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  }; // Fixed the brace here

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      loading,
      isAdmin: user?.email === ADMIN_EMAIL 
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);