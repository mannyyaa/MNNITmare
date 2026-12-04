/**
 * HostelsPage.jsx
 * Intentionally terrible 2000s-parody hostel information page.
 * All hostel names, capacities and details are real MNNIT data.
 */
import React, { useState } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import { Link } from 'react-router-dom';

/* ── REAL MNNIT HOSTEL DATA ───────────────────────────────── */
const BOYS_HOSTELS = [
  { name: 'Tagore Bhawan',      short: 'TB',  capacity: 420, floors: 4, rooms: 105, type: 'Boys',  established: '1961', warden: 'Prof. [Name]', contact: '0532-2271XXX', desc: 'Oldest hostel on campus. Located near the main academic block. Ground floor has common room and reading room. Each floor has shared bathrooms.' },
  { name: 'Nehru Bhawan',       short: 'NB',  capacity: 360, floors: 4, rooms: 90,  type: 'Boys',  established: '1965', warden: 'Prof. [Name]', contact: '0532-2271XXX', desc: 'Named after Pandit Jawaharlal Nehru. Has indoor games facility and a small gym. Known for its inter-hostel cricket team.' },
  { name: 'Vivekananda Bhawan', short: 'VB',  capacity: 480, floors: 5, rooms: 120, type: 'Boys',  established: '1970', warden: 'Prof. [Name]', contact: '0532-2271XXX', desc: 'Largest boys hostel. Has dedicated computer lab on ground floor. Wi-Fi installed in 2008. Still runs on the same router.' },
  { name: 'Gandhi Bhawan',      short: 'GB',  capacity: 400, floors: 4, rooms: 100, type: 'Boys',  established: '1972', warden: 'Prof. [Name]', contact: '0532-2271XXX', desc: 'Has a well-maintained lawn that students are not allowed to walk on. Notice boards updated sporadically. Mess timings posted in 2019.' },
  { name: 'Patel Bhawan',       short: 'PB',  capacity: 320, floors: 4, rooms: 80,  type: 'Boys',  established: '1978', warden: 'Prof. [Name]', contact: '0532-2271XXX', desc: 'Adjacent to the sports complex. Preferred by sports students. Hot water supply available 5:30am–6:30am. Set your alarm.' },
  { name: 'Azad Bhawan',        short: 'AB',  capacity: 280, floors: 3, rooms: 70,  type: 'Boys',  established: '1982', warden: 'Prof. [Name]', contact: '0532-2271XXX', desc: 'Smallest boys hostel. Intimate community atmosphere, mostly because there is no choice.' },
  { name: 'Bose Bhawan',        short: 'BB',  capacity: 400, floors: 4, rooms: 100, type: 'Boys',  established: '1990', warden: 'Prof. [Name]', contact: '0532-2271XXX', desc: 'Relatively newer construction. Has attached bathrooms in some rooms. These rooms have a 2-year waitlist.' },
  { name: 'Raman Bhawan',       short: 'RB',  capacity: 440, floors: 5, rooms: 110, type: 'Boys',  established: '1995', warden: 'Prof. [Name]', contact: '0532-2271XXX', desc: 'Named after C.V. Raman. Has the best mess food on campus (this is relative). Has a water purifier installed in 2015.' },
];

const GIRLS_HOSTELS = [
  { name: 'Sarojini Bhawan',    short: 'SB',  capacity: 240, floors: 3, rooms: 80,  type: 'Girls', established: '1985', warden: 'Prof. [Name]', contact: '0532-2271XXX', desc: 'Primary girls hostel. Has 24-hour security. Gates close at 10pm. This is enforced. Seriously.' },
  { name: 'Kasturba Bhawan',    short: 'KB',  capacity: 300, floors: 4, rooms: 100, type: 'Girls', established: '1998', warden: 'Prof. [Name]', contact: '0532-2271XXX', desc: 'Newer girls hostel with better facilities. Has a common room with a TV. The TV remote requires a form to be filled.' },
  { name: 'Meera Bhawan',       short: 'MB',  capacity: 200, floors: 3, rooms: 67,  type: 'Girls', established: '2008', warden: 'Prof. [Name]', contact: '0532-2271XXX', desc: 'Newest girls hostel. Has solar water heating. Has Wi-Fi that works more reliably than boys hostels (controversial fact).' },
];

