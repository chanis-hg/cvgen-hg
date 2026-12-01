import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { I18nProvider, translate } from "./i18n";
import { useCV } from "./editor/useCV";
import Landing from "./components/Landing";
import { useTheme } from "./theme";
import { track } from "./lib/analytics";
import { getTemplate } from "./data/templates";
import { SAMPLE_ACCENTS, SAMPLE_LAYOUTS, SAMPLE_SKILL_STYLES, SAMPLE_TITLE_STYLES } from "./data/samples";

const Editor = lazy(() => import("./editor/Editor"));
const TemplatePicker = lazy(() => import("./components/TemplatePicker"));
const Privacy = lazy(() => import("./components/Privacy"));

const ROUTES = ["home", "models", "editor", "privacy", "legal", "terms", "about"];
const TEXT_PAGES = ["privacy", "legal", "terms", "about"];

const PATH_ROUTES = {
  "/privacy": "privacy",
  "/confidentialite": "privacy",
  "/mentions-legales": "legal",
  "/conditions": "terms",
  "/a-propos": "about",
};

function readRoute() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (PATH_ROUTES[path]) {
    // Une adresse directe devient la route habituelle : sans ça, le bouton
    // « accueil » viderait le hash et resterait sur la page de confidentialité.
    window.history.replaceState(null, "", `/#/${PATH_ROUTES[path]}`);
  }
  const name = window.location.hash.replace(/^#\/?/, "");
  return ROUTES.includes(name) ? name : "home";
}

export function useRoute() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const onChange = () => {
      setRoute(readRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  const navigate = useCallback((name) => {
    window.location.hash = name === "home" ? "" : `/${name}`;
  }, []);
  return [route, navigate];
}

export default function App() {
  const cv = useCV();
  const [route, navigate] = useRoute();
  const { settings, patchSettings } = cv;

  useEffect(() => {
    document.documentElement.lang = settings.lang;
    const key = route === "home" ? "meta.title" : `meta.title.${route}`;
    document.title = translate(settings.lang, key);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", translate(settings.lang, "meta.description"));
  }, [settings.lang, route]);

  // Picking a model brings its layout with it, otherwise someone who chose
  // the dark-column card in the gallery would land on a plain single column
  // and wonder where the design went. Both stay changeable afterwards.
  const pick = (id) => {
    patchSettings({ template: id, layout: getTemplate(id).defaultLayout });
    navigate("editor");
  };

  // Starting from a sample hands over the layout AND the wording. The editor
  // opens on the first step so the very next thing the person sees is their
  // own name replacing the example's.
  const useSample = (id, data) => {
    track("sample_used", { template: id });
    cv.replaceAll({
      data,
      settings: {
        ...settings,
        template: id,
        cvLang: settings.lang,
        layout: SAMPLE_LAYOUTS[id] ?? getTemplate(id).defaultLayout,
        accent: SAMPLE_ACCENTS[id] ?? settings.accent,
        titleStyle: SAMPLE_TITLE_STYLES[id] ?? settings.titleStyle,
        skillStyle: SAMPLE_SKILL_STYLES[id] ?? settings.skillStyle,
        step: 0,
      },
    });
    navigate("editor");
  };

  const { theme, toggle: toggleTheme } = useTheme();

  let view;
  if (route === "models") {
    view = (
      <TemplatePicker
        current={settings.template}
        onPick={pick}
        onUseSample={useSample}
        navigate={navigate}
        hasSaved={cv.hasSaved}
        region={settings.region}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  } else if (TEXT_PAGES.includes(route)) {
    view = (
      <Privacy
        page={route}
        navigate={navigate}
        onLang={(l) => patchSettings({ lang: l })}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  } else if (route === "editor") {
    view = <Editor cv={cv} navigate={navigate} theme={theme} onToggleTheme={toggleTheme} />;
  } else {
    view = (
      <Landing
        navigate={navigate}
        lang={settings.lang}
        onLang={(l) => patchSettings({ lang: l })}
        hasSaved={cv.hasSaved}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  return (
    <I18nProvider lang={settings.lang}>
      <Suspense fallback={<p style={{ padding: 24 }}>...</p>}>{view}</Suspense>
    </I18nProvider>
  );
}
