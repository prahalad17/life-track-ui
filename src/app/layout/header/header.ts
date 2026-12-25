import { Component } from '@angular/core';
import { AuthService } from '../../auth/services/auth.service';
import { Router } from '@angular/router';
import { AuthStateService } from '../../auth/services/auth-state.service';

@Component({
  standalone: true,
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {

  userName: string = 'Alex Morgan';
  userInitial = 'A';

  constructor(
    private authService: AuthService,
    private router: Router,
    private authStateService : AuthStateService
  ) {}


   ngOnInit(): void {
    const name = this.authStateService.getUserName();
     if (name) {
      this.userName = name;
      this.userInitial = name.trim().charAt(0).toUpperCase() || 'A';
    }
  }

   

 logout() {
    if (this.authStateService.isPrototypeSession()) {
      this.endSession();
      return;
    }
    this.authService.logout().subscribe({
    next: () => {
      this.endSession();
    },
    error: () => {
      this.endSession();
    }
  });

  }

  private endSession(): void {
    this.authStateService.clear();
    this.router.navigate(['/']);
  }
}
