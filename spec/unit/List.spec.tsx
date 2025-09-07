// spec/unit/List.spec.tsx
import { render, screen } from "@testing-library/react";
import { List } from "src/components/List";

it("отображение списка задач", () => {
  const onDelete = jest.fn();
  const onToggle = jest.fn();

  const items: Task[] = [
    {
      id: "1",
      header: "купить хлеб",
      done: false,
    },
    {
      id: "2",
      header: "купить молоко",
      done: false,
    },
    {
      id: "3",
      header: "выгулять собаку",
      done: true,
    },
  ];

  const { rerender, asFragment } = render(
    <List items={items} onDelete={onDelete} onToggle={onToggle} />
  );
  const firstRender = asFragment();
  
  items.pop();

  rerender(<List items={items} onDelete={onDelete} onToggle={onToggle} />);
  const secondRender = asFragment();

  expect(firstRender).toMatchDiffSnapshot(secondRender);
});

it("Список содержит не больше 10 невыполненных задач", () => {
  const onDelete = jest.fn();
  const onToggle = jest.fn();

  // Создаем 15 задач (12 невыполненных + 3 выполненных)
  const items: Task[] = [
    ...Array.from({ length: 12 }, (_, i) => ({
      id: `${i + 1}`,
      header: `Невыполненная задача ${i + 1}`,
      done: false,
    })),
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `${i + 13}`,
      header: `Выполненная задача ${i + 1}`,
      done: true,
    }))
  ];

  render(<List items={items} onDelete={onDelete} onToggle={onToggle} />);

  const warningMessage = screen.getByTestId('limit-warning');
  expect(warningMessage).toBeInTheDocument();
  expect(warningMessage).toHaveTextContent('Достигнут лимит в 10 невыполненных задач');

  expect(screen.getByText("Невыполненная задача 1")).toBeInTheDocument();
  expect(screen.getByText("Невыполненная задача 10")).toBeInTheDocument();
  
  expect(screen.queryByText("Невыполненная задача 11")).not.toBeInTheDocument();
  expect(screen.queryByText("Невыполненная задача 12")).not.toBeInTheDocument();
  
  expect(screen.queryByText("Выполненная задача 1")).not.toBeInTheDocument();
  expect(screen.queryByText("Выполненная задача 3")).not.toBeInTheDocument();

  const listItems = screen.getAllByRole('listitem');
  expect(listItems).toHaveLength(10);
});

it("Список показывает все задачи когда меньше 10 невыполненных", () => {
  const onDelete = jest.fn();
  const onToggle = jest.fn();

  const items: Task[] = [
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `${i + 1}`,
      header: `Невыполненная задача ${i + 1}`,
      done: false,
    })),
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `${i + 6}`,
      header: `Выполненная задача ${i + 1}`,
      done: true,
    }))
  ];

  render(<List items={items} onDelete={onDelete} onToggle={onToggle} />);

  const warningMessage = screen.queryByTestId('limit-warning');
  expect(warningMessage).not.toBeInTheDocument();

  expect(screen.getByText("Невыполненная задача 1")).toBeInTheDocument();
  expect(screen.getByText("Невыполненная задача 5")).toBeInTheDocument();
  expect(screen.getByText("Выполненная задача 1")).toBeInTheDocument();
  expect(screen.getByText("Выполненная задача 3")).toBeInTheDocument();

  const listItems = screen.getAllByRole('listitem');
  expect(listItems).toHaveLength(8);
});