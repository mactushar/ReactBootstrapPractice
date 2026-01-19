import style from "./Navbar.module.css";
import { NavLink} from "react-router-dom";

import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

const Navbar = () => {
  const menu = [
    { id: 0, title: "Home", Link: "/" },
    { id: 1, title: "About", Link: "/about" },

    { id: 2, title: "Speakers", Link: "/speakers" },
  ];

  const socialLinks = [
    {
      id: 0,
      href: "https://github.com",
      Icon: FaFacebook,
    },
    {
      id: 1,
      href: "https://github.com",
      Icon: FaGithub,
    },
    {
      id: 2,
      href: "https://linkedin.com",
      Icon: FaLinkedin,
    },
    {
      id: 3,
      href: "https://twitter.com",
      Icon: FaTwitter,
    },
    {
      id: 4,
      href: "https://instagram.com",
      Icon: FaInstagram,
    },
  ];
  return (
    <>
      <div className="row mt-3 mx-auto position-fixed top-0 start-0 w-100 z-3 ">
        <div className="col">
          <nav
            className={`navbar navbar-expand-lg rounded-5 px-2 ${style.navbarCustum}`}
          >
            <div className="container-fluid">
              <a href="" className="navbar-brand fw-bold nav-link">
                Eventia
              </a>

              <div className="ms-auto d-flex gap-2 p-2 order-lg-3">
                {socialLinks.map((s) => {
                  return (
                    <a href="" key={s.id}>
                      <s.Icon size={20} />
                    </a>
                  );
                })}
              </div>

              <button
                className={`navbar-toggler ${style.customtoggler}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarContent"
              >
                <span className="navbar-toggler-icon"></span>
              </button>

              <div
                className="collapse navbar-collapse justify-content-center"
                id="navbarContent"
              >
                <ul className="navbar-nav d-flex gap-3 ">
                  {menu.map((menu) => {
                    return (
                      <li key={menu.id} className="nav-item">
                        <NavLink to={menu.Link} className="nav-link">{menu.title}</NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};
export default Navbar;
