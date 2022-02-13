import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DuothonComponent } from './duothon.component';

describe('DuothonComponent', () => {
  let component: DuothonComponent;
  let fixture: ComponentFixture<DuothonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DuothonComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DuothonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
