import React, { useEffect, useState } from "react";
import { mockAppointments } from "../../../../../data/constant";
import styles from "./style.module.scss";

const RevenueChart = ({ year }) => {
  const [data, setData] = useState([]); 
  const [loading, setLoading] = useState(true);
  const APPOINTMENT_FEE = 50000;

  useEffect(() => {
    computeFromMock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year]);

  const computeFromMock = () => {
    setLoading(true);
    try {
      const buckets = Array.from({ length: 12 }, (_, i) => ({ month: i + 1, totalRevenue: 0, appointments: 0 }));
      mockAppointments.forEach((apt) => {
        if (!apt.appointmentDate) return;
        const d = new Date(apt.appointmentDate);
        const aptYear = d.getUTCFullYear();
        if (aptYear !== year) return;
        const m = d.getUTCMonth();
        if (apt.status === "completed") {
          buckets[m].appointments += 1;
          buckets[m].totalRevenue += APPOINTMENT_FEE;
        }
      });
      setData(buckets);
    } catch (err) {
      setData(Array.from({ length: 12 }, (_, i) => ({ month: i + 1, totalRevenue: 0, appointments: 0 })));
    } finally {
      setLoading(false);
    }
  };

  const maxRevenue = Math.max(...data.map((d) => d.totalRevenue || 0), 1);
  const totalRevenue = data.reduce((sum, d) => sum + (d.totalRevenue || 0), 0);

  const formatCurrency = (value) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", minimumFractionDigits: 0 }).format(value);

  const yAxisSteps = 5;
  const yAxisTicks = Array.from({ length: yAxisSteps + 1 }, (_, i) => ({
    value: (maxRevenue / yAxisSteps) * i,
    percent: (i / yAxisSteps) * 100,
  }));

  if (loading) return <div className={styles.chart__container}>Loading...</div>;

  return (
    <div className={styles.chart__container}>
      <h3>Total Collected (completed appointments * {APPOINTMENT_FEE}) in {year}</h3>
      
      <div style={{ display: "flex", gap: "16px" }}>
        {/* Y-axis labels */}
        <div style={{ display: "flex", flexDirection: "column-reverse", justifyContent: "space-between", width: "50px", paddingTop: "16px", fontSize: "12px", color: "#999" }}>
          {yAxisTicks.map((tick, idx) => (
            <div key={idx} style={{ textAlign: "right", lineHeight: "1" }}>
              {Math.round(tick.value)}
            </div>
          ))}
        </div>

        {/* Chart area */}
        <div style={{ flex: 1 }}>
          <div className={styles.chart__bars} style={{ height: 300, position: "relative" }}>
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
            {data.map((item) => (
              <div key={item.month} className={styles.bar__wrapper} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", width: `${100 / 12}%`, height: "100%" }}>
                <div
                  className={styles.bar}
                  style={{
                    height: `${(item.totalRevenue / maxRevenue) * 240}px`,
                    width: "60%",
                    backgroundColor: "#ff9800",
                    marginBottom: "8px",
                  }}
                  title={`Month ${item.month}: ${formatCurrency(item.totalRevenue)} (${item.appointments} completed)`}
                />
                <span className={styles.month__label} style={{ fontSize: "12px", whiteSpace: "nowrap" }}>M{item.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.chart__footer}>
        Total: <strong>{formatCurrency(totalRevenue)}</strong>
      </div>
    </div>
  );
};

export default RevenueChart;