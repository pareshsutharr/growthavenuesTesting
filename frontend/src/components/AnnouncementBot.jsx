import React, { useEffect, useMemo, useState } from "react";
import { FiBell, FiX, FiExternalLink, FiRefreshCcw } from "react-icons/fi";
import { fetchPublicUpdates } from "../services/api";

// reads from server now

export default function AnnouncementBot() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("news"); // 'news' | 'ann'
  const [items, setItems] = useState({ news: [], ann: [] });
  const [loading, setLoading] = useState(false);
  const [unread, setUnread] = useState(3);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      fetchPublicUpdates()
        .then((res) => {
          const up = res?.data?.updates || {};
          const fallback = {
            news: [
              { id: "n1", title: "Market wrap: NIFTY closes higher", time: "2h ago", link: "/blogs" },
              { id: "n2", title: "Debt yields ease on RBI commentary", time: "5h ago", link: "/blogs" },
            ],
            ann: [
              { id: "a1", title: "New SIP calculator enhancements", time: "Now", link: "/sip" },
            ]
          };
          const next = {
            news: Array.isArray(up.news) && up.news.length ? up.news : fallback.news,
            ann: Array.isArray(up.ann) && up.ann.length ? up.ann : fallback.ann,
          };
          setItems(next);
          setUnread((next.news?.length || 0) + (next.ann?.length || 0));
        })
        .catch(() => {
          setItems({ news: [], ann: [] });
          setUnread(0);
        })
        .finally(() => setLoading(false));
    }, 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (open) setUnread(0);
  }, [open]);

  const activeList = useMemo(() => (tab === "news" ? items.news : items.ann), [tab, items]);

  return (
    <>
      <div className={`annbot-wrap${open ? " open" : ""}`}>
        {!open && (
          <button
            type="button"
            className="annbot-toggle"
            aria-label="Open updates"
            onClick={() => setOpen(true)}
          >
            <FiBell size={20} />
            {unread > 0 && <span className="annbot-dot" aria-hidden="true" />}
          </button>
        )}

        {open && (
          <div className="annbot-panel shadow">
            <div className="annbot-header">
              <div className="annbot-title">
                <FiBell className="me-1" /> Updates
                {unread > 0 ? <span className="annbot-unread">{unread}</span> : null}
              </div>
              <div className="annbot-actions">
                <button className="btn-sm btn-refresh" title="Refresh" aria-label="Refresh" onClick={() => {
                  setLoading(true);
                  fetchPublicUpdates()
                    .then((res) => {
                      const up = res?.data?.updates || {};
                      setItems({ news: up.news || [], ann: up.ann || [] });
                      setUnread((up.news?.length || 0) + (up.ann?.length || 0));
                    })
                    .finally(() => setLoading(false));
                }}>
                  <FiRefreshCcw />
                </button>
                <button className="btn-sm btn-close" aria-label="Close" onClick={() => setOpen(false)}>
                  <FiX />
                </button>
              </div>
            </div>

            <div className="annbot-tabs" role="tablist">
              <button
                role="tab"
                aria-selected={tab === "news"}
                className={`annbot-tab${tab === "news" ? " active" : ""}`}
                onClick={() => setTab("news")}
              >
                News
              </button>
              <button
                role="tab"
                aria-selected={tab === "ann"}
                className={`annbot-tab${tab === "ann" ? " active" : ""}`}
                onClick={() => setTab("ann")}
              >
                Announcements
              </button>
            </div>

            <div className="annbot-body">
              {loading ? (
                <div className="annbot-loading">Loading…</div>
              ) : activeList.length === 0 ? (
                <div className="annbot-empty">Nothing to show right now</div>
              ) : (
                <ul className="annbot-list">
                  {activeList.map((it) => (
                    <li key={it.id} className="annbot-item">
                      <div className="annbot-item-title">{it.title}</div>
                      <div className="annbot-item-meta">
                        <span className="time">{it.time}</span>
                        {it.link && (
                          <a className="link" href={it.link} target={it.link?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                            View <FiExternalLink />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .annbot-wrap { position: fixed; right: 16px; bottom: 16px; z-index: 1200; }
        .annbot-toggle { width: 52px; height: 52px; border-radius: 999px; background: #044B73; color: #fff; border: none; display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 12px 28px rgba(4,75,115,.25); transition: transform .15s ease, filter .15s ease; }
        .annbot-toggle:hover { transform: translateY(-1px); filter: brightness(1.07); }
        .annbot-dot { position: absolute; top: 9px; right: 9px; width: 9px; height: 9px; border-radius: 999px; background: #ef4444; box-shadow: 0 0 0 2px #044B73; }

        .annbot-panel { width: 340px; max-height: 70vh; background: #fff; border: 1px solid rgba(0,0,0,0.08); border-radius: 16px; overflow: hidden; transform-origin: right bottom; animation: annbot-in .18s ease; box-shadow: 0 18px 36px rgba(0,0,0,.16), 0 4px 14px rgba(0,0,0,.08); }
        @keyframes annbot-in { from { opacity: 0; transform: translateY(8px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }

        .annbot-header { display: flex; align-items: center; justify-content: space-between; padding: 10px 10px 10px 12px; background: linear-gradient(112deg, #012a44 10%, #044b73 52%, #0a82b8 92%); color: #fff; }
        .annbot-title { font-weight: 700; display: inline-flex; align-items: center; gap: 6px; }
        .annbot-unread { margin-left: 6px; background: #111827; color: #fff; border-radius: 999px; padding: 0 8px; font-size: 12px; line-height: 20px; height: 20px; }
        .annbot-actions { display: inline-flex; align-items: center; gap: 6px; }
        .annbot-actions .btn-sm { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 8px; background: rgba(255,255,255,.12); color: #fff; border: 1px solid rgba(255,255,255,.18); }
        .annbot-actions .btn-sm:hover { background: rgba(255,255,255,.2); }

        .annbot-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0; }
        .annbot-tab { appearance: none; background: #f8fafc; border: none; padding: 8px 10px; font-weight: 700; color: #374151; border-bottom: 1px solid rgba(0,0,0,0.08); }
        .annbot-tab.active { background: #fff; color: #111827; border-bottom-color: transparent; }

        .annbot-body { max-height: calc(70vh - 92px); overflow: auto; background: #fff; }
        .annbot-loading, .annbot-empty { padding: 16px; color: #6b7280; }
        .annbot-list { list-style: none; padding: 0; margin: 0; }
        .annbot-item { padding: 12px 14px; border-bottom: 1px solid rgba(0,0,0,0.06); }
        .annbot-item:last-child { border-bottom: none; }
        .annbot-item-title { font-weight: 600; color: #0f172a; }
        .annbot-item-meta { display: flex; align-items: center; justify-content: space-between; margin-top: 6px; font-size: 12px; color: #6b7280; }
        .annbot-item-meta .link { display: inline-flex; align-items: center; gap: 4px; text-decoration: none; font-weight: 600; }

        /* Mobile bottom sheet */
        @media (max-width: 575.98px) {
          .annbot-panel { width: calc(100vw - 16px); max-height: 55vh; border-radius: 14px; }
        }

        /* Dark theme */
        [data-theme="dark"] .annbot-toggle { background: #0ea5e9; box-shadow: 0 12px 28px rgba(14,165,233,.28); }
        [data-theme="dark"] .annbot-dot { box-shadow: 0 0 0 2px #0ea5e9; }
        [data-theme="dark"] .annbot-panel { background: #0b1220; border-color: rgba(255,255,255,0.12); box-shadow: 0 18px 36px rgba(0,0,0,.6), 0 4px 14px rgba(0,0,0,.4); }
        [data-theme="dark"] .annbot-tabs { background: rgba(255,255,255,0.04); }
        [data-theme="dark"] .annbot-tab { background: rgba(255,255,255,0.04); color: #cbd5e1; border-bottom-color: rgba(255,255,255,0.12); }
        [data-theme="dark"] .annbot-tab.active { background: transparent; color: #fff; border-bottom-color: transparent; }
        [data-theme="dark"] .annbot-body { background: transparent; }
        [data-theme="dark"] .annbot-item { border-bottom-color: rgba(255,255,255,0.12); }
        [data-theme="dark"] .annbot-item-title { color: #e5e7eb; }
        [data-theme="dark"] .annbot-item-meta { color: #9ca3af; }

        @media (prefers-reduced-motion: reduce) {
          .annbot-toggle { transition: none !important; }
          .annbot-panel { animation: none !important; }
        }
      `}</style>
    </>
  );
}
