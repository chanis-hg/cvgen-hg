import { describe, expect, it } from "vitest";
import { groupByIssuer } from "../lib/group";
import { render, screen } from "@testing-library/react";
import CVSheet from "../components/CVSheet";
import { EMPTY_DATA } from "../data/model";

const c = (name, issuer) => ({ id: name, name, issuer });

describe("groupByIssuer", () => {
  it("puts certificates of one issuer together, whatever the case", () => {
    const groups = groupByIssuer([c("A", "Sololearn"), c("B", "Udemy"), c("C", " sololearn ")]);
    expect(groups.map((g) => [g.issuer, g.items.map((i) => i.name)])).toEqual([
      ["Sololearn", ["A", "C"]],
      ["Udemy", ["B"]],
    ]);
  });
  it("keeps certificates without issuer apart and in order", () => {
    const groups = groupByIssuer([c("A", ""), c("B", "Udemy"), c("C", "")]);
    expect(groups.map((g) => g.items.length)).toEqual([1, 1, 1]);
  });
});

describe("certifications on the sheet", () => {
  it("shows one heading per issuer with its certificates under it", () => {
    const data = {
      ...EMPTY_DATA,
      certifications: [
        { id: "1", name: "Python", issuer: "Sololearn", year: "2025", link: "" },
        { id: "2", name: "HTML", issuer: "sololearn", year: "", link: "" },
        { id: "3", name: "Excel", issuer: "Udemy", year: "2024", link: "" },
      ],
    };
    render(<CVSheet data={data} templateId="chrono" region="international" cvLang="fr" />);
    expect(screen.getAllByText("Sololearn")).toHaveLength(1);
    expect(screen.getByText("Python")).toBeInTheDocument();
    expect(screen.getByText("HTML")).toBeInTheDocument();
    expect(screen.getByText(/Excel/).closest("h3")).toHaveTextContent("Excel · Udemy · 2024");
  });
});

describe("labelled contacts", () => {
  const data = {
    ...EMPTY_DATA,
    firstName: "Aïcha",
    lastName: "Dossou",
    email: "aicha@example.com",
    phone: "+229 01 97 00 00 00",
    phoneWhatsapp: true,
    github: "github.com/aicha",
    linkedin: "linkedin.com/in/aicha",
  };
  it.each(["stage", "sobre", "vitrine"])("labels every contact on the %s template", (templateId) => {
    const { container } = render(<CVSheet data={data} templateId={templateId} region="benin" cvLang="fr" />);
    const text = container.textContent;
    for (const label of ["E-mail", "Tél. / WhatsApp", "GitHub", "LinkedIn"]) expect(text).toContain(label);
  });
  it("links WhatsApp to wa.me and shows the name for LinkedIn", () => {
    const { container } = render(<CVSheet data={data} templateId="chrono" region="benin" cvLang="fr" />);
    expect(container.querySelector('a[href="https://wa.me/2290197000000"]')).not.toBeNull();
    const linkedin = container.querySelector('a[href="https://linkedin.com/in/aicha"]');
    expect(linkedin).toHaveTextContent("Aïcha Dossou");
  });
  it("shows no WhatsApp line unless the box is ticked", () => {
    const { container } = render(
      <CVSheet data={{ ...data, phoneWhatsapp: false }} templateId="chrono" region="benin" cvLang="fr" />,
    );
    expect(container.textContent).not.toContain("WhatsApp");
  });
});

describe("technologies on the sheet", () => {
  it("shows the stack of an experience and of a project as separate tags", () => {
    const data = {
      ...EMPTY_DATA,
      experiences: [
        {
          id: "e",
          company: "Brillio",
          position: "Stagiaire",
          description: "",
          stack: "Laravel, Pest",
          startDate: "",
          endDate: "",
          current: false,
        },
      ],
      projects: [{ id: "p", name: "Wura", stack: "React, Vite", link: "", description: "" }],
    };
    render(<CVSheet data={data} templateId="dev" region="international" cvLang="fr" />);
    for (const tag of ["Laravel", "Pest", "React", "Vite"]) expect(screen.getByText(tag).tagName).toBe("LI");
  });
});

describe("featured projects", () => {
  const project = (id, featured) => ({
    id,
    name: `Projet ${id}`,
    stack: "",
    link: "",
    description: "Ligne 1\nLigne 2",
    context: id === "a" ? "Hackathon 72 h" : "",
    featured,
  });
  const headings = (container) => [...container.querySelectorAll("h2")].map((h) => h.textContent);

  it("keeps one Projets section when nothing is featured", () => {
    const data = { ...EMPTY_DATA, projects: [project("a", false), project("b", false)] };
    const { container } = render(<CVSheet data={data} templateId="dev" region="international" cvLang="fr" />);
    expect(headings(container)).toContain("Projets");
    expect(headings(container)).not.toContain("Autres projets");
  });
  it("splits into featured and other projects, the others in short form", () => {
    const data = { ...EMPTY_DATA, projects: [project("a", true), project("b", false)] };
    const { container } = render(<CVSheet data={data} templateId="dev" region="international" cvLang="fr" />);
    expect(headings(container)).toEqual(expect.arrayContaining(["Projet phare", "Autres projets"]));
    expect(screen.getByText("Hackathon 72 h")).toBeInTheDocument();
    expect(screen.getAllByText("Ligne 1")).toHaveLength(2);
    expect(screen.getAllByText("Ligne 2")).toHaveLength(1);
  });
});

describe("skills by category", () => {
  const skills = ["Laravel", "React", "Figma"].map((name) => ({ id: name, name, category: "" }));
  const show = (extra = {}, list = skills) =>
    render(
      <CVSheet
        data={{ ...EMPTY_DATA, skills: list }}
        templateId="stage"
        region="international"
        cvLang="fr"
        {...extra}
      />,
    ).container;

  it("groups by category when asked and one category is recognised", () => {
    const container = show({ skillGroups: true });
    const labels = [...container.querySelectorAll("h3")].map((h) => h.textContent);
    expect(labels).toEqual(["Backend", "Frontend", "Design"]);
  });
  it("stays a flat list when grouping is off", () => {
    const container = show({ skillGroups: false });
    expect(container.textContent).toContain("Laravel · React · Figma");
  });
  it("stays flat when no skill is recognised", () => {
    const container = show({ skillGroups: true }, [{ id: "c", name: "Cuisine", category: "" }]);
    expect(container.querySelectorAll("h3")).toHaveLength(0);
  });
  it("uses the category the person chose", () => {
    const container = show({ skillGroups: true }, [{ id: "c", name: "Cuisine", category: "tools" }]);
    expect([...container.querySelectorAll("h3")].map((h) => h.textContent)).toEqual(["Outils"]);
  });
});
