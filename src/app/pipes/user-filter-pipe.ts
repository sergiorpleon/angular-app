import { OnDestroy, Pipe, PipeTransform } from '@angular/core';
import { IUser } from '../models/iuser';

@Pipe({
  name: 'userFilter',
})
export class UserFilterPipe implements PipeTransform, OnDestroy {
  idTimeout?: any;
  ngOnDestroy(): void {
    clearTimeout(this.idTimeout);
  }

  transform(value: IUser[], filter: String): unknown {
    if (filter.length >= 3) {
      //return this.getTime(() => {
      //  return value.filter((user) =>
      //    user.name.toLowerCase().includes(filter.toLowerCase())
      //  );
      //});
      return value.filter((user) =>
        user.name.toLowerCase().includes(filter.toLowerCase())
      );
    } else {
      return value;
    }
  }

  getTime(callback: Function) {
    clearTimeout(this.idTimeout);
    this.idTimeout = setTimeout(() => {
      console.log('ENTROOO');
      callback();
    }, 1000);
  }
}
