/**
 * HostelStructurePage.jsx
 * Intentionally terrible 2000s-parody hostel structure page.
 * Huge HTML tables, cramped layouts, horizontal scrollbars, misaligned everything.
 */
import React, { useState } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import { Link } from 'react-router-dom';

/* ── REAL ROOM TYPE DATA ──────────────────────────────────── */
const ROOM_TYPES = [
  { type:'Single Occupancy', size:'10 ft × 12 ft', area:'120 sq.ft.', occupancy:1, furniture:'1 Bed, 1 Study Table, 1 Chair, 1 Wardrobe, 1 Bookshelf', bathroom:'Shared (1:4)', ac:'No', fan:'Yes', availability:'Limited (PG/Research scholars only)' },
  { type:'Double Occupancy', size:'12 ft × 14 ft', area:'168 sq.ft.', occupancy:2, furniture:'2 Beds (bunk), 2 Study Tables, 2 Chairs, 1 Wardrobe each, 1 Bookshelf each', bathroom:'Shared (1:4)', ac:'No', fan:'Yes (1 ceiling fan)', availability:'Most common. Standard for UG students.' },
  { type:'Triple Occupancy', size:'12 ft × 16 ft', area:'192 sq.ft.', occupancy:3, furniture:'3 Beds (1 bunk + 1 single), 3 Study Tables, 3 Chairs, 1 Wardrobe each', bathroom:'Shared (1:4)', ac:'No', fan:'Yes (1 ceiling fan)', availability:'Available in select hostels during high demand.' },
];

const FLOOR_DATA = {
  'Tagore Bhawan': [
    { floor:'Ground Floor', rooms:'TB-001 to TB-025', type:'Double Occ.', bathrooms:7, commonRoom:'Yes', noticeBoard:'Yes', waterCooler:'Yes', remarks:'Warden room on this floor' },
    { floor:'First Floor',  rooms:'TB-101 to TB-125', type:'Double Occ.', bathrooms:7, commonRoom:'No',  noticeBoard:'Yes', waterCooler:'Yes', remarks:'' },
    { floor:'Second Floor', rooms:'TB-201 to TB-225', type:'Double Occ.', bathrooms:7, commonRoom:'No',  noticeBoard:'No',  waterCooler:'No',  remarks:'Reading room at east end' },
    { floor:'Third Floor',  rooms:'TB-301 to TB-330', type:'Double/Triple', bathrooms:8, commonRoom:'No', noticeBoard:'Yes', waterCooler:'Yes', remarks:'Terrace access from here' },
  ],
  'Vivekananda Bhawan': [
    { floor:'Ground Floor', rooms:'VB-001 to VB-024', type:'Single Occ.', bathrooms:6, commonRoom:'Yes', noticeBoard:'Yes', waterCooler:'Yes', remarks:'Computer lab on ground floor' },
    { floor:'First Floor',  rooms:'VB-101 to VB-124', type:'Double Occ.', bathrooms:6, commonRoom:'No',  noticeBoard:'Yes', waterCooler:'Yes', remarks:'' },
    { floor:'Second Floor', rooms:'VB-201 to VB-224', type:'Double Occ.', bathrooms:6, commonRoom:'No',  noticeBoard:'No',  waterCooler:'No',  remarks:'' },
    { floor:'Third Floor',  rooms:'VB-301 to VB-324', type:'Double Occ.', bathrooms:6, commonRoom:'No',  noticeBoard:'Yes', waterCooler:'Yes', remarks:'' },
    { floor:'Fourth Floor', rooms:'VB-401 to VB-424', type:'Double/Triple', bathrooms:6, commonRoom:'No', noticeBoard:'No', waterCooler:'No', remarks:'Top floor. No lift.' },
  ],
};

