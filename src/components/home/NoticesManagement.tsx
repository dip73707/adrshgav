import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Bell, Pencil, Plus, RefreshCw, Save, Trash2, X } from "lucide-react";
import { getVillages } from "../../services/villageApi";
import type { Village } from "../../services/villageApi";
import {
  createNotice,
  deleteNotice,
  getNoticeForManagement,
  getNoticesForManagement,
  updateNotice,
  updateNoticePublishStatus,
} from "../../services/noticesApi";
import type { Notice, NoticeRequest } from "../../services/noticesApi";
import { marathiVillageName } from "../../utils/marathiVillageDisplay";
import "./NoticesManagement.css";

type Props = { token: string };
type NoticeForm = {
  villageId: string;
  noticeTitle: string;
  noticeDescription: string;
  noticeCategory: string;
  attachmentUrl: string;
  publishDate: string;
  expiryDate: string;
  published: boolean;
};

const today = () => {
  const date = new Date();
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};
const blankForm = (): NoticeForm => ({
  villageId: "", noticeTitle: "", noticeDescription: "", noticeCategory: "ग्रामसभा",
  attachmentUrl: "", publishDate: today(), expiryDate: "", published: false,
});
const categories = ["ग्रामसभा", "कर भरणा", "ग्रामविकास", "स्वच्छता", "पाणीपुरवठा", "इतर"];
const dateText = (value: string | null) => value ? new Date(`${value}T00:00:00`).toLocaleDateString("mr-IN") : "—";

