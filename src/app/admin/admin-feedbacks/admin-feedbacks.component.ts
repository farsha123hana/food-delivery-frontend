import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Location } from '@angular/common';

@Component({
  selector: 'app-admin-feedbacks',
  templateUrl: './admin-feedbacks.component.html',
  styleUrls: ['./admin-feedbacks.component.css']
})
export class AdminFeedbacksComponent implements OnInit {
  feedbacks: any[] = [];

  constructor(private http: HttpClient, private location: Location) {}

  ngOnInit(): void {
    this.loadFeedbacks();
  }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ Authorization: `Token ${token}` });
  }

  loadFeedbacks(): void {
    this.http
      .get<any[]>('http://127.0.0.1:8000/api/feedback/', { headers: this.getAuthHeaders() })
      .subscribe({
        next: (data) => {
          this.feedbacks = data.sort(
            (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
        },
        error: (err) => {
          console.error('Error loading feedbacks:', err);
          this.feedbacks = [];
        }
      });
  }

  goBack(): void {
    this.location.back();
  }
}
