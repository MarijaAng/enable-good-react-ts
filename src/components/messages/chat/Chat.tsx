import styles from "./Chat.module.scss";

export const Chat = () => {
  const messages = [
    {
      text: "Lorem ipsum proin massa proin eget dui felis malesuada ut donec massa amet at tortor arcu morbi euismod et viverra.",
      fromMe: true,
    },
    {
      text: "Lorem ipsum proin massa proin eget dui felis malesuada ut donec massa amet at tortor arcu morbi euismod et viverra.",
      fromMe: false,
    },
    {
      text: "Lorem ipsum in placerat tristique bibendum semper feugiat dignissim cursus ut morbi nisi eget elit.",
      fromMe: true,
    },
  ];

  return (
    <div className={styles.chat}>
      <div className={styles.header}>
        <div className="roundedImageSmall">
          <img src="/images/authUser.png" />
        </div>
        <div>
          <h3>Porsche</h3>
          <p>Automobile industry</p>
        </div>
      </div>

      <div className={styles.messages}>
        {messages.map((m, i) => (
          <div
            key={i}
            className={`${styles.message} ${
              m.fromMe ? styles.sent : styles.received
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div className={styles.inputBar}>
        <input type="text" placeholder="Write a message" />
      </div>
    </div>
  );
};
