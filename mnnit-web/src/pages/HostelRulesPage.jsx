/**
 * HostelRulesPage.jsx
 * Intentionally terrible 2000s-parody hostel rules page.
 * Real MNNIT hostel rules, displayed in the worst possible way.
 */
import React, { useState } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import { Link } from 'react-router-dom';

const CSS = `
  @keyframes hr-blink   { 0%,49%{opacity:1} 50%,100%{opacity:0} }
  @keyframes hr-marquee { from{transform:translateX(100%)} to{transform:translateX(-100%)} }
  @keyframes hr-pulse   { 0%,100%{transform:scale(1)} 50%{transform:scale(1.04)} }

  .hr-sep  { border:none; border-top:4px double #cc0000; margin:20px 0; }
  .hr-sep2 { border:none; border-top:2px dashed #0000cc; margin:14px 0; }
  .hr-sep3 { border:none; border-top:1px dotted #888; margin:10px 0; }

  .hr-rule-num {
    font-family: Impact, fantasy;
    font-size: 20px;
    color: #cc0000;
    margin-right: 8px;
    display: inline-block;
    min-width: 28px;
  }

  .hr-warning-box {
    background: #fff0f0;
    border: 4px outset #cc0000;
    padding: 14px;
    margin-bottom: 18px;
    box-shadow: 4px 4px 0 #000;
  }
  .hr-info-box {
    background: #f0f0ff;
    border: 4px outset #0000cc;
    padding: 14px;
    margin-bottom: 18px;
    box-shadow: 4px 4px 0 #000;
  }
  .hr-fine-table { border-collapse: collapse; width:100%; }
  .hr-fine-table th {
    background: linear-gradient(180deg,#cc0000,#880000);
    color: #ffff00;
    font-family: 'Arial Black', sans-serif;
    font-size: 11px;
    padding: 7px 8px;
    border: 2px solid #440000;
    text-align: left;
  }
  .hr-fine-table td {
    border: 2px solid #cc8888;
    padding: 6px 8px;
    font-size: 11px;
  }
  .hr-fine-table tr:nth-child(odd)  td { background: #fff0f0; }
  .hr-fine-table tr:nth-child(even) td { background: #ffe8e8; }
`;

