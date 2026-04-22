import { Link } from "react-router-dom";
import "./CrewmateCard.css";

const CrewmateCard = ({ crewmate }) => {
  return (
    <Link to={`/crewmate/${crewmate.id}`} className="card">
      <h2>{crewmate.name}</h2>

      <div className="card-attributes">
        <p><strong>Color:</strong> {crewmate.color}</p>
        <p><strong>Speed:</strong> {crewmate.speed}</p>
        <p><strong>Role:</strong> {crewmate.role}</p>
      </div>
    </Link>
  );
};

export default CrewmateCard;