import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';

/* ── Seed notices for the "100 duplicates" view ── */
const SEED_NOTICES = [
  'Promotion of Non-teaching staff through the Departmental Promotion Committee [DPC]',
  'List of Selected Candidates for engagement of Part Time Trainers/Coaches',
  'Information regarding PhD Admission process for Even Semester AY 2026-27',
  'ADDENDUM: Advt No. 09/2026 for engagement of Part Time General Duty Doctors',
  'A Welcome Message from the Director to the Newly Admitted Students',
  'Tender Notice No. 07/CWM — Supply of Civil Works Material',
  'Recruitment of Non-Teaching Staff — Applications invited',
  'PhD Viva-Voce Examination Schedule - December 2026',
  'Short Term Course on Machine Learning and AI Applications',
  'Academic Calendar 2026-27 — Click to Download',
];

const ABSURD_NOTICES = [
  '[PARODY] URGENT: Please submit your patience certificates in triplicate.',
  "[PARODY] NOTICE: This notice supersedes the previous notice which superseded this one.",
  '[PARODY] IMPORTANT: Students are informed that information has been received.',
  '[PARODY] CIRCULAR: Due to circular reasoning, this circular is now circular.',
  '[PARODY] NOTICE: The office responsible for notices has issued a notice about notices.',
];

/* Wildly inconsistent date formats */
const DATE_FORMATS = [
  (d) => `${d} Nov 2026`,
  (d) => `Nov ${d}, 2026`,
  (d) => `2026/11/${String(d).padStart(2,'0')}`,
  (d) => `${d}th November MMXXVI`,
  (d) => `Dated: ${d}-11-26`,
  (d) => `~${d} Nov (approx.)`,
];

function generate100() {
  const result = [];
  for (let i = 0; i < 100; i++) {
    const isAbsurd = i % 17 === 0 || i % 23 === 0;
    const text = isAbsurd
      ? ABSURD_NOTICES[i % ABSURD_NOTICES.length]
      : SEED_NOTICES[i % SEED_NOTICES.length];
    const dateFn = DATE_FORMATS[i % DATE_FORMATS.length];
    const day = (i % 28) + 1;
    // Wildly varying font sizes between 10 and 16
    const sizes = [10, 11, 12, 13, 14, 15, 16];
    const fontSize = sizes[i % sizes.length];
    result.push({ text, date: dateFn(day), fontSize, isAbsurd });
  }
  return result;
}

export default function AnnouncementsPage() {
  const navigate = useNavigate();
  const [viewAll, setViewAll] = useState(false);
  const [viewAllCount, setViewAllCount] = useState(0);
  const notices100 = viewAll ? generate100() : [];

  const handleViewAll = () => {
    setViewAllCount(c => c + 1);
    if (viewAllCount === 0) {
      // First click: stay empty, just show "View All All" button
      setViewAll(false);
    } else {
      // Second click onwards: show 100 duplicates
      setViewAll(true);
    }
  };

  return (
    <Layout>
      <CraneCollapse>
      <div className="mnnit-container" style={{ padding: '20px 10px 40px' }}>
        {/* Heading */}
        <div style={{ background: '#35b0bd', color: '#fff', padding: '10px 16px', marginBottom: '20px', borderRadius: '4px 4px 0 0' }}>
          <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>
            All Announcements &amp; Notices
          </h1>
        </div>

        {!viewAll ? (
          /* ── First visit: empty state ── */
          <div style={{
            background: '#fff', border: '1px solid #ddd', borderRadius: '0 0 4px 4px',
            padding: '48px 24px', textAlign: 'center',
          }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>📭</div>
            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#333', marginBottom: '8px' }}>
              No announcements found.
            </div>
            <div style={{ fontSize: '12px', color: '#888', marginBottom: '24px', lineHeight: 1.6 }}>
              {viewAllCount === 0
                ? 'Please try again. Or try harder.'
                : 'The announcements were here a moment ago. They have since been superseded.'}
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={handleViewAll}
                style={{
                  background: '#35b0bd', color: '#fff', border: 'none',
                  borderRadius: '4px', padding: '8px 20px', fontSize: '13px',
                  cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.15)',
                }}
              >
                {viewAllCount === 0 ? 'View All' : 'View All All'}
              </button>
              <button
                onClick={() => navigate('/')}
                style={{
                  background: '#888', color: '#fff', border: 'none',
                  borderRadius: '4px', padding: '8px 20px', fontSize: '13px',
                  cursor: 'pointer',
                }}
              >
                ← Back to Homepage
              </button>
            </div>
          </div>
        ) : (
          /* ── Second visit: 100 duplicates ── */
          <div>
            <div style={{
              background: '#fff3cd', border: '1px solid #ffc107',
              borderRadius: '4px', padding: '8px 14px', marginBottom: '14px',
              fontSize: '11px', color: '#664d03',
            }}>
              ⚠️ Showing all 100 announcements. Font sizes may vary for administrative reasons.
            </div>

            <div style={{ background: '#fff', border: '1px solid #ddd', borderRadius: '4px' }}>
              {notices100.map((n, i) => (
                <div
                  key={i}
                  style={{
                    padding: '7px 14px',
                    borderBottom: '1px solid #f0f0f0',
                    display: 'flex',
                    gap: '10px',
                    alignItems: 'baseline',
                    background: n.isAbsurd ? '#fff9f0' : (i % 2 ? '#fafafa' : '#fff'),
                  }}
                >
                  <span style={{ fontSize: '11px', color: '#aaa', flexShrink: 0, minWidth: '100px' }}>
                    {n.date}
                  </span>
                  <span style={{ fontSize: n.fontSize + 'px', color: n.isAbsurd ? '#8e44ad' : '#333' }}>
                    {n.isAbsurd && '⚠ '}
                    {n.text}
                  </span>
                </div>
              ))}

              {/* Footer */}
              <div style={{
                padding: '20px', textAlign: 'center',
                borderTop: '2px solid #35b0bd',
                background: '#f0fbfc',
              }}>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#35b0bd', marginBottom: '6px' }}>
                  You have reached the end of the announcements.
                </div>
                <div style={{ fontSize: '12px', color: '#888', marginBottom: '16px' }}>
                  Please start again.
                </div>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => { setViewAll(false); setViewAllCount(0); window.scrollTo(0, 0); }}
                    style={{
                      background: '#35b0bd', color: '#fff', border: 'none',
                      borderRadius: '4px', padding: '8px 20px', fontSize: '13px', cursor: 'pointer',
                    }}
                  >
                    Start Again
                  </button>
                  <button
                    onClick={() => navigate('/')}
                    style={{
                      background: '#888', color: '#fff', border: 'none',
                      borderRadius: '4px', padding: '8px 20px', fontSize: '13px', cursor: 'pointer',
                    }}
                  >
                    ← Return to Homepage
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      </CraneCollapse>
    </Layout>
  );
}
