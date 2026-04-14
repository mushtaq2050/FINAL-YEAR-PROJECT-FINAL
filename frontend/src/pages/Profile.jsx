import "./Profile.css";

export default function Profile() {
  return (
    <div className="profile">
      <div className="profile-header">
        <h1 className="profile-title">My Profile</h1>
        <p className="profile-subtitle">
          View your account information and analysis history.
        </p>
      </div>

      <div className="profile-card">
        <h2>Account Information</h2>
        <div className="profile-info">
          <p><strong>Name:</strong> Mushtaq ul Hassan</p>
          <p><strong>Email:</strong> mushtaq@example.com</p>
          <p><strong>Role:</strong> Research Student</p>
        </div>
      </div>

      <div className="profile-card">
        <h2>Analysis Summary</h2>
        <div className="profile-stats">
          <div className="profile-stat-box">
            <h3>Total Analyses</h3>
            <p>12</p>
          </div>
          <div className="profile-stat-box">
            <h3>Completed</h3>
            <p>8</p>
          </div>
          <div className="profile-stat-box">
            <h3>Running</h3>
            <p>3</p>
          </div>
        </div>
      </div>

      <div className="profile-card">
        <h2>Recent Activity</h2>
        <div className="profile-table-wrapper">
          <table className="profile-table">
            <thead>
              <tr>
                <th>Genome File</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>sample_genome_1.fasta</td>
                <td>Completed</td>
                <td>2026-04-01</td>
              </tr>
              <tr>
                <td>sample_genome_2.fasta</td>
                <td>Running</td>
                <td>2026-04-03</td>
              </tr>
              <tr>
                <td>mutant_sequence.fasta</td>
                <td>Pending</td>
                <td>2026-04-05</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}