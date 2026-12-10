import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Check, Pencil, Plus, RefreshCw, Save, Wrench, X } from "lucide-react";
import { getVillages } from "../../services/villageApi";
import type { Village } from "../../services/villageApi";
import {
  createDevelopmentWork,
  getDevelopmentWorksForManagement,
  updateDevelopmentWork,
  updateDevelopmentWorkActiveStatus,
  updateDevelopmentWorkStatus,
} from "../../services/developmentWorksApi";
import type { DevelopmentWork, DevelopmentWorkRequest, DevelopmentWorkStatus } from "../../services/developmentWorksApi";
import { marathiVillageName } from "../../utils/marathiVillageDisplay";
import "./DevelopmentWorksManagement.css";

type Props = { token: string };
type FormValues = {
  villageId: string;
  workName: string;
  workCategory: string;
  description: string;
  estimatedBudget: string;
  contractorName: string;
  workOrderNumber: string;
  startDate: string;
  expectedEndDate: string;
  completionPercentage: string;
};

const emptyForm: FormValues = {
  villageId: "", workName: "", workCategory: "", description: "", estimatedBudget: "",
  contractorName: "", workOrderNumber: "", startDate: "", expectedEndDate: "", completionPercentage: "0",
};

const statusLabels: Record<DevelopmentWorkStatus, string> = {
  PLANNED: "नियोजित", APPROVED: "मंजूर", IN_PROGRESS: "प्रगतीपथावर",
  COMPLETED: "पूर्ण", ON_HOLD: "स्थगित", CANCELLED: "रद्द",
};
const statuses = Object.keys(statusLabels) as DevelopmentWorkStatus[];
const dateLabel = (value: string | null) => value ? new Date(`${value}T00:00:00`).toLocaleDateString("mr-IN") : "—";
const amountLabel = (value: number | string) => Number(value).toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export default function DevelopmentWorksManagement({ token }: Props) {
  const [villages, setVillages] = useState<Village[]>([]);
  const [works, setWorks] = useState<DevelopmentWork[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<DevelopmentWork | null>(null);
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [statusDrafts, setStatusDrafts] = useState<Record<number, DevelopmentWorkStatus>>({});

  const loadData = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError("");
    try {
      const [villageRows, workRows] = await Promise.all([
        getVillages(token, signal),
        getDevelopmentWorksForManagement(token, signal),
      ]);
      if (signal?.aborted) return;
      setVillages(villageRows);
      setWorks(workRows);
      setStatusDrafts(Object.fromEntries(workRows.map((work) => [work.id, work.workStatus])));
    } catch (loadError) {
      if (loadError instanceof Error && loadError.name === "AbortError") return;
      setError(loadError instanceof Error ? loadError.message : "विकासकामांची माहिती मिळवता आली नाही.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    const controller = new AbortController();
    void loadData(controller.signal);
    return () => controller.abort();
  }, [loadData]);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyForm, villageId: String(villages[0]?.id ?? "") });
    setError("");
    setSuccess("");
    setFormOpen(true);
  };

  const openEdit = (work: DevelopmentWork) => {
    setEditing(work);
    setForm({
      villageId: String(work.villageId), workName: work.workName, workCategory: work.workCategory,
      description: work.description ?? "", estimatedBudget: String(work.estimatedBudget),
      contractorName: work.contractorName ?? "", workOrderNumber: work.workOrderNumber ?? "",
      startDate: work.startDate ?? "", expectedEndDate: work.expectedEndDate ?? "",
      completionPercentage: String(work.completionPercentage),
    });
    setError("");
    setSuccess("");
    setFormOpen(true);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.villageId) {
      setError("प्रथम गावाची नोंद जोडा.");
      return;
    }
    if (form.startDate && form.expectedEndDate && form.expectedEndDate < form.startDate) {
      setError("अपेक्षित समाप्ती तारीख सुरूवातीच्या तारखेपूर्वी असू शकत नाही.");
      return;
    }

    const body: DevelopmentWorkRequest = {
      villageId: Number(form.villageId), workName: form.workName.trim(), workCategory: form.workCategory.trim(),
      description: form.description.trim() || null, estimatedBudget: Number(form.estimatedBudget),
      contractorName: form.contractorName.trim() || null, workOrderNumber: form.workOrderNumber.trim() || null,
      startDate: form.startDate || null, expectedEndDate: form.expectedEndDate || null,
      completionPercentage: Number(form.completionPercentage),
    };
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      if (editing) {
        await updateDevelopmentWork(editing.id, body, token);
        setSuccess("विकासकामाची माहिती अद्ययावत केली.");
      } else {
        await createDevelopmentWork(body, token);
        setSuccess("नवीन विकासकामाची नोंद केली.");
      }
      setFormOpen(false);
      setEditing(null);
      await loadData();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "विकासकाम जतन करता आले नाही.");
    } finally {
      setSaving(false);
    }
  };

  const saveStatus = async (work: DevelopmentWork) => {
    const nextStatus = statusDrafts[work.id] ?? work.workStatus;
    if (nextStatus === work.workStatus) return;
    setBusyId(work.id);
    setError("");
    setSuccess("");
    try {
      await updateDevelopmentWorkStatus(work.id, nextStatus, token);
      setSuccess(`${work.workName}: स्थिती “${statusLabels[nextStatus]}” केली.`);
      await loadData();
    } catch (statusError) {
      setError(statusError instanceof Error ? statusError.message : "कामाची स्थिती बदलता आली नाही.");
    } finally {
      setBusyId(null);
    }
  };

  const toggleActive = async (work: DevelopmentWork) => {
    const action = work.active ? "निष्क्रिय" : "सक्रिय";
    if (!window.confirm(`“${work.workName}” हे काम ${action} करायचे आहे का?`)) return;
    setBusyId(work.id);
    setError("");
    setSuccess("");
    try {
      await updateDevelopmentWorkActiveStatus(work.id, !work.active, token);
      setSuccess(`${work.workName}: काम ${action} केले.`);
      await loadData();
    } catch (statusError) {
      setError(statusError instanceof Error ? statusError.message : "सक्रिय स्थिती बदलता आली नाही.");
    } finally {
      setBusyId(null);
    }
  };

  const updateField = (key: keyof FormValues, value: string) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <section className="development-works-management" aria-labelledby="development-management-title">
      <div className="dwm-head">
        <div className="dwm-title"><span className="dwm-icon"><Wrench /></span><div><h2 id="development-management-title">विकासकाम व्यवस्थापन</h2><p>गावातील विकासकामे नोंदवा, अद्ययावत करा आणि त्यांची स्थिती बदला.</p></div></div>
        <div className="dwm-actions">
          <button className="dwm-btn" type="button" onClick={() => void loadData()} disabled={loading || saving || busyId !== null}><RefreshCw /> रिफ्रेश</button>
          <button className="dwm-btn primary" type="button" onClick={openCreate} disabled={saving || villages.length === 0}><Plus /> नवीन काम</button>
        </div>
      </div>
      {error && <p className="dwm-feedback error" role="alert">{error}</p>}
      {success && <p className="dwm-feedback" role="status">{success}</p>}
      {loading ? <div className="dwm-state" role="status">विकासकामे लोड होत आहेत…</div>
        : works.length === 0 ? <div className="dwm-state">विकासकामांची नोंद नाही. “नवीन काम” निवडून पहिली नोंद करा.</div>
          : <div className="dwm-table-wrap"><table className="dwm-table">
            <thead><tr><th>गाव / काम</th><th>प्रकार</th><th>अंदाजित खर्च</th><th>ठेकेदार / काम आदेश</th><th>तारखा</th><th>पूर्णता</th><th>स्थिती</th><th>सक्रियता</th><th>कृती</th></tr></thead>
            <tbody>{works.map((work) => <tr key={work.id}>
              <td><strong>{work.workName}</strong><small>{marathiVillageName(work.villageName ?? villages.find((village) => village.id === work.villageId)?.villageName ?? "") || "—"}</small>{work.description && <small className="dwm-description">{work.description}</small>}</td>
              <td>{work.workCategory}</td>
              <td>{amountLabel(work.estimatedBudget)}</td>
              <td>{work.contractorName || "—"}<small>{work.workOrderNumber || "—"}</small></td>
              <td>{dateLabel(work.startDate)}<small>ते {dateLabel(work.expectedEndDate)}</small></td>
              <td><div className="dwm-progress-label">{Number(work.completionPercentage)}%</div><div className="dwm-progress"><i style={{ width: `${Math.max(0, Math.min(100, Number(work.completionPercentage)))}%` }} /></div></td>
              <td><div className="dwm-status-control"><select aria-label={`${work.workName} स्थिती`} value={statusDrafts[work.id] ?? work.workStatus} onChange={(event) => setStatusDrafts((current) => ({ ...current, [work.id]: event.target.value as DevelopmentWorkStatus }))}>{statuses.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}</select><button className="dwm-icon-btn" type="button" title="स्थिती जतन करा" aria-label="स्थिती जतन करा" onClick={() => void saveStatus(work)} disabled={busyId !== null || (statusDrafts[work.id] ?? work.workStatus) === work.workStatus}><Check /></button></div></td>
              <td><span className={`dwm-active ${work.active ? "" : "inactive"}`}>{work.active ? "सक्रिय" : "निष्क्रिय"}</span></td>
              <td><div className="dwm-row-actions"><button className="dwm-icon-btn" type="button" aria-label="काम संपादित करा" onClick={() => openEdit(work)} disabled={saving || busyId !== null}><Pencil /></button><button className={`dwm-btn ${work.active ? "danger" : "primary"}`} type="button" onClick={() => void toggleActive(work)} disabled={saving || busyId !== null}>{work.active ? "निष्क्रिय" : "सक्रिय"}</button></div></td>
            </tr>)}</tbody>
          </table></div>}

      {formOpen && <div className="dwm-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setFormOpen(false); }}>
        <section className="dwm-dialog" role="dialog" aria-modal="true" aria-labelledby="dwm-form-title">
          <button className="dwm-close" type="button" aria-label="बंद करा" onClick={() => !saving && setFormOpen(false)} disabled={saving}><X /></button>
          <h3 id="dwm-form-title">{editing ? "विकासकाम संपादित करा" : "नवीन विकासकाम"}</h3>
          {error && <p className="dwm-feedback error" role="alert">{error}</p>}
          <form className="dwm-form" onSubmit={(event) => void submit(event)}>
            <label>गाव <b>*</b><select required value={form.villageId} onChange={(event) => updateField("villageId", event.target.value)}><option value="">गाव निवडा</option>{villages.map((village) => <option key={village.id} value={village.id}>{marathiVillageName(village.villageName)}</option>)}</select></label>
            <label>कामाचे नाव <b>*</b><input required maxLength={200} value={form.workName} onChange={(event) => updateField("workName", event.target.value)} /></label>
            <label>कामाचा प्रकार <b>*</b><input required maxLength={100} placeholder="उदा. रस्ता, पाणीपुरवठा" value={form.workCategory} onChange={(event) => updateField("workCategory", event.target.value)} /></label>
            <label>अंदाजित खर्च (₹) <b>*</b><input required type="number" min="0.01" step="0.01" value={form.estimatedBudget} onChange={(event) => updateField("estimatedBudget", event.target.value)} /></label>
            <label>ठेकेदाराचे नाव<input maxLength={200} value={form.contractorName} onChange={(event) => updateField("contractorName", event.target.value)} /></label>
            <label>काम आदेश क्रमांक<input maxLength={100} value={form.workOrderNumber} onChange={(event) => updateField("workOrderNumber", event.target.value)} /></label>
            <label>सुरुवातीची तारीख<input type="date" value={form.startDate} onChange={(event) => updateField("startDate", event.target.value)} /></label>
            <label>अपेक्षित समाप्ती तारीख<input type="date" min={form.startDate || undefined} value={form.expectedEndDate} onChange={(event) => updateField("expectedEndDate", event.target.value)} /></label>
            <label>पूर्णता (%) <b>*</b><input required type="number" min="0" max="100" step="0.01" value={form.completionPercentage} onChange={(event) => updateField("completionPercentage", event.target.value)} /></label>
            <label className="dwm-wide">कामाचा तपशील<textarea maxLength={1000} rows={3} value={form.description} onChange={(event) => updateField("description", event.target.value)} /></label>
            <div className="dwm-form-actions"><button className="dwm-btn" type="button" onClick={() => !saving && setFormOpen(false)} disabled={saving}>रद्द करा</button><button className="dwm-btn primary" type="submit" disabled={saving}><Save />{saving ? "जतन होत आहे…" : editing ? "बदल जतन करा" : "काम नोंदवा"}</button></div>
          </form>
        </section>
      </div>}
    </section>
  );
}
