import "./Home.css";
import crewmates from "../assets/crewmates.png";
import ufo from "../assets/ufo.png";

const Home = () => {
  return (
    <div className="home-container">
      <h1>Welcome to the Crewmate Creator!</h1>
      <p>
        Here is where you can create your very own set of crewmates before
        sending them off into space!
      </p>

      <div className="home-images">
        <img src={crewmates} alt="crewmates" className="crewmates-img" />
        <img src={ufo} alt="ufo" className="ufo-img" />
      </div>
    </div>
  );
};

export default Home;
