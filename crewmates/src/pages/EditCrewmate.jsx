import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../client";
import "./EditCrewmate.css";

const EditCrewmate = () => {
  const { id } = useParams();

  const [crewmate, setCrewmate] = useState({
    name: "",
    color: "",
    speed: "",
    role: "",
  });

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCrewmate((prev) => ({ ...prev, [name]: value }));
  };

  const selectAttribute = (field, value) => {
    setCrewmate((prev) => ({ ...prev, [field]: value }));
  };

  const updateCrewmate = async (e) => {
    e.preventDefault();

    await supabase
      .from("Crewmates")
      .update({
        name: crewmate.name,
        color: crewmate.color,
        speed: crewmate.speed,
        role: crewmate.role,
      })
      .eq("id", id);

    window.location = `/crewmate/${id}`;
  };

  return (
    <div className="edit-container">
     
      <h1>Edit Your Crewmate</h1>

      <form className="edit-form">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={crewmate.name}
          onChange={handleChange}
        />

        <label>Speed (mph)</label>
        <input
          type="number"
          name="speed"
          value={crewmate.speed}
          onChange={handleChange}
        />

        <label>Color</label>
        <div className="options-row">
          {[
            "Red",
            "Green",
            "Blue",
            "Purple",
            "Yellow",
            "Orange",
            "Pink",
            "Rainbow",
          ].map((c) => (
            <button
              type="button"
              key={c}
              className={crewmate.color === c ? "option selected" : "option"}
              onClick={() => selectAttribute("color", c)}
            >
              {c}
            </button>
          ))}
        </div>

        <label>Role</label>
        <div className="options-row">
          {["Engineer", "Pilot", "Medic", "Scout"].map((r) => (
            <button
              type="button"
              key={r}
              className={crewmate.role === r ? "option selected" : "option"}
              onClick={() => selectAttribute("role", r)}
            >
              {r}
            </button>
          ))}
        </div>

        <input type="submit" value="Save Changes" onClick={updateCrewmate} />
      </form>
    </div>
  );
};

export default EditCrewmate;
