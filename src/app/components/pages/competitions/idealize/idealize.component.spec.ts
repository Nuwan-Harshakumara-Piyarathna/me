import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IdealizeComponent } from './idealize.component';

describe('IdealizeComponent', () => {
  let component: IdealizeComponent;
  let fixture: ComponentFixture<IdealizeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IdealizeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IdealizeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
