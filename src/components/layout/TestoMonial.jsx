import Card from "../ui/Card";
import Rating from "../ui/Rating";
import People from "../ui/People";
import img1 from "../../assets/users-img/user1.webp";
import img2 from "../../assets/users-img/user2.webp";
import img3 from "../../assets/users-img/user3.webp";
import img4 from "../../assets/users-img/user1.webp";
import img5 from "../../assets/users-img/user2.webp";
import img6 from "../../assets/users-img/user3.webp";
import style from "./Testomonial.module.css";

const TestoMonial = () => {
  const data = [
    {
      id: 0,
      rate: 4,
      body: "The platform's intuitive design has streamlined our workflow and boosted team productivity by 40%. The automation features are game-changing.",
      isTop: true,
      img: img1,
      name: "Sarah Williams",
      role: "Product Manager",
      company: "TechFlow Inc.",
    },
    {
      id: 1,
      rate: 5,
      body: "Outstanding customer support and feature-rich platform. The analytics dashboard provides incredible insights that have transformed our decision-making process completely.",
      isTop: false,
      img: img2,
      name: "Michael Chen",
      role: "CEO & Founder",
      company: "DataDrive Solutions",
    },
    {
      id: 2,
      rate: 3,
      body: "Outstanding customer support and feature-rich platform. The analytics dashboard provides incredible insights that have transformed our decision-making process completely.",
      isTop: false,
      img: img3,
      name: "Emma Rodriguez",
      role: "Operations Director",
      company: "CloudSync Corp",
    },
    {
      id: 3,
      rate: 4,
      body: "Outstanding customer support and feature-rich platform. The analytics dashboard provides incredible insights that have transformed our decision-making process completely.",
      isTop: false,
      img: img4,
      name: "James Parker",
      role: "Team Lead",
      company: "AgileWorks",
    },
    {
      id: 4,
      rate: 2,
      body: "Outstanding customer support and feature-rich platform. The analytics dashboard provides incredible insights that have transformed our decision-making process completely.",
      isTop: false,
      img: img5,
      name: "Lisa Thompson",
      role: "Security Specialist",
      company: "SecureBase",
    },
    {
      id: 5,
      rate: 5,
      body: "Outstanding customer support and feature-rich platform. The analytics dashboard provides incredible insights that have transformed our decision-making process completely.",
      isTop: false,
      img: img6,
      name: "David Kim",
      role: "Growth Manager",
      company: "ScaleUp Digital",
    },
  ];

  return (
    <>
      <div>
        <div className="container p-4">
          <div className="text-white text-center">
            <h6>TESTOMONIAL</h6>
            <h1>Testimonials</h1>
            <p>
              Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
              consectetur velit
            </p>
          </div>
          <div className="row">
            {data.map((d) => {
              return (
                <Card key={d.id} className="col-lg-4">
                  <div
                    className={`rounded-4 p-4 mb-4 text-white ${style.border}`}
                    style={{ background: "#1f283d" }}
                  >
                    <Card.Header className="">
                      <Rating rate={d.rate} />
                    </Card.Header>
                    <Card.Body className={`py-4 fs-3 mb-2 ${style.font}`}>
                      {d.body}
                    </Card.Body>
                    <Card.Footer className={`py-4 d-flex gap-4 align-items-center ${style.borderTop}`}>
                        <div >
                          <People user={d.img} className={`${style.user}`} />
                        </div>
                      <div className={` ${style.font}`}>
                        <h5 className="fw-bolder">{d.name}</h5>
                        <h6 className="">{d.role}</h6>
                        <h6 className=""> {d.company}</h6>
                      </div>
                    </Card.Footer>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};
export default TestoMonial;
