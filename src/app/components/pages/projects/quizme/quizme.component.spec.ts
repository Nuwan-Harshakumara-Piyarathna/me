import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuizmeComponent } from './quizme.component';

describe('QuizmeComponent', () => {
  let component: QuizmeComponent;
  let fixture: ComponentFixture<QuizmeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuizmeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuizmeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
