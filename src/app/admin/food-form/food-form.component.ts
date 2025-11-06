
// src/app/admin/food-form/food-form.component.ts
// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Router } from '@angular/router';
// import { FoodService } from '../food.service';

// @Component({
//   selector: 'app-food-form',
//   templateUrl: './food-form.component.html',
//   styleUrls: ['./food-form.component.css']
// })
// export class FoodFormComponent implements OnInit {
//   foodForm!: FormGroup;
//   previewUrl?: string;
//   selectedFile?: File;

//   constructor(
//     private fb: FormBuilder,
//     private foodService: FoodService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.foodForm = this.fb.group({
//       name: ['', Validators.required],
//       description: [''],
//       category: [''],
//       price: ['', Validators.required],
//       available: [true],
//       image: [null]
//     });
//   }

//   // file selection
//   onFileSelected(event: any) {
//     const file = event.target.files?.[0];
//     if (!file) return;
//     this.selectedFile = file;

//     const reader = new FileReader();
//     reader.onload = () => (this.previewUrl = reader.result as string);
//     reader.readAsDataURL(file);
//   }

//   // Add new food
//   onSubmit(): void {
//     if (this.foodForm.invalid) return;

//     const formData = new FormData();
//     formData.append('name', this.foodForm.value.name);
//     formData.append('description', this.foodForm.value.description || '');
//     formData.append('category', this.foodForm.value.category || '');
//     formData.append('price', this.foodForm.value.price);
//     formData.append('available', this.foodForm.value.available);

//     if (this.selectedFile) {
//       formData.append('image', this.selectedFile);
//     }

//     this.foodService.addFood(formData).subscribe(() => {
//       alert('Food added successfully!');
//       this.router.navigate(['/admin/food-list']);
//     });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FoodService } from '../../services/food.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-food-form',
  templateUrl: './food-form.component.html',
  styleUrls: ['./food-form.component.css']
})
export class FoodFormComponent implements OnInit {
  foodForm: FormGroup;
  selectedImage: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private foodService: FoodService,
    private router: Router
  ) {
    this.foodForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      category: ['', Validators.required],
      price: ['', Validators.required],
      available: [true]
    });
  }

  ngOnInit(): void {}

  onImageSelected(event: any) {
    this.selectedImage = event.target.files[0];
    if (this.selectedImage) {
      const reader = new FileReader();
      reader.onload = e => (this.previewUrl = reader.result);
      reader.readAsDataURL(this.selectedImage);
    }
  }

  onSubmit() {
    if (this.foodForm.invalid) {
      this.errorMessage = 'Please fill in all required fields';
      return;
    }

    const formData = new FormData();
    formData.append('name', this.foodForm.value.name);
    formData.append('description', this.foodForm.value.description);
    formData.append('category', this.foodForm.value.category);
    formData.append('price', this.foodForm.value.price);
    formData.append('available', this.foodForm.value.available);

    if (this.selectedImage) {
      formData.append('image', this.selectedImage);
    }

    this.foodService.createFood(formData).subscribe({
      next: () => this.router.navigate(['/admin/food-list']),
      error: (err) => this.errorMessage = 'Failed to add food item. Please try again.'
    });
  }
  goBack() {
  this.router.navigate(['/admin/food-list']);
}
}

