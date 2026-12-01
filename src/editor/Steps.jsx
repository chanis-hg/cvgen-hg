import { useRef, useState } from "react";
import { useI18n } from "../i18n";
import { LIMITS, MAX_FEATURED, exportJson, importJson } from "../data/model";
import { validateIdentity } from "../lib/validate";
import { Button, Row, TextField } from "../components/ui";
import Icon from "../components/Icon";
import ItemEditor from "./ItemEditor";
import Suggest from "../components/Suggest";
import { kindOf } from "../lib/validate";
import { suggestionsFor } from "../data/suggestions";
import SkillsEditor from "./SkillsEditor";
import PhotoField from "./PhotoField";
import SummaryAssistant from "./SummaryAssistant";
import FormulaHints from "./FormulaHints";
import GrammarCheck from "./GrammarCheck";
import { HELP_URL } from "../lib/config";
import { shareWura } from "../lib/share";
import styles from "./Editor.module.css";

const ERROR_KEYS = { required: "field.required", invalid: null };

function errorText(t, code, invalidKey) {
  if (!code) return undefined;
  return t(code === "required" ? ERROR_KEYS.required : invalidKey);
}

export function IdentityStep({ data, setField, region, showErrors, textLang }) {
  const { t } = useI18n();
  const errors = showErrors ? validateIdentity(data) : {};
  const field = (key, extra = {}) => ({
    value: data[key],
    onChange: (v) => setField(key, v),
    ...extra,
  });
  return (
    <div className={styles.stack}>
      <p className={styles.notice}>
        <Icon name="info" size={18} />
        <span>{t("editor.sharedDevice")}</span>
      </p>
      <Row>
        <TextField
          label={t("field.firstName")}
          placeholder={t("field.firstName.ph")}
          required
          autoComplete="given-name"
          error={errorText(t, errors.firstName)}
          {...field("firstName")}
        />
        <TextField
          label={t("field.lastName")}
          placeholder={t("field.lastName.ph")}
          required
          autoComplete="family-name"
          error={errorText(t, errors.lastName)}
          {...field("lastName")}
        />
      </Row>
      <Suggest
        label={t("field.jobTitle")}
        hint={t("field.jobTitle.hint")}
        placeholder={t("field.jobTitle.ph")}
        options={suggestionsFor("jobTitle", textLang)}
        value={data.jobTitle}
        onChange={(v) => setField("jobTitle", v)}
        error={errorText(t, errors.jobTitle)}
      />
      <TextField
        label={t("field.email")}
        hint={t("field.email.hint")}
        placeholder={t("field.email.ph")}
        type="email"
        inputMode="email"
        autoComplete="email"
        required
        error={errorText(t, errors.email, "field.invalidEmail")}
        {...field("email")}
      />
      <Row>
        <TextField
          label={t("field.phone")}
          placeholder={t("field.phone.ph")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          error={errorText(t, errors.phone, "field.invalidPhone")}
          {...field("phone")}
        />
        <TextField
          label={t("field.location")}
          placeholder={t("field.location.ph")}
          autoComplete="address-level2"
          {...field("location")}
        />
      </Row>
      {data.phone.trim() && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={data.phoneWhatsapp}
            onChange={(e) => setField("phoneWhatsapp", e.target.checked)}
          />
          {t("field.phoneWhatsapp")}
        </label>
      )}
      <TextField
        label={t("field.linkedin")}
        optional
        optionalLabel={t("field.optional")}
        placeholder="linkedin.com/in/nom"
        inputMode="url"
        error={errorText(t, errors.linkedin, "field.invalidUrl")}
        {...field("linkedin")}
      />
      <TextField
        label={t("field.github")}
        optional
        optionalLabel={t("field.optional")}
        placeholder="github.com/nom"
        inputMode="url"
        error={errorText(t, errors.github, "field.invalidUrl")}
        {...field("github")}
      />
      <TextField
        label={t("field.website")}
        optional
        optionalLabel={t("field.optional")}
        placeholder="monportfolio.com"
        inputMode="url"
        error={errorText(t, errors.website, "field.invalidUrl")}
        {...field("website")}
      />
      {region === "benin" && (
        <>
          <PhotoField photo={data.photo} onChange={(v) => setField("photo", v)} />
          <fieldset className={styles.fieldset}>
            <legend>{t("field.civilTitle")}</legend>
            <p className={styles.mutedSmall}>{t("field.civilHint")}</p>
            <Row>
              <TextField
                label={t("field.birthDate")}
                optional
                optionalLabel={t("field.optional")}
                placeholder="12/03/2003"
                {...field("birthDate")}
              />
              <TextField
                label={t("field.birthPlace")}
                optional
                optionalLabel={t("field.optional")}
                placeholder="Cotonou"
                {...field("birthPlace")}
              />
            </Row>
            <Row>
              <TextField
                label={t("field.nationality")}
                optional
                optionalLabel={t("field.optional")}
                placeholder={t("field.nationality.ph")}
                {...field("nationality")}
              />
              <TextField
                label={t("field.maritalStatus")}
                optional
                optionalLabel={t("field.optional")}
                placeholder={t("field.maritalStatus.ph")}
                {...field("maritalStatus")}
              />
            </Row>
          </fieldset>
        </>
      )}
    </div>
  );
}

