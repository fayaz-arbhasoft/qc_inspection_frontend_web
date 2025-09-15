import { Component, inject, OnInit } from '@angular/core';
import { InspectionService } from '../../services/inspection/inspection.service';
import { Observable, Subject, takeUntil } from 'rxjs';
import { InspectionModel } from '../models/inspection.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-inpsection',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './inpsection.component.html',
  styleUrl: './inpsection.component.scss',
})
export class InpsectionComponent implements OnInit {
  private readonly inspectionService: InspectionService =
    inject(InspectionService);
  private destroy$ = new Subject();

  inspections$: Observable<InspectionModel[]> =
    this.inspectionService.inspections;
  inspections: InspectionModel[] = [];

  ngOnInit(): void {
    this.inspectionService.inspections
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        this.inspections = data;
      });
  }
}
