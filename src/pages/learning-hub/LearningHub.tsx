import { Button } from "../../components/button/Button";
import { ButtonSelect } from "../../components/buttonSelect/ButtonSelect";
import { SectionSplit } from "../../components/sectionSplit/SectionSplit";
import { Testimonials } from "../../components/testimonials/Testimonials";
import { VideoPlayer } from "../../components/videoPlayer/VideoPlayer";
import { useAuthStore } from "../../store/useAuthStore";
import styles from "./LearningHub.module.scss";

export const LearningHub = () => {
  const { isAuthenticated } = useAuthStore();
  return (
    <>
      <div className="container">
        <SectionSplit
          left={
            <>
              <h1>Not Sure Where to Start?</h1>
              <p>
                No worries — we've got you. Whether you're new to ESG or looking
                to deepen your impact, our Learning Hub is your go-to resource.
                Explore everything from beginner-friendly ESG 101s to
                in-depth toolkits, case studies, and real-world success stories.
                It's all designed to help companies and NGOs take meaningful
                steps — at your own pace, on your own terms.
              </p>

              <h4>Overview:</h4>
              <p>
                Overview: Enable Good is a purpose-driven platform connecting
                companies and NGOs through transparent, strategic ESG
                partnerships. By streamlining discovery, alignment, and
                certification, it helps businesses achieve sustainability goals
                while amplifying NGO impact. The platform blends joyful design,
                storytelling, and user-centered tools to inspire trust, action,
                and lasting change.
              </p>
            </>
          }
          right={
            <VideoPlayer
              imageUrl="/images/videoPerson.png"
              description="New here? Let’s dive in."
            />
          }
        />
        <div className={styles.options}>
          <h2>Pick Your Path to Impact</h2>
          <ButtonSelect
            title="Format"
            options={["Guides Project Type", "Videos", "Tools", "Explainers"]}
          />
          <ButtonSelect
            title="For"
            options={["Companies", "NGOs", "Just exploring"]}
          />
          <ButtonSelect
            title="ESG Pillar"
            options={["Environmental", "Social", "Governance"]}
          />
        </div>
        <div className={styles.videoRecommend}>
          <h3>Recommended for You</h3>
          <p>Bite-sized articles</p>
          <div className={styles.videos}>
            <VideoPlayer
              imageUrl="/images/videoPerson1.png"
              description="How to Start an ESG-Aligned Project"
              className={styles.videoPlayerWide}
            />
            <VideoPlayer
              imageUrl="/images/videoPerson2.png"
              description="ESG Myths Busted: What Really Matters"
              className={styles.videoPlayerWide}
            />
            <VideoPlayer
              imageUrl="/images/videoPerson3.png"
              description="Why ESG Partnerships Matter"
              className={styles.videoPlayerWide}
            />
            <VideoPlayer
              imageUrl="/images/videoPerson1.png"
              description="ESG Myths Busted: What Really Matters"
              className={styles.videoPlayerWide}
            />
          </div>
        </div>
      </div>
      {!isAuthenticated && (
        <>
          <div className={styles.callToAction}>
            <SectionSplit
              left={
                <>
                  <h2>Ready to Put Your Learning Into Practice?</h2>
                  <p>
                    Join impact Enable Good and be part of a growing community
                    creating meaningful change through strategic partnerships.
                  </p>
                  <Button variant="primary-green">Join Now</Button>
                </>
              }
              right={
                <div className={styles.imageContainer}>
                  <img src="/images/meeting.png" alt="meeting" />
                </div>
              }
              leftClassName={styles.callToActionLeft}
              rightClassName={styles.callToActionRight}
            />
          </div>
          <Testimonials />
        </>
      )}
    </>
  );
};
