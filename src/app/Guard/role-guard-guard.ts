import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../Services/Auth/auth-service';
import { inject } from '@angular/core';

export const roleGuardGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  const role = auth.getRole();
  const allowedRoles = route.data['roles'] as string[];

  if (allowedRoles.includes(role)) {
    return true;
  }

  router.navigate(['/admin']);
  return false;
};
