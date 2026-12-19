import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const isPublicProductRead =
    req.method === "GET" &&
    /\/(?:api\/)?products(?:\/[^/]+)?\/?$/.test(
      new URL(req.url, window.location.origin).pathname,
    );

  if (isPublicProductRead) {
    return next(req.clone({ headers: req.headers.delete("Authorization") }));
  }

  const token = localStorage.getItem("rals_token");
  const path = new URL(req.url, window.location.origin).pathname;
  return next(
    token
      ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : req,
  ).pipe(catchError((error) => {
    if (token && error.status === 401 && !/\/auth\/(login|register)\/?$/.test(path)) {
      localStorage.removeItem('rals_token');
      localStorage.removeItem('rals_user');
      window.dispatchEvent(new Event('rals-session-expired'));
      void router.navigate(['/login'], { queryParams: { returnUrl: router.url } });
    }
    return throwError(() => error);
  }));
};
