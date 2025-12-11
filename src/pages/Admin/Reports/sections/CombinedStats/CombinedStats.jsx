import React, { useEffect, useState } from "react";
import { mockAppointments } from "../../../../../data/constant";
import styles from "./style.module.scss";

const CombinedStats = ({ year, selectedMonth }) => {
  const [monthlyAppointments, setMonthlyAppointments] = useState([]);
  const [monthlyNewPatients, setMonthlyNewPatients] = useState([]);
  const [completionForSelected, setCompletionForSelected] = useState({ total: 0, completed: 0, ratio: 0 });

  useEffect(() => {
    computeAllFromMock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year]);

  useEffect(() => {
    computeCompletionForSelected(selectedMonth);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMonth, monthlyAppointments]);

  const computeAllFromMock = () => {
    const appBuckets = Array.from({ length: 12 }, (_, i) => ({ month: i + 1, total: 0, completed: 0 }));
    const firstSeen = {};

    mockAppointments.forEach((apt) => {
      if (!apt.appointmentDate) return;
      const d = new Date(apt.appointmentDate);
      const aptYear = d.getUTCFullYear();
      if (aptYear !== year) return;

      const mIndex = d.getUTCMonth();
      const month = mIndex + 1;

      appBuckets[mIndex].total += 1;
      if (apt.status === "completed") appBuckets[mIndex].completed += 1;

      const pid = apt.patientId;
      if (!pid) return;
      if (!firstSeen[pid] || firstSeen[pid] > month) {
        firstSeen[pid] = month;
      }
    });

    const patientBuckets = Array.from({ length: 12 }, (_, i) => ({ month: i + 1, totalNew: 0 }));
    Object.values(firstSeen).forEach((m) => {
      if (m >= 1 && m <= 12) patientBuckets[m - 1].totalNew += 1;
    });

    setMonthlyAppointments(appBuckets);
    setMonthlyNewPatients(patientBuckets);
    computeCompletionForSelected(selectedMonth, appBuckets);
  };

  const computeCompletionForSelected = (month, appsData) => {
    const apps = appsData || monthlyAppointments;
    if (!month) {
      setCompletionForSelected({ total: 0, completed: 0, ratio: 0 });
      return;
    }
    const m = apps.find((x) => x.month === month) || { total: 0, completed: 0 };
    const ratio = m.total ? (m.completed / m.total) * 100 : 0;
    setCompletionForSelected({ total: m.total, completed: m.completed, ratio });
  };

  if (!monthlyAppointments.length || !monthlyNewPatients.length) {
    return <div className={styles.loading}>Loading...</div>;
  }

  const maxValue = Math.max(
    ...monthlyAppointments.map((m) => Math.max(m.completed || 0, 0)),
    ...monthlyNewPatients.map((m) => m.totalNew || 0),
    1
  );

  // Y-axis ticks
  const yAxisSteps = 5;
  const yAxisTicks = Array.from({ length: yAxisSteps + 1 }, (_, i) => ({
    value: Math.round((maxValue / yAxisSteps) * i),
    percent: (i / yAxisSteps) * 100,
  }));

  return (
    <div className={styles.combined__container}>
      <div className={styles.combined__chart}>
        <h4>Completed Appointments (bars) & New Patients (bars) — {year}</h4>
        
        <div style={{ display: "flex", gap: "16px" }}>
          {/* Y-axis labels */}
          <div style={{ display: "flex", flexDirection: "column-reverse", justifyContent: "space-between", width: "40px", paddingTop: "16px", fontSize: "12px", color: "#999" }}>
            {yAxisTicks.map((tick, idx) => (
              <div key={idx} style={{ textAlign: "right", lineHeight: "1" }}>
                {tick.value}
              </div>
            ))}
          </div>

          {/* Chart area */}
          <div style={{ flex: 1 }}>
            <div className={styles.chart__bars} style={{ height: 300, position: "relative", display: "flex", alignItems: "flex-end" }}>
              {/* Grid lines */}
              {yAxisTicks.map((tick, idx) => (
                <div
                  key={`grid-${idx}`}
                  style={{
                    position: "absolute",
                    bottom: `${tick.percent}%`,
                    left: 0,
                    right: 0,
                    borderBottom: idx === 0 ? "2px solid #333" : "1px solid #eee",
                    pointerEvents: "none",
                  }}
                />
              ))}

              {/* Bars */}
              {monthlyAppointments.map((m) => {
                const newP = monthlyNewPatients.find((n) => n.month === m.month) || { totalNew: 0 };
                return (
                  <div key={m.month} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, height: "100%", paddingBottom: "8px" }}>
                    <div style={{ display: "flex", alignItems: "flex-end", height: "100%", gap: "6px", justifyContent: "center" }}>
                      <div
                        className={styles.bar__completed}
                        style={{
                          height: `${(m.completed / maxValue) * 240}px`,
                          width: "20px",
                          backgroundColor: "#4CAF50",
                        }}
                        title={`M${m.month} completed: ${m.completed}`}
                      />
                      <div
                        className={styles.bar__new}
                        style={{
                          height: `${(newP.totalNew / maxValue) * 240}px`,
                          width: "20px",
                          backgroundColor: "#2196F3",
                        }}
                        title={`M${m.month} new patients: ${newP.totalNew}`}
                      />
                    </div>
                    <span className={styles.month__label} style={{ fontSize: "12px", marginTop: "4px" }}>M{m.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className={styles.chart__legend} style={{ marginTop: "16px" }}>
          <div><span className={styles.legend__swatch} style={{background:'#4CAF50', display: 'inline-block', width: '12px', height: '12px', marginRight: '6px'}}/> Completed Appointments</div>
          <div><span className={styles.legend__swatch} style={{background:'#2196F3', display: 'inline-block', width: '12px', height: '12px', marginRight: '6px'}}/> New Patients</div>
        </div>
      </div>

      <div className={styles.combined__side}>
        <h4>{selectedMonth ? `Month ${selectedMonth} Completion Rate` : `Select a month to see completion rate`}</h4>

        <div className={styles.donut__card}>
          <svg width="140" height="140" className={styles.donut__svg}>
            <circle cx="70" cy="70" r="50" className={styles.donut__bg} />
            <circle
              cx="70"
              cy="70"
              r="50"
              className={styles.donut__progress}
              style={{
                strokeDasharray: 2 * Math.PI * 50,
                strokeDashoffset: (1 - ((completionForSelected.ratio || 0) / 100)) * 2 * Math.PI * 50,
                transform: "rotate(-90deg)",
                transformOrigin: "70px 70px"
              }}
            />
          </svg>
          <div className={styles.donut__center}>
            <span className={styles.percent__value}>
              {selectedMonth ? `${(completionForSelected.ratio || 0).toFixed(1)}%` : "—"}
            </span>
            <span className={styles.percent__label}>
              {selectedMonth ? `${completionForSelected.completed}/${completionForSelected.total}` : "No month selected"}
            </span>
          </div>
        </div>

        <div style={{marginTop:12}}>
          <small>Tip: choose month in the top control to update this donut.</small>
        </div>
      </div>
    </div>
  );
};

export default CombinedStats;