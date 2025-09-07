import { Item } from "./Item";

type Props = {
  items: Task[];
  onDelete: (id: Task["id"]) => void;
  onToggle: (id: Task["id"]) => void;
};

export const List = ({ items, onDelete, onToggle }: Props) => {
  const uncompletedTasks = items.filter(task => !task.done);
  const exceedsLimit = uncompletedTasks.length > 10;

  const tasksToShow = exceedsLimit 
    ? [...uncompletedTasks.slice(0, 10)] 
    : items;
    return (
      <div className="list-container">
      {exceedsLimit && (
        <div className="limit-warning" data-testid="limit-warning">
          <p>⚠️ Достигнут лимит в 10 невыполненных задач. Выполните некоторые задачи чтобы добавить новые.</p>
        </div>
      )}
  <ul className="task-list tasks">
    {tasksToShow.map((item) => (
      <Item
        {...item}
        key={item.id}
        onDelete={onDelete}
        onToggle={onToggle} />
    ))}
  </ul>
        {exceedsLimit && uncompletedTasks.length > 10 && (
        <div className="limit-info">
          <p>+{uncompletedTasks.length - 10} невыполненных задач скрыто</p>
        </div>
      )}
  </div>)
};
