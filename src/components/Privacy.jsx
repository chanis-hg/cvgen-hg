import { useI18n } from "../i18n";
import { PRIVACY } from "../data/privacy";
import { ABOUT, LEGAL, TERMS } from "../data/legal";
import { CONTACT_EMAIL, PORTFOLIO_URL } from "../lib/config";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import { LangToggle } from "./Landing";
import styles from "./Privacy.module.css";

const DOCS = { privacy: PRIVACY, legal: LEGAL, terms: TERMS, about: ABOUT };
const OTHER_PAGES = ["privacy", "legal", "terms", "about"];

export default function Privacy({ page = "privacy", navigate, onLang, theme, onToggleTheme }) {
  const { t, lang } = useI18n();
  const doc = DOCS[page] || PRIVACY;
  const text = doc[lang] || doc.fr;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button type="button" className={styles.back} onClick={() => navigate("home")}>
          <Icon name="back" size={20} />
          {t("nav.backHome")}
        </button>
        <div className={styles.headerRight}>
          <LangToggle lang={lang} onChange={onLang} label={t("nav.uiLang")} />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <span className={styles.logo}>{t("app.name")}</span>
        </div>
      </header>
      <main className={styles.main}>
        <h1 className={styles.title}>{text.title}</h1>
        {text.updated && <p className={styles.updated}>{text.updated}</p>}
        <p className={styles.intro}>{text.intro}</p>
        {text.sections.map((section) => (
          <section key={section.title} className={styles.section}>
            <h2 className={styles.heading}>{section.title}</h2>
            <ul className={styles.list}>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {section.links && (
              <ul className={styles.links}>
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <p className={styles.contact}>
          {text.contact}{" "}
          <a href={PORTFOLIO_URL} target="_blank" rel="noreferrer">
            {PORTFOLIO_URL.replace(/^https?:\/\//, "")}
          </a>
          {CONTACT_EMAIL && (
            <>
              {" · "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </>
          )}
        </p>
        <nav className={styles.otherPages} aria-label={t("pages.more")}>
          {OTHER_PAGES.filter((name) => name !== page).map((name) => (
            <button key={name} type="button" className={styles.otherLink} onClick={() => navigate(name)}>
              {t(`footer.${name}`)}
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
}
