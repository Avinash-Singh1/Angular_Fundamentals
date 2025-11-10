import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-templatedemo',
  imports: [CommonModule],
  templateUrl: './templatedemo.component.html',
  styleUrl: './templatedemo.component.css'
})
export class TemplatedemoComponent {
 isLoggedIn = true;
}
