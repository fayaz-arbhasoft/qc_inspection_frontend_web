import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FileService {

  private http: HttpClient = inject(HttpClient)

  // Method to download the file
  downloadFile(fileUrl: string): Observable<ArrayBuffer> {
    return this.http.get(fileUrl, { responseType: 'arraybuffer' });
  }
}
