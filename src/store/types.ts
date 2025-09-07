
export interface Task {
  id: string;
  header: string;
  done: boolean;
}

export interface TaskListState {
  list: Task[];
  notification: string;
  filter: 'all' | 'active' | 'completed';
}

export interface RootState {
  taskList: TaskListState;
}