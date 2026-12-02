import { Fragment } from "react";
import { CV_LABELS } from "../i18n/cv";
import { getTemplate } from "../data/templates";
import { getLayout, splitSections } from "../data/layouts";
import { groupByIssuer } from "../lib/group";
import { groupSkills, hasRecognizedCategory } from "../data/skillCategories";
import { splitTags } from "../lib/tags";
import { displayUrl, mailHref, shortUrl, telHref, toHref, waHref } from "../lib/validate";
import { ACCENTS, DENSITIES } from "../data/model";
import styles from "./CVSheet.module.css";

function dates(item, labels) {
  const start = (item.startDate || "").trim();
  const end = item.current ? labels.present : (item.endDate || "").trim();
  if (start && end) return `${start} - ${end}`;
  return start || end;
}

function Lines({ text }) {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length <= 1) return lines[0] ? <p className={styles.text}>{lines[0]}</p> : null;
  return (
    <ul className={styles.bullets}>
      {lines.map((line, i) => (
        <li key={i}>{line.replace(/^[-*]\s*/, "")}</li>
      ))}
    </ul>
  );
}

// Pictogrammes de rubrique, tracés au trait comme ceux de l'interface. Ils
// n'apparaissent que dans le style de titre « icone » et sont cachés aux
// lecteurs d'écran : le texte extrait ne change pas.
const SECTION_ICONS = {
  summary: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6",
  experience: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  education: "M12 5l10 5-10 5-10-5zM6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5",
  projects: "M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14",
  skills: "M12 4l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z",
  certifications: "M12 14a5 5 0 100-10 5 5 0 000 10zM8.5 13.5L7 21l5-3 5 3-1.5-7.5",
  languages: "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  interests: "M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z",
  qualities: "M12 3l2.4 5 5.6.7-4.1 3.9 1 5.6L12 15.5 7.1 18.2l1-5.6L4 8.7 9.6 8z",
  contact: "M5 5h14v14H5zM5 8l7 5 7-5",
};

function Section({ title, icon, children }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>
        {icon && SECTION_ICONS[icon] && (
          <span className={styles.titleIcon} aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={SECTION_ICONS[icon]} />
            </svg>
          </span>
        )}
        {title}
      </h2>
      {children}
    </section>
  );
}

function ExternalLink({ value, className, interactive = true }) {
  if (!interactive) return <span className={className}>{shortUrl(value)}</span>;
  return (
    <a href={toHref(value)} className={className} target="_blank" rel="noreferrer">
      {shortUrl(value)}
    </a>
  );
}

function CertName({ item }) {
  if (!item.link) return item.name;
  return (
    <a href={toHref(item.link)} className={styles.link} target="_blank" rel="noreferrer">
      {item.name}
    </a>
  );
}

// Chaque coordonnée porte son libellé, comme sur un CV soigné : le lecteur sait
// à quoi sert chaque ligne sans deviner. Le libellé est écrit en casse normale
// dans le texte et passé en capitales par le style, pour que l'extraction
// donne « E-mail » et non « E-MAIL ».
function contactRows(data, labels, region) {
  const name = `${data.firstName.trim()} ${data.lastName.trim()}`.trim();
  const phone = data.phone.trim();
  const rows = [
    { key: "email", label: labels.labelEmail, text: data.email.trim(), href: mailHref(data.email) },
    {
      key: "phone",
      label: data.phoneWhatsapp ? `${labels.labelPhone} / ${labels.labelWhatsapp}` : labels.labelPhone,
      text: phone,
      href: (data.phoneWhatsapp && waHref(data.phone, region)) || telHref(data.phone),
    },
    {
      key: "website",
      label: labels.labelPortfolio,
      text: displayUrl(data.website),
      href: data.website.trim() ? toHref(data.website) : null,
    },
    {
      key: "github",
      label: labels.labelGithub,
      text: displayUrl(data.github),
      href: data.github.trim() ? toHref(data.github) : null,
    },
    {
      key: "linkedin",
      label: labels.labelLinkedin,
      text: name || displayUrl(data.linkedin),
      href: data.linkedin.trim() ? toHref(data.linkedin) : null,
    },
  ];
  return rows.filter((row) => (row.key === "linkedin" ? data.linkedin.trim() : row.text));
}

