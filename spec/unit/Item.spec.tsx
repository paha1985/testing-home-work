import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Item } from "src/components/Item";

jest.mock("src/components/DeleteButton", () => ({
  DeleteButton: ({ disabled, onClick }: { disabled: boolean; onClick: () => void }) => (
    <button 
      onClick={onClick} 
      disabled={disabled}
      aria-label="Удалить задачу"
      data-testid="delete-button"
    >
      {disabled ? "Заблокировано" : "Удалить"}
    </button>
  )
}));

describe('Элемент списка задач', () => {
  const mockOnDelete = jest.fn();
  const mockOnToggle = jest.fn();
  
  beforeEach(() => {
    jest.clearAllMocks();
  });


  it('название не должно быть больше 32 символов', () => {
    const longHeader = "Очень длинное название задачи которое превышает лимит в 32 символа и должно быть обрезано";
    
    render(
      <Item
        id="1"
        header={longHeader}
        done={false}
        onDelete={mockOnDelete}
        onToggle={mockOnToggle}
      />
    );


    const label = screen.getByText("Очень длинное название задачи ко...");
    expect(label).toBeInTheDocument();
    expect(label.textContent?.length).toBe(35); 
    expect(label.textContent).toMatch(/\.\.\.$/);
    expect(label.textContent).not.toBe(longHeader);
  });

  it('название не должно быть пустым', () => {
    render(
      <Item
        id="1"
        header=""
        done={false}
        onDelete={mockOnDelete}
        onToggle={mockOnToggle}
      />
    );

    expect(screen.getByText("Без названия")).toBeInTheDocument();
  });

  it('нельзя удалять невыполненные задачи', () => {
    render(
      <Item
        id="1"
        header="Невыполненная задача"
        done={false}
        onDelete={mockOnDelete}
        onToggle={mockOnToggle}
      />
    );

    const deleteButton = screen.getByTestId("delete-button");
    expect(deleteButton).toBeDisabled();
    expect(deleteButton).toHaveTextContent("Заблокировано");
  });

  it('можно удалять выполненные задачи', async () => {
    render(
      <Item
        id="1"
        header="Выполненная задача"
        done={true}
        onDelete={mockOnDelete}
        onToggle={mockOnToggle}
      />
    );

    const deleteButton = screen.getByTestId("delete-button");
    expect(deleteButton).not.toBeDisabled();
    expect(deleteButton).toHaveTextContent("Удалить");

    userEvent.click(deleteButton);
    await waitFor(() => {
    expect(mockOnDelete).toHaveBeenCalledWith("1");
    })
  });
  });