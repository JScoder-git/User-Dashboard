// User ka structure define kiya - sirf 3 roles allowed hain
export interface User {
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
}
