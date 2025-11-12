import { SectionSplit } from "../../components/sectionSplit/SectionSplit";
import styles from "./About.module.scss";
import { AboutValuesCardsData } from "../../data/cardsData";
import { Card } from "../../components/card/Card";
import { SectionLayout } from "../../components/sectionLayout/SectionLayout";
import { CompaniesIcons } from "../../components/companiesIcons/CompaniesIcons";
import { Button } from "../../components/button/Button";

export const About = () => {
  return (
    <div className={styles.aboutPage}>
      <div className={styles.aboutBanner}>
        <div className="container">
          <SectionSplit
            left={
              <>
                <h2>
                  At Enable Good, we started with a simple question: What if
                  doing good didn't have to be so hard?
                </h2>
                <p>
                  We saw a world full of companies eager to make a difference —
                  not just in profits, but in people's lives and the planet's
                  future. We saw NGOs doing the hard, important work on the
                  ground, often with too few resources and too little
                  visibility. But between them, there was a gap. Too much
                  friction. Too many emails. Too many mismatched goals and
                  unclear expectations.
                </p>
                <h4>We exist to close that gap.</h4>
                <p>
                  Enable Good was built to be the bridge — a platform that makes
                  meaningful partnerships not only possible, but effortless. We
                  connect companies with NGOs who share their values, and we
                  equip both sides with the tools to collaborate, track
                  progress, and tell powerful stories of real-world impact. This
                  isn't just about checkboxes or compliance. It's about doing
                  ESG the way it was meant to be with heart, clarity, and
                  purpose.
                </p>
                <p>
                  We believe that doing good should feel good — energizing,
                  empowering, and honest. That’s why we’re here: to make the
                  good work easier, more visible, and more impactful for
                  everyone involved. Together, we can build a future where
                  purpose leads the way — one partnership at a time.
                </p>
              </>
            }
            right={
              <div className={styles.aboutImage}>
                <img src="/images/aboutUs.png" alt="aboutUs" />
              </div>
            }
            rightClassName={styles.right}
          />
        </div>
      </div>
      <div className={styles.aboutValues}>
        <SectionLayout
          title="Core Values at Enable Good"
          subtitle="Together, these values define how we show up—for each other, our partners, and the world."
        >
          <div className={styles.aboutValuesCards}>
            {AboutValuesCardsData.map((card, index) => (
              <Card key={index} className={styles.card}>
                <img src={card.imageUrl} />
                <p>{card.description}</p>
              </Card>
            ))}
          </div>
        </SectionLayout>
      </div>
      <SectionLayout>
        <SectionSplit
          left={
            <>
              <h2>The Problem We Solve</h2>
              <p>
                Today, companies are under growing pressure to show real
                progress on ESG goals. At the same time, NGOs are working
                tirelessly to create social and environmental change — but often
                struggle to connect with the right partners and secure lasting
                support. Despite shared intentions, the connection between
                businesses and NGOs is often broken:
              </p>
              <ul>
                <li>
                  Companies don't know where to start or how to find aligned,
                  trustworthy partners.
                </li>
                <li>
                  NGOs lack the visibility and tools to present their work in
                  ways companies can easily engage with.
                </li>
                <li>
                  Partnerships are often slow, one-sided, or lack long-term
                  alignment.
                </li>
                <li>
                  Reporting and impact tracking are manual, inconsistent, and
                  confusing.
                </li>
              </ul>
              <p>
                These challenges create missed opportunities, wasted time, and
                partnerships that never reach their full potential. That's why
                Enable Good exists: To make partnerships between companies and
                NGOs easier, smarter, and more impactful so both sides can focus
                on what really matters: doing good.
              </p>
            </>
          }
          right={
            <div className={styles.aboutImage}>
              <img src="/images/aboutProblem.png" alt="aboutUs" />
            </div>
          }
          rightClassName={styles.right}
        />
      </SectionLayout>
      <SectionLayout>
        <SectionSplit
          left={
            <>
              <h2>What We Offer</h2>
              <p>
                At Enable Good, we make it simple for companies and NGOs to find
                each other, work together, and create real, measurable impact.
                Our platform is designed to remove barriers, streamline
                communication, and foster partnerships rooted in shared purpose
                .
              </p>
              <ul>
                <li>Curated Matchmaking</li>
                <li>Transparent Impact Tracking</li>
                <li>Collaboration Tools</li>
                <li>А Growing Network of Good</li>
                <li>Aligned and Accountable</li>
              </ul>
              <p>
                Whether you’re a company looking to lead with action, or an NGO
                ready to scale your impact we’re here to enable good, together.
              </p>
            </>
          }
          right={
            <div className={styles.aboutImage}>
              <img src="/images/aboutOffer.png" alt="aboutUs" />
            </div>
          }
          reverse
          rightClassName={styles.right}
        />
      </SectionLayout>
      <SectionLayout>
        <SectionSplit
          left={
            <>
              <h2>Elpida Vasiliadis – Founder & CEO</h2>
              <p>
                Purpose-driven strategist. Community builder. Believer in better
                systems. Elpida leads with vision and keeps us grounded in our
                mission: making impact scalable and human.
              </p>
              <h2>Where we work</h2>
              <p>
                These challenges create missed opportunities, wasted time, and
                partnerships that never reach their full potential. That's why
                Enable Good exists: To make partnerships between companies and
                NGOs easier, smarter, and more impactful so both sides can focus
                on what really matters: doing good.
              </p>
            </>
          }
          right={
            <div className={styles.aboutImage}>
              <img src="/images/aboutPerson.png" alt="aboutUs" />
            </div>
          }
          rightClassName={styles.right}
        />
      </SectionLayout>

      <SectionLayout
        title="Impact So Far"
        titleSize="h1"
        subtitle="120+ partnerships formed between companies and NGOs"
        bgColor="var(--color-bg-secondary)"
      >
        <CompaniesIcons color="black" />
      </SectionLayout>
      <SectionLayout
        bgColor="var(--color-blue)"
        title="Ready to make a Difference?"
        titleSize="h1"
        subtitle="Or just curious how you could team up for good? Let’s explore what’s possible together."
        textColor="#fff"
      >
        <div className={styles.buttons}>
          <Button variant="outline-white">Learn More</Button>
          <Button variant="primary-yellow">Join Now</Button>
        </div>
      </SectionLayout>
    </div>
  );
};
