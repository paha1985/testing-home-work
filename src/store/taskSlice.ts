// src/store/taskSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { RootState, TaskListState } from "./types";

const initialState: TaskListState = {
  list: [],
  notification: "",
  filter: 'all', 
};

export const taskListSlice = createSlice({
  name: "taskList",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Task["header"]>) => {
      state.list.push({
        id: crypto.randomUUID(),
        header: action.payload,
        done: false,
      });
    },
    completeTask: (state, action: PayloadAction<Task["id"]>) => {
      const task = state.list.find((x) => x.id === action.payload);

      if (task) {
        task.done = true;
      }
    },
    toggleTask: (state, action: PayloadAction<Task["id"]>) => {
      const task = state.list.find((x) => x.id === action.payload);

      if (task) {
        task.done = !task.done;

        if (task.done) {
          state.notification = `Задача "${task.header}" завершена`;
        }
      }
    },
    deleteTask: (state, action: PayloadAction<Task["id"]>) => {
      state.list = state.list.filter((x) => x.id !== action.payload);
    },
    setNotification: (state, action: PayloadAction<Task["header"]>) => {
      state.notification = `Задача "${action.payload}" завершена`;
    },
    clearNotification: (state) => {
      state.notification = "";
    },

    setFilter: (state, action: PayloadAction<'all' | 'active' | 'completed'>) => {
      state.filter = action.payload;
    },
  },
});

export const {
  addTask,
  completeTask,
  deleteTask,
  toggleTask,
  clearNotification,
  setFilter, 
} = taskListSlice.actions;

export default taskListSlice.reducer;


export const tasksSelector = (state: { taskList: TaskListState }) => state.taskList.list;
export const filterSelector = (state: { taskList: TaskListState }) => state.taskList.filter;
export const filteredTasksSelector = (state: { taskList: TaskListState }) => {
  const { list, filter } = state.taskList;
  
  switch (filter) {
    case 'active':
      return list.filter(task => !task.done);
    case 'completed':
      return list.filter(task => task.done);
    default:
      return list;
  }
};

export const fullCount = (state: RootState) => state.taskList.list.length;
export const completeCount = (state: RootState) =>
  state.taskList.list.filter((x) => x.done).length;
export const uncompleteCount = (state: RootState) =>
  state.taskList.list.filter((x) => !x.done).length;
export const getNotification = (state: RootState) =>
  state.taskList.notification;