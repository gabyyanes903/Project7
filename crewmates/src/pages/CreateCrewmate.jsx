import { useState } from "react";
import { supabase } from "../client";
import "./CreateCrewmate.css";
import crewmates from "../assets/crewmates.png";

const CreateCrewmate = () => {
  const [crewmate, setCrewmate] = useState({
    name: "",
    color: "",
    speed: "",
    role: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCrewmate((prev) => ({ ...prev, [name]: value }));
  };

  const selectAttribute = (field, value) => {
    setCrewmate((prev) => ({ ...prev, [field]: value }));
  };

  const createCrewmate = async (e) => {
    e.preventDefault();

    await supabase
      .from("Crewmates")
      .insert({
        name: crewmate.name,
        color: crewmate.color,
        speed: crewmate.speed,
        role: crewmate.role,
      })
      .select();

    window.location = "/gallery";
  };

  return (
    <div className="create-container">
      <img src={crewmates} alt="crewmates" className="create-img" />

      <h1>Create a New Crewmate</h1>

      <form className="create-form">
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

        <input type="submit" value="Create Crewmate" onClick={createCrewmate} />
      </form>
    </div>
  );
};

export default CreateCrewmate;
