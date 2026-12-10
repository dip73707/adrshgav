import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import { forwardCertificateRequest, getActiveCertificateTypes, type CertificateForwardResponse, type CertificateType } from "../../services/certificateTypeApi";
import "./ServiceApplicationsPage.css";

export default function ServiceApplicationsPage() {
  return (
    <div className="service-applications-page service-request-page" id="service-applications">
      <div className="service-request-tab-panel"><ServiceEmailApplicationForm /></div>
    </div>
  );
}

function ServiceEmailApplicationForm() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [certificateTypeId, setCertificateTypeId] = useState("");
  const [certificateTypes, setCertificateTypes] = useState<CertificateType[]>([]);
  const [certificateTypesLoading, setCertificateTypesLoading] = useState(true);
  const [certificateTypesError, setCertificateTypesError] = useState("");
  const [details, setDetails] = useState("");
  const [toilet, setToilet] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [forwardResult, setForwardResult] = useState<CertificateForwardResponse | null>(null);
  const selectedCertificate = certificateTypes.find((type) => String(type.id) === certificateTypeId);

  const loadCertificateTypes = useCallback(async (signal?: AbortSignal) => {
    setCertificateTypesLoading(true);
    setCertificateTypesError("");
    try {
      const activeTypes = await getActiveCertificateTypes(signal);
      setCertificateTypes(activeTypes);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setCertificateTypesError("दाखल्याचे प्रकार लोड झाले नाहीत. API सुरू आहे का ते तपासून पुन्हा प्रयत्न करा.");
    } finally {
      if (!signal?.aborted) setCertificateTypesLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadCertificateTypes(controller.signal);
    return () => controller.abort();
  }, [loadCertificateTypes]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedCertificate) {
      setSubmitError("कृपया उपलब्ध दाखला प्रकार निवडा.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    setForwardResult(null);
    try {
      const response = await forwardCertificateRequest({
        applicantName: name.trim(),
        mobileNumber: mobile.trim(),
        email: email.trim() || null,
        certificateTypeId: selectedCertificate.id,
        dateOfBirth: dateOfBirth || null,
        details: details.trim(),
        toiletAvailable: toilet === "होय" ? true : toilet === "नाही" ? false : null,
      });
      setForwardResult(response);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "अर्ज पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा.");
    } finally {
      setSubmitting(false);
    }
  };

  const updateDetails = (value: string) => {
    setDetails(Array.from(value).slice(0, 160).join(""));
  };

  const getDeliveryStatus = (status: string) => {
    if (status === "SENT_TO_EMAIL_PROVIDER") return "Accepted by email provider";
    if (status === "ACCEPTED_BY_PROVIDER") return "Accepted by WhatsApp provider";
    if (status === "FAILED") return "Failed";
    return status || "Not reported";
  };

  const forwardResultTone = forwardResult?.emailStatus === "SENT_TO_EMAIL_PROVIDER" && forwardResult.whatsappStatus === "ACCEPTED_BY_PROVIDER"
    ? "is-success"
    : forwardResult?.emailStatus === "FAILED" && forwardResult.whatsappStatus !== "ACCEPTED_BY_PROVIDER"
      ? "is-error"
      : "is-warning";

  return (
    <section className="service-request-card" aria-labelledby="service-request-title">
        <div className="service-request-heading">
          <div><Mail /><span><h1 id="service-request-title">सेवा व दाखल्यासाठी अर्ज</h1><p>कृपया अर्जदाराची माहिती योग्यरीत्या भरा.</p></span></div>
        </div>
        <form className="service-request-form" onSubmit={handleSubmit}>
          <label className="service-request-field">
            <span>अर्जदाराचे नाव</span>
            <input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="आपले पूर्ण नाव लिहा" autoComplete="name" required />
          </label>
          <label className="service-request-field">
            <span>मोबाईल नं.</span>
            <input type="tel" value={mobile} onChange={(event) => setMobile(event.target.value)} placeholder="10 अंकी मोबाईल क्रमांक" autoComplete="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" title="कृपया 10 अंकी मोबाईल क्रमांक भरा" required />
          </label>
          <label className="service-request-field">
            <span>ईमेल आयडी <small>(ऐच्छिक)</small></span>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" autoComplete="email" />
          </label>
          <label className="service-request-field">
            <span>सेवा / दाखला प्रकार</span>
            <select value={certificateTypeId} onChange={(event) => setCertificateTypeId(event.target.value)} disabled={certificateTypesLoading || Boolean(certificateTypesError) || certificateTypes.length === 0} required>
              <option value="" disabled>
                {certificateTypesLoading ? "दाखल्याचे प्रकार लोड होत आहेत..." : certificateTypesError ? "दाखल्याचे प्रकार उपलब्ध नाहीत" : certificateTypes.length === 0 ? "सक्रिय दाखले उपलब्ध नाहीत" : "दाखल्याचा प्रकार निवडा"}
              </option>
              {certificateTypes.map((type) => <option key={type.id} value={type.id}>{type.nameMarathi}</option>)}
            </select>
            {certificateTypesError && <small className="service-request-api-error">{certificateTypesError} <button type="button" onClick={() => void loadCertificateTypes()}>पुन्हा प्रयत्न करा</button></small>}
          </label>
          <label className="service-request-field">
            <span>जन्मतारीख <small>(लागू असल्यास)</small></span>
            <input type="date" value={dateOfBirth} onChange={(event) => setDateOfBirth(event.target.value)} />
          </label>
          <label className="service-request-field service-request-details">
            <span>तपशील <small>(कमाल 160 अक्षरे)</small></span>
            <textarea value={details} onChange={(event) => updateDetails(event.target.value)} rows={4} maxLength={160} placeholder="आपल्या अर्जाचा तपशील लिहा" required />
            <small className="service-request-word-count">{Array.from(details).length}/160 अक्षरे</small>
          </label>
          <fieldset className="service-request-toilet">
            <legend>शौचालय आहे का?</legend>
            <label><input type="radio" name="toilet" value="होय" checked={toilet === "होय"} onChange={(event) => setToilet(event.target.value)} required /><span>होय</span></label>
            <label><input type="radio" name="toilet" value="नाही" checked={toilet === "नाही"} onChange={(event) => setToilet(event.target.value)} /><span>नाही</span></label>
          </fieldset>
          <div className="service-request-submit-row">
            <p>अर्ज ईमेल व WhatsApp सेवेकडे पाठवला जाईल.</p>
            <button type="submit" disabled={submitting || certificateTypesLoading || certificateTypes.length === 0}><Send /> {submitting ? "अर्ज पाठवत आहे..." : "अर्ज पाठवा"}</button>
          </div>
          {submitError && <p className="certificate-forward-feedback is-error" role="alert">{submitError}</p>}
          {forwardResult && <div className={`certificate-forward-feedback ${forwardResultTone}`} role="status">
            <p>{forwardResult.message}</p>
            <div><span><strong>ईमेल:</strong> {getDeliveryStatus(forwardResult.emailStatus)}</span><span><strong>WhatsApp:</strong> {getDeliveryStatus(forwardResult.whatsappStatus)}</span></div>
          </div>}
        </form>
    </section>
  );
}
