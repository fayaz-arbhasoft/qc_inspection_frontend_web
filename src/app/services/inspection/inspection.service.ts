import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { map, Observable } from 'rxjs';
import { InspectionModel } from '../../pages/models/inspection.model';

@Injectable({
  providedIn: 'root',
})
export class InspectionService {
  private http: HttpClient = inject(HttpClient);

  get inspections(): Observable<InspectionModel[]> {
    return this.http
      .get(`${environment.apiUrl}/inspection?page=1&size=25`)
      .pipe(map((data: any) => data.result as InspectionModel[])) as Observable<
      InspectionModel[]
    >;
  }

  getInspectionPdf(id: string): Observable<ArrayBuffer> {
    return this.http.post(
      `${environment.apiUrl}/inspection/${id}/generate-pdf`,
      {},
      { responseType: 'arraybuffer' }
    );
  }
}
