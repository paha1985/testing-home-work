import { DeleteButton } from "./DeleteButton";

type Props = Task & {
  onDelete: (id: Task["id"]) => void;
  onToggle: (id: Task["id"]) => void;
};

export const Item = (props: Props) => {
    // Функция для обработки заголовка
  const getDisplayHeader = () => {
    const header = props.header || "";
    
    // Обработка пустого заголовка
    if (header.trim() === "") {
      return "Без названия";
    }
    
    // Обработка длинного заголовка (максимум 32 символа)
    if (header.length > 32) {
      return header.substring(0, 32) + "...";
    }
    
    return header;
  };

  const displayHeader = getDisplayHeader();
  return (
    <li className="item-wrapper">
      <input
        type="checkbox"
        id={props.id}
        defaultChecked={props.done}
        onChange={() => props.onToggle(props.id)}
      />
      <label htmlFor={props.id} onClick={() => props.onToggle(props.id)}>
        {props.done ? <s>{displayHeader}</s> : displayHeader}
      </label>
      <DeleteButton
        disabled={!props.done}
        onClick={() => props.onDelete(props.id)}
      />
    </li>
  );
};
