
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import OXYLOGO from "../assets/img/oxyglobal.webp";
import SocialMediaLinks from "./SocialMediaLinks";
import { publicRoutes } from "../route-manifest";

import {
  MapPin,
  Mail,
  Building2,
  Globe,
  Users,
  Layers3,
  MessageSquareQuote,
  Boxes,
  PhoneCall,
  ArrowUp,
} from "lucide-react";

// HELPLINE DETAILS
const HELPLINE_NUMBER = "040 4189 7778";
const HELPLINE_LINK = "tel:+914041897778";

// ECOSYSTEM LINKS
const footerEcosystemLinks = [
  { label: "ASKOXY.AI", href: "https://www.askoxy.ai/" },
  { label: "BLOGS", href: "https://www.askoxy.ai/myblogs" },
  { label: "JOBS", href: "https://www.askoxy.ai/viewjobdetails/default/ALL" },
  { label: "RADHAI", href: "https://www.askoxy.ai/radhAI" },
  { label: "OXYNEWS", href: "https://www.askoxy.ai/oxynews" },
  { label: "OXYJOURNEYS", href: "https://www.oxyjourneys.com/" },
  { label: "BUY GOLD & SILVER", href: "https://www.oxygold.ai/" },
  { label: "LENDER", href: "https://www.user.oxyloans.com/register" },
  { label: "BORROWER", href: "https://www.user.oxyloans.com/borrower_register" },
  { label: "OXYBRICKS", href: "https://www.oxybricks.world/interact/register/" },
  { label: "STUDY ABROAD", href: "https://www.askoxy.ai/studyabroad" },
  { label: "BHARATH AI STORE", href: "https://www.askoxy.ai/bharath-aistore" },
  { label: "TVRADHAKRISHNA.COM", href: "https://tvradhakrishna.com/" },
  { label: "OXYCHAIN", href: "http://bmv.money:2750/" },
  { label: "OXYFINSERV", href: "https://www.oxyfinserv.com/" },
  { label: "OXYLOANS", href: "https://oxyloans.com/" },
  { label: "DRAMA.MONEY", href: "https://drama.money/" },
  { label: "OXYTALENT", href: "https://www.oxytalent.com" },
  { label: "GCCMATE", href: "https://www.askoxy.ai/gccmate" },
  { label: "OXYJET", href: "https://www.oxyjet.club/" },
];

// QUICK LINKS
const quickLinks = [
  {
    label: "Team",
    href: "team",
    icon: <Users size={16} />,
  },
  {
    label: "Platforms",
    href: "platforms",
    icon: <Layers3 size={16} />,
  },
  {
    label: "4P Models",
    href: "fourp-models",
    icon: <Boxes size={16} />,
  },
  {
    label: "Testimonials",
    href: "testimonials",
    icon: <MessageSquareQuote size={16} />,
  },
];

// CRAWLABLE INTERNAL PAGES (FOR SEO & GOOGLE SITELINKS)
const internalPageLinks = [
  {
    label: "Corporate Presentations",
    to: publicRoutes.corporatePresentations,
  },
  {
    label: "4P Ecosystem Model",
    to: publicRoutes.oxy4pEcosystem,
  },
  {
    label: "OXY BFSAI Platform",
    to: publicRoutes.oxyBfsai,
  },
];

