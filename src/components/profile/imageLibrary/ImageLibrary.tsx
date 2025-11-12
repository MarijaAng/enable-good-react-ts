import styles from "./ImageLibrary.module.scss";

const imagesList = [
  "/images/imageLibrary1.png",
  "/images/imageLibrary2.png",
  "/images/imageLibrary3.png",
  "/images/imageLibrary4.png",
];

export const ImageLibrary = () => {
  return (
    <div className={styles.imageLibrary}>
      <div className="sectionTitle">
        <h2>The 10 most impactful photos</h2>
        <p className={styles.subtitle}>from CARE’s 2024 global image library</p>
      </div>
      <div className={styles.imagesContainer}>
        {imagesList.map((image, index) => (
          <div className={styles.imageBox} key={index}>
            <img src={image} alt={`image ${index}`} />
          </div>
        ))}
      </div>
    </div>
  );
};
