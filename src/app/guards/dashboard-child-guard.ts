import { CanActivateChildFn } from '@angular/router';

export const dashboardChildGuard: CanActivateChildFn = (childRoute, state) => {

  const isLoggedIn: boolean = false;
  return isLoggedIn;
};
