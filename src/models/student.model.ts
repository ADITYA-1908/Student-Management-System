export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  course: string;
  enrollmentDate: string;
  phoneNumber: string;
  address: string;
  status: 'Active' | 'Inactive';
}