const FACILITIES_PER_HOSTEL = [
  { hostel:'Tagore Bhawan',      commonRoom:'✓', readingRoom:'✓', computerLab:'✗', gym:'✗', indoorGames:'✓', hotWater:'Limited', wifi:'✓', cctv:'Entry only', laundry:'✗', medicalRoom:'✗' },
  { hostel:'Nehru Bhawan',       commonRoom:'✓', readingRoom:'✗', computerLab:'✗', gym:'✓', indoorGames:'✓', hotWater:'Limited', wifi:'✓', cctv:'Entry only', laundry:'✗', medicalRoom:'✗' },
  { hostel:'Vivekananda Bhawan', commonRoom:'✓', readingRoom:'✓', computerLab:'✓', gym:'✗', indoorGames:'✓', hotWater:'Limited', wifi:'✓', cctv:'Entry/Exit', laundry:'✗', medicalRoom:'✗' },
  { hostel:'Gandhi Bhawan',      commonRoom:'✓', readingRoom:'✗', computerLab:'✗', gym:'✗', indoorGames:'✓', hotWater:'Limited', wifi:'✓', cctv:'Entry only', laundry:'✗', medicalRoom:'✗' },
  { hostel:'Patel Bhawan',       commonRoom:'✓', readingRoom:'✗', computerLab:'✗', gym:'✓', indoorGames:'✓', hotWater:'Limited', wifi:'✓', cctv:'Entry only', laundry:'✗', medicalRoom:'✗' },
  { hostel:'Azad Bhawan',        commonRoom:'✓', readingRoom:'✗', computerLab:'✗', gym:'✗', indoorGames:'✗', hotWater:'Limited', wifi:'Partial',cctv:'None',    laundry:'✗', medicalRoom:'✗' },
  { hostel:'Bose Bhawan',        commonRoom:'✓', readingRoom:'✓', computerLab:'✗', gym:'✗', indoorGames:'✓', hotWater:'Yes',     wifi:'✓', cctv:'All floors', laundry:'✓', medicalRoom:'✗' },
  { hostel:'Raman Bhawan',       commonRoom:'✓', readingRoom:'✓', computerLab:'✗', gym:'✓', indoorGames:'✓', hotWater:'Yes',     wifi:'✓', cctv:'Entry/Exit', laundry:'✗', medicalRoom:'✗' },
  { hostel:'Sarojini Bhawan',    commonRoom:'✓', readingRoom:'✓', computerLab:'✗', gym:'✗', indoorGames:'✓', hotWater:'Yes',     wifi:'✓', cctv:'All floors', laundry:'✗', medicalRoom:'✓' },
  { hostel:'Kasturba Bhawan',    commonRoom:'✓', readingRoom:'✓', computerLab:'✗', gym:'✗', indoorGames:'✓', hotWater:'Yes',     wifi:'✓', cctv:'All floors', laundry:'✗', medicalRoom:'✓' },
  { hostel:'Meera Bhawan',       commonRoom:'✓', readingRoom:'✓', computerLab:'✗', gym:'✗', indoorGames:'✓', hotWater:'Solar',   wifi:'✓', cctv:'All floors', laundry:'✓', medicalRoom:'✓' },
];

const CSS = `
  @keyframes hs-blink   { 0%,49%{opacity:1} 50%,100%{opacity:0} }
  @keyframes hs-marquee { from{transform:translateX(100%)} to{transform:translateX(-100%)} }

  .hs-table { border-collapse: collapse; width:100%; }
  .hs-table th {
    background: linear-gradient(180deg,#003580,#001a40);
    color: #ffff00;
    font-family: 'Arial Black', sans-serif;
    font-size: 10px;
    padding: 7px 5px;
    border: 3px solid #000055;
    text-align: left;
    white-space: nowrap;
  }
  .hs-table td {
    border: 2px solid #8888aa;
    padding: 5px 7px;
    font-size: 11px;
    vertical-align: top;
  }
  .hs-table tr:nth-child(odd)  td { background: #f0f0ff; }
  .hs-table tr:nth-child(even) td { background: #ffffd0; }
  .hs-tick-yes { color: #008800; font-weight: bold; font-size: 14px; }
  .hs-tick-no  { color: #cc0000; font-weight: bold; font-size: 14px; }
  .hs-sep { border:none; border-top:4px double #003580; margin:22px 0; }
  .hs-sep2 { border:none; border-top:2px dashed #ff00ff; margin:14px 0; }

  .hs-floor-table th { background:linear-gradient(180deg,#005500,#003300) !important; color:#00ff00 !important; }
  .hs-floor-table tr:nth-child(odd)  td { background:#e8ffe8 !important; }
  .hs-floor-table tr:nth-child(even) td { background:#fffff0 !important; }
`;

