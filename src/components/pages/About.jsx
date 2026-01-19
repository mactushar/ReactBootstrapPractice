import React from "react";
import styles from "./About.module.css";
import Card from "../ui/Card";
import Button from "../ui/Button";

const About = () => {
  return (
    <>
      <div className="text-white my-3">
        <div className="text-center">
          <h3>About</h3>

          <p>
            Esse dolorum voluptatum ullam est sint nemo et est ipsa porro
            placeat quibusdam quia assumenda numquam molestias.
          </p>
          <span className="">
            {" "}
            <a href="">Home</a> / <a href="">About</a>
          </span>
        </div>
        <div className="container my-3 ">
          <Card
            className={`p-4 d-flex flex-column text-center rounded-4 bg-info ${styles.text}`}
          >
            <Card.Header>
              <Button className={`p-2 my-2 px-2 rounded-5 d-inline-block bg-primary `}>Annual Summit 2025</Button>
            </Card.Header>
            <Card.Body>
              <div>
                <h3 className="fw-bolder p-2">Shaping Tomorrow's Innovation</h3>
                <p className="p-4 ">
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit.
                </p>
              </div>
            </Card.Body>
            <Card.Footer>
              <div className="d-flex justify-content-around">
                <div>
                  <h3>4</h3>
                  <p>Days</p>
                </div>
                <div>
                  <h3>3,200+</h3>
                  <p>Guests</p>
                </div>
                <div>
                  <h3>95+</h3>
                  <p>Guests</p>
                </div>
                <div>
                  <h3>12</h3>
                  <p>Tracks</p>
                </div>
              </div>
            </Card.Footer>
          </Card>
        </div>
      </div>
    </>
  );
};

export default About;