const RULE_SECTIONS = [
  {
    title: 'General Conduct Rules',
    color: '#003580',
    bgColor: '#f0f0ff',
    font: 'Times New Roman, serif',
    rules: [
      'Every student admitted to a hostel must abide by all rules and regulations framed by the Institute. Ignorance of rules will not be accepted as an excuse.',
      'Students must carry their Institute Identity Card at all times. The card must be shown to the security personnel on demand.',
      'Ragging in any form — physical, verbal, online or otherwise — is strictly prohibited and is a cognisable offence under the law. Offenders will be expelled immediately without any prior warning.',
      'Students must maintain discipline and decorum in the hostel at all times. Any activity that disturbs the peace of the hostel is prohibited.',
      'Students must not engage in any activity that brings disrepute to the Institute. This includes social media posts deemed inappropriate by the administration.',
      'Students are responsible for the safety and security of their own belongings. The Institute will not be responsible for any loss or theft.',
      'Students must report any maintenance issue in writing to the Hostel Office. Verbal complaints will not be entertained.',
      'Political activities of any kind are strictly prohibited inside hostel premises.',
    ],
  },
  {
    title: 'Timing and Entry/Exit Rules',
    color: '#004400',
    bgColor: '#f0fff0',
    font: 'Courier New, monospace',
    rules: [
      'Boys hostel gate will close at 11:00 PM. Students must return to the hostel before gate closing time. Late entry will be noted and repeated violations will attract disciplinary action.',
      'Girls hostel gate will close at 10:00 PM. No exceptions will be made. Prior written permission from parents/guardian required for late return.',
      'Students wishing to stay out of campus overnight must obtain prior written permission (Outpass) from the Hostel Warden. The form must be submitted at least 24 hours in advance.',
      'Students must inform the hostel office in writing if they are going home for more than 3 days. Failure to do so will result in room reallotment.',
      'No student is allowed to leave the campus during examination days without written permission from the Dean (Academic Affairs).',
      'Students must sign the entry/exit register at the gate. The register is maintained by the security personnel.',
    ],
  },
  {
    title: 'Visitors and Guests',
    color: '#440044',
    bgColor: '#fff0ff',
    font: 'Georgia, serif',
    rules: [
      'No visitor is allowed inside the hostel rooms. Visitors may only be met in the designated common room during visiting hours.',
      'Visiting hours: 3:00 PM to 5:00 PM on weekdays. 10:00 AM to 5:00 PM on weekends and holidays.',
      'Visitors of the opposite gender are not allowed inside the hostel premises under any circumstances.',
      'No student shall allow any other person to stay overnight in their room. Violation will result in immediate expulsion from the hostel.',
      'All visitors must register at the gate with their name, address and ID proof. The gate register is inspected by the Warden.',
      'Hosting of private parties or gatherings inside hostel rooms or common areas is strictly prohibited.',
    ],
  },
  {
    title: 'Mess Rules',
    color: '#664400',
    bgColor: '#fffff0',
    font: 'Arial, sans-serif',
    rules: [
      'All hostel residents are required to register for the hostel mess. Opting out is not permitted without valid medical reasons and written approval from the Chief Medical Officer.',
      'Mess fee must be paid before the 10th of every month. A fine of ₹50 per day will be charged for late payment.',
      'Students must maintain cleanliness in the mess. Wasting food is strongly discouraged. Any student found wasting food may be counselled by the Mess Committee.',
      'Students are not allowed to take food items outside the mess dining hall.',
      'Complaints about mess food quality should be submitted in writing to the Mess Committee. Verbal complaints are not recorded.',
      'Mess timings must be strictly followed. Food will not be served outside designated timings.',
      'Students found misbehaving with mess staff will face immediate disciplinary action.',
      'The mess menu is decided by the Mess Committee and is subject to change without prior notice.',
    ],
  },
  {
    title: 'Property and Room Rules',
    color: '#000066',
    bgColor: '#f8f8ff',
    font: 'Impact, fantasy',
    rules: [
      'Students must not damage or deface hostel property. Any damage caused must be reported to the Warden within 24 hours. Cost of repair will be recovered from the occupant.',
      'Students must not nail anything on the walls without prior permission.',
      'Students must not rearrange or remove hostel furniture from their rooms.',
      'Students must not use high-wattage electrical appliances such as immersion heaters, irons or electric cookers in their rooms.',
      'Electric cooking in rooms is strictly prohibited. Fire hazards will not be tolerated.',
      'Students must switch off all electrical connections before leaving their room.',
      'Students must maintain cleanliness in their rooms and bathrooms. Rooms are subject to inspection by the Warden.',
      'Possession or consumption of alcohol, tobacco, drugs or any intoxicant inside the hostel premises is a serious offence and will lead to immediate expulsion.',
      'Rooms must be vacated during semester breaks unless special permission is obtained.',
    ],
  },
  {
    title: 'Noise and Peace Rules',
    color: '#004444',
    bgColor: '#f0ffff',
    font: 'Comic Sans MS, cursive',
    rules: [
      'Silence must be maintained between 10:00 PM and 6:00 AM.',
      'Playing loud music or watching videos at high volume is not permitted.',
      'Use of musical instruments is not permitted in hostel rooms.',
      'Shouting, running or causing disturbance in corridors is not permitted.',
      'Gatherings of more than 10 students in any room are not permitted.',
    ],
  },
];

