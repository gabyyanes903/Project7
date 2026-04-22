import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../client";
import outline from "../assets/outline.png";
import "./Detail.css";

const Detail = () => {
  const { id } = useParams();
  const [crewmate, setCrewmate] = useState(null);

  useEffect(() => {
    const fetchCrewmate = async () => {
      const { data } = await supabase
        .from("Crewmates")
        .select()
        .eq("id", id)
        .single();

      setCrewmate(data);
    };

    fetchCrewmate();
  }, [id]);

  if (!crewmate) return <p>Loading...</p>;

  const deleteCrewmate = async () => {
    await supabase.from("Crewmates").delete().eq("id", id);

    window.location = "/gallery";
  };

  return (
    <div className="detail-container">
      <h1>{crewmate.name}</h1>

      <img src={outline} alt="crewmate outline" className="detail-img" />

      <div className="detail-card">
        <p>
          <strong>Color:</strong> {crewmate.color}
        </p>
        <p>
          <strong>Role:</strong> {crewmate.role}
        </p>
        <p>
          <strong>Speed:</strong> {crewmate.speed} mph
        </p>

        {crewmate.speed > 10 && (
          <p className="warning">
            ⚠️ This crewmate is moving suspiciously fast...
          </p>
        )}

        {crewmate.speed < 3 && (
          <p className="slow-warning">🐌 This crewmate is kind of slow…</p>
        )}

        <div className="detail-buttons">
          <Link to={`/edit/${crewmate.id}`} className="edit-btn">
            Edit Crewmate
          </Link>

          <button className="delete-btn" onClick={deleteCrewmate}>
            Delete Crewmate
          </button>
        </div>
      </div>
    </div>
  );
};

export default Detail;
