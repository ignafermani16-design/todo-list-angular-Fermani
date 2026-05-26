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

  priority = 'Media';

  @Output() taskCreated = new EventEmitter<{
    title: string,
    priority: string
  }>();

  addTask() {

    this.taskCreated.emit({
      title: this.taskTitle,
      priority: this.priority
    });

    this.taskTitle = '';

    this.priority = 'Media';
  }

}