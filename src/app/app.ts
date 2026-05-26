import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskForm } from './components/task-form/task-form';
import { TaskList } from './components/task-list/task-list';
import { TaskStats } from './components/task-stats/task-stats';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
  priority: string;
}

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    TaskForm,
    TaskList,
    TaskStats
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  filter = 'all';

  tasks: Task[] = [];

  addTask(data: { title: string, priority: string }) {

    if(data.title.trim() === '') return;

    this.tasks.push({
      id: Date.now(),
      title: data.title,
      priority: data.priority,
      completed: false,
      createdAt: new Date()
    });

  }

  toggleTask(task: Task) {
    task.completed = !task.completed;
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  get completedTasks() {
    return this.tasks.filter(task => task.completed).length;
  }

  get pendingTasks() {
    return this.tasks.filter(task => !task.completed).length;
  }

  get filteredTasks() {

    if(this.filter === 'completed') {
      return this.tasks.filter(task => task.completed);
    }

    if(this.filter === 'pending') {
      return this.tasks.filter(task => !task.completed);
    }

    return this.tasks;
  }

}