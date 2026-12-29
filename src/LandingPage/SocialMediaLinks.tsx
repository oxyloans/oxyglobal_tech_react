import React from "react";

type SocialMediaLinksProps = {
  variant?: "floating" | "footer";
};

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597652128696",
    bgClass: "bg-[#3B5998] hover:bg-[#324b81]",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/oxy.global/",
    bgClass:
      "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:brightness-110",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/oxyglobal-tech/home/",
    bgClass: "bg-[#0077B5] hover:bg-[#006097]",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
];

const SocialMediaLinks: React.FC<SocialMediaLinksProps> = ({
  variant = "floating",
}) => {
  if (variant === "footer") {
    return (
      <div className="mt-5 lg:hidden">
        <p className="mb-2.5 text-sm font-semibold text-gray-900">
          Follow Us
        </p>
        <div className="flex items-center gap-2.5">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit OXYGLOBAL on ${item.name}`}
              title={item.name}
              className={`
                flex h-10 w-10 items-center justify-center
                rounded-md text-white shadow-sm
                transition-transform duration-200 hover:-translate-y-0.5
                ${item.bgClass}
              `}
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <aside
      aria-label="Social media links"
      className="
        fixed left-0 top-1/2 z-[90]
        hidden -translate-y-1/2 flex-col items-start
        bg-transparent lg:flex
      "
    >
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit OXYGLOBAL on ${item.name}`}
          title={item.name}
          className={`
            flex h-10 w-10 items-center justify-center
            text-white shadow-md transition-all duration-200
            hover:w-12
            ${item.bgClass}
          `}
        >
          {item.icon}
        </a>
      ))}
    </aside>
  );
};

export default SocialMediaLinks;
