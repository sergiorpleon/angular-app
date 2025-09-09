import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private storage= new Map<String, any>();

  constructor() { }

  setItem(key: String, value: any){
    this.storage.set(key, value);
  }

  getItem(key: String){
    return this.storage.get(key);
  }

  removeItem(key: String){
    this.storage.delete(key);
  }

  clear(){
    this.storage.clear();

  }
}
