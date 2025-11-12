import { useState } from "react";
import styles from "./DropdownSelect.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronUp, faChevronDown } from "@fortawesome/free-solid-svg-icons";

type Option = {
  label: string;
  value: string;
};

type DropdownSelectProps = {
  title: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
};

export const DropdownSelect = ({
  title,
  options,
  value,
  onChange,
}: DropdownSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedLabel =
    options.find((opt) => opt.value === value)?.label || title;

  return (
    <div className={styles.selectContainer}>
      <button
        type="button"
        className={styles.selectButton}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <p>{selectedLabel}</p>
        <FontAwesomeIcon icon={isOpen ? faChevronUp : faChevronDown} />
      </button>

      {isOpen && (
        <ul className={styles.dropdownList}>
          {options.map((opt) => (
            <li
              key={opt.value}
              className={`${styles.dropdownItem} ${
                value === opt.value ? styles.selected : ""
              }`}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
