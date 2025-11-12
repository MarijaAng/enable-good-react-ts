import { useParams } from "react-router-dom";
import { AddEventToCalendar } from "../../components/googleCalendar/AddEventToCalendar";
import { SectionSplit } from "../../components/sectionSplit/SectionSplit";
import styles from "./PartnershipRequest.module.scss";
import { useDataStore } from "../../store/useDataStore";

export const PartnershipRequest = () => {
  const { id } = useParams<{ id: string }>();
  const companies = useDataStore((s) => s.companies);
  const company = companies.find((p) => p.id === id);

  return (
    <SectionSplit
      ratio="30-70"
      left={
        <>
          <div className="roundedImage">
            <img src={company?.imageUrl} alt={company?.name} />
          </div>
          <div className={styles.companyGallery}>
            <h4>Gallery</h4>
            <div className={styles.galleryImageContainer}>
              <img src="/images/projects/project1.png" alt="Partner image" />
            </div>
            <div className={styles.galleryImageContainer}>
              <img src="/images/projects/project3.jpg" alt="Partner image" />
            </div>
            <div className={styles.galleryImageContainer}>
              <img src="/images/projects/project5.jpg" alt="Partner image" />
            </div>
            <div className={styles.galleryImageContainer}>
              <img src="/images/projects/project9.jpg" alt="Partner image" />
            </div>
            <div className={styles.galleryImageContainer}>
              <img src="/images/projects/project7.jpg" alt="Partner image" />
            </div>
          </div>
        </>
      }
      leftClassName={styles.elementsPositionLeft}
      rightClassName={styles.elementsPositionRight}
      right={
        <>
          <div className={styles.companyDescription}>
            <p>{company?.longDescription}</p>
          </div>
          <div className={styles.connectForm}>
            <h4>Connect with {company?.name}!</h4>
            <input
              type="text"
              placeholder="Your Company Name"
              id="companyName"
              name="companyName"
            />
            <input
              type="text"
              placeholder="Project Interest"
              id="projectInterest"
              name="projectInterest"
            />
            <input
              type="text"
              placeholder="Proposed Timeline"
              id="timeline"
              name="timeline"
            />
            <input
              type="text"
              placeholder="Engagement Goals"
              id="goals"
              name="goals"
            />
            <input
              type="text"
              placeholder="Message to NGO"
              id="message"
              name="message"
            />

            <AddEventToCalendar />
          </div>
          <p>
            Your details are shared only with this organization and stored
            securely.
          </p>
        </>
      }
    />
  );
};
