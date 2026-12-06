/* ============================================================
   BR.10 — Professional Experience

   Responsibilities:
   - Render company-centric professional experience
   - Discover company logos automatically
   - Display active employment status
   - Showcase career progression
   - Expand and collapse professional contributions
   - Highlight important achievements
   - Render animated technology carousels
   - Support future employers through data-driven rendering
============================================================ */


/* ============================================================
   01. Imports
============================================================ */

import { useId, useState } from "react";
import { Building2, ChevronDown } from "lucide-react";

import { employers } from "../../data/experience";

import "./Experience.css";


/* ============================================================
   02. Configuration

   Devicon provides technology icons through a CDN.

   Keeping the base URL in one place avoids repeating
   the complete URL for every technology.
============================================================ */

const ICON_BASE =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";


/* ============================================================
   03. Data Validation

   Ensure optional data collections are always arrays.

   This prevents rendering errors when a future employer
   does not yet have contributions, technologies or
   career progression information.
============================================================ */

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}


/* ============================================================
   04. Company Logo Discovery

   Vite automatically discovers PNG images inside the
   companies directory.

   This removes the need to manually import a new logo
   whenever another employer is added.
============================================================ */

const companyLogos = import.meta.glob(
  "../../assets/images/companies/*.png",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);


/* ============================================================
   05. Company Logo Component

   Display the original company branding.

   The employer ID determines the default image filename.
   An explicit logo filename can also be provided.

   If the image is unavailable, display a building icon
   instead of a broken image.
============================================================ */

function CompanyLogo({ employer }) {
  const filename = employer.logo || `${employer.id}.png`;

  const logo =
    companyLogos[`../../assets/images/companies/${filename}`];

  return (
    <div
      className="career-company-logo"
      aria-hidden="true"
    >
      {logo ? (
        <img
          src={logo}
          alt=""
        />
      ) : (
        <Building2 size={30} />
      )}
    </div>
  );
}


/* ============================================================
   06. Employment Status Component

   Display a green Working badge for active employment.

   The status dot is separated from the text so that
   CSS can animate it independently.

   The text and surrounding badge remain stationary.
============================================================ */

function EmploymentStatus() {
  return (
    <span className="career-status">

      {/* Animated live status indicator. */}

      <span
        className="career-status-dot"
        aria-hidden="true"
      />

      Working

    </span>
  );
}


/* ============================================================
   07. Company Technology Carousel

   Display technologies used during employment.

   Smaller technology collections remain stationary.

   Collections containing eight or more technologies
   are duplicated to create a continuous marquee.
============================================================ */

function CompanyStack({ technologies }) {
  const items = safeArray(technologies);

  /* Do not render an empty technology carousel. */

  if (items.length === 0) {
    return null;
  }

  /* Enable continuous scrolling for larger collections. */

  const loop = items.length >= 8;


  /* ----------------------------------------------------------
     Render Technology Group

     The duplicated group creates a seamless animation.

     Duplicate content is hidden from assistive technology
     to avoid announcing every technology twice.
  ---------------------------------------------------------- */

  function renderGroup(duplicate) {
    return (
      <ul
        className="career-stack-group"
        aria-hidden={duplicate || undefined}
      >
        {items.map((tech) => (
          <li
            key={tech.name}
            title={tech.usage || tech.name}
          >

            {/* Technology icon. */}

            <img
              src={ICON_BASE + tech.icon}
              alt=""
              loading="lazy"
            />

            {/* Technology name. */}

            <span>{tech.name}</span>

          </li>
        ))}
      </ul>
    );
  }


  /* ----------------------------------------------------------
     Technology Carousel Layout
  ---------------------------------------------------------- */

  return (
    <div
      className={`career-stack ${loop ? "is-looping" : ""}`}
    >
      <div className="career-stack-track">

        {/* Original technology collection. */}

        {renderGroup(false)}

        {/* Duplicate collection for seamless looping. */}

        {loop && renderGroup(true)}

      </div>
    </div>
  );
}


/* ============================================================
   08. Contribution Text Component

   Supports two contribution formats:

   1. A normal text string.
   2. An array containing normal and highlighted text.

   This allows important technologies, achievements and
   measurable outcomes to be emphasised without adding
   HTML directly inside the experience data file.
============================================================ */

function ContributionText({ item }) {

  /* Render ordinary text directly. */

  if (typeof item === "string") {
    return item;
  }

  /* Render individual text and highlighted segments. */

  return safeArray(item).map((part, index) => {

    if (typeof part === "string") {
      return part;
    }

    if (typeof part?.highlight === "string") {
      return (
        <strong key={index}>
          {part.highlight}
        </strong>
      );
    }

    /* Ignore unsupported contribution formats. */

    return null;
  });
}


/* ============================================================
   09. Career Company Component

   Each employer receives one expandable experience entry.

   Promotions provide additional career context instead
   of dividing professional contributions into separate
   experience sections.
============================================================ */

