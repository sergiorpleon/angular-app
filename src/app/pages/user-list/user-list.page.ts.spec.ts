import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserListPageTs } from './user-list.page.ts';

describe('UserListPageTs', () => {
  let component: UserListPageTs;
  let fixture: ComponentFixture<UserListPageTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserListPageTs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserListPageTs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
