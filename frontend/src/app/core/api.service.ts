import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({providedIn:'root'})
export class ApiService{
  private baseUrl='http://localhost:8080/api';
  constructor(private http:HttpClient){}
  get<T>(u:string){return this.http.get<T>(this.baseUrl+u)}
  post<T>(u:string,b:unknown){return this.http.post<T>(this.baseUrl+u,b)}
  patch<T>(u:string,b:unknown){return this.http.patch<T>(this.baseUrl+u,b)}
  delete<T>(u:string){return this.http.delete<T>(this.baseUrl+u)}
}
