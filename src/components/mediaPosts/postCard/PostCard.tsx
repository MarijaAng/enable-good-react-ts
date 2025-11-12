import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./PostCard.module.scss";
import { faHeart, faMessage } from "@fortawesome/free-regular-svg-icons";
import { faRepeat } from "@fortawesome/free-solid-svg-icons";
import type { PostCardProps } from "../../../types/card";
import { Card } from "../../card/Card";
import { formatDistanceStrict } from "date-fns";

export const PostCard = ({
  companyName,
  userName,
  imageUrl,
  text,
  userAvatar,
  date,
}: PostCardProps) => {
  return (
    <Card>
      <div className={styles.postHeader}>
        <div className={styles.postUserInfo}>
          <img className={styles.postAvatar} src={userAvatar} alt={userName} />
          <div className={styles.postUsernames}>
            <span className={styles.postUserName}>{userName}</span>
            <span className={styles.postCompanyName}>{companyName}</span>
          </div>
        </div>
        <div>
          <span className={styles.postDate}>
            {formatDistanceStrict(date, new Date(), {
              addSuffix: true,
            })}
          </span>
        </div>
      </div>
      <div className={styles.postContent}>
        {imageUrl && (
          <img className={styles.postImage} src={imageUrl} alt="post" />
        )}
        {text && <p className={styles.postText}>{text}</p>}
      </div>
      <div className={styles.postFooter}>
        <div className={styles.postActions}>
          <button className={styles.actionButton}>
            <FontAwesomeIcon icon={faHeart} />
            Like
          </button>
          <button className={styles.actionButton}>
            <FontAwesomeIcon icon={faMessage} />
            Comment
          </button>
          <button className={styles.actionButton}>
            <FontAwesomeIcon icon={faRepeat} />
            Repost
          </button>
        </div>
      </div>
    </Card>
  );
};
