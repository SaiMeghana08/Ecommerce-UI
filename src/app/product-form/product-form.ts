import { Component, signal } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
@Component({
  selector: 'app-product-form',
  imports: [MatFormFieldModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  protected readonly value = signal('');

  protected onInput(event: Event) {
    this.value.set((event.target as HTMLInputElement).value);
  }
}
