import { useMemo, useState } from "react";
import { useI18n } from "../i18n";
import { newId } from "../data/model";
import { Button } from "../components/ui";
import Suggest from "../components/Suggest";
import { suggestionsFor } from "../data/suggestions";
import { CATEGORY_IDS, categoryOf, hasRecognizedCategory } from "../data/skillCategories";
import Icon from "../components/Icon";
import styles from "./Editor.module.css";

export default function SkillsEditor({ skills, onChange, lang, kind = "skills", grouped, onGrouped }) {
  const { t } = useI18n();
  const [value, setValue] = useState("");
  const sortable = kind === "skills";

  // Ce qui est déjà sur le CV sort de la liste : proposer à nouveau une
  // compétence déjà ajoutée n'aide personne et allonge le défilement.
  const options = useMemo(() => {
    const taken = new Set(skills.map((s) => s.name.toLowerCase()));
    return (suggestionsFor(kind, lang) ?? []).filter((name) => !taken.has(name.toLowerCase()));
  }, [skills, lang, kind]);

  const addNames = (raw) => {
    // La saisie séparée par des virgules reste acceptée : quelqu'un qui
    // colle « React, Git, Figma » depuis une offre d'emploi ne doit pas
    // avoir à les séparer à la main.
    const names = String(raw)
      .split(",")
      .map((n) => n.trim())
      .filter(Boolean)
      .filter((n) => !skills.some((s) => s.name.toLowerCase() === n.toLowerCase()));
    if (names.length === 0) return false;
    onChange([...skills, ...names.map((name) => ({ id: newId(), name }))]);
    return true;
  };

  const commit = (raw) => {
    if (addNames(raw)) setValue("");
  };

  return (
    <div className={styles.stack}>
      <form
        className={styles.inlineForm}
        onSubmit={(e) => {
          e.preventDefault();
          commit(value);
        }}
      >
        <Suggest
          label={t(`${kind}.name`)}
          hint={t(`${kind}.hint`)}
          placeholder={t(`${kind}.ph`)}
          options={options}
          value={value}
          onChange={setValue}
          onCommit={commit}
        />
        <Button type="submit" variant="accent" className={styles.inlineButton}>
          <Icon name="plus" size={18} />
          {t(`${kind}.add`)}
        </Button>
      </form>
      {sortable && onGrouped && hasRecognizedCategory(skills) && (
        <label className={styles.checkbox}>
          <input type="checkbox" checked={grouped} onChange={(e) => onGrouped(e.target.checked)} />
          {t("skills.grouped")}
        </label>
      )}
      {skills.length === 0 ? (
        <p className={styles.mutedSmall}>{t("list.empty")}</p>
      ) : (
        <ul className={`${styles.plainList} ${styles.chips}`}>
          {skills.map((s) => (
            <li key={s.id} className={styles.chip}>
              {s.name}
              {sortable && (
                <select
                  className={styles.chipSelect}
                  value={categoryOf(s)}
                  aria-label={t("skills.categoryOf", { name: s.name })}
                  onChange={(e) =>
                    onChange(skills.map((x) => (x.id === s.id ? { ...x, category: e.target.value } : x)))
                  }
                >
                  {CATEGORY_IDS.map((id) => (
                    <option key={id} value={id}>
                      {t(`skills.cat.${id}`)}
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                className={styles.chipRemove}
                aria-label={t(`${kind}.remove`, { name: s.name })}
                onClick={() => onChange(skills.filter((x) => x.id !== s.id))}
              >
                <Icon name="close" size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
