/**
 * App - Main application component for NCAA Basketball Teams website
 * Imports team data from JSON file and displays using Heading, TeamList, and TeamCard components
 */
import Heading from './components/Heading';
import TeamList from './components/TeamList';
import teamsData from './CollegeBasketballTeams.json';
import './App.css';

function App() {
  const teams = teamsData.teams;

  return (
    <div className="app">
      <Heading />
      <TeamList teams={teams} />
    </div>
  );
}

export default App;
