import styles from "./Documents.module.scss";
import { UploadField } from "../../../uploadField/UploadField";
import { RequiredDocumentsUpload } from "../../../../data/cardsData";
import { OptionalDocumentsUpload } from "../../../../data/cardsData";

export const Documents = () => {
  return (
    <div className="container">
      <div className={styles.documetsFields}>
        {RequiredDocumentsUpload.map((document, index) => (
          <UploadField
            title={document.title}
            description={document.description}
            subtitle={document.subtitle}
            uploadType={document.uploadType}
            key={index}
          />
        ))}
      </div>
      <div>
        <div>
          <h1>Upload optional docs</h1>
          <p>Documents give you credibility and help us verify your profile.</p>
        </div>
        <div className={styles.documetsFields}>
          {OptionalDocumentsUpload.map((document, index) => (
            <UploadField
              subtitle={document.subtitle}
              uploadType={document.uploadType}
              key={index}
            />
          ))}
        </div>
      </div>
      <p>
        These documents remain private unless you choose to make them public.
      </p>
    </div>
  );
};
