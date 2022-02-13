import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NosmokingComponent } from './nosmoking.component';

describe('NosmokingComponent', () => {
  let component: NosmokingComponent;
  let fixture: ComponentFixture<NosmokingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NosmokingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NosmokingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
