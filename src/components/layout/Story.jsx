import style from "./Story.module.css";
import { GoTrophy } from "react-icons/go";
import { IoPeopleOutline } from "react-icons/io5";
import { BsLightbulb } from "react-icons/bs";
import { AiOutlineGlobal } from "react-icons/ai";
import Detail from "../ui/Detail";

const Story = () => {
  const data = [
    {
      id: 0,
      title: "Expert Network",
      heading:
        "Curabitur arcu erat accumsan id imperdiet et porttitor at sem proin eget tortor risus.",
      Icon: IoPeopleOutline,
    },
    {
      id: 1,
      title: "Innovative Sessions",
      heading:
        "Praesent sapien massa convallis a pellentesque nec egestas non nisi cras ultricies ligula.",
      Icon: BsLightbulb,
    },
    {
      id: 2,
      title: "Global Reach",
      heading:
        "Donec sollicitudin molestie malesuada vivamus magna justo lacinia eget consectetur sed.",
      Icon: AiOutlineGlobal,
    },
  ];
  return (
    <>
      <div className={` h-100 text-white ${style.bgColor}`}>
        <div className={`container ${style.bgColor}`}>
          <div className="row position-relative ">
            <div className=" col-6 pt-5 mt-5 w-50 position-relative ">
              <img
                src="https://bootstrapmade.com/content/demo/Eventia/assets/img/events/showcase-8.webp"
                alt=""
                className="w-100  object-fit-cover rounded-4"
              />
              <div
                className="d-flex gap-4 position-absolute "
                style={{ top: "50%", left: "4%" }}
              >
                <div
                  className="mb-5 px-3 d-inline-flex flex-column rounded-4 align-items-center"
                  style={{ background: "#22d3ee", color: "#1c2c50" }}
                >
                  <h2>12+</h2>
                  <p>Years of Excellence</p>
                </div>
                <Detail
                  heading="Award Winning"
                  Icon={GoTrophy}
                  detail="Best Conference Organizer 2025"
                />
              </div>
            </div>
            <div className="col-6 p-4">
              <div>
                <h6 className="text-uppercase fw-bolder text-primary ">
                  Discover Our Story
                </h6>
                <h3 className="fs-3 fw-bolder">
                  Crafting Memorable Conference Experiences Since 2014
                </h3>
                <p className="py-3">
                  Nulla porttitor accumsan tincidunt vestibulum ac diam sit amet
                  quam vehicula elementum sed sit amet dui. Vivamus suscipit
                  tortor eget felis porttitor volutpat.
                </p>
              </div>
              <div className="">
                {data.map((d) => {
                  return (
                    <Detail
                      key={d.id}
                      heading={d.title}
                      detail={d.heading}
                      Icon={d.Icon}
                    />
                  );
                })}
              </div>
            </div>
            <div className="col d-flex justify-content-around mb-2 p-3 rounded-4" style={{background:"#22d3ee",color:"var(--surface-color)"}}>
              <div className="d-flex  align-items-center border-end ">
                <div className="p-4 me-3 rounded-3" style={{background:"color-mix(in srgb, var(--contrast-color), transparent 85%)"}}>
                  <GoTrophy   size={30}/>
                </div>
                <div className="pe-5">
                  <h3>280</h3>
                  <p>Events Organized</p>
                </div>
              </div>
              <div className="d-flex justify-content-center border-end align-items-center">
                <div className="p-4 me-3 rounded-3" style={{background:"color-mix(in srgb, var(--contrast-color), transparent 85%)"}}>
                <IoPeopleOutline size={30}/></div>
                <div className="pe-5">
                  <h3>520</h3>
                  <p>Guest Speakers</p>
                </div>
              </div>
              <div className="d-flex justify-content-center border-end align-items-center">
                <div className="p-4 me-3 rounded-3" style={{background:"color-mix(in srgb, var(--contrast-color), transparent 85%)"}}>
                <BsLightbulb size={30}/></div>
                <div className="pe-5">
                  <h3>45K</h3>
                  <p>Total Attendees</p>
                </div>
              </div>
              <div className="d-flex justify-content-center align-items-center">
                <div className="p-4 me-3 rounded-3" style={{background:"color-mix(in srgb, var(--contrast-color), transparent 85%)"}}>
                <AiOutlineGlobal size={30}/></div>
                <div className="pe-5">
                  <h3>35</h3>
                  <p>Venue Partners</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Story;