export default function HostelStructurePage() {
  const [activeHostel, setActiveHostel] = useState('Tagore Bhawan');

  return (
    <Layout>
      <CraneCollapse>
      <style>{CSS}</style>

      {/* TITLE — garish gradient */}
      <div style={{ background:'linear-gradient(135deg,#003580,#005cc8,#003580)', color:'#00ff00', fontFamily:'Impact,fantasy', fontSize:'20px', letterSpacing:'4px', textTransform:'uppercase', textAlign:'center', padding:'12px', borderBottom:'4px solid #000', boxShadow:'0 4px 0 #000', textShadow:'2px 2px 0 #000' }}>
        Hostel Structure &amp; Floor Plans — MNNIT Allahabad
      </div>

      {/* MARQUEE */}
      <div style={{ background:'#ccffcc', borderBottom:'2px solid #008800', overflow:'hidden', padding:'3px 0', whiteSpace:'nowrap' }}>
        <div style={{ display:'inline-block', animation:'hs-marquee 22s linear infinite', fontSize:'11px', color:'#003300', fontFamily:'Courier New,monospace' }}>
          &nbsp;&nbsp;&nbsp;Hostel Structure last updated: 2019 · Floor plans are indicative only · Actual room positions may vary · For exact room allotment contact Hostel Office &nbsp;&nbsp;&nbsp;
        </div>
      </div>

      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'18px 10px', background:'repeating-linear-gradient(0deg,#f9f9f9 0px,#f9f9f9 20px,#f2f2f2 20px,#f2f2f2 40px)' }}>

        {/* BACK LINK — ugly */}
        <div style={{ marginBottom:'14px', fontFamily:'Courier New,monospace', fontSize:'10px' }}>
          <Link to="/facilities/hostels" style={{ color:'#003580', textDecoration:'underline', background:'#ddddff', padding:'3px 8px', border:'1px solid #003580' }}>
            ◄ Back to Hostels
          </Link>
          &nbsp;&nbsp;
          <Link to="/facilities/hostels/rules" style={{ color:'#cc0000', textDecoration:'underline', background:'#ffdddd', padding:'3px 8px', border:'1px solid #cc0000' }}>
            Hostel Rules ▶
          </Link>
        </div>

        {/* ════ SECTION 1: ROOM TYPES ════ */}
        <div style={{ border:'5px outset #003580', marginBottom:'30px', boxShadow:'6px 6px 0 #000' }}>
          <div style={{ background:'linear-gradient(90deg,#003580,#0055aa,#003580)', color:'#ffff00', fontFamily:'Impact,fantasy', fontSize:'16px', letterSpacing:'3px', textTransform:'uppercase', padding:'9px 14px', borderBottom:'3px solid #000' }}>
            ■ Section 1: Room Types and Specifications
          </div>
          <div style={{ padding:'16px', background:'#f8f8ff' }}>
            <p style={{ fontFamily:'Times New Roman,serif', fontSize:'12px', lineHeight:'2.2', color:'#333', marginBottom:'14px' }}>
              MNNIT Allahabad hostels offer three types of room accommodation depending on availability and academic level of the student.
              Allotment is done by the Hostel Administration based on preference and availability.
              <strong style={{ fontFamily:'Courier New,monospace', fontSize:'10px', color:'#cc0000' }}>
                &nbsp;Note: Students have no guaranteed right to any specific room type. Allotment is final and non-transferable without written approval from Hostel Warden.
              </strong>
            </p>
            <hr className="hs-sep"/>

            {/* ROOM TYPE TABLE — unnecessarily wide with tiny text columns */}
            <div style={{ overflowX:'auto' }}>
              <table className="hs-table" style={{ minWidth:'1000px' }}>
                <thead>
                  <tr>
                    <th style={{ width:'140px' }}>Room Type</th>
                    <th>Room Size</th>
                    <th>Floor Area</th>
                    <th style={{ width:'30px' }}>Occ.</th>
                    <th style={{ minWidth:'260px' }}>Furniture Provided</th>
                    <th>Bathroom</th>
                    <th>A/C</th>
                    <th>Fan</th>
                    <th style={{ minWidth:'200px' }}>Availability</th>
                  </tr>
                </thead>
                <tbody>
                  {ROOM_TYPES.map((r,i)=>(
                    <tr key={r.type}>
                      <td style={{ fontFamily:'Impact,fantasy', fontSize:'12px', color: i===0?'#006600':i===1?'#003580':'#cc0000', background: i===0?'#e8ffe8':i===1?'#e8e8ff':'#ffe8e8' }}>
                        {r.type}
                      </td>
                      <td style={{ fontFamily:'Courier New,monospace', fontSize:'11px', textAlign:'center', fontWeight:'bold' }}>{r.size}</td>
                      <td style={{ fontFamily:'Courier New,monospace', fontSize:'11px', textAlign:'center' }}>{r.area}</td>
                      <td style={{ textAlign:'center', fontFamily:'Arial Black,sans-serif', fontSize:'16px', color:'#003580' }}>{r.occupancy}</td>
                      <td style={{ fontFamily:'Times New Roman,serif', fontSize:'10px', fontStyle:'italic' }}>{r.furniture}</td>
                      <td style={{ textAlign:'center', fontFamily:'monospace', fontSize:'10px' }}>{r.bathroom}</td>
                      <td style={{ textAlign:'center', fontFamily:'Arial Black,sans-serif', fontSize:'13px', color: r.ac==='No'?'#cc0000':'#008800' }}>{r.ac}</td>
                      <td style={{ textAlign:'center', fontFamily:'Arial Black,sans-serif', fontSize:'13px', color:'#008800' }}>{r.fan}</td>
                      <td style={{ fontFamily:'Arial,sans-serif', fontSize:'10px' }}>{r.availability}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* FAKE FLOOR PLAN — ASCII art style */}
            <hr className="hs-sep2"/>
            <div style={{ marginTop:'20px' }}>
              <div style={{ fontFamily:'Arial Black,sans-serif', fontSize:'10px', color:'#555', textTransform:'uppercase', letterSpacing:'2px', marginBottom:'10px' }}>
                Generic Room Layout Diagram (not to scale):
              </div>

              {/* left-align text, legend far away on right */}
              <div style={{ display:'flex', gap:'60px', alignItems:'flex-start', flexWrap:'wrap' }}>
                <pre style={{ fontFamily:'Courier New,monospace', fontSize:'11px', color:'#003580', background:'#f0f0ff', border:'2px solid #003580', padding:'14px', lineHeight:'1.5', flexShrink:0 }}>
{`  ┌──────────────────────┐
  │  ┌────┐  ┌────┐      │
  │  │ BD │  │ BD │      │
  │  │    │  │    │  W   │
  │  └────┘  └────┘      │
  │                      │
  │  ┌──────┐ ┌──────┐   │
  │  │  ST  │ │  ST  │   │
  │  └──────┘ └──────┘   │
  │                      │
  └───────────────────-──┘
       DOUBLE OCCUPANCY
       (not actual size)`}
                </pre>

                {/* LEGEND — placed far from diagram intentionally */}
                <div style={{ minWidth:'180px', marginTop:'40px' }}>
                  <div style={{ fontFamily:'Courier New,monospace', fontSize:'9px', color:'#888', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'1px' }}>
                    LEGEND
                  </div>
                  <table style={{ borderCollapse:'collapse', fontSize:'10px' }}>
                    <tbody>
                      {[['BD','Bed'],['ST','Study Table'],['W','Wardrobe'],['BS','Bookshelf']].map(([k,v])=>(
                        <tr key={k}>
                          <td style={{ border:'1px solid #ccc', padding:'3px 8px', fontFamily:'Courier New,monospace', fontWeight:'bold', background:'#f0f0ff', color:'#003580' }}>{k}</td>
                          <td style={{ border:'1px solid #ccc', padding:'3px 8px', fontFamily:'Times New Roman,serif', fontStyle:'italic' }}>{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div style={{ marginTop:'30px', fontSize:'8px', color:'#aaa', fontFamily:'monospace', fontStyle:'italic' }}>
                    * Diagram is for illustrative<br/>purposes only. Actual room<br/>dimensions may vary by hostel<br/>block and floor.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ════ SECTION 2: FLOOR-WISE DETAILS ════ */}
        <div style={{ border:'5px outset #005500', marginBottom:'30px', boxShadow:'6px 6px 0 #000' }}>
          <div style={{ background:'linear-gradient(90deg,#003300,#005500,#003300)', color:'#00ff00', fontFamily:'Impact,fantasy', fontSize:'16px', letterSpacing:'3px', textTransform:'uppercase', padding:'9px 14px', borderBottom:'3px solid #000' }}>
            ■ Section 2: Floor-wise Room Details
          </div>
          <div style={{ padding:'16px', background:'#f0fff0' }}>
            <p style={{ fontFamily:'Courier New,monospace', fontSize:'11px', color:'#444', marginBottom:'12px', background:'#ffffcc', border:'1px solid #cc8800', padding:'8px 10px' }}>
              ⚠ NOTE: Floor-wise details are available for select hostels. Data for remaining hostels is under preparation by the Hostel Administration.
              For exact room details, contact the respective Hostel Warden.
            </p>

            {/* Hostel selector tabs — ugly */}
            <div style={{ display:'flex', flexWrap:'wrap', gap:'3px', marginBottom:'14px', background:'#003300', padding:'6px', border:'2px inset #001100' }}>
              {Object.keys(FLOOR_DATA).map(h=>(
                <button key={h} onClick={()=>setActiveHostel(h)} style={{ fontFamily:'Courier New,monospace', fontSize:'10px', fontWeight:'bold', padding:'4px 10px', border:'2px outset #aaa', cursor:'pointer', background: activeHostel===h?'#00ff00':'#cccccc', color: activeHostel===h?'#000':'#333', textTransform:'uppercase', letterSpacing:'1px' }}>
                  {h}
                  {activeHostel===h&&' ◄'}
                </button>
              ))}
              <span style={{ fontFamily:'Courier New,monospace', fontSize:'9px', color:'#88cc88', alignSelf:'center', marginLeft:'8px' }}>
                (more hostels coming soon)
              </span>
            </div>

            <div style={{ overflowX:'auto' }}>
              <table className="hs-table hs-floor-table" style={{ minWidth:'800px' }}>
                <thead>
                  <tr>
                    <th>Floor</th>
                    <th>Room Numbers</th>
                    <th>Room Type</th>
                    <th>Bathrooms on Floor</th>
                    <th>Common Room</th>
                    <th>Notice Board</th>
                    <th>Water Cooler</th>
                    <th>Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {(FLOOR_DATA[activeHostel]||[]).map((f,i)=>(
                    <tr key={f.floor}>
                      <td style={{ fontFamily:'Impact,fantasy', fontSize:'13px', color:'#003300', textAlign:'center' }}>{f.floor}</td>
                      <td style={{ fontFamily:'Courier New,monospace', fontSize:'10px', color:'#003580', fontWeight:'bold' }}>{f.rooms}</td>
                      <td style={{ fontFamily:'Arial,sans-serif', fontSize:'11px' }}>{f.type}</td>
                      <td style={{ textAlign:'center', fontFamily:'Arial Black,sans-serif', fontSize:'14px', color:'#003580' }}>{f.bathrooms}</td>
                      <td style={{ textAlign:'center' }}><span className={f.commonRoom==='Yes'?'hs-tick-yes':'hs-tick-no'}>{f.commonRoom==='Yes'?'✓':'✗'}</span></td>
                      <td style={{ textAlign:'center' }}><span className={f.noticeBoard==='Yes'?'hs-tick-yes':'hs-tick-no'}>{f.noticeBoard==='Yes'?'✓':'✗'}</span></td>
                      <td style={{ textAlign:'center' }}><span className={f.waterCooler==='Yes'?'hs-tick-yes':'hs-tick-no'}>{f.waterCooler==='Yes'?'✓':'✗'}</span></td>
                      <td style={{ fontFamily:'Times New Roman,serif', fontSize:'10px', fontStyle:'italic', color:'#666' }}>{f.remarks||'—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* LOTS OF EMPTY SPACE — intentional */}
            <div style={{ height:'40px' }}/>
            <div style={{ fontFamily:'Arial,sans-serif', fontSize:'9px', color:'#aaa', fontStyle:'italic', textAlign:'center' }}>
              Floor plan images will be uploaded here shortly. Please check back later.<br/>
              Last checked: August 2019.
            </div>
            <div style={{ height:'40px' }}/>
          </div>
        </div>

        {/* ════ SECTION 3: FACILITIES COMPARISON TABLE ════ */}
        <div style={{ border:'5px outset #440044', marginBottom:'30px', boxShadow:'6px 6px 0 #000' }}>
          <div style={{ background:'linear-gradient(90deg,#440044,#880088,#440044)', color:'#ffff00', fontFamily:'Impact,fantasy', fontSize:'16px', letterSpacing:'3px', textTransform:'uppercase', padding:'9px 14px', borderBottom:'3px solid #000' }}>
            ■ Section 3: Hostel-wise Facilities Comparison
          </div>
          <div style={{ padding:'16px', background:'#fff0ff' }}>
            <div style={{ overflowX:'auto' }}>
              <table className="hs-table" style={{ minWidth:'1100px' }}>
                <thead>
                  <tr>
                    <th style={{ background:'linear-gradient(180deg,#440044,#220022)', minWidth:'160px' }}>Hostel Name</th>
                    <th style={{ background:'linear-gradient(180deg,#440044,#220022)' }}>Common Room</th>
                    <th style={{ background:'linear-gradient(180deg,#440044,#220022)' }}>Reading Room</th>
                    <th style={{ background:'linear-gradient(180deg,#440044,#220022)' }}>Computer Lab</th>
                    <th style={{ background:'linear-gradient(180deg,#440044,#220022)' }}>Gym</th>
                    <th style={{ background:'linear-gradient(180deg,#440044,#220022)' }}>Indoor Games</th>
                    <th style={{ background:'linear-gradient(180deg,#440044,#220022)' }}>Hot Water</th>
                    <th style={{ background:'linear-gradient(180deg,#440044,#220022)' }}>Wi-Fi</th>
                    <th style={{ background:'linear-gradient(180deg,#440044,#220022)' }}>CCTV</th>
                    <th style={{ background:'linear-gradient(180deg,#440044,#220022)' }}>Laundry</th>
                    <th style={{ background:'linear-gradient(180deg,#440044,#220022)' }}>Medical Room</th>
                  </tr>
                </thead>
                <tbody>
                  {FACILITIES_PER_HOSTEL.map((h,i)=>{
                    const vals = [h.commonRoom,h.readingRoom,h.computerLab,h.gym,h.indoorGames,h.hotWater,h.wifi,h.cctv,h.laundry,h.medicalRoom];
                    return (
                      <tr key={h.hostel}>
                        <td style={{ fontFamily: i<8?'Impact,fantasy':'Comic Sans MS,cursive', fontSize:'12px', color: i<8?'#003580':'#660033', background: i<8?'#f0f0ff':'#fff0f8', fontWeight:'bold' }}>{h.hostel}</td>
                        {vals.map((v,vi)=>{
                          const isY = v==='✓'||v==='Yes';
                          const isN = v==='✗'||v==='No';
                          return (
                            <td key={vi} style={{ textAlign:'center', fontFamily: vi%2===0?'Arial Black,sans-serif':'Courier New,monospace', fontSize: isN?'14px':'12px', color: isY?'#008800':isN?'#cc0000':'#886600', fontWeight: isN?'bold':'normal' }}>
                              {v}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <hr className="hs-sep2"/>
            <p style={{ fontFamily:'Arial,sans-serif', fontSize:'9px', color:'#aaa', fontStyle:'italic' }}>
              * ✓ = Available &nbsp;|&nbsp; ✗ = Not available &nbsp;|&nbsp; "Limited" = Available but not reliably &nbsp;|&nbsp; "Partial" = Some floors only<br/>
              Data collected 2021. Actual availability may differ. Management not responsible for discrepancies.
            </p>
          </div>
        </div>

        {/* ════ SECTION 4: BATHROOM RATIOS ════ */}
        <div style={{ border:'4px outset #664400', marginBottom:'30px', boxShadow:'4px 4px 0 #000' }}>
          <div style={{ background:'linear-gradient(90deg,#664400,#aa6600,#664400)', color:'#ffffff', fontFamily:'Impact,fantasy', fontSize:'16px', letterSpacing:'3px', textTransform:'uppercase', padding:'9px 14px', borderBottom:'3px solid #000' }}>
            ■ Section 4: Shared Bathroom Ratios &amp; Water Supply Details
          </div>
          <div style={{ padding:'16px', background:'#fffff0' }}>
            <table className="hs-table">
              <thead>
                <tr>
                  <th style={{ background:'linear-gradient(180deg,#664400,#442200)' }}>Hostel</th>
                  <th style={{ background:'linear-gradient(180deg,#664400,#442200)' }}>Students per Bathroom</th>
                  <th style={{ background:'linear-gradient(180deg,#664400,#442200)' }}>Hot Water Supply</th>
                  <th style={{ background:'linear-gradient(180deg,#664400,#442200)' }}>Hot Water Timing</th>
                  <th style={{ background:'linear-gradient(180deg,#664400,#442200)' }}>Cold Water</th>
                  <th style={{ background:'linear-gradient(180deg,#664400,#442200)' }}>Water Purifier</th>
                  <th style={{ background:'linear-gradient(180deg,#664400,#442200)' }}>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Tagore Bhawan','4–6','Electric geyser','5:30am–7:00am','24×7','Floor-level','Geysers may trip in winter'],
                  ['Nehru Bhawan','4–6','Electric geyser','5:30am–7:00am','24×7','Floor-level',''],
                  ['Vivekananda Bhawan','4–6','Electric geyser','5:30am–7:30am','24×7','Floor-level','Newest plumbing among old hostels'],
                  ['Gandhi Bhawan','4–6','Electric geyser','5:30am–7:00am','24×7','None','Water cooler on ground floor only'],
                  ['Patel Bhawan','4–5','Electric geyser','5:30am–7:00am','24×7','Floor-level','Near sports complex. Good for early risers.'],
                  ['Azad Bhawan','5–8','Bucket hot water','On request','24×7 (sometimes)','None','Infrastructure improvement pending since 2016'],
                  ['Bose Bhawan','3–4','Solar + Electric','All day (solar), 5:30–7am (electric backup)','24×7','Floor-level','Best bathroom ratio among boys hostels'],
                  ['Raman Bhawan','3–5','Electric geyser','5:30am–7:30am','24×7','Floor-level',''],
                  ['Sarojini Bhawan','3–4','Electric geyser','5:30am–8:00am','24×7','Floor-level','Extended hot water hours'],
                  ['Kasturba Bhawan','3–4','Electric geyser','5:30am–8:00am','24×7','Floor-level',''],
                  ['Meera Bhawan','2–3','Solar heating','All day (weather permitting)','24×7','Floor-level','Best water supply on campus. Solar panels installed 2018.'],
                ].map(([hostel,...rest],i)=>(
                  <tr key={hostel}>
                    <td style={{ fontFamily: i<8?'Impact,fantasy':'Comic Sans MS,cursive', fontSize:'12px', color: i<8?'#003580':'#660033' }}>{hostel}</td>
                    <td style={{ textAlign:'center', fontFamily:'Arial Black,sans-serif', fontSize:'13px', color: parseInt(rest[0])<=4?'#008800':parseInt(rest[0])>=6?'#cc0000':'#886600' }}>{rest[0]}</td>
                    <td style={{ fontFamily:'Courier New,monospace', fontSize:'10px' }}>{rest[1]}</td>
                    <td style={{ fontFamily:'Courier New,monospace', fontSize:'10px', color:'#003580', fontWeight:'bold' }}>{rest[2]}</td>
                    <td style={{ textAlign:'center', fontFamily:'Arial Black,sans-serif', fontSize:'11px', color:'#008800' }}>{rest[3]}</td>
                    <td style={{ textAlign:'center' }}><span className={rest[4]==='None'?'hs-tick-no':'hs-tick-yes'}>{rest[4]==='None'?'✗':'✓'}</span></td>
                    <td style={{ fontFamily:'Times New Roman,serif', fontSize:'10px', fontStyle:'italic', color:'#666' }}>{rest[5]||'—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* footer */}
        <div style={{ padding:'10px 14px', background:'#ffff99', border:'2px dashed #cc8800', fontFamily:'Courier New,monospace', fontSize:'9px', color:'#886600', textAlign:'center' }}>
          © 2003 MNNIT Allahabad — Hostel Administration &nbsp;|&nbsp; Structure page last updated: 2019 &nbsp;|&nbsp;
          <span style={{ animation:'hs-blink 1.5s step-end infinite' }}>⚠ Floor plan images loading...</span>
        </div>
      </div>
      </CraneCollapse>
    </Layout>
  );
}
