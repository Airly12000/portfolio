// import type { Route } from "./+types/home";
import "react";
import Navbar from "~/components/Navbar";
import Socials from "~/components/Socials";
import Email from "~/components/Email";
import Introduction from "~/sections/Introduction/Introduction";
import About from "~/sections/About/About";
import Experience from "~/sections/Experience/Experience";
import Projects from "~/sections/Projects/Projects";
import Contact from "~/sections/Contact/Contact";
import Modal from "~/components/Modal";

// export function meta({}: Route.MetaArgs) {
//   return [
//     { title: "New React Router App" },
//     { name: "description", content: "Welcome to React Router!" },
//   ];
// }

export default function Home() {
  return (
    <div>
      <div className=" bg-color col-dark-text w-100 h-100 overflow-y-auto">
        <Navbar />
        <Socials />
        <Email />
        <div className="container pt-100 w-100 h-100 overflow-y-auto overflow-x-hidden">
          <Introduction />
          <About />
          <Experience />
          <Projects />
          <Contact />
          <nav className="d-flex justify-content-center flex-column text-center bg-color h-55 align-items-center">
            <span>Design by Brittany Chiang.</span>
            <span>
              Built by <span className="col-green">Agbesi-Ntibrey Francis Junior</span>
            </span>
          </nav>
        </div>
      </div>
      <Modal />
    </div>
  );
}
