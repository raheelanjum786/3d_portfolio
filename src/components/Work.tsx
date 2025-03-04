import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    id: 1,
    title: "BuildWare",
    stack: "Full Stack PHP",
    tools: "Javascript, Laravel, PHP, MySQL",
    image: "/images/Buildware.png",
  },
  {
    id: 2,
    title: "Cravy",
    stack: "MERN",
    tools: "React, Node.js, Express, MongoDB, ThreeJs, GSAP",
    image: "/images/Cravy.png",
  },
  {
    id: 3,
    title: "ShareWellNow",
    stack: "MERN & NextJS",
    tools: "React, NextJs, Express, MySql",
    image: "/images/Sharewell.png",
  },
  {
    id: 4,
    title: "Lahore.online",
    stack: "MERN",
    tools: "React, Node.js, Express, PHP, Bootstrap, MySQL",
    image: "/images/LahoreOnline.png",
  },
  {
    id: 5,
    title: "Lofty Logix",
    stack: "MERN",
    tools: "React, Node.js",
    image: "/images/Lofty.png",
  },
  {
    id: 6,
    title: "Carer Finder",
    stack: "MERN",
    tools: "React, Node.js, ExpressJS, MySQL",
    image: "/images/CarerFinder.png",
  }
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;
    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true,
        pinType: !ScrollTrigger.isTouch ? "transform" : "fixed",
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      duration: 40,
      delay: 0.2,
    });
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{index + 1}</h3>
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.stack}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;