import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user.model';

// BehaviorSubject = Observable jo initial value rakhta hai + last value naye subscriber ko deta hai
@Injectable({ providedIn: 'root' })
export class UserService {

  // Private subject - sirf service ke andar modify hoga
  private usersSubject = new BehaviorSubject<User[]>([
    { name: 'Sahil Kumar', email: 'sahil@example.com', role: 'Admin' },
    { name: 'Priya Sharma', email: 'priya@example.com', role: 'Editor' },
    { name: 'Rahul Verma', email: 'rahul@example.com', role: 'Viewer' }
  ]);

  // Public observable - components subscribe karenge (read-only)
  users$ = this.usersSubject.asObservable();

  // Naya user add karo aur sabko notify karo
  addUser(user: User): void {
    const current = this.usersSubject.getValue();
    this.usersSubject.next([...current, user]);
  }

  // Chart ke liye role counts
  getRoleCounts(): { admin: number; editor: number; viewer: number } {
    const users = this.usersSubject.getValue();
    return {
      admin: users.filter(u => u.role === 'Admin').length,
      editor: users.filter(u => u.role === 'Editor').length,
      viewer: users.filter(u => u.role === 'Viewer').length
    };
  }
}
