import { configureStore } from '@reduxjs/toolkit';
import taskListReducer from './taskSlice';
import { loadState, saveState } from 'src/utils/persist';
import { RootState } from './types'; 

const persistedState = loadState();

export const store = configureStore({
  reducer: {
    taskList: taskListReducer
  },
  devTools: true,
  preloadedState: persistedState,
})

store.subscribe(() => {
  saveState(store.getState() as RootState);
});

export type AppDispatch = typeof store.dispatch;