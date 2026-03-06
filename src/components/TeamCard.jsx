/**
 * TeamCard component - Displays information for a single college basketball team
 * Shows: School Name, Mascot Name, and Location (City, State)
 */
function TeamCard({ team }) {
  const location = `${team.city.trim()}, ${team.state}`;
  const mascot = team.name || 'N/A';

  return (
    <div className="team-card">
      <h3>{team.school}</h3>
      <p><strong>Mascot:</strong> {mascot}</p>
      <p><strong>Location:</strong> {location}</p>
    </div>
  );
}

export default TeamCard;
