import React from "react";

function About() {
  return (
    <div className="about-page">
      <h2>About This App</h2>
      <p>
        Recipe Finder is a simple React application that uses the Spoonacular
        API to search for recipes and display detailed information.
      </p>
      <p>
        This project was created for CPIT-405 Lab 9 to practice working with
        APIs in React using <code>fetch</code>, <code>useState</code>,{" "}
        <code>useEffect</code>, and React Router.
      </p>
    </div>
  );
}

export default About;
