"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export function ScrollAnimations() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      offset: 80,
      delay: 0,
      anchorPlacement: "top-bottom",
      startEvent: "DOMContentLoaded",
    });

    return () => {
      AOS.refreshHard();
    };
  }, []);

  return null;
}