function ContactBlock({ data, labels, region, interactive = true, stacked = false }) {
  const rows = contactRows(data, labels, region);
  if (!rows.length) return null;
  return (
    <ul className={stacked ? styles.contactStack : styles.contactRow}>
      {rows.map((row) => (
        <li key={row.key}>
          <span className={styles.contactLabel}>{row.label}</span>{" "}
          {row.href && interactive ? (
            <a href={row.href} className={styles.link} target="_blank" rel="noreferrer">
              {row.text}
            </a>
          ) : (
            row.text
          )}
        </li>
      ))}
    </ul>
  );
}

function TechTags({ text }) {
  const tags = splitTags(text);
  if (!tags.length) return null;
  return (
    <ul className={styles.techTags}>
      {tags.map((tag) => (
        <li key={tag} className={styles.techTag}>
          {tag}
        </li>
      ))}
    </ul>
  );
}

function NameList({ items, skillStyle }) {
  if (skillStyle === "pastilles") {
    return (
      <ul className={styles.chips}>
        {items.map((it) => (
          <li key={it.id ?? it.name} className={styles.chip}>
            {it.name}
          </li>
        ))}
      </ul>
    );
  }
  if (skillStyle === "puces") {
    return (
      <ul className={styles.bullets}>
        {items.map((it) => (
          <li key={it.id ?? it.name}>{it.name}</li>
        ))}
      </ul>
    );
  }
  return <p className={styles.text}>{items.map((it) => it.name).join(" · ")}</p>;
}

function SkillGroups({ skills, labels, skillStyle }) {
  return (
    <div className={styles.skillGroups}>
      {groupSkills(skills).map((group) => (
        <div key={group.id} className={styles.skillRow}>
          <h3 className={styles.skillLabel}>{labels.categories[group.id]}</h3>
          {skillStyle === "pastilles" ? (
            <NameList items={group.items} skillStyle="pastilles" />
          ) : (
            <p className={styles.text}>{group.items.map((it) => it.name).join(" · ")}</p>
          )}
        </div>
      ))}
    </div>
  );
}

