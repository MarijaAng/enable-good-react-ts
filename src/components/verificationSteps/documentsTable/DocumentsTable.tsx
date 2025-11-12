import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "../../button/Button";
import styles from "./DocumentsTable.module.scss";
import { faFileLines } from "@fortawesome/free-regular-svg-icons";

export const DocumentsTable = () => {
  const documents = [
    {
      name: "Q1 Financial Report.pdf",
      uploaded: "2024-06-13",
      size: "2.5 MB",
      status: "Saved",
      lastModified: "2024-06-13",
      verification: "Pending",
    },
    {
      name: "Annual Compliance Summary.docx",
      uploaded: "2024-06-13",
      size: "2.5 MB",
      status: "Saved",
      lastModified: "2024-06-13",
      verification: "Success",
    },
    {
      name: "Market Research Analysis.pdf",
      uploaded: "2024-06-13",
      size: "2.5 MB",
      status: "Saved",
      lastModified: "2024-06-13",
      verification: "Success",
    },
    {
      name: "Product Roadmap 2025.pdf",
      uploaded: "2024-06-13",
      size: "2.5 MB",
      status: "Saved",
      lastModified: "2024-06-13",
      verification: "Pending",
    },
    {
      name: "User Journey 2023.fig",
      uploaded: "2024-06-13",
      size: "2.5 MB",
      status: "Saved",
      lastModified: "2024-06-13",
      verification: "Success",
    },
    {
      name: "Project Management Plans 2022.pdf",
      uploaded: "2024-06-13",
      size: "2.5 MB",
      status: "Saved",
      lastModified: "2024-06-13",
      verification: "Pending",
    },
  ];

  return (
    <div className={styles.wrapper}>
      <h3>Your submitted documents</h3>
      <p>View, edit and publish your uploaded reports</p>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Uploaded</th>
            <th>Size</th>
            <th>Status</th>
            <th>Last Modified</th>
            <th>Verification</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc, index) => (
            <tr key={index}>
              <td className={styles.name}>
                <span className={styles.icon}>
                  <FontAwesomeIcon icon={faFileLines} />
                </span>
                {doc.name}
              </td>
              <td>{doc.uploaded}</td>
              <td>{doc.size}</td>
              <td>
                <Button variant="outline-green" type="button">
                  {doc.status}
                </Button>
              </td>
              <td>{doc.lastModified}</td>
              <td>
                <Button
                  variant={
                    doc.verification === "Success"
                      ? "primary-green"
                      : "outline-green"
                  }
                  type="button"
                >
                  {doc.verification}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
