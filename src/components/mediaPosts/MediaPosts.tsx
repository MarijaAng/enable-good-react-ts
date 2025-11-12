import { useDataStore } from "../../store/useDataStore";
import { InputMediaPost } from "./inputMediaPost/InputMediaPost";
import styles from "./MediaPosts.module.scss";
import { PostCard } from "./postCard/PostCard";

export const MediaPosts = () => {
  const { posts } = useDataStore();
  return (
    <>
      <InputMediaPost />
      <div className={styles.divider}>sort</div>
      <div className={styles.postsContainer}>
        {posts.map((post, index) => (
          <PostCard {...post} key={index} />
        ))}
      </div>
    </>
  );
};
