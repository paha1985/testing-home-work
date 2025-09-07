import { render, screen, act } from "@testing-library/react";
import { Notifier } from "src/components/Notifier";

jest.mock("../../src/utils/persist", () => ({
  loadState: jest.fn(() => undefined),
  saveState: jest.fn(),
}));


jest.useFakeTimers();

describe('Окно оповещения', () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.clearAllTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });


  it('при выполнении задачи должно появляться оповещение', () => {
    render(<Notifier open={true} task='Задача "Купить молоко" завершена' onClose={mockOnClose} />);

    expect(screen.getByText('Задача "Купить молоко" завершена')).toBeInTheDocument();
    expect(screen.getByText(/Купить молоко/)).toBeInTheDocument();
    expect(screen.getByText(/завершена/)).toBeInTheDocument();
  });

  it('одновременно может быть только одно оповещение', () => {
    const { rerender } = render(
      <Notifier 
        open={true} 
        task="Первое оповещение" 
        onClose={mockOnClose} 
      />
    );

    expect(screen.getByText("Первое оповещение")).toBeInTheDocument();
    expect(screen.queryByText("Второе оповещение")).not.toBeInTheDocument();

    rerender(
      <Notifier 
        open={true} 
        task="Второе оповещение" 
        onClose={mockOnClose} 
      />
    );

    expect(screen.getByText("Второе оповещение")).toBeInTheDocument();
    expect(screen.queryByText("Первое оповещение")).not.toBeInTheDocument();
  });

 
});