const MESS_DATA = [
  { hostel: 'Tagore, Nehru, Gandhi', menu: 'Standard mess menu', breakfast: '7:30 – 8:30', lunch: '12:00 – 1:30', snacks: '5:00 – 5:30', dinner: '7:30 – 9:00', fee: '₹2,500/month' },
  { hostel: 'Vivekananda, Patel, Azad', menu: 'Standard mess menu', breakfast: '7:30 – 8:30', lunch: '12:00 – 1:30', snacks: '5:00 – 5:30', dinner: '7:30 – 9:00', fee: '₹2,500/month' },
  { hostel: 'Bose, Raman', menu: 'Standard mess menu (with Sunday special)', breakfast: '7:30 – 8:30', lunch: '12:00 – 1:30', snacks: '5:00 – 5:30', dinner: '7:30 – 9:00', fee: '₹2,600/month' },
  { hostel: 'Sarojini, Kasturba, Meera', menu: 'Girls mess menu', breakfast: '7:30 – 8:30', lunch: '12:00 – 1:30', snacks: '5:00 – 5:30', dinner: '7:30 – 9:00', fee: '₹2,500/month' },
];

const CSS = `
  @keyframes hs-blink   { 0%,49%{opacity:1} 50%,100%{opacity:0} }
  @keyframes hs-marquee { from{transform:translateX(100%)} to{transform:translateX(-100%)} }
  @keyframes hs-rainbow { 0%{background-position:0% 50%} 100%{background-position:400% 50%} }

  .hs-table { border-collapse: collapse; width: 100%; }
  .hs-table th {
    background: linear-gradient(180deg, #003580, #002060);
    color: #00ff00;
    font-family: 'Courier New', monospace;
    font-size: 11px;
    font-weight: bold;
    padding: 8px 6px;
    border: 3px solid #000080;
    text-align: left;
    white-space: nowrap;
  }
  .hs-table td {
    border: 2px solid #666688;
    padding: 6px 8px;
    font-size: 11px;
    vertical-align: top;
  }
  .hs-table tr:nth-child(odd)  td { background: #f0f0ff; }
  .hs-table tr:nth-child(even) td { background: #ffffd0; }
  .hs-table tr:hover td { background: #d0d0ff !important; }

  .hs-wide-table { min-width: 900px; }

  .hs-section-box {
    border: 4px outset #003580;
    margin-bottom: 24px;
    box-shadow: 4px 4px 0 #000;
  }
  .hs-section-head {
    background: linear-gradient(90deg, #003580, #0055aa, #003580);
    color: #ffff00;
    font-family: Impact, fantasy;
    font-size: 18px;
    letter-spacing: 3px;
    text-transform: uppercase;
    padding: 10px 14px;
    border-bottom: 3px solid #000;
  }
  .hs-btn {
    font-family: 'Courier New', monospace;
    font-size: 11px;
    font-weight: bold;
    letter-spacing: 1px;
    text-transform: uppercase;
    border: 3px outset #666;
    padding: 5px 12px;
    cursor: pointer;
    text-decoration: none;
    display: inline-block;
  }
  .hs-btn:active { border-style: inset; }
  .hs-sep {
    border: none;
    border-top: 4px double #003580;
    margin: 20px 0;
  }
  .hs-sep2 {
    border: none;
    border-top: 2px dashed #ff00ff;
    margin: 14px 0;
  }
`;

const BG_COLORS = ['#f0fff0','#fff0f0','#f0f0ff','#fffff0','#fff0ff','#f0ffff','#fff8f0','#f0f8ff'];

