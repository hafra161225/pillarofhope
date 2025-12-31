import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OurProgramsPage } from './our-programs.page';

describe('OurProgramsPage', () => {
  let component: OurProgramsPage;
  let fixture: ComponentFixture<OurProgramsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(OurProgramsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
