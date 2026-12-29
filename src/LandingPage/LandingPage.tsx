
import React, { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";

import OxyGlobalHero from "./Mainpage";
import OxyGlobalFooter from "./Footer";
import Header from "./Header";
import PageSeo from "../components/PageSeo";
import { publicRoutes } from "../route-manifest";

const FourP = lazy(() => import("./fourP"));
const Globalpresent = lazy(() => import("./Globalpresent"));
const Services = lazy(() => import("./Services"));
const TeamPage = lazy(() => import("./Teampage"));
const Testimonials = lazy(() => import("./Testimonial"));
const PresentationsPage = lazy(() => import("./PresentationPage"));
const TollFreeHelpline = lazy(() => import("./TollFreeHelpline"));

const LandingPage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const id = decodeURIComponent(
      location.hash.replace("#", "")
    );

    const timer = window.setTimeout(() => {
      const section = document.getElementById(id);
      const header = document.getElementById("main-header");

      if (!section) return;

      const headerHeight = header
        ? header.offsetHeight
        : 90;

      const sectionTop =
        section.getBoundingClientRect().top +
        window.scrollY;

      window.scrollTo({
        top: Math.max(
          0,
          sectionTop - headerHeight - 10
        ),
        behavior: "smooth",
      });
    }, 150);

    return () => {
      window.clearTimeout(timer);
    };
  }, [location.hash, location.pathname]);

  return (
    <main className="w-full overflow-x-hidden bg-white">
      <PageSeo route={publicRoutes.home} />
      {/* HEADER */}
      <Header />

      {/* HERO */}
      <section id="home">
        <OxyGlobalHero />
      </section>

      {/* BELOW-THE-FOLD SECTIONS (LAZY LOADED) */}
      <Suspense fallback={<div className="min-h-[40vh] bg-white" />}>
        {/* PRESENTATIONS */}
        <section id="presentations">
          <PresentationsPage />
        </section>

        {/* 4P MODELS */}
        <section id="fourp-models">
          <FourP />
        </section>

        {/* PLATFORMS */}
        <section id="platforms">
          <Services />
        </section>

        {/* GLOBAL PRESENCE */}
        <section id="globalpresent">
          <Globalpresent />
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials">
          <Testimonials />
        </section>

        {/* TEAM */}
        <section id="team">
          <TeamPage />
        </section>

        {/* FLOATING HELPLINE */}
        <TollFreeHelpline variant="floating" />
      </Suspense>

      {/* FOOTER */}
      <section id="contact">
        <OxyGlobalFooter />
      </section>
    </main>
  );
};

export default LandingPage;