function renderSection(name, { data, labels, template, skillStyle, skillGroups, titleStyle, interactive }) {
  const icon = titleStyle === "icone" ? name : null;
  switch (name) {
    case "summary":
      if (!data.summary.trim()) return null;
      return (
        <Section key={name} icon={icon} title={labels.summary}>
          <p className={styles.text}>{data.summary.trim()}</p>
        </Section>
      );
    case "skills": {
      if (!data.skills.length) return null;
      const title =
        template.id === "dev"
          ? labels.skillsTech
          : template.id === "hybride"
            ? labels.skillsKey
            : labels.skills;
      return (
        <Section key={name} icon={icon} title={title}>
          {skillGroups && hasRecognizedCategory(data.skills) ? (
            <SkillGroups skills={data.skills} labels={labels} skillStyle={skillStyle} />
          ) : (
            <NameList items={data.skills} skillStyle={skillStyle} />
          )}
        </Section>
      );
    }
    case "interests":
    case "qualities":
      if (!data[name].length) return null;
      return (
        <Section key={name} icon={icon} title={labels[name]}>
          <NameList items={data[name]} skillStyle={skillStyle === "pastilles" ? skillStyle : "ligne"} />
        </Section>
      );
    case "experience":
      if (!data.experiences.length) return null;
      return (
        <Section key={name} icon={icon} title={labels.experience}>
          {data.experiences.map((item) => (
            <article key={item.id} className={styles.entry}>
              <div className={styles.entryHead}>
                <h3 className={styles.entryTitle}>{item.position || item.company}</h3>
                <span className={styles.dates}>{dates(item, labels)}</span>
              </div>
              {item.position && item.company && <p className={styles.org}>{item.company}</p>}
              {item.description && <Lines text={item.description} />}
              <TechTags text={item.stack} />
            </article>
          ))}
        </Section>
      );
    case "education":
      if (!data.education.length) return null;
      return (
        <Section key={name} icon={icon} title={labels.education}>
          {data.education.map((item) => (
            <article key={item.id} className={styles.entry}>
              <div className={styles.entryHead}>
                <h3 className={styles.entryTitle}>{item.degree || item.school}</h3>
                <span className={styles.dates}>{dates(item, labels)}</span>
              </div>
              {item.degree && item.school && <p className={styles.org}>{item.school}</p>}
              {item.detail && <p className={styles.text}>{item.detail}</p>}
            </article>
          ))}
        </Section>
      );
    case "certifications":
      if (!data.certifications.length) return null;
      return (
        <Section key={name} icon={icon} title={labels.certifications}>
          {groupByIssuer(data.certifications).map((group) =>
            group.items.length > 1 ? (
              <article key={group.issuer.toLocaleLowerCase()} className={styles.certEntry}>
                <h3 className={styles.entryTitle}>{group.issuer}</h3>
                <p className={styles.text}>
                  {group.items.map((item, i) => (
                    <Fragment key={item.id}>
                      {i > 0 && " · "}
                      <CertName item={item} />
                      {item.year && ` (${item.year})`}
                    </Fragment>
                  ))}
                </p>
              </article>
            ) : (
              // The year stays inline instead of flush right. On a one-line
              // entry a right-aligned run is lifted out of the reading order,
              // and every year lands in a clump at the end of the extracted
              // text, attached to nothing a tracking system can use.
              <article key={group.items[0].id} className={styles.certEntry}>
                <h3 className={styles.entryTitle}>
                  <CertName item={group.items[0]} />
                  {group.issuer && <span className={styles.certMeta}> · {group.issuer}</span>}
                  {group.items[0].year && <span className={styles.certMeta}> · {group.items[0].year}</span>}
                </h3>
              </article>
            ),
          )}
        </Section>
      );
    case "projects": {
      if (!data.projects.length) return null;
      const featured = data.projects.filter((p) => p.featured);
      const others = data.projects.filter((p) => !p.featured);
      const entries = (list, short) =>
        list.map((item) => (
          <article key={item.id} className={`${styles.entry} ${styles.entryPlain}`}>
            <div className={styles.entryHead}>
              <h3 className={styles.entryTitle}>{item.name}</h3>
              {item.context && <span className={styles.dates}>{item.context}</span>}
            </div>
            {item.link && (
              <p className={styles.org}>
                <ExternalLink value={item.link} interactive={interactive} className={styles.link} />
              </p>
            )}
            {item.description && <Lines text={short ? item.description.split("\n")[0] : item.description} />}
            <TechTags text={item.stack} />
          </article>
        ));
      if (!featured.length) {
        return (
          <Section key={name} icon={icon} title={labels.projects}>
            {entries(data.projects, false)}
          </Section>
        );
      }
      return (
        <Fragment key={name}>
          <Section icon={icon} title={featured.length > 1 ? labels.projectsFeatured : labels.projectFeatured}>
            {entries(featured, false)}
          </Section>
          {others.length > 0 && (
            <Section icon={icon} title={labels.projectsOther}>
              {entries(others, true)}
            </Section>
          )}
        </Fragment>
      );
    }
    case "languages":
      if (!data.languages.length) return null;
      return (
        <Section key={name} icon={icon} title={labels.languages}>
          <p className={styles.text}>
            {data.languages
              .map((l) => `${l.name} (${labels.levels[l.level] ?? labels.levels[2]})`)
              .join(" · ")}
          </p>
        </Section>
      );
    default:
      return null;
  }
}

function civilLine(data, labels) {
  const parts = [];
  if (data.birthDate.trim()) {
    const place = data.birthPlace.trim() ? ` ${labels.bornIn} ${data.birthPlace.trim()}` : "";
    parts.push(`${labels.bornOn} ${data.birthDate.trim()}${place}`);
  } else if (data.birthPlace.trim()) {
    parts.push(`${labels.bornIn} ${data.birthPlace.trim()}`);
  }
  if (data.nationality.trim()) parts.push(`${labels.nationality} : ${data.nationality.trim()}`);
  if (data.maritalStatus.trim()) parts.push(`${labels.marital} : ${data.maritalStatus.trim()}`);
  return parts.join(" · ");
}

