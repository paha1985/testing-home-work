import { render, screen, waitFor  } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { taskListSlice } from '../../src/store/taskSlice';
import Filter from '../../src/components/Filter';
import { TaskList } from '../../src/modules/TaskList';

jest.mock('../../src/utils/persist', () => ({
  loadState: jest.fn(() => undefined),
  saveState: jest.fn(),
}));

describe('Интеграционный тест Filter', () => {
  const mockTasks = [
    { id: '1', header: 'Купить молоко', done: false },
    { id: '2', header: 'Сделать домашку', done: false },
    { id: '3', header: 'Прочитать книгу', done: true },
    { id: '4', header: 'Позвонить маме', done: true },
  ];

  it('с включенным фильтром', async () => {
    const store = configureStore({
      reducer: {
        taskList: taskListSlice.reducer
      },
      preloadedState: {
        taskList: {
          list: mockTasks,
          notification: '',
          filter: 'all'
        }
      }
    });

    render(
      <Provider store={store}>
        <Filter />
        <TaskList />
      </Provider>
    );


    expect(screen.getByText('Купить молоко')).toBeInTheDocument();
    expect(screen.getByText('Сделать домашку')).toBeInTheDocument();
    expect(screen.getByText('Прочитать книгу')).toBeInTheDocument();
    expect(screen.getByText('Позвонить маме')).toBeInTheDocument();

     const activeButton = screen.getByTestId('filter-active');
     userEvent.click(activeButton);    
      
     await waitFor(() => {
    expect(screen.getByText('Купить молоко')).toBeInTheDocument();
    expect(screen.getByText('Сделать домашку')).toBeInTheDocument();
    expect(screen.queryByText('Прочитать книгу')).not.toBeInTheDocument();
    expect(screen.queryByText('Позвонить маме')).not.toBeInTheDocument();
  });
  });


  it('с выключенным фильтром', async () => {
    const store = configureStore({
      reducer: {
        taskList: taskListSlice.reducer
      },
      preloadedState: {
        taskList: { 
          list: mockTasks, 
          notification: '',
          filter: 'active' 
        }
      }
    });

    render(
      <Provider store={store}>
        <Filter />
        <TaskList />
      </Provider>
    );

    expect(screen.getByText('Купить молоко')).toBeInTheDocument();
    expect(screen.getByText('Сделать домашку')).toBeInTheDocument();
    expect(screen.queryByText('Прочитать книгу')).not.toBeInTheDocument();
    expect(screen.queryByText('Позвонить маме')).not.toBeInTheDocument();

    const allButton = screen.getByRole('button', { name: /all/i });
    userEvent.click(allButton);

    await waitFor(() => {
    expect(screen.getByText('Купить молоко')).toBeInTheDocument();
    expect(screen.getByText('Сделать домашку')).toBeInTheDocument();
    expect(screen.getByText('Прочитать книгу')).toBeInTheDocument();
    expect(screen.getByText('Позвонить маме')).toBeInTheDocument();
    })
  });  

  //Как пользователь я хочу нажать кнопку ACTIVE и увидеть только невыполненные задачи

  it('фильтрует задачи по статусу', async () => {
    const store = configureStore({
      reducer: {
        taskList: taskListSlice.reducer
      },
      preloadedState: {
        taskList: {
          list: mockTasks,
          notification: '',
          filter: 'active'
        }
      }
    });

    render(
      <Provider store={store}>
        <Filter />
        <TaskList />
      </Provider>
    );

    expect(screen.getByText('Купить молоко')).toBeInTheDocument();
    expect(screen.getByText('Сделать домашку')).toBeInTheDocument();
    expect(screen.queryByText('Прочитать книгу')).not.toBeInTheDocument();
    expect(screen.queryByText('Позвонить маме')).not.toBeInTheDocument();    
  });
});