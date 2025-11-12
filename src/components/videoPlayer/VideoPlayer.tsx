import { faCirclePlay } from "@fortawesome/free-regular-svg-icons";
import styles from "./VideoPlayer.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

type VideoPlayerProps = {
  imageUrl: string;
  description: string;
  className?: string;
};

export const VideoPlayer = ({
  imageUrl,
  description,
  className,
}: VideoPlayerProps) => {
  return (
    <div className={`${styles.videoPlayer} ${className || ""}`}>
      <div className={styles.videoImage}>
        <img src={imageUrl} alt={description} />

        <p className={styles.description}>
          {description} <FontAwesomeIcon icon={faCirclePlay} />
        </p>
      </div>
    </div>
  );
};
