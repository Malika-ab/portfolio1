import React from "react";
import { Link } from "react-router-dom";
import profileImg from "../assets/profile.jpeg";

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <img
          src={profileImg}
          alt="Photo de profil de Malika Aboussabr"
          className="profile-avatar"
        />

        <p>
          Bonjour, je suis malika aboussabr Développeuse Web. Je suis passionné
          par le développement web et les nouvelles technologies. J&apos;aime
          créer des applications modernes, interactives et faciles à utiliser.
        </p>

        <Link to="/projects" className="home-btn">
          Voir mes projets
        </Link>
      </div>
    </section>
  );
}

export default Home;