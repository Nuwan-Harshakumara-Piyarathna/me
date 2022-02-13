import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RealhackComponent } from './realhack.component';

describe('RealhackComponent', () => {
  let component: RealhackComponent;
  let fixture: ComponentFixture<RealhackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RealhackComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RealhackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
