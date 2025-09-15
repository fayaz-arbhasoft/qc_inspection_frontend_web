import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InpsectionViewComponent } from './inpsection-view.component';

describe('InpsectionViewComponent', () => {
  let component: InpsectionViewComponent;
  let fixture: ComponentFixture<InpsectionViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InpsectionViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InpsectionViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
