import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDeletePageTs } from './user-delete.page.ts';

describe('UserDeletePageTs', () => {
  let component: UserDeletePageTs;
  let fixture: ComponentFixture<UserDeletePageTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDeletePageTs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDeletePageTs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
