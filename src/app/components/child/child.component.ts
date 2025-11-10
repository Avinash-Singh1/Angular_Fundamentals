import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [CommonModule],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
  childtitle="childComponents"
  @Input() product:any
  @Input("user") userdata!: { name: string; age: number };
  @Input() skills!: string[];

  @Output() clicked= new EventEmitter<string>();
  @Output() nameEvent= new EventEmitter<string>();
  @Output() userSelected = new EventEmitter<{ id: number; name: string }>();

  notifyParent(){
    this.clicked.emit("Hello from child to parent components");
  }
  notifyName2Parent(){
    this.nameEvent.emit("I am Avinash from child compoents");
  }

  selectUser() {
    const user = { id: 101, name: 'Charlie' };
    this.userSelected.emit(user);
  }


  // counter app 
  @Input() count = 0;
  @Output() countChange = new EventEmitter<number>();

  increment() {
    this.count++;
    this.countChange.emit(this.count);
  }

  decrement() {
    this.count--;
    this.countChange.emit(this.count);
  }

   greet() {
    alert('Greet from Child Component!');
  }
}
