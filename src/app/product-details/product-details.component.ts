import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  product: any;
  feedbacks: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      // Fetch product details
      this.http.get(`http://127.0.0.1:8000/api/menu/${id}/`).subscribe({
        next: (res) => {
          this.product = res;
          this.loadFeedbacks(id);
        },
        error: (err) => console.error('Error fetching product details:', err)
      });
    }
  }

  loadFeedbacks(productId: string) {
    this.http.get<any[]>(`http://127.0.0.1:8000/api/feedback/?product_id=${productId}`).subscribe({
      next: (res) => {
        this.feedbacks = res;
      },
      error: (err) => console.error('Error fetching feedback:', err)
    });
  }

  getInitial(name: string): string {
    return name ? name.charAt(0).toUpperCase() : '?';
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