export default function CVSheet({
  data,
  templateId,
  region,
  cvLang,
  accent = "navy",
  density = "normal",
  layout: layoutId = "classique",
  titleStyle = "filet",
  skillStyle = "ligne",
  skillGroups = false,
  interactive = true,
  id,
}) {
  const template = getTemplate(templateId);
  const layout = getLayout(layoutId);
  // One custom property drives every coloured part of the sheet, so the
  // person's choice reaches the section rules, the dates and the links
  // without a class per colour.
  const tone = {
    "--doc-accent": ACCENTS[accent] ?? ACCENTS.navy,
    "--doc-scale": DENSITIES[density] ?? 1,
  };
  const labels = CV_LABELS[cvLang] || CV_LABELS.fr;
  const showBenin = region === "benin";
  const name = `${data.firstName.trim()} ${data.lastName.trim()}`.trim();
  const location = data.location.trim();
  const civil = showBenin ? civilLine(data, labels) : "";
  const ctx = { data, labels, template, skillStyle, skillGroups, titleStyle, interactive };

  // A template owns the order of its sections; a layout only decides where
  // that order is poured. Both single- and two-column layouts read from the
  // same list, so every template works under every layout.
  const { aside: asideSections, main: mainSections } = splitSections(template.sections, layout);

  const identity = (
    <>
      <h1 className={styles.name}>
        {name || <span className={styles.placeholder}>{labels.placeholderName}</span>}
      </h1>
      <p className={styles.jobTitle}>
        {data.jobTitle.trim() || <span className={styles.placeholder}>{labels.placeholderTitle}</span>}
      </p>
    </>
  );

  const locationLine = location && <p className={styles.contact}>{location}</p>;
  const contactBlock = <ContactBlock data={data} labels={labels} region={region} interactive={interactive} />;

  const sheetClass = [
    styles.sheet,
    styles[`col_${layout.col}`],
    styles[`head_${layout.header}`],
    layout.side ? styles[`side_${layout.side}`] : "",
    layout.tone ? styles[`tone_${layout.tone}`] : "",
    layout.rail ? styles.rail : "",
    layout.round ? styles.round : "",
    layout.dateCol ? styles.dateCol : "",
    styles[`title_${titleStyle}`],
  ]
    .filter(Boolean)
    .join(" ");

  const sheetProps = {
    id,
    className: sheetClass,
    style: tone,
    "data-cv-sheet": true,
    "data-template": template.id,
    "data-layout": layout.id,
  };

  // ---- two columns ---------------------------------------------------------
  // The body comes first in the DOM and the side column is placed by grid
  // area. A tracking system reads the flow, so the extracted text opens on
  // the name instead of a loose list of contact details.
  if (layout.col === "two" && asideSections.length) {
    return (
      <div {...sheetProps}>
        <div className={styles.mainCol}>
          <header className={styles.headerTwo}>{identity}</header>
          {mainSections.map((s) => renderSection(s, ctx))}
          {showBenin && <p className={styles.references}>{labels.references}</p>}
        </div>
        <aside className={styles.aside}>
          {showBenin && data.photo && <img src={data.photo} alt="" className={styles.photoLarge} />}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              {titleStyle === "icone" && (
                <span className={styles.titleIcon} aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={SECTION_ICONS.contact} />
                  </svg>
                </span>
              )}
              {labels.contact}
            </h2>
            {location && <p className={styles.contactPlace}>{location}</p>}
            <ContactBlock data={data} labels={labels} region={region} interactive={interactive} stacked />
            {civil && <p className={styles.civil}>{civil}</p>}
          </section>
          {asideSections.map((s) => renderSection(s, ctx))}
        </aside>
      </div>
    );
  }

  // ---- one column, optionally under a full-width band ---------------------
  return (
    <div {...sheetProps}>
      <header className={styles.header}>
        {layout.header === "bandPhoto" && showBenin && data.photo && (
          <img src={data.photo} alt="" className={styles.photoBand} />
        )}
        <div className={styles.headerText}>
          {identity}
          {locationLine}
          {contactBlock}
          {civil && <p className={styles.civil}>{civil}</p>}
        </div>
        {layout.header !== "bandPhoto" && showBenin && data.photo && (
          <img src={data.photo} alt="" className={styles.photo} />
        )}
      </header>
      <div className={styles.body}>
        {mainSections.map((s) => renderSection(s, ctx))}
        {showBenin && <p className={styles.references}>{labels.references}</p>}
      </div>
    </div>
  );
}
