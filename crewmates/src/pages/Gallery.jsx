import { useEffect, useState } from "react";
import { supabase } from "../client";
import CrewmateCard from "../components/CrewmateCard";
import {Link} from "react-router-dom"
import "./Gallery.css";

const Gallery = () => {
  const [crewmates, setCrewmates] = useState([]);

  useEffect(() => {
    const fetchCrewmates = async () => {
      const { data } = await supabase
        .from("Crewmates")
        .select()
        .order("created_at", { ascending: false });

      setCrewmates(data);
    };

    fetchCrewmates();
  }, []);

  return (
    <div className="gallery">
      <h1>Your Crewmate Gallery</h1>

      {crewmates.length === 0 ? (
        <div className="empty-state">
          <p>You haven't made a crewmate yet!</p>
          <Link to="/create" className="create-btn">
            Create one here
          </Link>
        </div>
      ) : (
        <div className="gallery-grid">
          {crewmates.map((c) => (
            <CrewmateCard key={c.id} crewmate={c} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
