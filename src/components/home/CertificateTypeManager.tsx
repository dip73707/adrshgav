import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Check, Edit3, Plus, RefreshCw, X } from "lucide-react";
import {
  createCertificateType,
  getActiveCertificateTypes,
  getCertificateTypeById,
  updateCertificateType,
  updateCertificateTypeStatus,
} from "../../services/certificateTypeApi";
import type { CertificateType, CertificateTypeRequest } from "../../services/certificateTypeApi";

type CertificateTypeManagerProps = { token: string };

export default function CertificateTypeManager({ token }: CertificateTypeManagerProps) {
  const [certificateTypes, setCertificateTypes] = useState<CertificateType[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [nameMarathi, setNameMarathi] = useState("");
  const [nameEnglish, setNameEnglish] = useState("");
  const [description, setDescription] = useState("");

  const loadTypes = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError("");
    try {
      setCertificateTypes(await getActiveCertificateTypes(signal));
    } catch (requestError) {
      if (requestError instanceof Error && requestError.name === "AbortError") return;
      setError(requestError instanceof Error ? requestError.message : "दाखला प्रकार मिळवता आले नाहीत.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadTypes(controller.signal);
    return () => controller.abort();
  }, [loadTypes]);

  const resetForm = () => {
    setEditingId(null);
    setNameMarathi("");
    setNameEnglish("");
    setDescription("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    const request: CertificateTypeRequest = {
      nameMarathi: nameMarathi.trim(),
      nameEnglish: nameEnglish.trim(),
      description: description.trim(),
    };

    try {
      if (editingId === null) {
        await createCertificateType(request, token);
        setSuccess("नवीन दाखला प्रकार जोडला.");
      } else {
        await updateCertificateType(editingId, request, token);
        setSuccess("दाखला प्रकार अद्ययावत केला.");
      }
      resetForm();
      await loadTypes();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "दाखला प्रकार जतन करता आला नाही.");
    } finally {
      setSaving(false);
    }
  };

  const beginEdit = async (id: number) => {
    setError("");
    setSuccess("");
    try {
      const certificateType = await getCertificateTypeById(id, token);
      setEditingId(certificateType.id);
      setNameMarathi(certificateType.nameMarathi);
      setNameEnglish(certificateType.nameEnglish);
      setDescription(certificateType.description ?? "");
      document.querySelector(".certificate-type-manager")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "दाखला प्रकार उघडता आला नाही.");
    }
  };

  const deactivateType = async (id: number) => {
    setError("");
    setSuccess("");
    try {
      await updateCertificateTypeStatus(id, false, token);
      setSuccess("दाखला प्रकार निष्क्रिय केला.");
      await loadTypes();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "दाखला प्रकाराची स्थिती बदलता आली नाही.");
    }
  };

  return (
    <section className="service-request-card certificate-type-manager" aria-labelledby="certificate-manager-title">
      <div className="service-request-heading">
        <div><Plus /><span><h1 id="certificate-manager-title">दाखला प्रकार व्यवस्थापन</h1><p>मराठी व इंग्रजी नाव आणि ऐच्छिक तपशील भरा.</p></span></div>
      </div>
      <form className="service-request-form certificate-type-form" onSubmit={handleSubmit}>
        <label className="service-request-field"><span>दाखल्याचे मराठी नाव</span><input value={nameMarathi} onChange={(event) => setNameMarathi(event.target.value)} maxLength={150} required placeholder="उदा. जन्म नोंद दाखला" /></label>
        <label className="service-request-field"><span>दाखल्याचे इंग्रजी नाव</span><input value={nameEnglish} onChange={(event) => setNameEnglish(event.target.value)} maxLength={150} required placeholder="e.g. Birth Certificate" /></label>
        <label className="service-request-field certificate-type-description"><span>तपशील <small>(कमाल 500 अक्षरे, ऐच्छिक)</small></span><textarea value={description} onChange={(event) => setDescription(event.target.value)} maxLength={500} rows={3} placeholder="दाखल्याबद्दल थोडक्यात माहिती" /><small className="service-request-word-count">{description.length}/500</small></label>
        <div className="certificate-type-actions">
          {editingId !== null && <button className="certificate-type-cancel-button" type="button" onClick={resetForm}><X /> रद्द करा</button>}
          <button className="email-send-button" type="submit" disabled={saving}><Check /> {saving ? "जतन होत आहे..." : editingId === null ? "दाखला प्रकार जोडा" : "बदल जतन करा"}</button>
        </div>
      </form>
      {error && <p className="certificate-type-feedback is-error" role="alert">{error}{/403|401/.test(error) && <span> या कृतीसाठी ADMIN लॉगिन आवश्यक आहे.</span>}</p>}
      {success && <p className="certificate-type-feedback is-success" role="status">{success}</p>}
      <div className="certificate-type-list-heading"><h2>सक्रिय दाखला प्रकार</h2><button type="button" onClick={() => void loadTypes()} disabled={loading} aria-label="दाखला प्रकार पुन्हा लोड करा"><RefreshCw /> पुन्हा लोड करा</button></div>
      {loading ? <p className="certificate-type-empty">दाखला प्रकार लोड होत आहेत...</p> : certificateTypes.length === 0 ? <p className="certificate-type-empty">सध्या कोणतेही सक्रिय दाखला प्रकार उपलब्ध नाहीत.</p> : (
        <div className="certificate-type-list">
          {certificateTypes.map((type) => (
            <article className="certificate-type-row" key={type.id}>
              <div className="certificate-type-names"><small>#{type.id} · सक्रिय{type.createdAt ? ` · ${new Date(type.createdAt).toLocaleDateString("mr-IN")}` : ""}</small><h3>{type.nameMarathi}</h3><p>{type.nameEnglish}</p></div>
              <p className="certificate-type-row-description">{type.description || "तपशील दिलेला नाही."}</p>
              <div className="certificate-type-row-actions"><button type="button" onClick={() => void beginEdit(type.id)} aria-label={`${type.nameMarathi} संपादित करा`}><Edit3 /> संपादित करा</button><button type="button" onClick={() => void deactivateType(type.id)} aria-label={`${type.nameMarathi} निष्क्रिय करा`}>निष्क्रिय करा</button></div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
