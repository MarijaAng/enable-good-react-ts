import { SectionHeader } from "../../sectionHeader/SectionHeader";
import { DocumentsTable } from "../documentsTable/DocumentsTable";
import { UploadField } from "../../uploadField/UploadField";
import { Button } from "../../button/Button";
import { Link } from "react-router-dom";
import styles from "./SubmitDocument.module.scss";

export const SubmitDocument = () => {
  return (
    <SectionHeader title="Submit Document">
      <DocumentsTable />
      <div className={styles.uploadSection}>
        <UploadField uploadType="Drag and drop your report file or click to browse" />
        <Link to="/welcome">
          <Button variant="primary-green" padding="padding-ulg">
            Submit
          </Button>
        </Link>
      </div>
    </SectionHeader>
  );
};
