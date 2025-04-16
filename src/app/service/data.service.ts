

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private http: HttpClient) {}
  
  getAllEmployees() {
    return this.http.get('http://127.0.0.1:8000/api/employees');
  }
  getEmployeeById(id: number) {
    return this.http.get(`http://127.0.0.1:8000/api/employee/${id}`);
  } 
  createEmployee(employeeData: any) {
    return this.http.post('http://127.0.0.1:8000/api/addEmployee', employeeData);
  }
 
  deleteEmployee(id: number) {
    return this.http.delete(`http://127.0.0.1:8000/api/deleteEmployee/${id}`);
  }
  updateEmployee(id: number, employeeData: any) {
    return this.http.put(`http://127.0.0.1:8000/api/updateEmployee/${id}`, employeeData);
  }
}
