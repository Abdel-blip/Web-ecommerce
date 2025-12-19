import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable, firstValueFrom } from 'rxjs';
import { User,IUserCredentials } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private baseUrl = 'http://localhost:3000/api';

  private user: BehaviorSubject<User | null>;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.user = new BehaviorSubject<User | null>(null);
   
    if (isPlatformBrowser(this.platformId)) {
      this.restoreUserFromStorage();
    }
  }

  private restoreUserFromStorage(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    try {
      const userEmail = localStorage.getItem('userEmail');
      const authToken = localStorage.getItem('authToken');
      const isLoggedIn = localStorage.getItem('isLoggedIn');
      
      if ((userEmail || authToken || isLoggedIn) && userEmail) {
        
        const userData = {
          email: userEmail,
          Nom: 'User',
          Prenom: 'Test',
          Telephone: 0
        };
        const user = new User(userData);
        this.user.next(user);
      }
    } catch (error) {
      console.warn('Error accessing localStorage:', error);
    }
  }

  getUser(): Observable<User | null> {
    return this.user;
  }

  signIn(credentials: IUserCredentials): Observable<User> {
    return this.http
      .post<any>(`${this.baseUrl}/signin`, credentials)
      .pipe(map((userData: any) => {
        const user = new User(userData);
        this.user.next(user);
        return user;
      }));
  }

  hasValidToken(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }

    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        return false;
      }

     
      return true;
    } catch (error) {
      console.warn('Error checking token:', error);
      return false;
    }
  }

  async signOut(): Promise<void> {
    const token = isPlatformBrowser(this.platformId) 
      ? localStorage.getItem('authToken') 
      : null;

   
    if (token && isPlatformBrowser(this.platformId)) {
      try {
        await firstValueFrom(this.http.post(`${this.baseUrl}/auth/logout`, { token }));
      } catch (error) {
        console.warn('Logout API call failed:', error);
        
      }
    }

   
    this.user.next(null);
    
    
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('isLoggedIn');
      } catch (error) {
        console.warn('Error clearing localStorage:', error);
      }
    }
  }

  setUser(user: User): void {
    this.user.next(user);
  }

  saveProfile(user: User): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/profile`, {
      email: user.email,
      Nom: user.Nom,
      Prenom: user.Prenom,
      Telephone: user.Telephone
    });
  }
}