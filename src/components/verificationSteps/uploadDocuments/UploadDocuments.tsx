import { SectionSplit } from "../../sectionSplit/SectionSplit";
import { UploadField } from "../../uploadField/UploadField";

export const UploadDocuments = () => {
  return (
    <SectionSplit
      ratio="50-50"
      left={
        <>
          <p>
            Gather and submit key compliance files - ESG reports, audited
            financial statements, impact reports, and any legal or environmental
            certifications you hold.
          </p>
          <p>
            Consider also uploading - sustainability roadmaps, code of conduct,
            board diversity statements, environmental impact assessments, and
            anti-corruption policies to bolster your submission.
          </p>
        </>
      }
      right={
        <UploadField uploadType="Drag and drop your report file or click to browse" />
      }
      leftClassName="flexCenter"
    />
  );
};
