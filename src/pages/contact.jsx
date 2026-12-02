
import React from "react";

function Contact() {
  return (
    <section className="contact">

      <h1>Contactez-moi</h1>

      <p className="subtitle">
        Vous avez un projet ou une question ?
        N'hésitez pas à me contacter.
      </p>

      <div className="contact-container">

        <form onSubmit={(e) => e.preventDefault()}>

          <input
            type="text"
            placeholder="Votre nom"
            required
          />

          <input
            type="email"
            placeholder="Votre adresse email"
            required
          />

          <textarea
            placeholder="Votre message"
            required
          ></textarea>

          <button type="submit">
            Envoyer le message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
