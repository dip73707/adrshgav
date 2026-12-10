import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Edit3, Eye, Plus, RefreshCw, Save, UserCheck, UserPlus, UserRound, UserX, X } from "lucide-react";
import {
  createGramSevak,
  getAllUsers,
  getUserById,
  updateUser,
  updateUserStatus,
} from "../../services/userManagementApi";
import type { ManagedUser } from "../../services/userManagementApi";
import "./ServiceApplicationsPage.css";

type UserManagementProps = { token: string };
type UserPanel = "list" | "form";

export default function UserManagement({ token }: UserManagementProps) {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingStatusId, setChangingStatusId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackIsError, setFeedbackIsError] = useState(false);
  const [panel, setPanel] = useState<UserPanel>("list");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [viewingUser, setViewingUser] = useState<ManagedUser | null>(null);
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loadUsers = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError("");
    try {
      const allUsers = await getAllUsers(token, signal);
      setUsers(allUsers.filter((user) => user.role === "GRAM_SEVAK"));
    } catch (requestError) {
      if (requestError instanceof Error && requestError.name === "AbortError") return;
      setError(requestError instanceof Error ? requestError.message : "ग्रामसेवकांची यादी लोड करता आली नाही.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    const controller = new AbortController();
    void loadUsers(controller.signal);
    return () => controller.abort();
  }, [loadUsers]);

  const clearForm = () => {
    setEditingId(null);
    setFullName("");
    setMobileNumber("");
    setEmail("");
    setPassword("");
  };

  const startCreate = () => {
    clearForm();
    setError("");
    setFeedback("");
    setPanel("form");
  };

  const startEdit = async (id: number) => {
    setError("");
    setFeedback("");
    try {
      const user = await getUserById(id, token);
      if (user.role !== "GRAM_SEVAK") throw new Error("फक्त ग्रामसेवक खात्यांमध्ये बदल करता येतो.");
      setEditingId(user.id);
      setFullName(user.fullName);
      setMobileNumber(user.mobileNumber);
      setEmail(user.email ?? "");
      setPassword("");
      setPanel("form");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "ग्रामसेवक खाते उघडता आले नाही.");
    }
  };

  const viewUser = async (id: number) => {
    setError("");
    try {
      const user = await getUserById(id, token);
      if (user.role !== "GRAM_SEVAK") throw new Error("हा ग्रामसेवक वापरकर्ता नाही.");
      setViewingUser(user);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "खात्याची माहिती मिळवता आली नाही.");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setFeedback("");
    setFeedbackIsError(false);
    try {
      if (editingId === null) {
        await createGramSevak({
          fullName: fullName.trim(),
          mobileNumber: mobileNumber.trim(),
          email: email.trim() || undefined,
          password,
        }, token);
        setFeedback("ग्रामसेवक खाते तयार झाले.");
      } else {
        await updateUser(editingId, {
          fullName: fullName.trim(),
          mobileNumber: mobileNumber.trim(),
          email: email.trim() || null,
        }, token);
        setFeedback("ग्रामसेवक खात्याची माहिती अद्ययावत केली.");
      }
      clearForm();
      setPanel("list");
      await loadUsers();
    } catch (requestError) {
      setFeedback(requestError instanceof Error ? requestError.message : "ग्रामसेवक खाते जतन करता आले नाही.");
      setFeedbackIsError(true);
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (user: ManagedUser) => {
    setChangingStatusId(user.id);
    setError("");
    setFeedback("");
    try {
      await updateUserStatus(user.id, !user.active, token);
      setFeedback(user.active ? "ग्रामसेवक खाते निष्क्रिय केले." : "ग्रामसेवक खाते सक्रिय केले.");
      await loadUsers();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "खात्याची स्थिती बदलता आली नाही.");
    } finally {
      setChangingStatusId(null);
    }
  };

  const closeForm = () => {
    clearForm();
    setPanel("list");
    setError("");
  };

  return (
    <section className="service-request-card user-management" aria-labelledby="user-management-title">
      <div className="service-request-heading user-management-heading">
        <div><UserRound /><span><h1 id="user-management-title">ग्रामसेवक खाते व्यवस्थापन</h1><p>ग्रामसेवक खाते तयार करा, माहिती पहा, संपादित करा आणि स्थिती बदला.</p></span></div>
        <button className="user-management-refresh" type="button" onClick={() => void loadUsers()} disabled={loading} aria-label="ग्रामसेवक यादी पुन्हा लोड करा"><RefreshCw /> यादी रिफ्रेश</button>
      </div>

      <div className="user-management-tabs" role="tablist" aria-label="ग्रामसेवक खाते पर्याय">
        <button type="button" role="tab" aria-selected={panel === "list"} className={panel === "list" ? "active" : ""} onClick={() => { setPanel("list"); setError(""); }}><UserRound /> ग्रामसेवक यादी</button>
        <button type="button" role="tab" aria-selected={panel === "form"} className={panel === "form" ? "active" : ""} onClick={startCreate}><Plus /> नवीन खाते</button>
      </div>

      {error && <p className="certificate-type-feedback is-error" role="alert">{error}</p>}
      {feedback && <p className={`certificate-type-feedback ${feedbackIsError ? "is-error" : "is-success"}`} role={feedbackIsError ? "alert" : "status"}>{feedback}</p>}

      {panel === "form" ? (
        <div className="user-management-form-panel">
          <div className="user-management-list-heading"><h2>{editingId === null ? "नवीन ग्रामसेवक खाते तयार करा" : "ग्रामसेवक माहिती संपादित करा"}</h2><button type="button" onClick={closeForm}><X /> रद्द करा</button></div>
          <form className="service-request-form user-management-form" onSubmit={handleSubmit}>
            <label className="service-request-field"><span>पूर्ण नाव</span><input value={fullName} onChange={(event) => setFullName(event.target.value)} maxLength={150} autoComplete="name" required /></label>
            <label className="service-request-field"><span>मोबाईल क्रमांक</span><input type="tel" value={mobileNumber} onChange={(event) => setMobileNumber(event.target.value)} inputMode="numeric" pattern={editingId === null ? "[0-9]{10}" : "[0-9]{10,15}"} maxLength={editingId === null ? 10 : 15} autoComplete="tel" required /></label>
            <label className="service-request-field"><span>ईमेल <small>(ऐच्छिक)</small></span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" /></label>
            {editingId === null && <label className="service-request-field"><span>तात्पुरता पासवर्ड</span><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={8} maxLength={100} autoComplete="new-password" required /></label>}
            <div className="certificate-type-actions user-management-form-actions">
              <button className="certificate-type-cancel-button" type="button" onClick={closeForm}><X /> रद्द करा</button>
              <button className="email-send-button" type="submit" disabled={saving}><Save /> {saving ? "जतन होत आहे..." : editingId === null ? "ग्रामसेवक खाते तयार करा" : "बदल जतन करा"}</button>
            </div>
          </form>
        </div>
      ) : (
        <>
          <div className="user-management-list-heading"><h2>नोंदणीकृत ग्रामसेवक <span>{users.length}</span></h2><button type="button" onClick={startCreate}><UserPlus /> ग्रामसेवक जोडा</button></div>
          {loading ? <p className="certificate-type-empty">ग्रामसेवक यादी लोड होत आहे...</p> : users.length === 0 ? <p className="certificate-type-empty">ग्रामसेवक खाते उपलब्ध नाही. नवीन खाते तयार करण्यासाठी “ग्रामसेवक जोडा” निवडा.</p> : (
            <div className="user-management-list">
              {users.map((user) => (
                <article className="user-management-row" key={user.id}>
                  <div className="user-management-person"><span className="user-management-avatar"><UserRound /></span><div><small>खाते #{user.id} · {user.active ? "सक्रिय" : "निष्क्रिय"}</small><h3>{user.fullName}</h3><p>{user.mobileNumber}{user.email ? ` · ${user.email}` : ""}</p></div></div>
                  <span className={`user-management-status ${user.active ? "is-active" : "is-inactive"}`}>{user.active ? "सक्रिय" : "निष्क्रिय"}</span>
                  <div className="user-management-actions">
                    <button type="button" onClick={() => void viewUser(user.id)} aria-label={`${user.fullName} तपशील पहा`}><Eye /> <span>पहा</span></button>
                    <button type="button" onClick={() => void startEdit(user.id)} aria-label={`${user.fullName} संपादित करा`}><Edit3 /> <span>संपादित करा</span></button>
                    <button type="button" className={user.active ? "is-danger" : "is-positive"} onClick={() => void toggleStatus(user)} disabled={changingStatusId === user.id} aria-label={user.active ? `${user.fullName} निष्क्रिय करा` : `${user.fullName} सक्रिय करा`}>
                      {user.active ? <UserX /> : <UserCheck />} <span>{changingStatusId === user.id ? "बदलत आहे..." : user.active ? "निष्क्रिय करा" : "सक्रिय करा"}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}

      {viewingUser && (
        <div className="user-detail-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setViewingUser(null); }}>
          <section className="user-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="user-detail-title">
            <button className="user-detail-close" type="button" onClick={() => setViewingUser(null)} aria-label="बंद करा"><X /></button>
            <span className="user-management-avatar"><UserRound /></span>
            <p>ग्रामसेवक खाते #{viewingUser.id}</p>
            <h2 id="user-detail-title">{viewingUser.fullName}</h2>
            <dl>
              <div><dt>मोबाईल क्रमांक</dt><dd>{viewingUser.mobileNumber}</dd></div>
              <div><dt>ईमेल</dt><dd>{viewingUser.email || "नोंदवलेला नाही"}</dd></div>
              <div><dt>भूमिका</dt><dd>{viewingUser.role}</dd></div>
              <div><dt>खात्याची स्थिती</dt><dd>{viewingUser.active ? "सक्रिय" : "निष्क्रिय"}</dd></div>
            </dl>
            <button className="email-send-button" type="button" onClick={() => setViewingUser(null)}>ठीक आहे</button>
          </section>
        </div>
      )}
    </section>
  );
}
