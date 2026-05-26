import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {

  taskTitle = '';

  @Output() taskCreated = new EventEmitter<string>();

  addTask() {

    this.taskCreated.emit(this.taskTitle);

    this.taskTitle = '';
  }

}