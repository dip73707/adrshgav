import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Eye, MapPin, Pencil, Plus, RefreshCw, Save, Trash2, X } from "lucide-react";
import {
  createVillage,
  deleteVillage,
  getVillageById,
  getVillages,
  updateVillage,
} from "../../services/villageApi";
import type { Village, VillageRequest } from "../../services/villageApi";
import { marathiLocationName, marathiVillageName } from "../../utils/marathiVillageDisplay";
import "./VillageManagement.css";

type VillageManagementProps = { token: string };
type VillageFormValues = Omit<VillageRequest, "villageName"> & { villageName: string };

const emptyVillage: VillageFormValues = {
  villageName: "",
  taluka: "",
  district: "",
  state: "",
  pincode: "",
  description: "",
};

export default function VillageManagement({ token }: VillageManagementProps) {
  const [villages, setVillages] = useState<Village[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyVillageId, setBusyVillageId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formValues, setFormValues] = useState<VillageFormValues>(emptyVillage);
  const [viewingVillage, setViewingVillage] = useState<Village | null>(null);
  const [villageToDelete, setVillageToDelete] = useState<Village | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadVillages = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError("");
    try {
      setVillages(await getVillages(token, signal));
    } catch (requestError) {
      if (requestError instanceof Error && requestError.name === "AbortError") return;
      setError(requestError instanceof Error ? requestError.message : "गावांची यादी मिळवता आली नाही.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    const controller = new AbortController();
    void loadVillages(controller.signal);
    return () => controller.abort();
  }, [loadVillages]);

  useEffect(() => {
    if (!viewingVillage && !villageToDelete) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !deleting) {
        setViewingVillage(null);
        setVillageToDelete(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [viewingVillage, villageToDelete, deleting]);

  const openCreateForm = () => {
    setFormValues(emptyVillage);
    setEditingId(null);
    setError("");
    setSuccess("");
    setFormOpen(true);
  };

  const openEditForm = async (village: Village) => {
    setBusyVillageId(village.id);
    setError("");
    setSuccess("");
    try {
      const currentVillage = await getVillageById(village.id, token);
      setEditingId(currentVillage.id);
      setFormValues({
        villageName: marathiVillageName(currentVillage.villageName),
        taluka: currentVillage.taluka ?? "",
        district: currentVillage.district ?? "",
        state: currentVillage.state ?? "",
        pincode: currentVillage.pincode ?? "",
        description: currentVillage.description ?? "",
      });
      setFormOpen(true);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "गावाची माहिती उघडता आली नाही.");
    } finally {
      setBusyVillageId(null);
    }
  };

  const openVillageDetails = async (id: number) => {
    setBusyVillageId(id);
    setError("");
    try {
      setViewingVillage(await getVillageById(id, token));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "गावाचा तपशील मिळवता आला नाही.");
    } finally {
      setBusyVillageId(null);
    }
  };

  const updateField = (field: keyof VillageFormValues, value: string) => {
    setFormValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    const request: VillageRequest = {
      villageName: formValues.villageName.trim(),
      taluka: formValues.taluka.trim(),
      district: formValues.district.trim(),
      state: formValues.state.trim(),
      pincode: formValues.pincode.trim(),
      description: formValues.description.trim(),
    };

    try {
      if (editingId === null) {
        await createVillage(request, token);
        setSuccess("गावाची माहिती यशस्वीरीत्या जोडली.");
      } else {
        await updateVillage(editingId, request, token);
        setSuccess("गावाची माहिती अद्ययावत केली.");
      }
      setFormOpen(false);
      setEditingId(null);
      setFormValues(emptyVillage);
      await loadVillages();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "गावाची माहिती जतन करता आली नाही.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!villageToDelete) return;
    setDeleting(true);
    setError("");
    setSuccess("");
    try {
      await deleteVillage(villageToDelete.id, token);
      setSuccess(`“${villageToDelete.villageName}” गावाची नोंद हटवली.`);
      setVillageToDelete(null);
      await loadVillages();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "गावाची नोंद हटवता आली नाही.");
    } finally {
      setDeleting(false);
    }
  };

  const closeForm = () => {
    if (saving) return;
    setFormOpen(false);
    setEditingId(null);
    setFormValues(emptyVillage);
    setError("");
  };

  const formatLocation = (village: Village) => [marathiLocationName(village.taluka), marathiLocationName(village.district), marathiLocationName(village.state)].filter(Boolean).join(", ") || "स्थानाची माहिती दिलेली नाही";

  return (
    <section className="village-management" aria-labelledby="village-management-title">
      <div className="village-management-header">
        <div className="village-management-title"><span><MapPin /></span><div><h2 id="village-management-title">गाव व्यवस्थापन</h2><p>गावांची माहिती पाहा आणि नोंदी व्यवस्थापित करा.</p></div></div>
        <div className="village-management-header-actions">
          <button type="button" className="village-secondary-button" onClick={() => void loadVillages()} disabled={loading || saving || deleting}><RefreshCw /> रिफ्रेश</button>
          <button type="button" className="village-primary-button" onClick={openCreateForm} disabled={saving || deleting}><Plus /> नवीन गाव</button>
        </div>
      </div>

      {error && <p className="village-feedback is-error" role="alert">{error}</p>}
      {success && <p className="village-feedback is-success" role="status">{success}</p>}

      {loading ? <div className="village-loading" role="status"><span className="village-spinner" /> गावांची यादी लोड होत आहे...</div> : villages.length === 0 ? (
        <div className="village-empty"><span><MapPin /></span><h3>गावांची नोंद उपलब्ध नाही</h3><p>पहिली गावाची नोंद जोडण्यासाठी “नवीन गाव” निवडा.</p><button type="button" className="village-primary-button" onClick={openCreateForm}><Plus /> नवीन गाव जोडा</button></div>
      ) : (
        <>
          <div className="village-table-wrap">
            <table className="village-table">
              <thead><tr><th>गावाचे नाव</th><th>तालुका / जिल्हा</th><th>राज्य</th><th>पिनकोड</th><th>कृती</th></tr></thead>
              <tbody>{villages.map((village) => (
                <tr key={village.id}>
                  <td><strong>{marathiVillageName(village.villageName)}</strong><small>नोंद #{village.id}</small></td>
                  <td>{[village.taluka, village.district].filter(Boolean).join(", ") || "—"}</td>
                  <td>{village.state || "—"}</td>
                  <td>{village.pincode || "—"}</td>
                  <td><div className="village-row-actions">
                    <button type="button" onClick={() => void openVillageDetails(village.id)} disabled={busyVillageId !== null || saving || deleting} aria-label={`${village.villageName} तपशील पहा`} title="तपशील पहा"><Eye /></button>
                    <button type="button" onClick={() => void openEditForm(village)} disabled={busyVillageId !== null || saving || deleting} aria-label={`${village.villageName} संपादित करा`} title="संपादित करा"><Pencil /></button>
                    <button type="button" className="is-danger" onClick={() => setVillageToDelete(village)} disabled={busyVillageId !== null || saving || deleting} aria-label={`${village.villageName} हटवा`} title="हटवा"><Trash2 /></button>
                  </div></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
          <div className="village-mobile-list">{villages.map((village) => (
            <article className="village-mobile-card" key={village.id}>
              <div><small>नोंद #{village.id}</small><h3>{marathiVillageName(village.villageName)}</h3><p>{formatLocation(village)}</p>{village.pincode && <span>पिनकोड: {village.pincode}</span>}</div>
              <div className="village-row-actions">
                <button type="button" onClick={() => void openVillageDetails(village.id)} disabled={busyVillageId !== null || saving || deleting} aria-label={`${village.villageName} तपशील पहा`}><Eye /></button>
                <button type="button" onClick={() => void openEditForm(village)} disabled={busyVillageId !== null || saving || deleting} aria-label={`${village.villageName} संपादित करा`}><Pencil /></button>
                <button type="button" className="is-danger" onClick={() => setVillageToDelete(village)} disabled={busyVillageId !== null || saving || deleting} aria-label={`${village.villageName} हटवा`}><Trash2 /></button>
              </div>
            </article>
          ))}</div>
        </>
      )}

      {formOpen && <div className="village-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) closeForm(); }}>
        <section className="village-modal" role="dialog" aria-modal="true" aria-labelledby="village-form-title">
          <button type="button" className="village-modal-close" onClick={closeForm} disabled={saving} aria-label="बंद करा"><X /></button>
          <div className="village-modal-heading"><span><MapPin /></span><div><h2 id="village-form-title">{editingId === null ? "नवीन गाव जोडा" : "गावाची माहिती संपादित करा"}</h2><p>Backend मध्ये उपलब्ध असलेली गावाची माहिती भरा.</p></div></div>
          <form className="village-form" onSubmit={handleSubmit}>
            <label><span>गावाचे नाव <b>*</b> <small>(मराठी नाव देवनागरीत लिहू शकता)</small></span><input value={formValues.villageName} onChange={(event) => updateField("villageName", event.target.value)} maxLength={100} autoComplete="address-level2" required /></label>
            <label><span>तालुका</span><input value={formValues.taluka} onChange={(event) => updateField("taluka", event.target.value)} maxLength={100} /></label>
            <label><span>जिल्हा</span><input value={formValues.district} onChange={(event) => updateField("district", event.target.value)} maxLength={100} /></label>
            <label><span>राज्य</span><input value={formValues.state} onChange={(event) => updateField("state", event.target.value)} maxLength={100} autoComplete="address-level1" /></label>
            <label><span>पिनकोड</span><input value={formValues.pincode} onChange={(event) => updateField("pincode", event.target.value)} maxLength={10} inputMode="numeric" autoComplete="postal-code" /></label>
            <label className="village-form-description"><span>वर्णन</span><textarea value={formValues.description} onChange={(event) => updateField("description", event.target.value)} rows={4} /></label>
            <div className="village-form-actions"><button type="button" className="village-secondary-button" onClick={closeForm} disabled={saving}>रद्द करा</button><button type="submit" className="village-primary-button" disabled={saving}><Save /> {saving ? "जतन होत आहे..." : editingId === null ? "गाव जोडा" : "बदल जतन करा"}</button></div>
          </form>
        </section>
      </div>}

      {viewingVillage && <div className="village-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setViewingVillage(null); }}>
        <section className="village-modal village-detail-modal" role="dialog" aria-modal="true" aria-labelledby="village-detail-title">
          <button type="button" className="village-modal-close" onClick={() => setViewingVillage(null)} aria-label="बंद करा"><X /></button>
          <div className="village-modal-heading"><span><MapPin /></span><div><p>गाव नोंद #{viewingVillage.id}</p><h2 id="village-detail-title">{marathiVillageName(viewingVillage.villageName)}</h2></div></div>
          <dl className="village-detail-list">
            <div><dt>तालुका</dt><dd>{marathiLocationName(viewingVillage.taluka) || "—"}</dd></div>
            <div><dt>जिल्हा</dt><dd>{marathiLocationName(viewingVillage.district) || "—"}</dd></div>
            <div><dt>राज्य</dt><dd>{marathiLocationName(viewingVillage.state) || "—"}</dd></div>
            <div><dt>पिनकोड</dt><dd>{viewingVillage.pincode || "—"}</dd></div>
            <div className="village-detail-description"><dt>वर्णन</dt><dd>{viewingVillage.description || "वर्णन उपलब्ध नाही."}</dd></div>
          </dl>
          <div className="village-form-actions"><button type="button" className="village-primary-button" onClick={() => setViewingVillage(null)}>बंद करा</button></div>
        </section>
      </div>}

      {villageToDelete && <div className="village-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !deleting) setVillageToDelete(null); }}>
        <section className="village-modal village-delete-dialog" role="alertdialog" aria-modal="true" aria-labelledby="village-delete-title" aria-describedby="village-delete-description">
          <span className="village-delete-icon"><Trash2 /></span>
          <h2 id="village-delete-title">गावाची नोंद हटवायची?</h2>
          <p id="village-delete-description">“{villageToDelete.villageName}” ही नोंद हटवल्यानंतर ती पुन्हा मिळवता येणार नाही.</p>
          {error && <p className="village-feedback is-error" role="alert">{error}</p>}
          <div className="village-form-actions"><button type="button" className="village-secondary-button" onClick={() => setVillageToDelete(null)} disabled={deleting}>रद्द करा</button><button type="button" className="village-delete-button" onClick={() => void confirmDelete()} disabled={deleting}><Trash2 /> {deleting ? "हटवत आहे..." : "होय, हटवा"}</button></div>
        </section>
      </div>}
    </section>
  );
}
