import { Component, provideAppInitializer, PLATFORM_ID, Inject, HostListener } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CurrencyPipe, CommonModule, DecimalPipe, isPlatformBrowser } from '@angular/common';
import { routes } from './app.routes';
import { RouterModule } from '@angular/router';
import { CatalogComponent } from './catalog/catalog';
import { UserService } from './services/user';
import { User } from './models/user';
import { CartService } from './services/cart-service';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, CommonModule, DecimalPipe],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  title = 'tp1e1Angular';
  user$: Observable<User | null>;
  showUserDropdown: boolean = false;

  constructor(
    private userService: UserService,
    private cartService: CartService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.user$ = this.userService.getUser();
    
   
    if (isPlatformBrowser(this.platformId)) {
      if (!this.userService.hasValidToken()) {
       
        this.userService.signOut();
      }
    }
  }

  toggleUserDropdown(): void {
    this.showUserDropdown = !this.showUserDropdown;
  }

  closeUserDropdown(): void {
    this.showUserDropdown = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (this.showUserDropdown && !target.closest('.user-dropdown-wrapper')) {
      this.closeUserDropdown();
    }
  }

  getUserFullName(user: User): string {
    const nom = user.Nom || '';
    const prenom = user.Prenom || '';
    if (nom && prenom) {
      return `${prenom} ${nom}`;
    } else if (nom) {
      return nom;
    } else if (prenom) {
      return prenom;
    }
    return 'User';
  }

  async signOut(): Promise<void> {
    await this.userService.signOut();
    this.closeUserDropdown();
    this.router.navigate(['/']).then(() => {
      if (isPlatformBrowser(this.platformId)) {
        window.location.reload();
      }
    });
  }

  getCartTotal(): number {
    const cart = this.cartService.getCart();
    return cart.reduce((total, item) => {
      return total + (item.Item.prouctPrice * item.QuantiteToBuy);
    }, 0);
  }

  getCartCount(): number {
    return this.cartService.getCart().length;
  }

  hasValidToken(): boolean {
    return this.userService.hasValidToken();
  }
}

