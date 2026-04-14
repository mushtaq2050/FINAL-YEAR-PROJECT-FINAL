import "./Profile.css";

export default function Profile() {
  const user = {
    fullName: "Mushtaq ul Hassan",
    email: "mushtaq@example.com",
    department: "Bioinformatics & Biotechnology",
    university: "University of the Punjab",
    totalAnalyses: 12,
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1 className="profile-title">My Profile</h1>
        <p className="profile-subtitle">
          View your account information and project activity.
        </p>
      </div>

      <div className="profile-card">
        <h2>Personal Information</h2>

        <div className="profile-info">
          <p>
            <strong>Full Name:</strong> {user.fullName}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Department:</strong> {user.department}
          </p>
          <p>
            <strong>University:</strong> {user.university}
          </p>
        </div>
      </div>

      <div className="profile-card">
        <h2>Analysis Summary</h2>

        <div className="profile-info">
          <p>
            <strong>Total Analyses:</strong> {user.totalAnalyses}
          </p>
          <p>
            <strong>Account Status:</strong> Active
          </p>
        </div>
      </div>
    </div>
  );
}