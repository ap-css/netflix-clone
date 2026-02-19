import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const checkUser = () => {
      const storedUser = localStorage.getItem('netflix_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    checkUser();

    // Listen for storage changes (useful when localStorage is updated from another tab/window)
    const handleStorageChange = (e) => {
      if (e.key === 'netflix_user') {
        checkUser();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const signup = (email, username, password) => {
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('netflix_users') || '[]');
    const existingUser = users.find(u => u.email === email || u.username === username);
    
    if (existingUser) {
      throw new Error('User with this email or username already exists');
    }

    // Create new user
    const newUser = {
      email,
      username,
      password, // In production, this should be hashed
      id: Date.now().toString()
    };

    users.push(newUser);
    localStorage.setItem('netflix_users', JSON.stringify(users));
    
    // Auto login after signup
    const userData = { email, username, id: newUser.id };
    localStorage.setItem('netflix_user', JSON.stringify(userData));
    
    // Update state
    setUser(userData);
    
    return userData;
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('netflix_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const userData = { email: user.email, username: user.username, id: user.id };
    localStorage.setItem('netflix_user', JSON.stringify(userData));
    setUser(userData);
    
    return userData;
  };

  const logout = () => {
    localStorage.removeItem('netflix_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
