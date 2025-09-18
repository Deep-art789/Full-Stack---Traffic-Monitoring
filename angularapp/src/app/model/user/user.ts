export interface User {
  userid: number;
  name: string;
  email: string;
  phoneNumber: string;
  password?: string; // Optional, not displayed
  role: string;
}