export function ProfileStep({ data, setField, textLang }) {
  const { t } = useI18n();
  return (
    <div className={styles.stack}>
      <TextField
        label={t("field.summary")}
        hint={`${t("field.summary.hint")} ${t("assist.spell")}`}
        placeholder={t("field.summary.ph")}
        multiline
        rows={6}
        spellCheck
        lang={textLang}
        value={data.summary}
        onChange={(v) => setField("summary", v)}
      />
      <p
        className={`${styles.counter} ${data.summary.trim().length < 60 ? styles.counterShort : ""}`}
        aria-live="polite"
      >
        {t("field.summary.count", { n: data.summary.length })}
      </p>
      <FormulaHints text={data.summary} lang={textLang} onApply={(v) => setField("summary", v)} />
      <SummaryAssistant textLang={textLang} onUse={(v) => setField("summary", v)} />
      <GrammarCheck text={data.summary} textLang={textLang} onApply={(v) => setField("summary", v)} />
    </div>
  );
}

const dateFields = (prefix) => [
  { key: "startDate", label: `${prefix}.start`, type: "monthYear", half: true },
  {
    key: "endDate",
    label: `${prefix}.end`,
    type: "monthYear",
    half: true,
    hideWhen: (d) => d.current,
  },
  { key: "current", label: `${prefix}.current`, type: "checkbox" },
];

export function EducationStep({ data, setField, textLang }) {
  const { t } = useI18n();
  const fields = [
    { key: "school", label: "edu.school", ph: "edu.school.ph", required: true, suggest: "school" },
    { key: "degree", label: "edu.degree", ph: "edu.degree.ph", suggest: "degree" },
    ...dateFields("edu"),
    { key: "detail", label: "edu.detail", ph: "edu.detail.ph", showOptional: true },
  ];
  const certFields = [
    { key: "name", label: "cert.name", ph: "cert.name.ph", required: true },
    { key: "issuer", label: "cert.issuer", ph: "cert.issuer.ph", half: true, suggest: "issuer" },
    { key: "year", label: "cert.year", type: "year", half: true },
    {
      key: "link",
      label: "cert.link",
      hint: "cert.link.hint",
      ph: null,
      showOptional: true,
    },
  ];
  return (
    <div className={styles.stack}>
      <h2 className={styles.subTitle}>{t("edu.title")}</h2>
      <p className={styles.mutedSmall}>{t("edu.hint")}</p>
      <ItemEditor
        items={data.education}
        onChange={(v) => setField("education", v)}
        fields={fields}
        empty={{
          school: "",
          degree: "",
          startDate: "",
          endDate: "",
          current: false,
          detail: "",
        }}
        describe={(i) => ({
          title: i.degree || i.school,
          subtitle: [i.degree ? i.school : "", i.startDate, i.current ? "" : i.endDate]
            .filter(Boolean)
            .join(" · "),
        })}
        addLabel={t("edu.add")}
        emptyTitle={t("edu.empty")}
        emptyText={t("edu.emptyText")}
        textLang={textLang}
      />
      <h2 className={styles.subTitle}>{t("cert.title")}</h2>
      <ItemEditor
        items={data.certifications}
        onChange={(v) => setField("certifications", v)}
        fields={certFields}
        empty={{ name: "", issuer: "", year: "", link: "" }}
        describe={(i) => ({
          title: i.name,
          subtitle: [i.issuer, i.year].filter(Boolean).join(" · "),
        })}
        addMore={{
          label: (i) => (i.issuer.trim() ? t("cert.addMore", { issuer: i.issuer.trim() }) : null),
          seed: (i) => ({ issuer: i.issuer.trim() }),
        }}
        addLabel={t("cert.add")}
        emptyTitle={t("cert.empty")}
        emptyText={t("cert.emptyText")}
        textLang={textLang}
      />
    </div>
  );
}