const OxyGlobalFooter: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // FOOTER NAVIGATION WITH HEADER OFFSET
  const handleFooterNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();

    const doScroll = () => {
      const target = document.getElementById(id);
      const header = document.getElementById("main-header");

      if (target) {
        const headerHeight = header
          ? header.offsetHeight
          : 90;

        const sectionTop =
          target.getBoundingClientRect().top +
          window.pageYOffset;

        const finalTop =
          sectionTop - headerHeight - 10;

        window.scrollTo({
          top: Math.max(finalTop, 0),
          behavior: "smooth",
        });
      }
    };

    if (location.pathname === "/") {
      doScroll();
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <footer
      className="
        border-t border-[#e8edf5]
        bg-white px-4 pb-8 pt-12
        text-gray-700
        sm:px-6
        md:px-10
        lg:px-16
      "
    >
      <div
        className="
          mx-auto grid max-w-7xl
          grid-cols-1 gap-10
          sm:gap-12
          md:grid-cols-3
        "
      >
        {/* ================================= */}
        {/* LEFT SECTION - COMPANY DETAILS    */}
        {/* ================================= */}

        <div>
          {/* LOGO */}
          <a
            href="#home"
            onClick={(e) =>
              handleFooterNav(e, "home")
            }
            className="inline-block"
          >
            <img
              src={OXYLOGO}
              alt="OXYGLOBAL"
              loading="lazy"
              decoding="async"
              className="
                mb-5 h-10 w-auto
                object-contain
                sm:h-12 md:h-14 lg:h-16
              "
            />
          </a>

          {/* COMPANY DESCRIPTION */}
          <p
            className="
              max-w-md text-sm
              leading-relaxed text-gray-600
            "
          >
            OXYKART TECHNOLOGIES is a global
            software technology company building
            scalable digital ecosystems connecting
            people, platforms, products, and capital
            for global innovation.
          </p>

          {/* GLOBAL OFFICES */}
          <div className="mt-5 flex items-start gap-2 text-sm">
            <Globe
              size={16}
              className="
                mt-1 shrink-0
                text-[#36A35C]
              "
            />

            <span className="leading-relaxed text-gray-600">
              We have Global Offices Across
              <br />
              <strong>
                USA, UK, UAE and Australia
              </strong>
            </span>
          </div>

          {/* SOCIAL MEDIA (TABLET & MOBILE ONLY) */}
          <SocialMediaLinks variant="footer" />
        </div>

        {/* ================================= */}
        {/* MIDDLE SECTION - QUICK LINKS      */}
        {/* ================================= */}

        <div>
          <h3
            className="
              mb-4 text-lg
              font-semibold text-gray-900
            "
          >
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            {quickLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={`#${item.href}`}
                  onClick={(e) =>
                    handleFooterNav(e, item.href)
                  }
                  className="
                    flex items-center gap-2
                    text-gray-600
                    transition-all duration-300
                    hover:translate-x-1
                    hover:text-[#2F5FAA]
                  "
                >
                  <span className="text-[#2F5FAA]">
                    {item.icon}
                  </span>

                  <span>
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* <h4 className="mb-3 mt-6 text-sm font-semibold text-gray-900">
            Explore Pages
          </h4>

          <ul className="space-y-2.5 text-sm">
            {internalPageLinks.map((page) => (
              <li key={page.to}>
                <Link
                  to={page.to}
                  className="
                    flex items-center gap-2
                    text-gray-600
                    transition-all duration-300
                    hover:translate-x-1
                    hover:text-[#2F5FAA]
                  "
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#36A35C]" />
                  <span>{page.label}</span>
                </Link>
              </li>
            ))}
          </ul> */}
        </div>

        {/* ================================= */}
        {/* RIGHT SECTION - CONTACT US        */}
        {/* ================================= */}

        <div>
          {/* CONTACT US HEADING */}
          <h3
            className="
              mb-4 text-lg
              font-semibold text-gray-900
            "
          >
            Contact Us
          </h3>

          <div className="space-y-4 text-sm">
            {/* HYDERABAD ADDRESS */}
            <div className="flex items-start gap-2">
              <MapPin
                size={16}
                className="
                  mt-1 shrink-0
                  text-[#2F5FAA]
                "
              />

              <address className="min-w-0 not-italic leading-relaxed text-gray-600 break-words">
                <span className="block font-semibold text-gray-800">
                  OXYKART TECHNOLOGIES PVT LTD,
                </span>
                Phase 9, The Annexe Phase-13, INDU FORTUNE FIELDS, CC-02,
                Ground Floor, Block-C, KPHB, Hyderabad, Telangana - 500085
              </address>
            </div>

            {/* LEGAL BUSINESS & BRAND NAME */}
            <div className="flex items-start gap-2">
              <Building2
                size={16}
                className="mt-1 shrink-0 text-[#2F5FAA]"
              />
              <div className="min-w-0 space-y-1 leading-relaxed text-gray-600">
                <p>
                  <strong className="font-semibold text-gray-800">
                    Legal Business Name:
                  </strong>{" "}
                  OXYKART TECHNOLOGIES PVT LTD
                </p>
                <p>
                  <strong className="font-semibold text-gray-800">
                    Brand Name:
                  </strong>{" "}
                  OXYGLOBAL.TECH
                </p>
              </div>
            </div>

            {/* TOLL FREE HELPLINE */}
            <a
              href={HELPLINE_LINK}
              aria-label={`Call helpline ${HELPLINE_NUMBER}`}
              className="
                flex items-center gap-2
                text-gray-600
                transition-colors duration-300
                hover:text-[#2F5FAA]
              "
            >
              <PhoneCall
                size={16}
                className="shrink-0 text-[#2F5FAA]"
              />

              <span>
                Toll Free: {HELPLINE_NUMBER}{" "}
                <span className="text-xs font-medium text-[#258344]">
                  (24/7 · 365 Days)
                </span>
              </span>
            </a>

            {/* CEO CONTACT */}
            <div className="pt-1 space-y-1.5">
             

              <a
                href="mailto:CEO@oxyglobaltech.net"
                className="
                  flex items-center gap-2
                  break-all text-gray-600
                  transition-colors duration-300
                  hover:text-[#36A35C]
                "
              >
                <Mail
                  size={16}
                  className="shrink-0 text-[#36A35C]"
                />

                <span>
                  ceo@oxyglobaltech.net
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ================================= */}
      {/* ECOSYSTEM LINKS & COPYRIGHT       */}
      {/* ================================= */}

      <div className="mx-auto mt-10 max-w-7xl border-t border-[#e8edf5] pt-8 md:mt-12">
        <nav
          aria-label="OXY Ecosystem Links"
          className="
            mx-auto flex max-w-5xl flex-wrap
            items-center justify-center
            gap-x-5 gap-y-2.5
            sm:gap-x-7
          "
        >
          {footerEcosystemLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-[11px] font-semibold
                tracking-wide text-gray-600
                transition-colors duration-200
                hover:text-[#2F5FAA]
                sm:text-xs
              "
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-6 grid grid-cols-1 items-center gap-3 border-t border-[#e8edf5] pt-5 text-center text-xs text-gray-500 sm:text-sm md:grid-cols-3">
          <p className="md:justify-self-start md:text-left">
            © {new Date().getFullYear()}{" "}
            OXYGLOBAL.TECH — All Rights Reserved
          </p>

          <p className="font-medium text-gray-600 md:justify-self-center">
            CIN : U72900TG2020PTC142391
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="
              inline-flex items-center justify-center gap-1.5
              font-semibold text-[#2F5FAA]
              transition-colors duration-200
              hover:text-[#36A35C]
              md:justify-self-end
            "
          >
            <span>Back to Top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default OxyGlobalFooter;
