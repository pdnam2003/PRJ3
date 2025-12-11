import React, { useState } from "react";

import styles from "./style.module.scss";
import RevenueChart from "./sections/RevenueChart/RevenueChart";
import CombinedStats from "./sections/CombinedStats/CombinedStats";

const Reports = () => {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);
  const [month, setMonth] = useState(null);

  const months = [
    { value: null, label: "All Year" },
    { value: 1, label: "January" },
    { value: 2, label: "February" },
    { value: 3, label: "March" },
    { value: 4, label: "April" },
    { value: 5, label: "May" },
    { value: 6, label: "June" },
    { value: 7, label: "July" },
    { value: 8, label: "August" },
    { value: 9, label: "September" },
    { value: 10, label: "October" },
    { value: 11, label: "November" },
    { value: 12, label: "December" },
  ];

  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  return (
    <div className={styles.reports__container}>
      <div className={styles.reports__header}>
        <h1>Reports & Statistics</h1>
        <p>Revenue & Monthly Statistics</p>
      </div>

      <div className={styles.reports__controls}>
        <label>
          <strong>Year:</strong>
          <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>

        <label>
          <strong>Month (for detail):</strong>
          <select
            value={month || ""}
            onChange={(e) => setMonth(e.target.value ? Number(e.target.value) : null)}
          >
            {months.map((m) => (
              <option key={m.value || "all"} value={m.value || ""}>
                {m.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.reports__section}>
        <h2 className={styles.reports__section__title}>Revenue (Last 12 months)</h2>
        <RevenueChart year={year} />
      </div>

      <div className={styles.reports__section}>
        <h2 className={styles.reports__section__title}>
          Monthly: Completed Appointments & New Patients
        </h2>
        <CombinedStats year={year} selectedMonth={month} />
      </div>
    </div>
  );
};

export default Reports;
