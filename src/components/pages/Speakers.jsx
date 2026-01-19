import Card from "../ui/Card";

import img1 from "../../assets/users-img/user1.webp";
import img2 from "../../assets/users-img/user2.webp";
import img3 from "../../assets/users-img/user3.webp";
import img4 from "../../assets/users-img/user1.webp";
import img5 from "../../assets/users-img/user2.webp";
import img6 from "../../assets/users-img/user3.webp";

import style from "./Speaker.module.css";

const Speakers = () => {
  const profiles = [
    {
      id: 1,
      image: img1,
      name: "Michael Torres",
      role: "Founder & CEO",
      company: "LaunchPad Ventures",
      title: "From Idea to Series A: The Startup Journey",
      description:
        "Temporibus autem quibusdam et aut officiis debitis rerum necessitatibus saepe eveniet voluptates.",
      ctaText: "View Full Profile",
    },
    {
      id: 2,
      image: img2,
      name: "Michael Torres",
      role: "Founder & CEO",
      company: "LaunchPad Ventures",
      title: "From Idea to Series A: The Startup Journey",
      description:
        "Temporibus autem quibusdam et aut officiis debitis rerum necessitatibus saepe eveniet voluptates.",
      ctaText: "View Full Profile",
    },
    {
      id: 3,
      image: img3,
      name: "Michael Torres",
      role: "Founder & CEO",
      company: "LaunchPad Ventures",
      title: "From Idea to Series A: The Startup Journey",
      description:
        "Temporibus autem quibusdam et aut officiis debitis rerum necessitatibus saepe eveniet voluptates.",
      ctaText: "View Full Profile",
    },
    {
      id: 4,
      image: img4,
      name: "Michael Torres",
      role: "Founder & CEO",
      company: "LaunchPad Ventures",
      title: "From Idea to Series A: The Startup Journey",
      description:
        "Temporibus autem quibusdam et aut officiis debitis rerum necessitatibus saepe eveniet voluptates.",
      ctaText: "View Full Profile",
    },
    {
      id: 5,
      image: img5,
      name: "Michael Torres",
      role: "Founder & CEO",
      company: "LaunchPad Ventures",
      title: "From Idea to Series A: The Startup Journey",
      description:
        "Temporibus autem quibusdam et aut officiis debitis rerum necessitatibus saepe eveniet voluptates.",
      ctaText: "View Full Profile",
    },
    {
      id: 6,
      image: img6,
      name: "Michael Torres",
      role: "Founder & CEO",
      company: "LaunchPad Ventures",
      title: "From Idea to Series A: The Startup Journey",
      description:
        "Temporibus autem quibusdam et aut officiis debitis rerum necessitatibus saepe eveniet voluptates.",
      ctaText: "View Full Profile",
    },
  ];

  return (
    <section style={{ background: "#1c2c50" }} className="py-5">
      <div className="container text-white">
   
        <div className="text-center mb-5">
          <h6 className="text-uppercase text-primary">
            Featured Speakers
          </h6>
          <h2 className="fw-bold">Featured Speakers</h2>
          <p
            className="text-white-50 mx-auto"
            style={{ maxWidth: "720px" }}
          >
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit. Sed ut perspiciatis unde omnis iste natus error
            sit voluptatem accusantium doloremque laudantium.
          </p>
        </div>

      
        <div className="row g-3">
          {profiles.map((e) => (
            <Card
              key={e.id}
              className={`col-lg-4 col-md-6 col-sm-12 ${style.card} `}
            >
           
              <Card.Header className="p-0">
                <img
                  src={e.image}
                  alt={e.name}
                  className="img-fluid object-fit-cover rounded-top"
                  style={{ height: "220px", width: "100%" }}
                />
              </Card.Header>

            
              <Card.Body>
                <h5 className="fw-bold mb-1">{e.name}</h5>
                <p className="text-white-50 mb-0">{e.role}</p>
                <p className="text-white-50 small">{e.company}</p>

                <h6 className="fw-semibold mt-3">
                  {e.title}
                </h6>
                <p className="small text-white-50">
                  {e.description}
                </p>
              </Card.Body>

           
              <Card.Footer className="bg-transparent border-0">
                <button className="btn btn-outline-light btn-sm">
                  {e.ctaText}
                </button>
              </Card.Footer>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speakers;
