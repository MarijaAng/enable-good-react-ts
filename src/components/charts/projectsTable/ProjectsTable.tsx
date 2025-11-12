import { ProgressBar } from "../../onboarding/progressBar/ProgressBar";
import styles from "./ProjectsTable.module.scss";

interface Project {
  company: string;
  description: string;
  kpi: number[];
}

const projects: Project[] = [
  {
    company: "Youtube",
    description: "Project description",
    kpi: [60, 20, 80],
  },
  {
    company: "Youtube",
    description: "Project description",
    kpi: [80, 0, 50],
  },
  {
    company: "Youtube",
    description: "Project description",
    kpi: [40, 0, 70],
  },
  {
    company: "Youtube",
    description: "Project description",
    kpi: [60, 20, 80],
  },
  {
    company: "Youtube",
    description: "Project description",
    kpi: [80, 0, 50],
  },
];

export const ProjectsTable = () => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Company</th>
            <th>KPI 1</th>
            <th>KPI 2</th>
            <th>KPI 3</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project, index) => (
            <tr key={index}>
              <td>
                <h5 className={styles.company}>{project.company}</h5>
                <br />
                <p className={styles.desc}>{project.description}</p>
              </td>
              {project.kpi.map((value, index) => (
                <td key={index}>
                  <ProgressBar
                    percentagePosition="inline"
                    totalSteps={100}
                    currentStep={value}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
