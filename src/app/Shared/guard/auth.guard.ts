import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {AuthService} from "../../Services/auth.service";

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const service = inject(AuthService);
  if (service.isAuth()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }

};
