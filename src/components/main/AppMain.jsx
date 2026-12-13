import { useEffect } from "react";
import WeHelp1 from "./WeHelp_store1/WeHelp";
import PaymentPage from "./Payment_page2/PaymentPage";
import AboutUs from "./AboutUs_page3/AboutUs";
import OurPopular from "./OurFurniture_page4/OurPopural";
import AllFurniture from "./AllFurniture_page5/AllFurniture";
import OurCustomers from "./Ourcustomers_page6/OurCustomers";
import GmailBox from "./GmailBox_page7/GmailBox";

import ModlWindow from "./WeHelp_store1/ModlWindow";

const AppMain = () => {
  useEffect(() => {
    const revealItems = document.querySelectorAll("[data-reveal]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-revealed"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <WeHelp1></WeHelp1>
      <ModlWindow />
      <PaymentPage />
      <AboutUs />
      <OurPopular />
      <AllFurniture />
      <OurCustomers />
      <GmailBox />
    </>
  );
};

export default AppMain;
