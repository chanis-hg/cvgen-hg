import { describe, expect, it } from "vitest";
import { EMPTY_DATA } from "../data/model";
import {
  shortUrl,
  waHref,
  displayUrl,
  kindOf,
  missingImportant,
  stepForCheck,
  hasCvContent,
  hasFigures,
  isEmail,
  isPhone,
  isUrl,
  mailHref,
  runChecks,
  telHref,
  toHref,
  validateIdentity,
} from "../lib/validate";

describe("field validators", () => {
  it("validates emails", () => {
    expect(isEmail("aicha@exemple.com")).toBe(true);
    expect(isEmail("aicha@exemple")).toBe(false);
    expect(isEmail("aicha exemple.com")).toBe(false);
  });
  it("validates phones with Beninese and international formats", () => {
    expect(isPhone("+229 01 97 00 00 00")).toBe(true);
    expect(isPhone("97000000")).toBe(true);
    expect(isPhone("12")).toBe(false);
    expect(isPhone("abcdefghij")).toBe(false);
  });
  it("validates urls with or without protocol", () => {
    expect(isUrl("github.com/aicha")).toBe(true);
    expect(isUrl("https://monsite.bj")).toBe(true);
    expect(isUrl("pas un lien")).toBe(false);
  });
  it("builds links", () => {
    expect(toHref("github.com/a")).toBe("https://github.com/a");
    expect(toHref("http://x.com")).toBe("http://x.com");
    expect(displayUrl("https://github.com/a/")).toBe("github.com/a");
  });
  it("builds a mailto only from a real address", () => {
    expect(mailHref("aicha@exemple.com")).toBe("mailto:aicha@exemple.com");
    expect(mailHref("  aicha@exemple.com  ")).toBe("mailto:aicha@exemple.com");
    expect(mailHref("aicha@exemple")).toBe(null);
    expect(mailHref("")).toBe(null);
  });
  it("strips spacing and punctuation out of a tel: link", () => {
    expect(telHref("+229 01 97 00 00 00")).toBe("tel:+2290197000000");
    expect(telHref("97 00 00 00")).toBe("tel:97000000");
    expect(telHref("(229) 01-97-00-00-00")).toBe("tel:2290197000000");
    expect(telHref("12")).toBe(null);
    expect(telHref("")).toBe(null);
  });
});

describe("validateIdentity", () => {
  it("flags required fields", () => {
    expect(validateIdentity(EMPTY_DATA)).toEqual({
      firstName: "required",
      lastName: "required",
      jobTitle: "required",
      email: "required",
    });
  });
  it("flags invalid optional fields only when filled", () => {
    const errors = validateIdentity({
      ...EMPTY_DATA,
      firstName: "A",
      lastName: "B",
      jobTitle: "C",
      email: "a@b.cc",
      phone: "12",
      github: "oups",
    });
    expect(errors).toEqual({ phone: "invalid", github: "invalid" });
  });
});

describe("runChecks", () => {
  const full = {
    ...EMPTY_DATA,
    firstName: "A",
    lastName: "B",
    jobTitle: "Dev",
    email: "a@b.cc",
    phone: "97000000",
    summary: "x".repeat(100),
    education: [{ id: "1" }],
    experiences: [{ id: "2" }],
    skills: [{ id: "a" }, { id: "b" }, { id: "c" }],
    photo: "data:image/jpeg;base64,AA",
  };
  it("passes everything for a complete CV", () => {
    expect(runChecks(full, { pages: 1, region: "benin" }).every((c) => c.ok)).toBe(true);
  });
  it("counts a project as experience", () => {
    const checks = runChecks({ ...full, experiences: [], projects: [{ id: "p" }] });
    expect(checks.find((c) => c.id === "experience").ok).toBe(true);
  });
  // Un CV de deux pages n'est pas un défaut : la règle a été retirée, et
  // elle ne doit pas revenir par une autre porte.
  it("never judges a CV on its number of pages", () => {
    expect(runChecks(full, { pages: 3 }).some((c) => c.id === "pages")).toBe(false);
    expect(runChecks(full).some((c) => c.id === "pages")).toBe(false);
  });
  it("stays quiet about figures until something is described", () => {
    expect(runChecks(full).some((c) => c.id === "figures")).toBe(false);
  });
  it("asks for a figure once a mission is described without one", () => {
    const described = {
      ...full,
      experiences: [{ id: "2", description: "Correction des anomalies signalées." }],
      projects: [],
    };
    expect(runChecks(described).find((c) => c.id === "figures").ok).toBe(false);
  });
  it("accepts a figure found in an experience or a project", () => {
    const withFigure = {
      ...full,
      experiences: [{ id: "2", description: "Correction de 20 anomalies." }],
      projects: [],
    };
    expect(runChecks(withFigure).find((c) => c.id === "figures").ok).toBe(true);
    expect(
      hasFigures({
        ...full,
        experiences: [{ id: "2", description: "Sans chiffre." }],
        projects: [{ id: "p", description: "Utilisé par 30 étudiants." }],
      }),
    ).toBe(true);
  });
  it("only asks for a photo in Benin mode", () => {
    const noPhoto = { ...full, photo: null };
    expect(runChecks(noPhoto, { region: "international" }).some((c) => c.id === "photo")).toBe(false);
    expect(runChecks(noPhoto, { region: "benin" }).find((c) => c.id === "photo").ok).toBe(false);
  });
});