export default function NoticesManagement({ token }: Props) {
  const [villages, setVillages] = useState<Village[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<NoticeForm>(blankForm());
  const categoryOptions = categories.includes(form.noticeCategory) ? categories : [...categories, form.noticeCategory];

  const loadAll = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError("");
    try {
      const [villageRows, noticeRows] = await Promise.all([
        getVillages(token, signal),
        getNoticesForManagement(token, signal),
      ]);
      if (signal?.aborted) return;
      setVillages(villageRows);
      setNotices(noticeRows);
    } catch (loadError) {
      if (loadError instanceof Error && loadError.name === "AbortError") return;
      setError(loadError instanceof Error ? loadError.message : "सूचनांची यादी मिळवता आली नाही.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    const controller = new AbortController();
    void Promise.resolve().then(() => {
      if (!controller.signal.aborted) return loadAll(controller.signal);
      return undefined;
    });
    return () => controller.abort();
  }, [loadAll]);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...blankForm(), villageId: String(villages[0]?.id ?? "") });
    setError("");
    setSuccess("");
    setFormOpen(true);
  };

  const openEdit = async (notice: Notice) => {
    setBusyId(notice.id);
    setError("");
    setSuccess("");
    try {
      const current = await getNoticeForManagement(notice.id, token);
      setEditingId(current.id);
      setForm({
        villageId: String(current.villageId), noticeTitle: current.noticeTitle,
        noticeDescription: current.noticeDescription, noticeCategory: current.noticeCategory,
        attachmentUrl: current.attachmentUrl ?? "", publishDate: current.publishDate,
        expiryDate: current.expiryDate ?? "", published: current.published,
      });
      setFormOpen(true);
    } catch (editError) {
      setError(editError instanceof Error ? editError.message : "सूचना संपादनासाठी उघडता आली नाही.");
    } finally {
      setBusyId(null);
    }
  };

  const setField = <K extends keyof NoticeForm>(key: K, value: NoticeForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.villageId) {
      setError("सूचना जोडण्यापूर्वी गावाची नोंद तयार करा.");
      return;
    }
    if (form.expiryDate && form.expiryDate < form.publishDate) {
      setError("अंतिम तारीख प्रकाशन तारखेपूर्वी असू शकत नाही.");
      return;
    }
    const body: NoticeRequest = {
      villageId: Number(form.villageId), noticeTitle: form.noticeTitle.trim(),
      noticeDescription: form.noticeDescription.trim(), noticeCategory: form.noticeCategory,
      attachmentUrl: form.attachmentUrl.trim() || null, publishDate: form.publishDate,
      expiryDate: form.expiryDate || null, published: form.published,
    };
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      if (editingId === null) {
        await createNotice(body, token);
        setSuccess("नवीन सूचना जतन केली.");
      } else {
        await updateNotice(editingId, body, token);
        setSuccess("सूचना अद्ययावत केली.");
      }
      setFormOpen(false);
      setEditingId(null);
      await loadAll();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "सूचना जतन करता आली नाही.");
    } finally {
      setSaving(false);
    }
  };

  const changePublishStatus = async (notice: Notice) => {
    const next = !notice.published;
    if (!window.confirm(`“${notice.noticeTitle}” ही सूचना ${next ? "प्रकाशित" : "अप्रकाशित"} करायची आहे का?`)) return;
    setBusyId(notice.id);
    setError("");
    setSuccess("");
    try {
      await updateNoticePublishStatus(notice.id, next, token);
      setSuccess(next ? "सूचना प्रकाशित केली." : "सूचना अप्रकाशित केली.");
      await loadAll();
    } catch (publishError) {
      setError(publishError instanceof Error ? publishError.message : "सूचना स्थिती बदलता आली नाही.");
    } finally {
      setBusyId(null);
    }
  };

  const removeNotice = async (notice: Notice) => {
    if (!window.confirm(`“${notice.noticeTitle}” ही सूचना हटवायची आहे? ही नोंद सार्वजनिक यादीतून काढली जाईल.`)) return;
    setBusyId(notice.id);
    setError("");
    setSuccess("");
    try {
      await deleteNotice(notice.id, token);
      setSuccess("सूचना सार्वजनिक यादीतून हटवली.");
      await loadAll();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "सूचना हटवता आली नाही.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="notices-management" aria-labelledby="notices-management-title">
      <div className="nm-head">
        <div className="nm-title"><span className="nm-icon"><Bell /></span><div><h2 id="notices-management-title">सूचना व्यवस्थापन</h2><p>ग्रामस्थांसाठी सूचना तयार करा, संपादित करा आणि प्रकाशित करा.</p></div></div>
        <div className="nm-actions"><button className="nm-btn" type="button" onClick={() => void loadAll()} disabled={loading || saving || busyId !== null}><RefreshCw /> रिफ्रेश</button><button className="nm-btn primary" type="button" onClick={openCreate} disabled={saving || villages.length === 0}><Plus /> नवीन सूचना</button></div>
      </div>
      {error && !formOpen && <p className="nm-feedback error" role="alert">{error}</p>}
      {success && <p className="nm-feedback" role="status">{success}</p>}
      {loading ? <div className="nm-state" role="status">सूचनांची यादी लोड होत आहे…</div>
        : error && notices.length === 0 ? <div className="nm-state error" role="alert">{error}</div>
          : notices.length === 0 ? <div className="nm-state">सूचनांची नोंद नाही. “नवीन सूचना” निवडून सुरुवात करा.</div>
            : <div className="nm-table-wrap"><table className="nm-table">
              <thead><tr><th>सूचना</th><th>गाव</th><th>प्रकाशन तारीख</th><th>अंतिम तारीख</th><th>प्रकाशन स्थिती</th><th>नोंद स्थिती</th><th>कृती</th></tr></thead>
              <tbody>{notices.map((notice) => <tr key={notice.id}>
                <td><strong>{notice.noticeTitle}</strong><small>{notice.noticeCategory}</small></td>
                <td>{marathiVillageName(villages.find((village) => village.id === notice.villageId)?.villageName ?? "") || "—"}</td>
                <td>{dateText(notice.publishDate)}</td><td>{dateText(notice.expiryDate)}</td>
                <td><span className={`nm-status ${notice.published ? "published" : ""}`}>{notice.published ? "प्रकाशित" : "अप्रकाशित"}</span></td>
                <td><span className={`nm-status ${notice.active ? "published" : "inactive"}`}>{notice.active ? "सक्रिय" : "हटवलेली"}</span></td>
                <td><div className="nm-row-actions"><button className="nm-icon-btn" type="button" aria-label="सूचना संपादित करा" onClick={() => void openEdit(notice)} disabled={!notice.active || busyId !== null || saving}><Pencil /></button><button className="nm-btn" type="button" onClick={() => void changePublishStatus(notice)} disabled={!notice.active || busyId !== null || saving}>{notice.published ? "अप्रकाशित" : "प्रकाशित"}</button><button className="nm-icon-btn danger" type="button" aria-label="सूचना हटवा" onClick={() => void removeNotice(notice)} disabled={!notice.active || busyId !== null || saving}><Trash2 /></button></div></td>
              </tr>)}</tbody>
            </table></div>}

      {formOpen && <div className="nm-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setFormOpen(false); }}>
        <section className="nm-dialog" role="dialog" aria-modal="true" aria-labelledby="nm-form-title">
          <button className="nm-close" type="button" aria-label="बंद करा" onClick={() => !saving && setFormOpen(false)} disabled={saving}><X /></button>
          <h3 id="nm-form-title">{editingId === null ? "नवीन सूचना" : "सूचना संपादित करा"}</h3>
          {error && <p className="nm-feedback error" role="alert">{error}</p>}
          <form className="nm-form" onSubmit={(event) => void submit(event)}>
            <label>गाव <b>*</b><select required value={form.villageId} onChange={(event) => setField("villageId", event.target.value)}><option value="">गाव निवडा</option>{villages.map((village) => <option key={village.id} value={village.id}>{marathiVillageName(village.villageName)}</option>)}</select></label>
            <label>सूचना प्रकार <b>*</b><select required value={form.noticeCategory} onChange={(event) => setField("noticeCategory", event.target.value)}>{categoryOptions.map((category) => <option key={category}>{category}</option>)}</select></label>
            <label className="nm-wide">सूचना शीर्षक <b>*</b><input required maxLength={200} value={form.noticeTitle} onChange={(event) => setField("noticeTitle", event.target.value)} /></label>
            <label className="nm-wide">सूचनेचा तपशील <b>*</b><textarea required maxLength={3000} rows={5} value={form.noticeDescription} onChange={(event) => setField("noticeDescription", event.target.value)} /><small>{form.noticeDescription.length}/3000</small></label>
            <label>प्रकाशन तारीख <b>*</b><input required type="date" value={form.publishDate} onChange={(event) => setField("publishDate", event.target.value)} /></label>
            <label>अंतिम तारीख<input type="date" min={form.publishDate} value={form.expiryDate} onChange={(event) => setField("expiryDate", event.target.value)} /></label>
            <label className="nm-wide">जोडलेली लिंक (ऐच्छिक)<input type="url" maxLength={1000} placeholder="https://..." value={form.attachmentUrl} onChange={(event) => setField("attachmentUrl", event.target.value)} /><small>फक्त URL जोडता येईल; या API मध्ये PDF upload उपलब्ध नाही.</small></label>
            <label className="nm-published"><input type="checkbox" checked={form.published} onChange={(event) => setField("published", event.target.checked)} /> सूचना प्रकाशित करा</label>
            <div className="nm-form-actions"><button className="nm-btn" type="button" onClick={() => !saving && setFormOpen(false)} disabled={saving}>रद्द करा</button><button className="nm-btn primary" type="submit" disabled={saving}><Save />{saving ? "जतन होत आहे…" : editingId === null ? "सूचना जतन करा" : "बदल जतन करा"}</button></div>
          </form>
        </section>
      </div>}
    </section>
  );
}
