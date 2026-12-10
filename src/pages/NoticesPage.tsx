import { useEffect, useState } from "react";
import { ArrowLeft, Bell, ChevronRight, ExternalLink, X } from "lucide-react";
import { Link } from "react-router-dom";
import { getPublicNotices } from "../services/noticesApi";
import type { Notice } from "../services/noticesApi";
import "./NoticesPage.css";

const formatDate = (value: string) => {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("mr-IN", { day: "2-digit", month: "long", year: "numeric" });
};

function attachmentUrl(value: string | null) {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value, window.location.origin);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch { return null; }
}

export default function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  useEffect(() => {
    if (!selectedNotice) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setSelectedNotice(null); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedNotice]);

  useEffect(() => {
    const controller = new AbortController();
    void getPublicNotices(controller.signal).then((rows) => {
      if (!controller.signal.aborted) setNotices(rows);
    }).catch((cause: unknown) => {
      if (!controller.signal.aborted && !(cause instanceof Error && cause.name === "AbortError")) {
        setError(cause instanceof Error ? cause.message : "सूचना लोड करता आल्या नाहीत.");
      }
    }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);

  return <main className="notices-page">
    <header className="notices-page-header">
      <Link to="/" className="notices-back"><ArrowLeft size={18} /> मुख्यपृष्ठ</Link>
      <span className="notices-page-icon"><Bell /></span>
      <div><p>ग्रामपंचायत अद्यतने</p><h1>सर्व सूचना</h1><small>ग्रामपंचायतीकडून प्रकाशित केलेल्या सूचना आणि महत्त्वाचे तपशील</small></div>
      <b className="notices-count">{notices.length} सूचना</b>
    </header>
    {loading ? <p className="notices-page-state" role="status">सूचना लोड होत आहेत…</p>
      : error ? <p className="notices-page-state error" role="alert">{error}</p>
        : notices.length === 0 ? <p className="notices-page-state">सध्या कोणतीही प्रकाशित सूचना उपलब्ध नाही.</p>
          : <section className="notices-page-list" aria-label="प्रकाशित सूचना">
            {notices.map((notice) => {
              return <article className="notices-page-item" key={notice.id}>
                <div className="notices-item-date"><Bell size={17} /><span>{formatDate(notice.publishDate)}</span></div>
                <div className="notices-item-content">
                  <div className="notices-item-meta"><span>{notice.noticeCategory}</span>{notice.expiryDate && <small>अंतिम तारीख: {formatDate(notice.expiryDate)}</small>}</div>
                  <h2>{notice.noticeTitle}</h2>
                </div>
                <button className="notices-item-arrow" type="button" onClick={() => setSelectedNotice(notice)} aria-label={`${notice.noticeTitle} तपशील पहा`}><ChevronRight /></button>
              </article>;
            })}
          </section>}
    {selectedNotice && <div className="notice-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedNotice(null); }}>
      <section className="notice-modal" role="dialog" aria-modal="true" aria-labelledby="notices-modal-title">
        <button className="notice-modal-close" type="button" onClick={() => setSelectedNotice(null)} aria-label="बंद करा"><X /></button>
        <div className="notice-modal-date"><Bell size={18} /> {selectedNotice.noticeCategory} · {formatDate(selectedNotice.publishDate)}</div>
        <h2 id="notices-modal-title">{selectedNotice.noticeTitle}</h2>
        <p>{selectedNotice.noticeDescription}</p>
        <div className="notice-modal-details">
          <p>प्रकाशन तारीख: {formatDate(selectedNotice.publishDate)}</p>
          {selectedNotice.expiryDate && <p>अंतिम तारीख: {formatDate(selectedNotice.expiryDate)}</p>}
          {attachmentUrl(selectedNotice.attachmentUrl) && <p><a href={attachmentUrl(selectedNotice.attachmentUrl) ?? undefined} target="_blank" rel="noopener noreferrer">जोडलेली लिंक उघडा <ExternalLink size={14} /></a></p>}
        </div>
        <button className="notice-modal-done" type="button" onClick={() => setSelectedNotice(null)}>ठीक आहे</button>
      </section>
    </div>}
  </main>;
}
