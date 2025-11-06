// import { Component, OnInit } from '@angular/core';
// import { ActivatedRoute, Router } from '@angular/router';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { FoodService } from '../food.service';
// import { Food } from '../food.model';

// @Component({
//   selector: 'app-edit-food',
//   templateUrl: './edit-food.component.html',
//   styleUrls: ['./edit-food.component.css']
// })
// export class EditFoodComponent implements OnInit {
//   foodForm: FormGroup;
//   foodId!: number;
//   previewUrl?: string;
//   selectedFile?: File;

//   constructor(
//     private fb: FormBuilder,
//     private foodService: FoodService,
//     private route: ActivatedRoute,
//     private router: Router
//   ) {
//     this.foodForm = this.fb.group({
//       name: ['', Validators.required],
//       description: [''],
//       category: [''],
//       price: ['', Validators.required],
//       available: [true],
//       image: [null]
//     });
//   }

//   ngOnInit(): void {
//     const id = this.route.snapshot.paramMap.get('id');
//     if (id) {
//       this.foodId = +id;

//       this.foodService.getFoodById(this.foodId).subscribe(
//         (food: Food) => {
//           this.foodForm.patchValue({
//             name: food.name,
//             description: food.description,
//             category: food.category,
//             price: food.price,
//             available: food.available
//           });
//           this.previewUrl = food.image_url;
//         },
//         (err: any) => console.error(err) 
//       );
//     }
//   }

//   onFileSelected(event: any) {
//     const file = event.target.files?.[0];
//     if (!file) return;
//     this.selectedFile = file;

//     const reader = new FileReader();
//     reader.onload = () => (this.previewUrl = reader.result as string);
//     reader.readAsDataURL(file);
//   }

//   onSubmit() {
//     if (this.foodForm.invalid) return;

//     const formData = new FormData();
//     formData.append('name', this.foodForm.value.name);
//     formData.append('description', this.foodForm.value.description || '');
//     formData.append('category', this.foodForm.value.category || '');
//     formData.append('price', String(this.foodForm.value.price));
//     formData.append('available', this.foodForm.value.available ? 'true' : 'false');

//     if (this.selectedFile) {
//       formData.append('image', this.selectedFile);
//     }

//     this.foodService.updateFood(this.foodId, formData).subscribe({
//       next: () => {
//         alert('Food updated successfully!');
//         this.router.navigate(['/admin/food-list']);
//       },
//       error: (err: any) => {  // ✅ typed error
//         console.error('Error updating food:', err);
//         alert('Update failed. Check backend logs.');
//       }
//     });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FoodService } from '../../services/food.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-edit-food',
  templateUrl: './edit-food.component.html',
  styleUrls: ['./edit-food.component.css']
})
export class EditFoodComponent implements OnInit {
  foodForm!: FormGroup;
  foodId!: number;
  selectedImage: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private foodService: FoodService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.foodId = +this.route.snapshot.paramMap.get('id')!;
    
    // Initialize form
    this.foodForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      category: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      available: [true],
      image: [null]
    });

    // Load existing food item
    this.foodService.getFood(this.foodId).subscribe({
      next: (food) => {
        this.foodForm.patchValue({
          name: food.name,
          description: food.description,
          category: food.category,
          price: food.price,
          available: food.available
        });

        if (food.image_url) {
          this.previewUrl = food.image_url; // show current image
        }
      },
      error: (err) => console.error('Failed to load food', err)
    });
  }

  onImageSelected(event: any) {
    this.selectedImage = event.target.files[0];
    if (this.selectedImage) {
      const reader = new FileReader();
      reader.onload = e => (this.previewUrl = reader.result);
      reader.readAsDataURL(this.selectedImage);
    }
  }

  onSubmit() {
    if (this.foodForm.invalid) return;

    const formData = new FormData();
    formData.append('name', this.foodForm.value.name);
    formData.append('description', this.foodForm.value.description || '');
    formData.append('category', this.foodForm.value.category || '');
    formData.append('price', this.foodForm.value.price.toString());
    formData.append('available', this.foodForm.value.available ? 'true' : 'false');

    if (this.selectedImage) {
      formData.append('image', this.selectedImage);
    }

    this.foodService.updateFood(this.foodId, formData).subscribe({
      next: () => {
        console.log('Food updated successfully');
        this.router.navigate(['/admin/food-list']);
      },
      error: (err) => console.error('Update failed', err)
    });
  }
  goBack() {
  this.router.navigate(['/admin/food-list']);
}

}
