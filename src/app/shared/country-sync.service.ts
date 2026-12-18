import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Message } from 'primeng/api';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

export const COUNTRY_SYNC_FAILED_MESSAGE: Message = {
  severity: 'warn',
  summary: 'Country portal not updated',
  detail:
    'The change was saved, but it could not be sent to the country portal. Please try again later.',
  life: 8000,
};

@Injectable({ providedIn: 'root' })
export class CountrySyncService {
  private readonly baseUrl = `${environment.baseUrlAPI}/country-sync`;

  constructor(private readonly http: HttpClient) {}

  syncUser(userId: number): Observable<void> {
    return this.post(`user/${userId}`);
  }

  syncCountry(countryId: number): Observable<void> {
    return this.post(`country/${countryId}`);
  }

  syncMethodology(methodologyId: number): Observable<void> {
    return this.post(`methodology/${methodologyId}`);
  }

  syncCountryMethodologies(countryId: number): Observable<void> {
    return this.post(`methodologies/${countryId}`);
  }

  syncLearningMaterial(learningMaterialId: number): Observable<void> {
    return this.post(`learning-material/${learningMaterialId}`);
  }

  private post(path: string): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${path}`, null);
  }
}
