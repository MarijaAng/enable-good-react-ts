import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "../../components/button/Button";
import { SectionSplit } from "../../components/sectionSplit/SectionSplit";
import styles from "./Project.module.scss";
import { GoDownload } from "react-icons/go";
import { ProgressBar } from "../../components/onboarding/progressBar/ProgressBar";
import { Card } from "../../components/card/Card";
import { faCheckCircle } from "@fortawesome/free-regular-svg-icons";
import { ImpactSection } from "../../components/impactSection/ImpactSection";
import { ImpactSectionCards2 } from "../../data/cardsData";
import { ImageLibrary } from "../../components/profile/imageLibrary/ImageLibrary";
import { Link, useParams } from "react-router-dom";
import { useDataStore } from "../../store/useDataStore";
import { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { Join } from "../../components/joinSection/Join";

export const Project = () => {
  const { isAuthenticated } = useAuthStore();
  const { id } = useParams<{ id: string }>();
  const projects = useDataStore((s) => s.projects);
  const project = projects.find((p) => p.id === id);

  const [progressStep, setProgressStep] = useState(0);
  const totalSteps = 5;

  if (!project) return <p>Project not found.</p>;

  const increaseProgress = () => {
    setProgressStep((prev) => Math.min(prev + 1, totalSteps));
  };

  return (
    <div className="container">
      <div className={styles.project}>
        <SectionSplit
          ratio="50-50"
          left={
            <>
              <h1>{project.name}</h1>
              <div className={styles.projectInfo}>
                <div>
                  <h5>Location:</h5>
                  <p>{project.location}</p>
                </div>
                <div>
                  <h5>{`Start Date: ${project.startDate}`}</h5>
                  <p>Estimated Completion: December 2026</p>
                </div>
                <div>
                  <h5>Team Contacts:</h5>
                  <ul>
                    {project.teamContacts.map((contact) => (
                      <li key={contact.name}>
                        {contact.name} - {contact.company}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className={styles.uploadContainer}>
                <p>Documents & Reports</p>
                <Button
                  variant="primary-green"
                  radius="full"
                  padding="padding-sm"
                >
                  <GoDownload />
                </Button>
              </div>

              {isAuthenticated ? (
                <div className={styles.buttonsActions}>
                  <Button variant="primary-green" onClick={increaseProgress}>
                    Increase progress
                  </Button>
                  <Link to="/submitDocuments">
                    <Button variant="outline-green">Submit document</Button>
                  </Link>
                </div>
              ) : (
                <Button variant="primary-green">Contact NGO</Button>
              )}
            </>
          }
          right={
            <>
              <div className={styles.bannerImageContainer}>
                <img src={project.imageUrl} alt={project.name} />
                {isAuthenticated && (
                  <div className={styles.progressBar}>
                    <ProgressBar
                      percentagePosition="inline"
                      currentStep={progressStep}
                      totalSteps={5}
                    />
                  </div>
                )}
              </div>
            </>
          }
          leftClassName={styles.itemsPosition}
        />
        <SectionSplit
          left={
            <Card backgroundColor="var(--color-green)" color="#fff">
              <div className="cardBody">
                <h1>CARE ORGANIZATION</h1>
                <p>Empowering communities to lift themselves out of poverty.</p>
                <div className={styles.viewProfileButton}>
                  <Button variant="primary-yellow">View Profile</Button>
                </div>
              </div>
            </Card>
          }
          right={
            <Card backgroundColor="var(--color-blue)" color="#fff">
              <div className="cardBody">
                <h1>STARBUCKS CORPORATION</h1>
                <p>Empowering communities to lift themselves out of poverty.</p>
                <div className={styles.viewProfileButton}>
                  <Button variant="primary-yellow">View Profile</Button>
                </div>
              </div>
            </Card>
          }
        />
        <div>
          <h2>Project Overview</h2>
          <p>{project.longDescription}</p>
        </div>
        <SectionSplit
          ratio="70-30"
          left={
            <>
              <h2>Goals & Objectives</h2>
              <div>
                <div className={styles.mission}>
                  <FontAwesomeIcon icon={faCheckCircle} fontSize={"1.5rem"} />
                  <p>
                    Train 10,000 farmers in climate-smart agricultural
                    techniques
                  </p>
                </div>
                <div className={styles.mission}>
                  <FontAwesomeIcon icon={faCheckCircle} fontSize={"1.5rem"} />
                  <p>
                    Introduce agroforestry practices across 2,000 hectares of
                    farmland
                  </p>
                </div>
                <div className={styles.mission}>
                  <FontAwesomeIcon icon={faCheckCircle} fontSize={"1.5rem"} />
                  <p>
                    Improve soil health and water retention through regenerative
                    farming
                  </p>
                </div>
                <div className={styles.mission}>
                  <FontAwesomeIcon icon={faCheckCircle} fontSize={"1.5rem"} />
                  <p>Promote female leadership in farming communities</p>
                </div>
                <div className={styles.mission}>
                  <FontAwesomeIcon icon={faCheckCircle} fontSize={"1.5rem"} />
                  <p>
                    Establish local resource centers for farming education and
                    seed banks
                  </p>
                </div>
              </div>
            </>
          }
          right={
            <div className="roundedImage">
              <img src="/images/cocacola.jpg" alt="project Image" />
            </div>
          }
          rightClassName="centeredItems"
        />
        <ImpactSection impacts={ImpactSectionCards2} />
        {isAuthenticated ? (
          <ImageLibrary />
        ) : (
          <Join
            title="To see more, join our community"
            subtitle="Or just curious how you can team up for good? Let's explore what's possible - together"
          />
        )}
      </div>
    </div>
  );
};
