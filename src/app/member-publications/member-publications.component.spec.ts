import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberPublicationsComponent } from './member-publications.component';

describe('MemberPublicationsComponent', () => {
  let component: MemberPublicationsComponent;
  let fixture: ComponentFixture<MemberPublicationsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MemberPublicationsComponent]
    });
    fixture = TestBed.createComponent(MemberPublicationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
