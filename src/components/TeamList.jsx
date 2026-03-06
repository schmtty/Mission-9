/**
 * TeamList component - Renders a list of all team cards from the provided teams data
 */
import TeamCard from './TeamCard';

function TeamList({ teams }) {
  return (
    <div className="team-list">
      {teams.map((team) => (
        <TeamCard key={team.tid} team={team} />
      ))}
    </div>
  );
}

export default TeamList;
