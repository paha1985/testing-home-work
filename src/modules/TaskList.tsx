// src/modules/TaskList.tsx
import { useDispatch, useSelector } from "react-redux";
import { Empty } from "src/components/Empty";
import { List } from "src/components/List";
import { deleteTask, filteredTasksSelector, toggleTask } from "src/store/taskSlice"; // Используем filteredTasksSelector

export const TaskList = () => {
  const items = useSelector(filteredTasksSelector); // Фильтруем задачи!
  const dispatch = useDispatch();

  const handleDelete = (id: string) => {
    dispatch(deleteTask(id));
  };

  const handleToggle = (id: string) => {
    dispatch(toggleTask(id));
  };

  return items.length > 0 ? (
    <List items={items} onDelete={handleDelete} onToggle={handleToggle} />
  ) : (
    <Empty />
  );
};