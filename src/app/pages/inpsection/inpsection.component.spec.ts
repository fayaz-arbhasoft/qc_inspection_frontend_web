import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InpsectionComponent } from './inpsection.component';

describe('InpsectionComponent', () => {
  let component: InpsectionComponent;
  let fixture: ComponentFixture<InpsectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InpsectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InpsectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
