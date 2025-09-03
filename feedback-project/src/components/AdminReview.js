import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Link } from "react-router-dom";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function AdminReview() {
  const [overallScore, setOverallScore] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8079/api/feedbacks/overall")
      .then(res => res.json())
      .then(data => setOverallScore(parseFloat(data)))
      .catch(err => console.error("Failed to fetch overall score:", err));
  }, []);

  if (overallScore === null) {
    return <div style={styles.loading}>Loading chart...</div>;
  }

  const chartData = {
    labels: ["Average Score", "Remaining to Max (5.0)"],
    datasets: [
      {
        data: [overallScore, 5 - overallScore],
        backgroundColor: ["#4CAF50", "#e56e6eff"],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#333",
          font: {
            size: 14,
            family: "'Segoe UI', sans-serif"
          }
        }
      },
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>📊 Overall Feedback Summary</h2>
        <p style={styles.subtext}>This chart shows the average feedback rating out of 5.</p>
        
        <div style={styles.chartContainer}>
          <Pie data={chartData} options={chartOptions} />
        </div>

        <p style={styles.scoreText}>
          Average Rating: <strong>{overallScore.toFixed(1)} / 5</strong>
        </p>

        <div style={styles.buttonContainer}>
          <Link to="/admin">
            <button style={styles.btnPrimary}>⬅ Back to Admin Panel</button>
          </Link>
          <Link to="/">
            <button style={styles.btnSecondary}>🏠 Return Home</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// 🎨 Styles
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', sans-serif",
    padding: "30px",
  },
  card: {
    backgroundColor: "#ffffffcc",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    padding: "40px",
    width: "100%",
    maxWidth: "500px",
    textAlign: "center",
  },
  heading: {
    marginBottom: "10px",
    fontSize: "24px",
    color: "#2c3e50",
  },
  subtext: {
    marginBottom: "20px",
    fontSize: "14px",
    color: "#555",
  },
  chartContainer: {
    marginBottom: "20px",
    width: "100%",
    maxWidth: "300px",
    margin: "0 auto",
  },
  scoreText: {
    fontSize: "18px",
    marginBottom: "30px",
    color: "#333",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
  },
  btnPrimary: {
    backgroundColor: "#4CAF50",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "14px",
    cursor: "pointer",
  },
  btnSecondary: {
    backgroundColor: "#3498db",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "14px",
    cursor: "pointer",
  },
  loading: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "18px",
    fontFamily: "'Segoe UI', sans-serif"
  }
};

