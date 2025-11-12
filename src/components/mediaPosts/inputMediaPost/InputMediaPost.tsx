import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "../../button/Button";
import styles from "./InputMediaPost.module.scss";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { LuFileSearch2 } from "react-icons/lu";
import { RiFileCheckLine } from "react-icons/ri";
import { useState } from "react";
import { useAuthStore } from "../../../store/useAuthStore";
import { useDataStore } from "../../../store/useDataStore";

export const InputMediaPost = () => {
  const [text, setText] = useState("");
  const { user } = useAuthStore();
  const { addPost } = useDataStore();

  const handlePost = () => {
    if (!text.trim() || !user) return;
    const newPost = {
      id: Date.now(),
      text,
      userAvatar: "images/authUser.png",
      imageUrl: "",
      companyName: "Company",
      userName: user?.organizationName,
      date: new Date().toISOString(),
    };

    addPost(newPost);
    setText("");
  };

  return (
    <div className={styles.container}>
      <input
        type="text"
        id="postText"
        name="postText"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Share the good you've been doing!"
      />
      <div className={styles.inputMediaActions}>
        <div className={styles.uploadButtons}>
          <Button variant="outline-blue" radius="md" padding="padding-sm">
            <div className={styles.buttonText}>
              <LuFileSearch2 /> Share report
            </div>
          </Button>
          <Button variant="outline-blue" radius="md" padding="padding-sm">
            <div className={styles.buttonText}>
              <RiFileCheckLine /> Submit impact update
            </div>
          </Button>
        </div>
        <Button
          variant="primary-green"
          radius="md"
          padding="padding-sm"
          onClick={handlePost}
        >
          <FontAwesomeIcon icon={faArrowRight} />
        </Button>
      </div>
    </div>
  );
};
