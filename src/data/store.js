export const initialUsers = [
  { id: 1, username: 'admin',       password: 'admin123', name: 'Admin User',      role: 'admin',      email: 'admin@foodbridge.org',    phone: '+880 1711-111111' },
  { id: 2, username: 'restaurant1', password: 'rest123',  name: 'Biryani House',   role: 'restaurant', email: 'biryani@email.com',        phone: '+880 1812-222222' },
  { id: 3, username: 'restaurant2', password: 'rest123',  name: 'Pizza Palace',    role: 'restaurant', email: 'pizza@email.com',           phone: '+880 1913-333333' },
  { id: 4, username: 'employee1',   password: 'emp123',   name: 'Rahim Uddin',     role: 'employee',   email: 'rahim@foodbridge.org',     phone: '+880 1614-444444' },
  { id: 5, username: 'employee2',   password: 'emp123',   name: 'Sumaiya Khatun',  role: 'employee',   email: 'sumaiya@foodbridge.org',   phone: '+880 1515-555555' },
];

export const initialDonations = [
  { id: 1, restaurantId: 2, restaurantName: 'Biryani House', foodType: 'Cooked Meals', quantity: '50 portions', expiryTime: '2025-06-01T18:00', notes: 'Mixed biryani and curry', status: 'pending',   assignedTo: null, createdAt: '2025-05-30T10:00' },
  { id: 2, restaurantId: 2, restaurantName: 'Biryani House', foodType: 'Bread & Bakery', quantity: '30 pieces', expiryTime: '2025-06-01T20:00', notes: 'Fresh naan bread',         status: 'accepted',  assignedTo: 4,    createdAt: '2025-05-29T09:00' },
  { id: 3, restaurantId: 3, restaurantName: 'Pizza Palace',  foodType: 'Cooked Meals', quantity: '20 pizzas',  expiryTime: '2025-06-02T19:00', notes: 'Various toppings',         status: 'collected', assignedTo: 5,    createdAt: '2025-05-28T14:00' },
  { id: 4, restaurantId: 3, restaurantName: 'Pizza Palace',  foodType: 'Beverages',    quantity: '40 bottles', expiryTime: '2025-06-03T12:00', notes: 'Soft drinks',              status: 'completed', assignedTo: 4,    createdAt: '2025-05-27T11:00' },
  { id: 5, restaurantId: 2, restaurantName: 'Biryani House', foodType: 'Raw Ingredients', quantity: '10 kg',  expiryTime: '2025-06-04T08:00', notes: 'Rice and vegetables',      status: 'rejected',  assignedTo: null, createdAt: '2025-05-26T08:00' },
];
