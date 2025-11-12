import styles from "./Filter.module.scss";
import { useFiltersStore } from "../../store/useFiltersStore";
import { Button } from "../button/Button";
import { DropdownSelect } from "../dropdownSelect/DropdownSelect";
import { esgTypes, sdgs } from "../../pages/onboarding/schema";
import data from "../../../db.json";
import { useDataStore } from "../../store/useDataStore";

const industieOptions = () =>
  Array.from(new Set(data.projects.map((project) => project.industry))).map(
    (industry) => ({ label: industry, value: industry })
  );

const projectOptions = () =>
  Array.from(
    new Set(
      data.projects.map((project) => ({
        label: project.name,
        value: project.id,
      }))
    )
  );

const esgOptions = esgTypes.map((esg) => ({ label: esg, value: esg }));
const sdgsOptions = sdgs.map((sdg) => ({ label: sdg, value: sdg }));

export const Filter = () => {
  const { filters, setFilter, resetFilters } = useFiltersStore();
  const companies = useDataStore((c) => c.companies);
  const partnerOptions = () =>
    companies.map((company) => ({ label: company.name, value: company.id }));

  return (
    <div>
      <div className={styles.exploreFilters}>
        <div>
          <h4>Customize Your View</h4>
          <p>Use filters to explore relevant ESG collaborations</p>
        </div>
        <div className={styles.filterButtons}>
          <Button variant="outline-green" onClick={resetFilters}>
            Clear
          </Button>
          <Button variant="primary-green" onClick={() => console.log(filters)}>
            Apply
          </Button>
        </div>
      </div>
      <div className={styles.filterOptions}>
        <DropdownSelect
          title="ESG Goals"
          options={esgOptions}
          value={filters.esgGoal}
          onChange={(v) => setFilter("esgGoal", v)}
        />

        <DropdownSelect
          title="SDG Goals"
          options={sdgsOptions}
          value={filters.sdgGoal}
          onChange={(v) => setFilter("sdgGoal", v)}
        />

        <DropdownSelect
          title="Filter Industries"
          options={industieOptions()}
          value={filters.industrie}
          onChange={(v) => setFilter("industrie", v)}
        />

        <DropdownSelect
          title="Filter Projects"
          options={projectOptions()}
          value={filters.project}
          onChange={(v) => setFilter("project", v)}
        />

        <DropdownSelect
          title="Filter Partners"
          options={partnerOptions()}
          value={filters.partner}
          onChange={(v) => setFilter("partner", v)}
        />
      </div>
    </div>
  );
};