const FINE_TABLE = [
  ['1',  'Keeping electric heater, induction, cooking top and / or taking food from dining in Hostel rooms without permission', 'Fine of Rs 500/- each time'],
  ['2',  'Keeping Pets', 'Fine of Rs 2,500/- for each offence'],
  ['3',  'Possession, use or distribution of Cigarette / tobacco', 'Rs 500/- each time'],
  ['4',  'Possession and/or consumption of Liquor / other intoxicants', '1st time  Rs 1,500/-\n2nd time  Rs 2,500/- and Strict disciplinary action will be taken.'],
  ['5',  'Possession and/or consumption of Narcotic Drugs', 'Will be reported to Proctorial Board and Parents. Concerned HOD must be informed.'],
  ['6',  'Student found in inebriated condition in the hostel premises', '1st time  Rs 1,500/-\n2nd time  Rs 2,500/- and matter will be reported to Proctorial Board, Parents and concerned HOD.'],
  ['7',  'Damage to the Hostel / Mess property', 'Fine more than two times the cost of the property.'],
  ['8',  'Violation of Breakfast, Lunch and Dinner timings', 'Rs 200/- to 500/- each time.'],
  ['9',  'Ragging in any form', 'Matter will be reported to Proctorial Board.'],
  ['10', 'Refusal or resistance to check bags at Entry Gate in case asked by Hostel Administration', 'Fine of Rs 500/-'],
  ['11', 'Public exhibition of affections / obscene / lecherous conduct', '1st time  Rs 1,500/-\n2nd time  Rs 2,500/- and Strict disciplinary action will be taken.'],
  ['12', 'Disturbance of CCTV Camera', 'Rs 2,500/- each time.'],
  ['13', 'Going on terrace or roof top of the hostel', '1st time  Rs 1,000/-\n2nd time  Rs 2,500/- and strict disciplinary action will be taken.'],
  ['14', 'Playing outdoor games such as cricket, football, volleyball etc. in the inter lawn, wings, galleries, or any other place in the premises of the hostel', '1st time  Rs 1,000/-\n2nd time  Rs 2,500/- and strict disciplinary action will be taken.'],
  ['15', 'Use of motorised vehicle in the hostel premises are strictly banned for the students. Any student not obeying the same will be severely punished and may be terminated even from the hostel', 'As per section E (37) of Hostel Manual.'],
  ['16', 'Changing of room / hostel without permission', 'Rs 1,000/-\nStrict disciplinary action will be taken.'],
  ['17', 'Scribbling on door or wall of hostel room', 'Rs 2,500/- and strict disciplinary action will be taken.'],
  ['18', 'Mess Utensils found in room', '1st time  Rs 500/-\n2nd time  Rs 1,000/- and strict disciplinary action will be taken.'],
  ['19', 'Cooking in room', '1st time  Rs 1,000/-\n2nd time  Rs 2,500/- and strict disciplinary action will be taken.'],
];