function CareerCompany({
  employer,
  initiallyOpen = false,
}) {

  /* ----------------------------------------------------------
     Component State

     Controls whether the professional contributions
     accordion is expanded or collapsed.
  ---------------------------------------------------------- */

  const [open, setOpen] = useState(initiallyOpen);

  /* Unique ID connects the accordion button to its content. */

  const id = useId();


  /* ----------------------------------------------------------
     Validate Employer Data

     Missing optional arrays are converted to empty arrays
     before accessing their length or mapping their values.
  ---------------------------------------------------------- */

  const progression = safeArray(employer.progression);

  const contributions = safeArray(employer.contributions);

  const technologies = safeArray(employer.technologies);


  return (
    <section className="career-employer">

      {/* ====================================================
         09.1 — Company Identity

         Display the company logo, name, designation,
         employment status, dates and location.
      ==================================================== */}

      <header>

        {/* Company identity — left side. */}

        <div className="career-company-identity">

          <CompanyLogo employer={employer} />

          <div className="career-company-name">

            {/* Company name and active employment badge. */}

            <div className="career-name-row">

              <h3>{employer.name}</h3>

              {employer.current && (
                <EmploymentStatus />
              )}

            </div>

            {/* Professional designation. */}

            <p>{employer.title}</p>

          </div>

        </div>


        {/* Employment information — right side. */}

        <div className="career-company-period">

          <span>{employer.period}</span>

          {employer.location && (
            <small>{employer.location}</small>
          )}

        </div>

      </header>


      {/* ====================================================
         09.2 — Career Progression

         Display promotions chronologically without
         creating separate experience entries.

         Example:
         L1 · Aug 2024 → L2 · Oct 2026
      ==================================================== */}

      {progression.length > 0 && (
        <div className="career-progression">

          {progression.map((step, index) => (
            <span key={`${step.label}-${index}`}>

              {/* Separate consecutive career milestones. */}

              {index > 0 && (
                <span aria-hidden="true">
                  {" → "}
                </span>
              )}

              {step.label} · {step.date}

            </span>
          ))}

        </div>
      )}


      {/* ====================================================
         09.3 — Responsibilities Accordion Toggle

         Clicking the button expands or collapses the
         employer's complete professional contributions.

         Accessibility attributes communicate the current
         accordion state to assistive technology.
      ==================================================== */}

      <button
        className="career-role-toggle"
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((previous) => !previous)}
      >
        <span>
          RESPONSIBILITIES &amp; CONTRIBUTIONS
        </span>

        <ChevronDown
          size={20}
          className={open ? "is-open" : ""}
          aria-hidden="true"
        />
      </button>


      {/* ====================================================
         09.4 — Expandable Professional Content

         CSS Grid controls the expand/collapse animation.

         The inert attribute prevents interaction with
         content while the accordion is collapsed.
      ==================================================== */}

      <div
        id={id}
        inert={!open}
        aria-hidden={!open}
        className={`career-role-reveal ${open ? "is-open" : ""}`}
      >
        <div className="career-role-clip">

          <div className="career-role-content">

            {/* ----------------------------------------------
               Professional Summary

               A brief introduction to the work performed
               during employment.
            ---------------------------------------------- */}

            {employer.summary && (
              <p>{employer.summary}</p>
            )}


            {/* ----------------------------------------------
               Engineering Contributions

               Showcase actual responsibilities, technical
               achievements and measurable outcomes.
            ---------------------------------------------- */}

            {contributions.length > 0 && (
              <ul className="career-contributions">

                {contributions.map((item, index) => (
                  <li key={index}>

                    <ContributionText item={item} />

                  </li>
                ))}

              </ul>
            )}


            {/* ----------------------------------------------
               Professional Technology Stack

               Display one combined technology collection
               for the entire employment period.
            ---------------------------------------------- */}

            {technologies.length > 0 && (
              <>
                <h4>TECHNOLOGIES I WORKED IN: </h4>

                <CompanyStack
                  technologies={technologies}
                />
              </>
            )}

          </div>

        </div>
      </div>

    </section>
  );
}


/* ============================================================
   10. Experience — Main Component

   Assemble the complete professional experience scene.

   The heading and footer remain stationary while the
   employer list scrolls independently.

   New employers are automatically rendered from the
   experience data file.
============================================================ */

export default function Experience() {
  const companies = safeArray(employers);

  return (
    <article
      className="career-atlas"
      aria-label="Professional experience"
    >

      {/* ====================================================
         10.1 — Section Identification
      ==================================================== */}

      <header className="career-header">

        <span>BR.10 — PROFESSIONAL JOURNEY</span>

        <span>03 / 06</span>

      </header>


      {/* ====================================================
         10.2 — Section Heading

         The highlighted portion inherits the currently
         selected environment's accent colour.
      ==================================================== */}

      <h2>
        Engineering <em>in action.</em>
      </h2>

      <p className="career-intro">
        The work behind the craft.
      </p>


      {/* ====================================================
         10.3 — Scrollable Professional History

         Additional employers can be added without
         increasing the height of the cinematic scene.

         The most recent employer is expanded by default.
      ==================================================== */}

      <div
        className="career-employers"
        tabIndex={0}
        role="region"
        aria-label="Scrollable career history"
      >
        {companies.map((employer, index) => (
          <CareerCompany
            key={employer.id}
            employer={employer}
            initiallyOpen={index === 0}
          />
        ))}
      </div>


      {/* ====================================================
         10.4 — BR.10 Footer Signature

         Maintain consistent branding across all
         cinematic portfolio sections.
      ==================================================== */}

      <footer>

        THE WORK BEHIND THE CRAFT.

        <span>
          BR.10 / BEYOND THE BINARY
        </span>

      </footer>

    </article>
  );
}


/* ============================================================
   END — PROFESSIONAL EXPERIENCE COMPONENT
============================================================ */