export function ExperienceStep({ data, setField, textLang }) {
  const { t } = useI18n();
  const expFields = [
    { key: "company", label: "exp.company", ph: "exp.company.ph", required: true },
    { key: "position", label: "exp.position", ph: "exp.position.ph", suggest: "position" },
    ...dateFields("exp"),
    {
      key: "description",
      label: "exp.description",
      ph: "exp.description.ph",
      hint: "exp.description.hint",
      type: "textarea",
      rows: 4,
      suggest: true,
    },
    { key: "stack", label: "exp.stack", ph: "proj.stack.ph", type: "tags", showOptional: true },
  ];
  const tagOptions = [
    ...new Set([...data.skills.map((s) => s.name), ...(suggestionsFor("stack", textLang) ?? [])]),
  ];
  const projFields = [
    { key: "name", label: "proj.name", ph: "proj.name.ph", required: true },
    { key: "stack", label: "proj.stack", ph: "proj.stack.ph", type: "tags", showOptional: true },
    { key: "link", label: "proj.link", ph: null, showOptional: true, half: true },
    { key: "context", label: "proj.context", ph: "proj.context.ph", showOptional: true, half: true },
    {
      key: "featured",
      label: "proj.featured",
      type: "checkbox",
      disabledHint: "proj.featuredFull",
      disabledWhen: (draft, items, editingId) =>
        !draft.featured && items.filter((i) => i.featured && i.id !== editingId).length >= MAX_FEATURED,
    },
    {
      key: "description",
      label: "proj.description",
      ph: "proj.description.ph",
      hint: "proj.description.hint",
      type: "textarea",
      rows: 3,
      suggest: true,
    },
  ];
  return (
    <div className={styles.stack}>
      <h2 className={styles.subTitle}>{t("exp.title")}</h2>
      <ItemEditor
        items={data.experiences}
        onChange={(v) => setField("experiences", v)}
        fields={expFields}
        empty={{
          company: "",
          position: "",
          startDate: "",
          endDate: "",
          current: false,
          description: "",
          stack: "",
        }}
        tagOptions={tagOptions}
        describe={(i) => ({
          title: i.position || i.company,
          subtitle: [i.position ? i.company : "", i.startDate, i.current ? "" : i.endDate]
            .filter(Boolean)
            .join(" · "),
        })}
        addLabel={t("exp.add")}
        emptyTitle={t("exp.empty")}
        emptyText={t("exp.emptyText")}
        textLang={textLang}
      />
      <h2 className={styles.subTitle}>{t("proj.title")}</h2>
      <ItemEditor
        items={data.projects}
        onChange={(v) => setField("projects", v)}
        fields={projFields}
        empty={{ name: "", stack: "", link: "", description: "", context: "", featured: false }}
        tagOptions={tagOptions}
        describe={(i, tr) => ({
          title: i.name,
          subtitle: [i.featured ? tr("proj.featuredBadge") : "", i.stack].filter(Boolean).join(" · "),
        })}
        addLabel={t("proj.add")}
        emptyTitle={t("proj.empty")}
        emptyText={t("proj.emptyText")}
        textLang={textLang}
      />
    </div>
  );
}

