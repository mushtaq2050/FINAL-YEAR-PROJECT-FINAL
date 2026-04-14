import "./ProgressTracker.css";

export default function ProgressTracker({ steps = [] }) {
  const totalSteps = steps.length;

  const completedSteps = steps.filter(
    (step) => step.status === "completed"
  ).length;

  const progressPercentage =
    totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  return (
    <div className="progress-tracker">
      <div className="progress-tracker-header">
        <h2>Pipeline Progress</h2>
        <span className="progress-tracker-text">
          {progressPercentage}% Completed
        </span>
      </div>

      <div className="progress-tracker-bar">
        <div
          className="progress-tracker-fill"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      <div className="progress-tracker-steps">
        <h3>Steps</h3>

        {steps.length === 0 ? (
          <p>No progress steps available.</p>
        ) : (
          steps.map((step, index) => (
            <div key={index} className={`tracker-step ${step.status}`}>
              <span className="tracker-step-name">{step.name}</span>
              <span className="tracker-step-status">{step.status}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}