describe("hasCvContent", () => {
  it("rejects an empty CV", () => {
    expect(hasCvContent(EMPTY_DATA)).toBe(false);
  });
  it("rejects a CV with only a name", () => {
    expect(hasCvContent({ ...EMPTY_DATA, firstName: "Aïcha", lastName: "DOSSOU" })).toBe(false);
  });
  it("rejects content without a name", () => {
    expect(hasCvContent({ ...EMPTY_DATA, summary: "Étudiante en informatique." })).toBe(false);
  });
  it("accepts a name with one section", () => {
    expect(hasCvContent({ ...EMPTY_DATA, firstName: "Aïcha", jobTitle: "Développeuse" })).toBe(true);
  });
});

describe("missingImportant", () => {
  const full = {
    firstName: "Aïcha",
    lastName: "DOSSOU",
    jobTitle: "Développeuse web",
    email: "a@example.com",
    phone: "+229 01 97 00 14 22",
    summary: "x".repeat(120),
    education: [{ id: "e" }],
    certifications: [],
    experiences: [{ id: "x" }],
    projects: [],
    skills: [{ id: "a" }, { id: "b" }, { id: "c" }],
    languages: [],
    photo: "data:,",
  };

  it("lets a complete CV through without a word", () => {
    expect(missingImportant(runChecks(full))).toEqual([]);
  });

  // Ce qui améliore un CV ne doit pas bloquer quelqu'un au téléchargement :
  // seule l'absence de l'essentiel mérite qu'on l'arrête.
  it("stays quiet about what only improves a CV", () => {
    const thin = { ...full, summary: "", skills: [], photo: null };
    expect(missingImportant(runChecks(thin, { region: "benin" }))).toEqual([]);
  });

  it("names what stops a recruiter from acting", () => {
    const bare = { ...full, email: "", phone: "", experiences: [], projects: [] };
    const ids = missingImportant(runChecks(bare)).map((c) => c.id);
    expect(ids).toContain("email");
    expect(ids).toContain("phone");
    expect(ids).toContain("experience");
  });

  it("points each gap at the step that fixes it", () => {
    expect(stepForCheck("email")).toBe(0);
    expect(stepForCheck("summary")).toBe(0);
    expect(stepForCheck("education")).toBe(1);
    expect(stepForCheck("experience")).toBe(1);
    expect(stepForCheck("skills")).toBe(2);
    expect(stepForCheck("inconnu")).toBe(0);
  });
});

describe("nature of each check", () => {
  // Le principe : un triangle d'alerte ne se pose que sur ce que l'outil
  // constate objectivement. Un conseil qu'il ne sait pas vérifier — ou dont
  // le seuil relève du jugement — n'a pas à être présenté comme un défaut.
  it("marks as a defect only what the tool can actually verify", () => {
    for (const id of ["name", "title", "email", "phone", "education", "experience", "photo"])
      expect(kindOf(id), id).toBe("fix");
  });

  it("marks advice as advice", () => {
    for (const id of ["summary", "skills", "figures"]) expect(kindOf(id), id).toBe("tip");
  });

  // « Un résultat chiffré » est irréductiblement un conseil : le test se
  // trompe dans les deux sens, donc il ne doit jamais porter d'alerte.
  it("keeps the figures check out of the defect list for good reason", () => {
    expect(kindOf("figures")).toBe("tip");
    expect(hasFigures({ experiences: [{ description: "React 18" }], projects: [] })).toBe(true);
    expect(
      hasFigures({
        experiences: [{ description: "Clôture ramenée de trois semaines à huit jours" }],
        projects: [],
      }),
    ).toBe(false);
  });

  it("gives every check a nature", () => {
    const all = runChecks(
      { ...EMPTY_DATA, experiences: [{ id: "x", description: "Accueil." }] },
      { region: "benin" },
    );
    for (const c of all) expect(["fix", "tip"], c.id).toContain(c.kind);
  });

  // Tout ce qui bloque le téléchargement doit être un défaut : on
  // n'interrompt personne pour un conseil.
  it("never blocks a download on a piece of advice", () => {
    const bare = { ...EMPTY_DATA, experiences: [{ id: "x", description: "Accueil." }] };
    for (const c of missingImportant(runChecks(bare, { region: "benin" })))
      expect(kindOf(c.id), c.id).toBe("fix");
  });
});

describe("waHref", () => {
  it("builds an international wa.me link", () => {
    expect(waHref("+229 01 97 00 00 00", "benin")).toBe("https://wa.me/2290197000000");
    expect(waHref("00229 97 00 00 00", "international")).toBe("https://wa.me/22997000000");
  });
  it("assumes Benin only in Benin mode", () => {
    expect(waHref("97 00 00 00", "benin")).toBe("https://wa.me/22997000000");
    expect(waHref("97 00 00 00", "international")).toBeNull();
    expect(waHref("abc", "benin")).toBeNull();
  });
});

describe("shortUrl", () => {
  it("leaves a normal address alone and cuts a very long one", () => {
    expect(shortUrl("https://wura-cv.vercel.app/")).toBe("wura-cv.vercel.app");
    const long = shortUrl(
      "https://www.figma.com/proto/OiXQKhofngRnMe3F98zqaa/FarmFresh-Benin?node-id=53-124",
    );
    expect(long.length).toBe(44);
    expect(long.endsWith("…")).toBe(true);
  });
});