export function SkillsStep({ data, setField, textLang, skillGroups = true, onSkillGroups }) {
  const { t } = useI18n();
  const langFields = [
    { key: "name", label: "lang.name", required: true, half: true, suggest: "languages" },
    {
      key: "level",
      label: "lang.level",
      type: "select",
      half: true,
      options: (tr) => tr("lang.levels").map((label, value) => ({ value, label })),
    },
  ];
  return (
    <div className={styles.stack}>
      <h2 className={styles.subTitle}>{t("skills.title")}</h2>
      <SkillsEditor
        skills={data.skills}
        onChange={(v) => setField("skills", v)}
        lang={textLang}
        grouped={skillGroups}
        onGrouped={onSkillGroups}
      />
      <h2 className={styles.subTitle}>{t("interests.title")}</h2>
      <SkillsEditor
        kind="interests"
        skills={data.interests}
        onChange={(v) => setField("interests", v)}
        lang={textLang}
      />
      <h2 className={styles.subTitle}>{t("qualities.title")}</h2>
      <SkillsEditor
        kind="qualities"
        skills={data.qualities}
        onChange={(v) => setField("qualities", v)}
        lang={textLang}
      />
      <h2 className={styles.subTitle}>{t("lang.title")}</h2>
      <ItemEditor
        items={data.languages}
        onChange={(v) => setField("languages", v)}
        fields={langFields}
        empty={{ name: "", level: 2 }}
        describe={(i, tr) => ({
          title: i.name,
          subtitle: tr("lang.levels")[i.level] ?? tr("lang.levels")[2],
        })}
        addLabel={t("lang.add")}
        emptyTitle={t("lang.empty")}
        emptyText={t("lang.emptyText")}
        textLang={textLang}
      />
    </div>
  );
}

