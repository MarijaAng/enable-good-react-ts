import { MediaPosts } from "../../components/mediaPosts/MediaPosts";
import { RecommendedMatches } from "../../components/recommendedMatches/RecommendedMatches";
import { SectionSplit } from "../../components/sectionSplit/SectionSplit";
import { useAuthStore } from "../../store/useAuthStore";
import styles from "./Welcome.module.scss";

export const Welcome = () => {
  const { user } = useAuthStore();
  return (
    <div className={styles.welcomePage}>
      <h2>{`Welcome, ${user?.organizationName}!`}</h2>
      <SectionSplit
        ratio="70-30"
        left={<MediaPosts />}
        right={<RecommendedMatches />}
      />
    </div>
  );
};
