import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../services/user';
import { IUserCredentials, User } from '../../models/user';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

interface PasswordValidation {
  minLength: boolean;
  maxLength: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumber: boolean;
  hasSpecialChar: boolean;
}

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './sign-in.html',
  styleUrls: ['./sign-in.css'],
})
export class Signin implements OnInit {
  credentials: IUserCredentials = {
    email: '',
    password: ''
  };
  
  acceptProtocol: boolean = false;
  showProtocolError: boolean = false;
  errorMessage: string = '';
  isLoading: boolean = false;
  passwordValidation: PasswordValidation = {
    minLength: false,
    maxLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecialChar: false
  };
  showPasswordValidation: boolean = false;

  constructor(
    private userService: UserService,
    private router: Router,
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    
    this.userService.getUser().subscribe(user => {
      if (user) {
        this.router.navigate(['/']);
      }
    });
  }

  onPasswordInput(): void {
    this.clearError();
    this.validatePassword();
    this.showPasswordValidation = this.credentials.password.length > 0;
  }

  validatePassword(): void {
    const password = this.credentials.password;
    
    this.passwordValidation = {
      minLength: password.length >= 8,
      maxLength: password.length <= 16,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecialChar: /[@$!%*?&]/.test(password)
    };
  }

  isPasswordValid(): boolean {
   
    if (!this.credentials.password || this.credentials.password.length === 0) {
      return false;
    }
    return Object.values(this.passwordValidation).every(valid => valid);
  }
  
  canSubmit(): boolean {
    return this.isFormValid() && 
           this.acceptProtocol && 
           this.isPasswordValid() && 
           !this.isLoading;
  }

  onSubmit(): void {
    
    this.errorMessage = '';
    this.showProtocolError = false;

    
    if (!this.acceptProtocol) {
      this.showProtocolError = true;
      this.errorMessage = 'You must accept the Terms of Service and Privacy Policy to continue';
      return;
    }

    
    if (!this.isFormValid()) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

   
    this.validatePassword();
    if (!this.isPasswordValid()) {
      this.errorMessage = 'Password does not meet the security requirements. Please check the validation criteria below.';
      this.showPasswordValidation = true;
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.showProtocolError = false;

  
    this.attemptApiSignIn();
  }

  private attemptApiSignIn(): void {
    const apiUrl = 'http://localhost:3000/api/auth/login';
    
    this.http.post<any>(apiUrl, {
      email: this.credentials.email,
      password: this.credentials.password
    }).subscribe({
          next: (response) => {
        console.log('API Response:', response);
        
        if (response.token) {
         
          if (isPlatformBrowser(this.platformId)) {
            try {
              localStorage.setItem('authToken', response.token);
              localStorage.setItem('userEmail', this.credentials.email);
              console.log('Token saved to localStorage');
            } catch (error) {
              console.warn('Error saving to localStorage:', error);
            }
          }
          
      
          const user = {
            email: response.user?.email || response.email || this.credentials.email,
            Nom: response.user?.Nom || response.Nom || 'User',
            Prenom: response.user?.Prenom || response.Prenom || 'Test',
            Telephone: response.user?.Telephone || response.Telephone || 0
          };
          
          console.log('User object created:', user);
            this.handleSignInSuccess(user);
        } else {
      
          console.warn('No token in response, using localStorage fallback');
          this.handleLocalStorageSignIn();
        }
      },
      error: (error: HttpErrorResponse) => {
       
        console.warn('API server error, using localStorage fallback:', error);
        if (error.status === 0) {
          this.errorMessage = 'Cannot connect to server. Using offline mode.';
        } else {
          this.errorMessage = error.error?.message || 'Sign in failed. Using offline mode.';
        }
        this.handleLocalStorageSignIn();
      }
    });
  }

  private handleLocalStorageSignIn(): void {
   
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('userEmail', this.credentials.email);
        localStorage.setItem('isLoggedIn', 'true');
       
        const offlineToken = 'offline_' + Date.now();
        localStorage.setItem('authToken', offlineToken);
        console.log('Offline mode: User data saved to localStorage');
      } catch (error) {
        console.warn('Error saving to localStorage:', error);
        this.errorMessage = 'Error saving user data. Please try again.';
        this.isLoading = false;
        return;
          }
    }
    
   
    const user = {
      email: this.credentials.email,
      Nom: 'User',
      Prenom: '.',
      Telephone: 0
    };
    
    this.handleSignInSuccess(user);
  }

  private isFormValid(): boolean {
    return !!(this.credentials.email?.trim() && this.credentials.password?.trim());
  }

  private handleSignInSuccess(userData: any): void {
    this.isLoading = false;
    console.log('Sign in successful, userData:', userData);
    
    try {
     
      const user = new User(userData);
      console.log('User object created:', user);
      this.userService.setUser(user);
      console.log('User set in UserService');
      
      
      setTimeout(() => {
       
        this.router.navigate(['/']).then((success) => {
          console.log('Navigation successful:', success);
          console.log('User logged in:', user.email);
        }).catch((error) => {
          console.error('Navigation error:', error);
          
          if (isPlatformBrowser(this.platformId)) {
            window.location.href = '/';
          }
        });
      }, 200);
    } catch (error) {
      console.error('Error in handleSignInSuccess:', error);
      this.errorMessage = 'Error processing sign in. Please try again.';
      this.isLoading = false;
    }
  }

  private handleSignInError(error: any): void {
    this.isLoading = false;
    console.error('Sign in error:', error);
    this.errorMessage = this.getErrorMessage(error);
  }

  private getErrorMessage(error: any): string {
    if (error.error?.message) {
      return error.error.message;
    }
    
    if (error.message) {
      return error.message;
    }

    switch (error.status) {
      case 0:
        return 'Cannot connect to server. Please make sure the API server is running.';
      case 400:
        return 'Invalid email or password format.';
      case 401:
        return 'Invalid credentials. Please try again.';
      case 500:
        return 'Server error. Please try again later.';
      default:
        return 'Sign in failed. Please check your credentials and try again.';
    }
  }

  clearError(): void {
    this.errorMessage = '';
    this.showProtocolError = false;
  }

  onProtocolChange(): void {
    if (this.acceptProtocol) {
      this.showProtocolError = false;
      this.errorMessage = '';
    }
  }

  showProtocol(): void {
    
    alert('Terms of Service and Privacy Policy:\n\n' +
          '1. By using this service, you agree to our terms and conditions.\n' +
          '2. Your personal information will be stored securely.\n' +
          '3. We respect your privacy and will not share your data with third parties.\n' +
          '4. You are responsible for maintaining the confidentiality of your account.\n' +
          '5. We reserve the right to modify these terms at any time.');
  }
}