export function FinishStep({
  data,
  settings,
  checks,
  onImport,
  onReset,
  onDownload,
  onGoToStep,
  onWuraMark,
}) {
  const { t } = useI18n();
  const file = useRef(null);
  const [message, setMessage] = useState("");
  const [printed, setPrinted] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  // Seuls les défauts sont comptés comme « à revoir ». Les conseils sont
  // listés en dessous, sans alarme : on n'envoie pas quelqu'un corriger
  // quelque chose que l'outil ne sait pas vérifier.
  const todo = (checks || []).filter((c) => !c.ok && kindOf(c.id) === "fix");
  const tips = (checks || []).filter((c) => !c.ok && kindOf(c.id) === "tip");

  const doExport = () => {
    const blob = new Blob([exportJson(data, settings)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = t("finish.exportFile");
    a.click();
    URL.revokeObjectURL(url);
  };

  const doImport = async (event) => {
    const chosen = event.target.files?.[0];
    event.target.value = "";
    if (!chosen) return;
    if (chosen.size > LIMITS.fileBytes) {
      setMessage(t("finish.importError"));
      return;
    }
    try {
      onImport(importJson(await chosen.text()));
      setMessage(t("finish.importOk"));
    } catch {
      setMessage(t("finish.importError"));
    }
  };

  const download = () => {
    setPrinted(true);
    onDownload();
  };

  return (
    <div className={styles.stack}>
      <p>{t("finish.text")}</p>
      <p className={styles.mutedSmall}>
        <a href={HELP_URL} target="_blank" rel="noreferrer">
          {t("editor.help")}
        </a>
      </p>

      {/* The instruction above asks the user to act on the check, so the check
          belongs here and not below a full A4 sheet in the other panel. */}
      <div className={styles.card}>
        <h2 className={styles.subTitle}>{t("editor.checks")}</h2>
        {todo.length === 0 ? (
          <p className={styles.checkAllOk}>
            <Icon name="check" size={18} />
            {t("finish.allOk")}
          </p>
        ) : (
          <>
            <p className={styles.mutedSmall}>{t("finish.todoCount", { n: todo.length })}</p>
            <ul className={styles.plainList}>
              {todo.map((c) => (
                <li key={c.id} className={`${styles.check} ${styles.checkTodo}`}>
                  <Icon name="warning" size={18} />
                  <span>{t(`check.${c.id}`)}</span>
                </li>
              ))}
            </ul>
            {onGoToStep && (
              <Button variant="secondary" size="small" onClick={() => onGoToStep(0)}>
                {t("finish.backToSteps")}
              </Button>
            )}
          </>
        )}
        {tips.length > 0 && (
          <>
            <h4 className={styles.tipsTitle}>{t("editor.tips")}</h4>
            <ul className={styles.plainList}>
              {tips.map((c) => (
                <li key={c.id} className={`${styles.check} ${styles.checkTip}`}>
                  <Icon name="info" size={18} />
                  <span>{t(`check.${c.id}`)}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {onWuraMark && (
        <div>
          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={settings.wuraMark}
              onChange={(e) => onWuraMark(e.target.checked)}
            />
            {t("finish.wuraMark")}
          </label>
          <p className={styles.mutedSmall}>{t("finish.wuraMarkHint")}</p>
        </div>
      )}

      <div className={styles.actions}>
        <Button variant="accent" onClick={download}>
          <Icon name="download" size={18} />
          {t("editor.download")}
        </Button>
      </div>
      <p className={styles.mutedSmall} aria-live="polite">
        {printed ? t("editor.downloadDone") : t("editor.downloadHint")}
      </p>
      {printed && (
        <div className={styles.card}>
          <h2 className={styles.subTitle}>{t("finish.shareTitle")}</h2>
          <p className={styles.mutedSmall}>{t("finish.shareText")}</p>
          <div className={styles.actions}>
            <Button variant="secondary" size="small" onClick={() => shareWura(t, "finish")}>
              {t("footer.share")}
            </Button>
          </div>
        </div>
      )}

      <div className={styles.card}>
        <h2 className={styles.subTitle}>{t("finish.data")}</h2>
        <p className={styles.mutedSmall}>{t("finish.dataText")}</p>
        <div className={styles.actions}>
          <Button variant="secondary" size="small" onClick={doExport}>
            {t("finish.export")}
          </Button>
          <Button variant="secondary" size="small" onClick={() => file.current.click()}>
            {t("finish.import")}
          </Button>
        </div>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={doImport}
          data-testid="import-input"
        />
        <p className={styles.mutedSmall} aria-live="polite">
          {message}
        </p>
      </div>

      {/* Out of the card above and in danger colours: deleting everything is
          not a sibling of export and import. window.confirm was the only guard
          and it is suppressed in some in-app browsers. */}
      <div className={styles.danger}>
        {confirmingReset ? (
          <div className={styles.stack}>
            <p className={styles.dangerText}>{t("finish.resetConfirm")}</p>
            <div className={styles.actions}>
              <Button
                variant="secondary"
                size="small"
                className={styles.dangerButton}
                onClick={() => {
                  onReset();
                  setConfirmingReset(false);
                  setMessage(t("finish.resetDone"));
                }}
              >
                <Icon name="trash" size={18} />
                {t("finish.resetYes")}
              </Button>
              <Button variant="ghost" size="small" onClick={() => setConfirmingReset(false)}>
                {t("list.cancel")}
              </Button>
            </div>
          </div>
        ) : (
          <Button
            variant="ghost"
            size="small"
            className={styles.dangerButton}
            onClick={() => setConfirmingReset(true)}
          >
            {t("finish.reset")}
          </Button>
        )}
      </div>
    </div>
  );
}