export default function HostelRulesPage() {
  const [expanded, setExpanded] = useState(null);

  return (
    <Layout>
      <CraneCollapse>
      <style>{CSS}</style>

      {/* TITLE */}
      <div style={{ background:'linear-gradient(135deg,#cc0000,#880000,#cc0000)', color:'#ffff00', fontFamily:'Impact,fantasy', fontSize:'20px', letterSpacing:'4px', textTransform:'uppercase', textAlign:'center', padding:'12px', borderBottom:'4px solid #000', boxShadow:'0 4px 0 #000', textShadow:'2px 2px 0 #000' }}>
        ⚠ Hostel Rules &amp; Regulations — MNNIT Allahabad ⚠
      </div>

      {/* MARQUEE */}
      <div style={{ background:'#ff9999', borderBottom:'2px solid #cc0000', overflow:'hidden', padding:'4px 0', whiteSpace:'nowrap' }}>
        <div style={{ display:'inline-block', animation:'hr-marquee 18s linear infinite', fontSize:'11px', color:'#000', fontFamily:'Courier New,monospace', fontWeight:'bold' }}>
          &nbsp;&nbsp;&nbsp;⚠ ALL RULES ARE STRICTLY ENFORCED ⚠ · Violations may lead to hostel expulsion · Ragging is a cognisable offence under law · Ignorance of rules is not an excuse &nbsp;&nbsp;&nbsp;
        </div>
      </div>

      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'18px 10px', background:'repeating-linear-gradient(45deg,#f9f9f9 0px,#f9f9f9 6px,#f4f4f4 6px,#f4f4f4 12px)' }}>

        {/* BACK LINKS */}
        <div style={{ marginBottom:'14px', fontFamily:'Courier New,monospace', fontSize:'10px' }}>
          <Link to="/facilities/hostels" style={{ color:'#003580', textDecoration:'underline', background:'#ddddff', padding:'3px 8px', border:'1px solid #003580' }}>◄ Hostels</Link>
          &nbsp;&nbsp;
          <Link to="/facilities/hostels/structure" style={{ color:'#005500', textDecoration:'underline', background:'#ddffdd', padding:'3px 8px', border:'1px solid #005500' }}>Hostel Structure ▶</Link>
          &nbsp;&nbsp;
          <Link to="/facilities/hostels/booklet" style={{ color:'#660066', textDecoration:'underline', background:'#ffddff', padding:'3px 8px', border:'1px solid #660066' }}>Hostel Booklet (PDF) ▶</Link>
        </div>

        {/* PREAMBLE — massive font then tiny text */}
        <div className="hr-warning-box">
          <div style={{ fontFamily:'Impact,fantasy', fontSize:'28px', color:'#cc0000', letterSpacing:'4px', textTransform:'uppercase', marginBottom:'10px', textShadow:'1px 1px 0 #880000' }}>
            IMPORTANT NOTICE
          </div>
          <div style={{ fontFamily:'Times New Roman,serif', fontSize:'11px', lineHeight:'2.0', color:'#333', background:'#fff', padding:'10px 12px', border:'2px solid #cc0000' }}>
            All students residing in hostels of Motilal Nehru National Institute of Technology Allahabad (An Institute of National Importance) are
            required to read, understand and comply with all rules and regulations contained herein. These rules are framed in the interest of
            maintaining discipline, safety and academic environment in the Institute. The rules are subject to revision by the Institute at any time
            without prior notice. The revised rules will be effective immediately upon notification on the Institute notice boards.
            <span style={{ fontFamily:'Courier New,monospace', fontSize:'9px', color:'#888' }}> [Version 3.2 · Effective from 2018-19 academic year]</span>
          </div>
          <hr className="hr-sep3"/>
          <p style={{ fontFamily:'Arial Black,sans-serif', fontSize:'9px', color:'#cc0000', textAlign:'right', marginBottom:'0' }}>
            Issued by: Dean (Student Welfare), MNNIT Allahabad
          </p>
        </div>

        {/* RULE SECTIONS — different fonts, colours, sizes per section */}
        {RULE_SECTIONS.map((section, si) => (
          <div key={section.title} style={{ background: section.bgColor, border:`${3+si%2}px ${si%2===0?'outset':'solid'} ${section.color}`, marginBottom:'22px', boxShadow:`${3+si%3}px ${3+si%3}px 0 #000` }}>
            {/* Section heading — click to expand/collapse, awkwardly */}
            <div
              onClick={() => setExpanded(expanded===si ? null : si)}
              style={{ background:`linear-gradient(90deg,${section.color},${section.color}99,${section.color})`, color:'#fff', fontFamily:'Impact,fantasy', fontSize:`${14+si%3*4}px`, letterSpacing:'2px', textTransform:'uppercase', padding:`${8+si%3*2}px 14px`, borderBottom:`2px solid #000`, cursor:'pointer', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span>
                {si%2===0?'■':'▶'} {section.title}
              </span>
              <span style={{ fontSize:'12px' }}>{expanded===si?'▲ HIDE':'▼ SHOW'}</span>
            </div>

            {expanded !== si && (
              <div style={{ padding:'8px 14px', fontFamily:'Courier New,monospace', fontSize:'9px', color:'#888' }}>
                Click heading to view {section.rules.length} rules in this section.
              </div>
            )}

            {expanded === si && (
              <div style={{ padding:'14px 18px' }}>
                <ol style={{ margin:0, padding:'0 0 0 24px', listStyle:'none' }}>
                  {section.rules.map((rule, ri) => (
                    <li key={ri} style={{ marginBottom: ri%2===0?'14px':'8px', display:'flex', gap:'0', alignItems:'flex-start' }}>
                      <span className="hr-rule-num">{si+1}.{ri+1}</span>
                      <div style={{
                        fontFamily: ri%3===0?section.font:ri%3===1?'Arial,sans-serif':'Courier New,monospace',
                        fontSize: ri%2===0?'12px':'11px',
                        fontStyle: ri%4===1?'italic':'normal',
                        fontWeight: ri%5===0?'bold':'normal',
                        color: ri%3===0?'#333':ri%3===1?'#003580':'#444',
                        lineHeight: ri%2===0?'1.9':'1.6',
                        background: ri%4===3?'rgba(255,255,0,0.3)':'transparent',
                        padding: ri%4===3?'4px 6px':'0',
                        borderLeft: ri%3===0?`3px solid ${section.color}`:'none',
                        paddingLeft: ri%3===0?'10px':'0',
                      }}>
                        {rule}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        ))}

        <hr className="hr-sep"/>

        {/* FINE TABLE — dramatically oversized headings, tiny data */}
        <div style={{ border:'5px outset #cc0000', marginBottom:'30px', boxShadow:'6px 6px 0 #000' }}>
          <div style={{ background:'linear-gradient(90deg,#cc0000,#880000,#cc0000)', color:'#ffff00', fontFamily:'Impact,fantasy', fontSize:'20px', letterSpacing:'4px', textTransform:'uppercase', padding:'12px 14px', borderBottom:'3px solid #000', textAlign:'center', textShadow:'2px 2px 0 #000' }}>
            💰 FINES FOR ACT OF INDISCIPLINES 💰
          </div>
          <div style={{ padding:'16px', background:'#fff8f8' }}>
            <p style={{ fontFamily:'Times New Roman,serif', fontSize:'11px', color:'#666', fontStyle:'italic', marginBottom:'14px' }}>
              The following fines may be levied at the discretion of the Hostel Warden or Disciplinary Committee.
              * The list is not limited to only these acts of indiscipline.
            </p>
            <div style={{ overflowX:'auto' }}>
              <table className="hr-fine-table" style={{ minWidth:'700px' }}>
                <thead>
                  <tr>
                    <th style={{ width:'40px' }}>S.No</th>
                    <th>Acts of Indiscipline *</th>
                    <th style={{ minWidth:'260px' }}>Punishment / Fine</th>
                  </tr>
                </thead>
                <tbody>
                  {FINE_TABLE.map(([sno, viol, fine], i) => (
                    <tr key={sno}>
                      <td style={{ textAlign:'center', fontFamily:'Arial Black,sans-serif', fontSize:'13px', color:'#cc0000', fontWeight:'bold' }}>{sno}</td>
                      <td style={{ fontFamily: i%3===0?'Times New Roman,serif':i%3===1?'Arial,sans-serif':'Courier New,monospace', fontSize:'11px', color:'#333', lineHeight:1.6 }}>{viol}</td>
                      <td style={{ fontFamily:'Courier New,monospace', fontSize:'11px', color: i<2?'#cc0000':i===4||i===5?'#880000':'#003580', fontWeight: i<4?'bold':'normal', lineHeight:1.7, whiteSpace:'pre-line' }}>{fine}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop:'10px', fontFamily:'Times New Roman,serif', fontSize:'10px', color:'#888', fontStyle:'italic' }}>
              * The list is not limited to only these acts of indiscipline.
            </div>
          </div>
        </div>

        {/* ACKNOWLEDGEMENT BOX */}
        <div className="hr-info-box">
          <div style={{ fontFamily:'Impact,fantasy', fontSize:'16px', color:'#0000cc', letterSpacing:'2px', marginBottom:'10px' }}>
            Acknowledgement by Student
          </div>
          <p style={{ fontFamily:'Times New Roman,serif', fontSize:'12px', lineHeight:2, color:'#333', marginBottom:'12px' }}>
            I, _________________________________ (Name), bearing Registration No. _______________, 
            residing in _________________________ Hostel, Room No. _________, hereby acknowledge 
            that I have read and understood all the rules and regulations of the hostel as stated above. 
            I agree to abide by all the rules and understand that violation of any rule may lead to 
            disciplinary action including expulsion from the hostel.
          </p>
          <div style={{ display:'flex', gap:'60px', flexWrap:'wrap', fontSize:'11px', fontFamily:'Courier New,monospace', marginTop:'20px' }}>
            <div>
              <div>Signature of Student: __________________________</div>
              <div style={{ marginTop:'8px' }}>Date: ___________________________</div>
            </div>
            <div>
              <div>Countersigned by Warden: __________________________</div>
              <div style={{ marginTop:'8px' }}>Date: ___________________________</div>
            </div>
          </div>
          <p style={{ fontFamily:'Arial,sans-serif', fontSize:'9px', color:'#888', marginTop:'14px', fontStyle:'italic' }}>
            * This acknowledgement is for record purposes only. It must be submitted to the Hostel Office within 3 days of hostel allotment.
            A signed copy will be retained on record. This form is non-transferable.
            <br/>Form No. MNNIT/HOS/ACK/2018
          </p>
        </div>

        {/* FOOTER */}
        <div style={{ padding:'10px 14px', background:'#ffff99', border:'2px dashed #cc8800', fontFamily:'Courier New,monospace', fontSize:'9px', color:'#886600', textAlign:'center' }}>
          © 2003 MNNIT Allahabad — Hostel Administration Office &nbsp;|&nbsp;
          Rules effective: 2018–19 Academic Year &nbsp;|&nbsp; For queries: hosteloffice@mnnit.ac.in &nbsp;|&nbsp;
          <span style={{ animation:'hr-blink 1.5s step-end infinite' }}>⚠ Rules are strictly enforced ⚠</span>
        </div>
      </div>
      </CraneCollapse>
    </Layout>
  );
}
