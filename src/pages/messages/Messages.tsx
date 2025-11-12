import MessageList from "../../components/messages/MessageList/MessageList";
import { Chat } from "../../components/messages/chat/Chat";
import styles from "./Messages.module.scss";

export const Messages = () => {
  return (
    <div className={styles.chatLayout}>
      <MessageList />
      <Chat />
    </div>
  );
};