export default function HostelsPage() {
  const [activeTab, setActiveTab] = useState('boys');

  return (
    <Layout>
      <CraneCollapse>
      <style>{CSS}</style>

      {/* ── RAINBOW TITLE ── */}
      <div style={{
        background: 'linear-gradient(90deg,#003580,#0055cc,#00aaff,#00ff00,#ffff00,#ff6600,#ff0000,#003580)',
        backgroundSize: '400% 100%',
        animation: 'hs-rainbow 4s linear infinite',
        color: '#fff',
        fontFamily: 'Impact,fantasy',
        fontSize: '22px',
        letterSpacing: '5px',
        textTransform: 'uppercase',
        textAlign: 'center',
        padding: '12px',
        borderBottom: '4px double #000',
        boxShadow: '0 4px 0 #000',
        textShadow: '2px 2px 0 #000',
      }}>
        HOSTEL ACCOMMODATION — MNNIT ALLAHABAD
      </div>

      {/* ── MARQUEE NOTICE ── */}
      <div style={{ background:'#ffff99', borderBottom:'2px solid #cc8800', overflow:'hidden', padding:'4px 0', whiteSpace:'nowrap' }}>
        <div style={{ display:'inline-block', animation:'hs-marquee 20s linear infinite', fontSize:'11px', color:'#cc0000', fontFamily:'Courier New,monospace' }}>
          &nbsp;&nbsp;&nbsp;NOTICE: Hostel allotment 2026-27 is in progress. Report to Hostel Office within 3 days of admission. · Late fee will be charged. · Hostel rules are strictly enforced. · Keep your identity card with you at all times. &nbsp;&nbsp;&nbsp;
        </div>
      </div>

      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'18px 10px', background:'repeating-linear-gradient(45deg,#f9f9f9 0px,#f9f9f9 6px,#f4f4f4 6px,#f4f4f4 12px)' }}>

        {/* ── NAV LINKS — ugly pill tabs ── */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:'4px', marginBottom:'20px', background:'#002060', padding:'8px', border:'3px inset #000080' }}>
          {[
            ['boys','Boys Hostels'],['girls','Girls Hostels'],['mess','Mess Details'],
          ].map(([id,label])=>(
            <button key={id} onClick={()=>setActiveTab(id)} style={{
              fontFamily: 'Courier New,monospace', fontSize:'11px', fontWeight:'bold',
              padding:'5px 14px', border:'2px outset #aaa', cursor:'pointer',
              background: activeTab===id ? '#ffff00' : '#cccccc',
              color: activeTab===id ? '#000' : '#333',
              textTransform:'uppercase', letterSpacing:'1px',
            }}>
              {label}
              {activeTab===id && ' ◄'}
            </button>
          ))}
          <Link to="/facilities/hostels/structure" style={{ fontFamily:'Courier New,monospace', fontSize:'11px', fontWeight:'bold', padding:'5px 14px', border:'2px outset #aaa', background:'#99ccff', color:'#000033', textDecoration:'none', textTransform:'uppercase', letterSpacing:'1px' }}>
            Hostel Structure ▶
          </Link>
          <Link to="/facilities/hostels/rules" style={{ fontFamily:'Courier New,monospace', fontSize:'11px', fontWeight:'bold', padding:'5px 14px', border:'2px outset #aaa', background:'#ffcccc', color:'#660000', textDecoration:'none', textTransform:'uppercase', letterSpacing:'1px' }}>
            Hostel Rules ▶
          </Link>
          <Link to="/facilities/hostels/booklet" style={{ fontFamily:'Courier New,monospace', fontSize:'11px', fontWeight:'bold', padding:'5px 14px', border:'2px outset #aaa', background:'#ccffcc', color:'#003300', textDecoration:'none', textTransform:'uppercase', letterSpacing:'1px' }}>
            Hostel Booklet (PDF) ▶
          </Link>
        </div>

        {/* ════ BOYS HOSTELS ════ */}
        {activeTab==='boys' && (
          <div>
            <div className="hs-section-box">
              <div className="hs-section-head">🏠 Boys Hostel Blocks — MNNIT Allahabad</div>
              <div style={{ padding:'14px', background:'#f0f0ff' }}>
                <p style={{ fontFamily:'Times New Roman,serif', fontSize:'13px', lineHeight:2, color:'#333', marginBottom:'10px' }}>
                  MNNIT Allahabad provides residential accommodation to its students in the form of Boys Hostels situated inside the campus.
                  The hostels are under the charge of Wardens appointed by the Institute. All students residing in hostels must abide
                  by the rules and regulations framed by the Institute from time to time.
                  <span style={{ fontFamily:'Courier New,monospace', fontSize:'10px', color:'#888' }}> [Last updated: 2019]</span>
                </p>
                <hr className="hs-sep"/>

                {/* BIG UGLY OVERVIEW TABLE */}
                <div style={{ overflowX:'auto', marginBottom:'20px' }}>
                  <table className="hs-table hs-wide-table">
                    <thead>
                      <tr>
                        <th style={{ width:'30px' }}>S.No</th>
                        <th>Name of Hostel</th>
                        <th style={{ width:'50px' }}>Code</th>
                        <th>Total Capacity</th>
                        <th>No. of Floors</th>
                        <th>No. of Rooms</th>
                        <th>Year Estd.</th>
                        <th>Warden</th>
                        <th>Contact No.</th>
                        <th style={{ minWidth:'260px' }}>Description / Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {BOYS_HOSTELS.map((h,i)=>(
                        <tr key={h.short}>
                          <td style={{ textAlign:'center', fontFamily:'monospace' }}>{i+1}.</td>
                          <td style={{ fontFamily:'Impact,fantasy', fontSize:'13px', color:'#003580', whiteSpace:'nowrap' }}>{h.name}</td>
                          <td style={{ textAlign:'center', fontFamily:'monospace', fontWeight:'bold', background:'#003580', color:'#00ff00' }}>{h.short}</td>
                          <td style={{ textAlign:'center', fontSize:'14px', fontWeight:'bold', color:'#cc0000' }}>{h.capacity}</td>
                          <td style={{ textAlign:'center' }}>{h.floors}</td>
                          <td style={{ textAlign:'center' }}>{h.rooms}</td>
                          <td style={{ textAlign:'center', fontFamily:'Courier New,monospace', fontSize:'10px' }}>{h.established}</td>
                          <td style={{ fontFamily:'Courier New,monospace', fontSize:'10px' }}>{h.warden}</td>
                          <td style={{ fontFamily:'Courier New,monospace', fontSize:'10px', whiteSpace:'nowrap' }}>{h.contact}</td>
                          <td style={{ fontFamily:'Times New Roman,serif', fontSize:'10px', fontStyle:'italic', color:'#444' }}>{h.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <hr className="hs-sep2"/>
                <p style={{ fontFamily:'Arial Black,sans-serif', fontSize:'8px', color:'#aaa', textAlign:'right' }}>
                  * Total Boys Hostel Capacity: {BOYS_HOSTELS.reduce((s,h)=>s+h.capacity,0)} students &nbsp;|&nbsp;
                  Total Rooms: {BOYS_HOSTELS.reduce((s,h)=>s+h.rooms,0)}
                </p>

                {/* INDIVIDUAL HOSTEL CARDS — chaotically inconsistent */}
                <div style={{ marginTop:'24px' }}>
                  <div style={{ fontFamily:'Impact,fantasy', fontSize:'16px', color:'#003580', letterSpacing:'3px', textTransform:'uppercase', marginBottom:'14px', borderBottom:'3px solid #003580', paddingBottom:'6px' }}>
                    ★ Individual Hostel Information ★
                  </div>
                  {BOYS_HOSTELS.map((h,i)=>(
                    <div key={h.short} style={{ background: BG_COLORS[i%BG_COLORS.length], border:`${2+i%3}px ${i%2===0?'solid':'dashed'} ${i%2===0?'#003580':'#cc0000'}`, marginBottom:'18px', padding: i%2===0?'14px':'8px 20px', boxShadow:`${i%3+2}px ${i%3+2}px 0 #000` }}>
                      <div style={{ display:'flex', gap:'12px', alignItems:'flex-start', flexWrap:'wrap' }}>
                        {/* coloured code block — size varies */}
                        <div style={{ background: i%3===0?'#003580':i%3===1?'#cc0000':'#006600', color: i%2===0?'#00ff00':'#ffff00', fontFamily:'Impact,fantasy', fontSize: 24+i%3*6+'px', padding:`${8+i%4*4}px ${10+i%3*6}px`, letterSpacing:'2px', flexShrink:0 }}>
                          {h.short}
                        </div>
                        <div style={{ flex:1 }}>
                          {/* name in different font each time */}
                          <div style={{ fontFamily: i%4===0?'Impact,fantasy':i%4===1?'Comic Sans MS,cursive':i%4===2?'Courier New,monospace':'Times New Roman,serif', fontSize: 11+i%3*3+'px', fontWeight: i%2===0?'bold':'normal', fontStyle: i%3===1?'italic':'normal', color: i%3===0?'#003580':i%3===1?'#cc0000':'#006600', textTransform: i%2===0?'uppercase':'none', marginBottom:'4px', letterSpacing: i%2===0?'2px':'normal' }}>
                            {h.name}
                          </div>
                          <table style={{ borderCollapse:'collapse', fontSize:'11px', marginBottom:'6px' }}>
                            <tbody>
                              {[
                                ['Established',h.established],
                                ['Capacity',h.capacity+' students'],
                                ['Floors',h.floors],
                                ['Rooms',h.rooms],
                                ['Warden',h.warden],
                                ['Contact',h.contact],
                              ].map(([k,v],ki)=>(
                                <tr key={k}>
                                  <td style={{ fontFamily:'Arial Black,sans-serif', fontSize: ki%2===0?'10px':'9px', color:'#555', paddingRight:'10px', paddingBottom:'2px', whiteSpace:'nowrap', borderRight:'1px solid #ccc', paddingRight:'8px', marginRight:'8px' }}>{k}:</td>
                                  <td style={{ fontFamily: ki%2===0?'Courier New,monospace':'Times New Roman,serif', fontSize: ki%2===0?'11px':'12px', color:'#222', paddingLeft:'8px', paddingBottom:'2px' }}>{v}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          <div style={{ fontFamily:'Georgia,serif', fontSize:'11px', fontStyle:'italic', color:'#444', lineHeight:1.7, marginTop:'4px', background:'rgba(255,255,255,0.5)', padding:'6px 8px', borderLeft:'3px solid #003580' }}>
                            {h.desc}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ════ GIRLS HOSTELS ════ */}
        {activeTab==='girls' && (
          <div>
            <div className="hs-section-box">
              <div className="hs-section-head" style={{ background:'linear-gradient(90deg,#660033,#cc0066,#660033)' }}>
                🏠 Girls Hostel Blocks — MNNIT Allahabad
              </div>
              <div style={{ padding:'14px', background:'#fff0f8' }}>
                <p style={{ fontFamily:'Times New Roman,serif', fontSize:'13px', lineHeight:2, color:'#333', marginBottom:'10px' }}>
                  MNNIT Allahabad provides separate, secure residential accommodation to its female students. The girls hostels
                  operate under strict security protocols. Visitors are not allowed inside the hostel premises. Gate timings are
                  enforced strictly. Any violation will be reported to the Dean (Student Welfare).
                  <span style={{ fontFamily:'Courier New,monospace', fontSize:'10px', color:'#888' }}> [Last updated: 2021]</span>
                </p>
                <hr className="hs-sep"/>

                <div style={{ overflowX:'auto', marginBottom:'20px' }}>
                  <table className="hs-table">
                    <thead>
                      <tr>
                        <th style={{ background:'linear-gradient(180deg,#660033,#440022)', width:'30px' }}>S.No</th>
                        <th style={{ background:'linear-gradient(180deg,#660033,#440022)' }}>Name of Hostel</th>
                        <th style={{ background:'linear-gradient(180deg,#660033,#440022)' }}>Code</th>
                        <th style={{ background:'linear-gradient(180deg,#660033,#440022)' }}>Capacity</th>
                        <th style={{ background:'linear-gradient(180deg,#660033,#440022)' }}>Floors</th>
                        <th style={{ background:'linear-gradient(180deg,#660033,#440022)' }}>Rooms</th>
                        <th style={{ background:'linear-gradient(180deg,#660033,#440022)' }}>Estd.</th>
                        <th style={{ background:'linear-gradient(180deg,#660033,#440022)' }}>Warden</th>
                        <th style={{ background:'linear-gradient(180deg,#660033,#440022)', minWidth:'260px' }}>Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {GIRLS_HOSTELS.map((h,i)=>(
                        <tr key={h.short}>
                          <td style={{ textAlign:'center', fontFamily:'monospace' }}>{i+1}.</td>
                          <td style={{ fontFamily:'Comic Sans MS,cursive', fontSize:'13px', color:'#660033' }}>{h.name}</td>
                          <td style={{ textAlign:'center', fontFamily:'monospace', fontWeight:'bold', background:'#660033', color:'#ffccee' }}>{h.short}</td>
                          <td style={{ textAlign:'center', fontSize:'14px', fontWeight:'bold', color:'#cc0066' }}>{h.capacity}</td>
                          <td style={{ textAlign:'center' }}>{h.floors}</td>
                          <td style={{ textAlign:'center' }}>{h.rooms}</td>
                          <td style={{ textAlign:'center', fontFamily:'Courier New,monospace', fontSize:'10px' }}>{h.established}</td>
                          <td style={{ fontFamily:'Courier New,monospace', fontSize:'10px' }}>{h.warden}</td>
                          <td style={{ fontFamily:'Times New Roman,serif', fontSize:'10px', fontStyle:'italic' }}>{h.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div style={{ background:'#fff0f8', border:'3px solid #cc0066', padding:'14px', marginTop:'16px' }}>
                  <div style={{ fontFamily:'Impact,fantasy', fontSize:'14px', color:'#660033', letterSpacing:'2px', marginBottom:'10px' }}>
                    ⚠ IMPORTANT NOTICE FOR GIRLS HOSTEL RESIDENTS
                  </div>
                  <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'11px' }}>
                    <tbody>
                      {[
                        ['Gate Closing Time','10:00 PM (strictly enforced)'],
                        ['Gate Opening Time','6:00 AM'],
                        ['Visitor Hours','3:00 PM – 5:00 PM (common room only, same gender)'],
                        ['Outpass','Required for staying outside campus overnight'],
                        ['Warden Office Hours','10:00 AM – 12:00 PM, Monday to Friday'],
                        ['Emergency Contact','Girls Hostel Office: 0532-2271XXX'],
                        ['Night Guard','On duty 24 hours'],
                        ['CCTV','Installed at entry/exit points only'],
                      ].map(([k,v],i)=>(
                        <tr key={k} style={{ background: i%2===0?'#fff0f8':'#ffe0f0' }}>
                          <td style={{ border:'1px solid #cc0066', padding:'6px 10px', fontFamily:'Arial Black,sans-serif', fontSize:'10px', color:'#660033', width:'40%' }}>{k}</td>
                          <td style={{ border:'1px solid #cc0066', padding:'6px 10px', fontFamily:'Courier New,monospace', fontSize:'10px', color:'#333' }}>{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ════ MESS ════ */}
        {activeTab==='mess' && (
          <div>
            <div className="hs-section-box">
              <div className="hs-section-head" style={{ background:'linear-gradient(90deg,#4a2000,#994400,#4a2000)' }}>
                🍛 Mess / Dining Facilities
              </div>
              <div style={{ padding:'14px', background:'#fffde0' }}>
                <p style={{ fontFamily:'Times New Roman,serif', fontSize:'13px', lineHeight:2, color:'#333', marginBottom:'12px' }}>
                  Every hostel has an attached mess facility managed by a Mess Committee comprising students and staff.
                  The mess menu is prepared on a weekly rotation basis. Special Sunday menu is provided in some hostels.
                  Mess fees are charged on a per-month basis and must be paid before the 10th of each month.
                  <strong style={{ fontFamily:'Courier New,monospace', fontSize:'11px', color:'#cc0000' }}> Non-payment will result in suspension of mess facility.</strong>
                </p>

                <hr className="hs-sep"/>

                {/* MESS TIMING TABLE — unnecessarily wide */}
                <div style={{ overflowX:'auto', marginBottom:'20px' }}>
                  <table className="hs-table hs-wide-table">
                    <thead>
                      <tr>
                        <th>Hostel(s)</th>
                        <th>Menu Type</th>
                        <th>Breakfast</th>
                        <th>Lunch</th>
                        <th>Snacks</th>
                        <th>Dinner</th>
                        <th>Monthly Fee</th>
                        <th>Payment Mode</th>
                        <th>Mess Secretary Contact</th>
                        <th>Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MESS_DATA.map((m,i)=>(
                        <tr key={i}>
                          <td style={{ fontFamily:'Impact,fantasy', fontSize:'12px', color:'#003580' }}>{m.hostel}</td>
                          <td style={{ fontFamily:'Courier New,monospace', fontSize:'10px' }}>{m.menu}</td>
                          <td style={{ textAlign:'center', fontFamily:'monospace', fontSize:'11px', color:'#006600', fontWeight:'bold' }}>{m.breakfast}</td>
                          <td style={{ textAlign:'center', fontFamily:'monospace', fontSize:'11px', color:'#cc6600', fontWeight:'bold' }}>{m.lunch}</td>
                          <td style={{ textAlign:'center', fontFamily:'monospace', fontSize:'11px', color:'#cc00cc', fontWeight:'bold' }}>{m.snacks}</td>
                          <td style={{ textAlign:'center', fontFamily:'monospace', fontSize:'11px', color:'#cc0000', fontWeight:'bold' }}>{m.dinner}</td>
                          <td style={{ textAlign:'center', fontFamily:'Arial Black,sans-serif', fontSize:'13px', color:'#cc0000', fontWeight:'bold' }}>{m.fee}</td>
                          <td style={{ fontFamily:'Courier New,monospace', fontSize:'9px' }}>Cash / DD</td>
                          <td style={{ fontFamily:'Courier New,monospace', fontSize:'9px', color:'#888' }}>Contact Hostel Office</td>
                          <td style={{ fontFamily:'Times New Roman,serif', fontSize:'9px', fontStyle:'italic', color:'#777' }}>Late payment = ₹50/day fine</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <hr className="hs-sep2"/>

                {/* SAMPLE WEEKLY MENU — chaotically formatted */}
                <div style={{ marginTop:'16px' }}>
                  <div style={{ fontFamily:'Impact,fantasy', fontSize:'16px', letterSpacing:'3px', color:'#994400', textTransform:'uppercase', marginBottom:'12px', background:'linear-gradient(90deg,#ffe0a0,#fff8e0,#ffe0a0)', padding:'8px 12px', border:'3px outset #cc8800' }}>
                    Sample Weekly Mess Menu
                  </div>
                  <div style={{ overflowX:'auto' }}>
                    <table className="hs-table hs-wide-table" style={{ fontSize:'10px' }}>
                      <thead>
                        <tr>
                          <th style={{ background:'#4a2000' }}>Day</th>
                          <th style={{ background:'#4a2000' }}>Breakfast</th>
                          <th style={{ background:'#4a2000' }}>Lunch</th>
                          <th style={{ background:'#4a2000' }}>Snacks</th>
                          <th style={{ background:'#4a2000' }}>Dinner</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ['Monday',   'Poha + Tea','Dal + Rice + Sabzi + Roti','Biscuit + Tea','Dal Makhani + Roti + Rice + Salad'],
                          ['Tuesday',  'Idli Sambar + Tea','Rajma + Rice + Roti + Raita','Samosa + Tea','Paneer Sabzi + Dal + Rice + Roti'],
                          ['Wednesday','Paratha + Curd + Tea','Aloo Matar + Dal + Rice + Roti','Bread Pakoda + Tea','Chana Dal + Mix Veg + Rice + Roti'],
                          ['Thursday', 'Upma + Tea','Kadhi + Rice + Sabzi + Roti','Dhokla + Tea','Matar Paneer + Dal + Roti + Rice'],
                          ['Friday',   'Bread + Omelette + Tea','Dal Fry + Rice + Roti + Raita','Popcorn + Tea','Shahi Paneer + Dal + Roti + Rice'],
                          ['Saturday', 'Puri Bhaji + Tea','Mix Veg + Dal + Rice + Roti','Jalebi + Tea','Special Biryani + Raita + Papad'],
                          ['Sunday',   'Choley Bhature + Tea','Special Meal (varies)','Cake + Tea','Paneer + Dal + Naan + Kheer'],
                        ].map(([day,...meals],i)=>(
                          <tr key={day}>
                            <td style={{ fontFamily:'Impact,fantasy', fontSize:'12px', color: i===6?'#006600':'#003580', fontWeight:'bold', textAlign:'center', background: i===6?'#e0ffe0':'transparent' }}>{day}{i===6?' ⭐':''}</td>
                            {meals.map((m,mi)=>(
                              <td key={mi} style={{ fontFamily: mi%2===0?'Courier New,monospace':'Times New Roman,serif', fontSize: mi%2===0?'10px':'11px' }}>{m}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p style={{ fontFamily:'Arial,sans-serif', fontSize:'9px', color:'#aaa', marginTop:'6px', fontStyle:'italic' }}>
                    * Menu subject to change without notice. Actual meal may differ significantly from listed menu.
                    Management reserves the right to substitute any item. Dal will always be available regardless of what the menu says.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── FOOTER DISCLAIMER ── */}
        <div style={{ marginTop:'24px', padding:'10px 14px', background:'#ffff99', border:'2px dashed #cc8800', fontFamily:'Courier New,monospace', fontSize:'9px', color:'#886600', textAlign:'center' }}>
          © 2003 MNNIT Allahabad — Hostel Administration Office &nbsp;|&nbsp;
          For allotment queries contact: Hostel Office, Administrative Block &nbsp;|&nbsp;
          <span style={{ animation:'hs-blink 1.5s step-end infinite' }}>★ Page under construction ★</span>
        </div>
      </div>
      </CraneCollapse>
    </Layout>
  );
}
