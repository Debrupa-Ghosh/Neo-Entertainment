export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'Client' | 'Artist' | 'Admin';
  status: 'Active' | 'Inactive';
  joinDate: string;
}

export interface Booking {
  id: string;
  client: string;
  artist: string;
  status: 'Completed' | 'Pending';
}

export interface ArtistApplication {
  name: string;
  category: string;
  status: 'Pending' | 'Approved';
}

export interface StatCard {
  title: string;
  value: string;
  change: string;
  icon: string;
  color: string;
}

export const usersData: User[] = [
  { id: 'USR-1001', name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+44 7700 900001', role: 'Client', status: 'Active', joinDate: '2025-11-15' },
  { id: 'USR-1002', name: 'Michael Chen', email: 'michael.c@email.com', phone: '+44 7700 900002', role: 'Artist', status: 'Active', joinDate: '2025-10-22' },
  { id: 'USR-1003', name: 'Emma Wilson', email: 'emma.w@email.com', phone: '+44 7700 900003', role: 'Client', status: 'Active', joinDate: '2025-12-01' },
  { id: 'USR-1004', name: 'James Brown', email: 'james.b@email.com', phone: '+44 7700 900004', role: 'Admin', status: 'Active', joinDate: '2025-09-10' },
  { id: 'USR-1005', name: 'Lisa Anderson', email: 'lisa.a@email.com', phone: '+44 7700 900005', role: 'Client', status: 'Inactive', joinDate: '2025-08-05' },
  { id: 'USR-1006', name: 'David Miller', email: 'david.m@email.com', phone: '+44 7700 900006', role: 'Artist', status: 'Active', joinDate: '2025-11-30' },
  { id: 'USR-1007', name: 'Sophie Taylor', email: 'sophie.t@email.com', phone: '+44 7700 900007', role: 'Client', status: 'Active', joinDate: '2025-12-12' },
  { id: 'USR-1008', name: 'Robert Davis', email: 'robert.d@email.com', phone: '+44 7700 900008', role: 'Artist', status: 'Inactive', joinDate: '2025-07-20' },
];

export const revenueData = [
  { month: 'Jan', revenue: 12000 },
  { month: 'Feb', revenue: 15000 },
  { month: 'Mar', revenue: 14000 },
  { month: 'Apr', revenue: 25000 },
  { month: 'May', revenue: 22000 },
  { month: 'Jun', revenue: 30000 },
];

export const bookingsChartData = [
  { month: 'Jan', bookings: 45 },
  { month: 'Feb', bookings: 48 },
  { month: 'Mar', bookings: 52 },
  { month: 'Apr', bookings: 58 },
  { month: 'May', bookings: 65 },
  { month: 'Jun', bookings: 60 },
];

export const recentBookings: Booking[] = [
  { id: 'BK-1001', client: 'Sarah Johnson', artist: 'The Neotones', status: 'Completed' },
  { id: 'BK-1002', client: 'Michael Chen', artist: 'Forever Diamonds', status: 'Pending' },
  { id: 'BK-1003', client: 'Emma Wilson', artist: 'Jazz Quartet', status: 'Completed' },
  { id: 'BK-1004', client: 'James Brown', artist: 'Rock Band', status: 'Pending' },
];

export const artistApplications: ArtistApplication[] = [
  { name: 'The Electric Dreams', category: 'Rock Band', status: 'Pending' },
  { name: 'Classical Strings', category: 'Classical', status: 'Pending' },
  { name: 'DJ Soundwave', category: 'DJ', status: 'Approved' },
];
