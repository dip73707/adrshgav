import { useEffect, useState } from "react";
import { Bell, ChevronRight, ExternalLink, X } from "lucide-react";
import { getPublicNoticeById, getPublicNotices } from "../../services/noticesApi";
import type { Notice } from "../../services/noticesApi";

const formatNoticeDate = (value: string) => {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("mr-IN", { day: "2-digit", month: "short", year: "numeric" });
};

const dateParts = (value: string) => {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return { day: "—", month: "", year: "" };
  return {
    day: date.toLocaleDateString("mr-IN", { day: "2-digit" }),
    month: date.toLocaleDateString("mr-IN", { month: "short" }),
    year: date.getFullYear(),
  };
};

function safeAttachmentUrl(value: string | null): string | null {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value, window.location.origin);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

export default function LatestNotices({ onViewAll }: { onViewAll: () => void }) {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    void getPublicNotices(controller.signal)
      .then((rows) => {
        if (!controller.signal.aborted) setNotices(rows);
      })
      .catch((loadError: unknown) => {
        if (controller.signal.aborted || (loadError instanceof Error && loadError.name === "AbortError")) return;
        setError(loadError instanceof Error ? loadError.message : "सूचना लोड करता आली नाही.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (selectedId === null) return;
    const controller = new AbortController();
    void getPublicNoticeById(selectedId, controller.signal)
      .then((notice) => {
        if (!controller.signal.aborted) setSelectedNotice(notice);
      })
      .catch((loadError: unknown) => {
        if (controller.signal.aborted || (loadError instanceof Error && loadError.name === "AbortError")) return;
        setDetailError(loadError instanceof Error ? loadError.message : "सूचनेचा तपशील मिळवता आला नाही.");
        if (loadError instanceof Error && "status" in loadError && loadError.status === 404) {
          setNotices((current) => current.filter((notice) => notice.id !== selectedId));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setDetailLoading(false);
      });
    return () => controller.abort();
  }, [selectedId]);

  useEffect(() => {
    if (selectedId === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedId]);

  const visibleNotices = notices.slice(0, 3);
  const openNotice = (id: number) => {
    setSelectedNotice(null);
    setDetailError("");
    setDetailLoading(true);
    setSelectedId(id);
  };

  return (
    <>
      <section className="dashboard-card notices-card" id="notices" aria-labelledby="latest-notices-title">
        <h2 className="card-heading" id="latest-notices-title">
          <Bell /> ताज्या सूचना
          <button className="notice-show-all" type="button" onClick={onViewAll}>सर्व सूचना पहा →</button>
        </h2>
        {loading ? <p className="notice-state" role="status">सूचना लोड होत आहेत…</p>
          : error ? <p className="notice-state error" role="alert">{error}</p>
            : notices.length === 0 ? <p className="notice-state">सध्या कोणतीही प्रकाशित सूचना उपलब्ध नाही.</p>
              : <ul className="notice-list">
                {visibleNotices.map((notice) => {
                  const date = dateParts(notice.publishDate);
                  return <li key={notice.id} role="button" tabIndex={0} onClick={() => openNotice(notice.id)} onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openNotice(notice.id); }
                  }} aria-label={`${notice.noticeTitle} तपशील पहा`}>
                    <time dateTime={notice.publishDate}>{date.day}<small>{date.month}<br />{date.year}</small></time>
                    <span><b>{notice.noticeTitle}</b></span>
                    <ChevronRight />
                  </li>;
                })}
              </ul>}
      </section>

      {selectedId !== null && <div className="notice-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedId(null); }}>
        <section className="notice-modal" role="dialog" aria-modal="true" aria-labelledby="notice-modal-title">
          <button className="notice-modal-close" type="button" onClick={() => setSelectedId(null)} aria-label="बंद करा"><X /></button>
          {detailLoading ? <p className="notice-state" role="status">सूचनेचा तपशील लोड होत आहे…</p>
            : detailError ? <p className="notice-state error" role="alert">{detailError}</p>
              : selectedNotice && <>
                <div className="notice-modal-date"><Bell size={18} /> {selectedNotice.noticeCategory} · {formatNoticeDate(selectedNotice.publishDate)}</div>
                <h2 id="notice-modal-title">{selectedNotice.noticeTitle}</h2>
                <p>{selectedNotice.noticeDescription}</p>
                <div className="notice-modal-details">
                  <p>प्रकाशन तारीख: {formatNoticeDate(selectedNotice.publishDate)}</p>
                  {selectedNotice.expiryDate && <p>अंतिम तारीख: {formatNoticeDate(selectedNotice.expiryDate)}</p>}
                  {safeAttachmentUrl(selectedNotice.attachmentUrl) && <p><a href={safeAttachmentUrl(selectedNotice.attachmentUrl) ?? undefined} target="_blank" rel="noopener noreferrer">जोडलेली लिंक उघडा <ExternalLink size={14} /></a></p>}
                </div>
                <button className="notice-modal-done" type="button" onClick={() => setSelectedId(null)}>ठीक आहे</button>
              </>}
        </section>
      </div>}
    </>
  );
}
