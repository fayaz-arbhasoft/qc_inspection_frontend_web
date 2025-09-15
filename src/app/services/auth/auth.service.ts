import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Observable, of, switchMap, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http: HttpClient = inject(HttpClient);
  private cookieService: CookieService = inject(CookieService);

  login({
    email,
    password,
  }: {
    email: string;
    password: string;
  }): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: 'Basic ' + btoa(`${email}:${password}`),
    });

    return this.http
      .post(
        `${environment.apiUrl}/auth/login`,
        {},
        {
          withCredentials: true,
          headers,
        }
      )
      .pipe(
        switchMap(() => {
          // After login, request access token using refresh token
          return this.refreshToken();
        })
      );
  }

  refreshToken(): Observable<any> {
    // return of()
    return this.http
      .post(`${environment.apiUrl}/auth/token`, {}, { withCredentials: true })
      .pipe(
        tap((response: any) => {
          this.setAccessToken(response.accessToken);
        })
      );
  }

  getAccessToken(): string {
    return localStorage.getItem('access_token') || '';
  }

  setAccessToken(token: string) {
    localStorage.setItem('access_token', token);
  }

  clearTokens() {
    localStorage.removeItem('access_token');
    this.cookieService.delete('refresh_token');
  }
}
