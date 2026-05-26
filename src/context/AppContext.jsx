import { createContext, useContext, useState } from 'react';
import { initialUsers, initialDonations } from '../data/store';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers]             = useState(initialUsers);
  const [donations, setDonations]     = useState(initialDonations);
  const [toast, setToast]             = useState({ visible: false, message: '' });

  const showToast = (message, duration = 3000) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), duration);
  };

  const login = (username, password) => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) { setCurrentUser(user); return true; }
    return false;
  };

  const signup = (data) => {
    const exists = users.find(u => u.username === data.email.split('@')[0]);
    if (exists) return false;
    const newUser = {
      id: users.length + 1,
      username: data.email.split('@')[0],
      password: data.password,
      name: data.name,
      role: 'restaurant',
      email: data.email,
      phone: data.phone,
    };
    setUsers(prev => [...prev, newUser]);
    return newUser;
  };

  const logout = () => setCurrentUser(null);

  const addDonation = (data) => {
    const newDonation = {
      id: donations.length + 1,
      restaurantId: currentUser.id,
      restaurantName: currentUser.name,
      status: 'pending',
      assignedTo: null,
      createdAt: new Date().toISOString(),
      ...data,
    };
    setDonations(prev => [...prev, newDonation]);
    return newDonation;
  };

  const updateDonationStatus = (id, status, assignedTo = null) => {
    setDonations(prev =>
      prev.map(d => d.id === id ? { ...d, status, ...(assignedTo !== null ? { assignedTo } : {}) } : d)
    );
  };

  const employees = users.filter(u => u.role === 'employee');
  const restaurants = users.filter(u => u.role === 'restaurant');

  return (
    <AppContext.Provider value={{
      currentUser, users, donations, employees, restaurants,
      login, signup, logout, addDonation, updateDonationStatus, showToast, toast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
