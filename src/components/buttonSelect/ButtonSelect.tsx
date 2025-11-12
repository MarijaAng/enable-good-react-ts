import { useState } from "react";
import styles from "./ButtonSelect.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

type ButtonSelectProps = {
  title?: string;
  options: string[];
  onChange?: (selected: string[]) => void;
};

export const ButtonSelect = ({
  title,
  options,
  onChange,
}: ButtonSelectProps) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleOption = (option: string) => {
    let newSelected: string[];
    if (selected.includes(option)) {
      newSelected = selected.filter((o) => o !== option);
    } else {
      newSelected = [...selected, option];
    }
    setSelected(newSelected);
    onChange?.(newSelected);
  };

  return (
    <div className={styles.container}>
      {title && (
        <button className={styles.title} disabled>
          {title} <FontAwesomeIcon icon={faChevronRight} />
        </button>
      )}

      {options.map((option) => (
        <button
          key={option}
          onClick={() => toggleOption(option)}
          className={`${styles.option} ${
            selected.includes(option) ? styles.selected : ""
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};
