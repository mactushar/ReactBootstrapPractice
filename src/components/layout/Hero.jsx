import style from "./Hero.module.css";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Flex from "../ui/Flex";
import img1 from '../../assets/users-img/user1.webp'
import img2 from '../../assets/users-img/user2.webp'
import img3 from '../../assets/users-img/user3.webp'
import img4 from '../../assets/users-img/user1.webp'
import People from "../ui/People";

const user =[
 { id:0,
   img:img1
 },
 { id:1,
   img:img2
 },
 { id:2,
   img:img3
 },
 { id:3,
   img:img4
 },
 { id:4,
   img:img3
 },


]


console.log(style);

const Hero = () => {
  const url =
    "https://bootstrapmade.com/content/demo/Eventia/assets/img/events/video-3.mp4";
  return (
    <>
      <section className={`w-100 position-relative ${style.vhninty}`}>
        <video
          src={url}
          muted
          autoPlay={false}
          playsInline
          loop={false}
          className={`w-100 h-100 object-fit-cover `}
        />

        <div className={`position-absolute top-0 start-0 w-100 h-100 ${style.bgColor} opacity-75`}>
          <div
            className={`row text-white mx-auto position-relative ${style.top} `}
          >
            <div className="col-lg-6 ">
              <Card
                className={` d-inline-block p-2 px-4 rounded-5 ${style.blur} ${style.customBorder}`}
              >
                <Card.Body className={` ${style.color}`}>
                  Annual Conference 2026
                </Card.Body>
              </Card>

              <div>
                <h1 className={`py-3 fw-bold ${style.spacing}`}>
                  Innovators & Visionaries Global Forum
                </h1>
                <p className={`${style.typo}`}>
                  Innovators & Visionaries Global Forum Vivamus sagittis lacus
                  vel augue laoreet rutrum faucibus dolor auctor. Nullam quis
                  risus eget urna mollis ornare vel eu leo. Maecenas faucibus
                  mollis interdum.
                </p>
              </div>
              <div className="d-flex gap-3 ">
                <Card className={`p-3 rounded-4 ${style.btn}`}>
                  <Card.Body>
                    <div>Date</div>
                    <div>April 22-24, 2026</div>
                  </Card.Body>
                </Card>

                <Card className={`p-3 rounded-4 ${style.btn}`}>
                  <Card.Body>
                    <div>Venue</div>
                    <div>Metropolitan Center, Chicago</div>
                  </Card.Body>
                </Card>
              </div>
              <div className="d-flex gap-3">
                <Button className={`p-3 mt-3 rounded-4 ${style.btn}`}>
                  Reserve Your Spot
                </Button>
                <Button className={`p-3 mt-3 rounded-4 ${style.btn}`}>
                  View Agenda
                </Button>
              </div>
            </div>
            <div className="col-lg-6">
              <Card className={`d-inline-block rounded-3 ${style.btn}`}>
                <Card.Header
                  className={`text-center fw-bolder text-uppercase py-2`}
                >
                  Countdown to Launch
                </Card.Header>
                <Card.Body
                  
                ><div className={`p-3 d-flex gap-3 justify-content-around`}>
                  <Flex className={`${style.flex}`}>
                    <h1>95</h1>
                    <p>Days</p>
                  </Flex>
                  <Flex className={`${style.flex}`}>
                    <h1>24</h1>
                    <p>Hours</p>
                  </Flex>
                  <Flex className={`${style.flex}`}>
                    <h1>95</h1>
                    <p>Minutes</p>
                  </Flex>
                  <Flex className={`${style.flex}`}>
                    <h1>95</h1>
                    <p>Seconds</p>
                  </Flex>
                </div>
                  
                  <div className={`mx-3 p-2 px-4 rounded-3 ${style.bgColor}`}>
                    <div className="d-flex justify-content-between">
                      <div>Available Seats</div>
                      <div>156 remaining</div>
                    </div>
                    <hr className=""/>
                    <div className="d-flex justify-content-between">
                      <div>Early Access</div>
                      <div>Ends Feb 28th</div>
                    </div>
                  </div>
                </Card.Body>
                <Card.Footer className={``}>
                 <p className="text-center p-2">Featured Presenters</p>
                 <div className="d-flex justify-content-center py-3">

                    {user.map((u)=>{
                    return <People key={u.id} user={u.img} className={`${style.user} ${style.groupUser}`}/>
                   })}
                 </div>
                   
                  
                </Card.Footer>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Hero;
