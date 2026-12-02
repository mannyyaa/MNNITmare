// Navigation structure extracted from https://www.mnnit.ac.in/

export const navigationData = [
  {
    label: 'Home',
    path: '/',
  },
  {
    label: 'Institute',
    path: '/institute',
    children: [
      {
        label: 'About Us',
        path: '/institute/about',
      },
      {
        label: 'About City',
        path: '/institute/city',
      },
      {
        label: 'Vision and Mission',
        path: '/institute/vision',
      },
      {
        label: 'Administration',
        path: '/institute/administration',
        children: [
          { label: 'Visitor', path: '/institute/administration/visitor' },
          { label: 'NIT Council', path: '/institute/administration/nit-council' },
          {
            label: 'Board Of Governors',
            path: '/institute/administration/bog',
            children: [
              { label: 'Constitution', path: '/institute/administration/bog/constitution' },
              { label: 'Minutes', path: '/institute/administration/bog/minutes' },
            ],
          },
          {
            label: 'Finance Committee',
            path: '/institute/administration/finance',
            children: [
              { label: 'Constitution', path: '/institute/administration/finance/constitution' },
              { label: 'Minutes', path: '/institute/administration/finance/minutes' },
            ],
          },
          {
            label: 'Building Works Of Committee',
            path: '/institute/administration/bwc',
            children: [
              { label: 'Constitution', path: '/institute/administration/bwc/constitution' },
              { label: 'Minutes', path: '/institute/administration/bwc/minutes' },
            ],
          },
          { label: 'Chairperson', path: '/institute/administration/chairperson' },
          { label: 'Director', path: '/institute/administration/director' },
          { label: 'Deans', path: '/institute/administration/deans' },
          { label: 'Head Of Departments', path: '/institute/administration/hods' },
          { label: 'Office Administration', path: '/institute/administration/office' },
          { label: 'IPR Cell', path: '/institute/administration/ipr' },
          { label: 'CVO', path: '/institute/administration/cvo' },
        ],
      },
      {
        label: 'Documents',
        path: '/institute/documents',
        children: [
          { label: "NIT Act-2007", path: '/institute/documents/nit-act-2007' },
          { label: "NIT Amendment Act-2012", path: '/institute/documents/nit-amendment-2012' },
          { label: "NIT Comprehensive Act-2012", path: '/institute/documents/nit-comprehensive-2012' },
          { label: "First Statutes For NIT's", path: '/institute/documents/first-statutes' },
          { label: "Vision 2025 For NIT's", path: '/institute/documents/vision-2025' },
          { label: "Kakodkar Committee Report", path: '/institute/documents/kakodkar' },
          { label: "Lokpal and Lokayukt as Act, 2013", path: '/institute/documents/lokpal' },
          { label: "First Statutes...Amendment 2017", path: '/institute/documents/amendment-2017' },
          { label: "First Statutes...Amendment 2023", path: '/institute/documents/amendment-2023' },
        ],
      },
      { label: 'Photo Gallery', path: '/institute/gallery' },
      { label: 'Video Gallery', path: '/institute/videos' },
      { label: 'Interviews', path: '/institute/interviews' },
    ],
  },
  {
    label: 'Academic',
    path: '/academic',
    // matches screenshot label
    children: [
      {
        label: 'Senate',
        path: '/academic/senate',
        children: [
          { label: 'Constitution', path: '/academic/senate/constitution' },
          { label: 'Minutes', path: '/academic/senate/minutes' },
        ],
      },
      { label: 'Academic Portal', path: '/academic-portal' },
      { label: 'Academic Calender', path: '/academic/calendar' },
      { label: 'Course Catalogue', path: '/academic/courses' },
      { label: 'UG Programme', path: '/academic/ug' },
      { label: 'PG Programme', path: '/academic/pg' },
      { label: 'Doctoral Programmes', path: '/academic/phd' },
      { label: 'Ordinances', path: '/academic/ordinances' },
    ],
  },
  {
    label: 'Department',
    path: '/department',
    children: [
      {
        label: 'Engineering',
        path: '/department/engineering',
        children: [
          {
            label: 'Applied Mechanics',
            path: '/department/applied-mechanics',
            children: [
              { label: 'Courses', path: '/department/applied-mechanics/courses' },
              { label: 'Faculty Profile', path: '/department/applied-mechanics/faculty' },
              { label: 'Research', path: '/department/applied-mechanics/research' },
              { label: 'Publications', path: '/department/applied-mechanics/publications' },
              { label: 'Laboratories', path: '/department/applied-mechanics/labs' },
            ],
          },
          {
            label: 'Biotechnology',
            path: '/department/biotechnology',
            children: [
              { label: 'Courses', path: '/department/biotechnology/courses' },
              { label: 'Faculty Profile', path: '/department/biotechnology/faculty' },
              { label: 'Research', path: '/department/biotechnology/research' },
              { label: 'Publications', path: '/department/biotechnology/publications' },
              { label: 'Laboratories', path: '/department/biotechnology/labs' },
            ],
          },
          {
            label: 'Chemical Engineering',
            path: '/department/chemical',
            children: [
              { label: 'Courses', path: '/department/chemical/courses' },
              { label: 'Faculty Profile', path: '/department/chemical/faculty' },
              { label: 'Research', path: '/department/chemical/research' },
              { label: 'Publications', path: '/department/chemical/publications' },
              { label: 'Laboratories', path: '/department/chemical/labs' },
            ],
          },
          {
            label: 'Civil Engineering',
            path: '/department/civil',
            children: [
              { label: 'Courses', path: '/department/civil/courses' },
              { label: 'Faculty Profile', path: '/department/civil/faculty' },
              { label: 'Research', path: '/department/civil/research' },
              { label: 'Publications', path: '/department/civil/publications' },
              { label: 'Laboratories', path: '/department/civil/labs' },
            ],
          },
          {
            label: 'Computer Science & Engg.',
            path: '/department/cse',
            children: [
              { label: 'Courses', path: '/department/cse/courses' },
              { label: 'Faculty Profile', path: '/department/cse/faculty' },
              { label: 'Research', path: '/department/cse/research' },
              { label: 'Publications', path: '/department/cse/publications' },
              { label: 'Laboratories', path: '/department/cse/labs' },
              { label: 'List Of Ph.D Students', path: '/department/cse/phd-students' },
            ],
          },
          {
            label: 'Electrical Engineering',
            path: '/department/electrical',
            children: [
              { label: 'Courses', path: '/department/electrical/courses' },
              { label: 'Faculty Profile', path: '/department/electrical/faculty' },
              { label: 'Research', path: '/department/electrical/research' },
              { label: 'Publications', path: '/department/electrical/publications' },
              { label: 'Laboratories', path: '/department/electrical/labs' },
              { label: 'Department Website', path: '/department/electrical/website' },
            ],
          },
          {
            label: 'Electronics & Comm. Engg.',
            path: '/department/ece',
            children: [
              { label: 'Courses', path: '/department/ece/courses' },
              { label: 'Faculty Profile', path: '/department/ece/faculty' },
              { label: 'Research', path: '/department/ece/research' },
              { label: 'Publications', path: '/department/ece/publications' },
              { label: 'Laboratories', path: '/department/ece/labs' },
            ],
          },
          {
            label: 'Mechanical Engineering',
            path: '/department/mechanical',
            children: [
              { label: 'Courses', path: '/department/mechanical/courses' },
              { label: 'Faculty Profile', path: '/department/mechanical/faculty' },
              { label: 'Research and Consultancy', path: '/department/mechanical/research' },
              { label: 'Publications', path: '/department/mechanical/publications' },
              { label: 'Laboratories', path: '/department/mechanical/labs' },
              { label: 'Industrial Visits', path: '/department/mechanical/industrial-visits' },
              { label: 'M.Tech. Students', path: '/department/mechanical/mtech-students' },
              { label: 'Ph.D. Awarded', path: '/department/mechanical/phd-awarded' },
              { label: 'Experts Visited', path: '/department/mechanical/experts' },
              { label: 'Short term course & conferences', path: '/department/mechanical/conferences' },
            ],
          },
        ],
      },
      {
        label: 'Sciences',
        path: '/department/sciences',
        children: [
          {
            label: 'Chemistry',
            path: '/department/chemistry',
            children: [
              { label: 'Courses', path: '/department/chemistry/courses' },
              { label: 'Faculty Profile', path: '/department/chemistry/faculty' },
              { label: 'Research', path: '/department/chemistry/research' },
              { label: 'Publications', path: '/department/chemistry/publications' },
              { label: 'Laboratories', path: '/department/chemistry/labs' },
            ],
          },
          {
            label: 'Mathematics',
            path: '/department/mathematics',
            children: [
              { label: 'Courses', path: '/department/mathematics/courses' },
              { label: 'Faculty Profile', path: '/department/mathematics/faculty' },
              { label: 'Research', path: '/department/mathematics/research' },
              { label: 'Publications', path: '/department/mathematics/publications' },
              { label: 'Laboratories', path: '/department/mathematics/labs' },
            ],
          },
          {
            label: 'Physics',
            path: '/department/physics',
            children: [
              { label: 'Courses', path: '/department/physics/courses' },
              { label: 'Faculty Profile', path: '/department/physics/faculty' },
              { label: 'Research', path: '/department/physics/research' },
              { label: 'Publications', path: '/department/physics/publications' },
              { label: 'Laboratories', path: '/department/physics/labs' },
              { label: 'Ph.D. Scholars', path: '/department/physics/phd-scholars' },
              { label: 'Department Website', path: '/department/physics/website' },
            ],
          },
        ],
      },
      {
        label: 'School of Mgmt. Studies',
        path: '/department/sms',
        children: [
          { label: 'Courses', path: '/department/sms/courses' },
          { label: 'Faculty Profile', path: '/department/sms/faculty' },
          { label: 'Research & Publications', path: '/department/sms/research' },
          {
            label: 'Placements',
            path: '/department/sms/placements',
            children: [
              { label: 'Placement Highlights MBA (2022)', path: '/department/sms/placements/highlights' },
            ],
          },
          { label: 'Laboratories', path: '/department/sms/labs' },
          { label: 'SMS Information Brochure', path: '/department/sms/brochure' },
        ],
      },
      {
        label: 'Humanities & Social Science',
        path: '/department/hss',
        children: [
          { label: 'Courses', path: '/department/hss/courses' },
          { label: 'Faculty Profile', path: '/department/hss/faculty' },
          { label: 'Research', path: '/department/hss/research' },
          { label: 'Publications', path: '/department/hss/publications' },
          { label: 'Laboratories', path: '/department/hss/labs' },
        ],
      },
      {
        label: 'Cells & SNFCE',
        path: '/department/cells-snfce',
        children: [
          {
            label: 'GIS Cell',
            path: '/department/gis-cell',
            children: [
              { label: 'Courses', path: '/department/gis-cell/courses' },
              { label: 'Faculty Profile', path: '/department/gis-cell/faculty' },
              { label: 'Research', path: '/department/gis-cell/research' },
              { label: 'Publications', path: '/department/gis-cell/publications' },
              { label: 'Laboratories', path: '/department/gis-cell/labs' },
            ],
          },
          { label: 'III Cell', path: '/department/iii-cell' },
          {
            label: 'SNFCE',
            path: '/department/snfce',
            children: [
              { label: 'Home', path: '/department/snfce' },
              { label: 'M.Tech. Part-Time', path: '/department/snfce/mtech-parttime' },
              { label: 'M.B.A. Part-Time', path: '/department/snfce/mba-parttime' },
              { label: 'Internship', path: '/department/snfce/internship' },
              { label: 'Infrastructure', path: '/department/snfce/infrastructure' },
              { label: 'Contact', path: '/department/snfce/contact' },
            ],
          },
        ],
      },
    ],
  },
  {
    label: 'Facilities',
    path: '/facilities',
    children: [
      { label: 'Library', path: '/facilities/library' },
      { label: 'Cyber Library', path: '/facilities/cyber-library' },
      { label: 'Computer Centre', path: '/facilities/computer-centre' },
      { label: 'CIR', path: '/facilities/cir' },
      { label: 'Health Centre', path: '/facilities/health' },
      {
        label: 'Hostels',
        path: '/facilities/hostels',
        children: [
          { label: 'Hostels Structure', path: '/facilities/hostels/structure' },
          { label: 'Hostel Rules', path: '/facilities/hostels/rules' },
          { label: 'Hostel Booklet', path: '/facilities/hostels/booklet' },
        ],
      },
      { label: 'Executive Development Center', path: '/facilities/edc' },
      { label: 'IEEE@MNNIT', path: '/facilities/ieee' },
      { label: 'IGNOU Study Center', path: '/facilities/ignou' },
      { label: 'C-DAC', path: '/facilities/cdac' },
      { label: 'Transport', path: '/facilities/transport' },
      { label: 'Banking', path: '/facilities/banking' },
      { label: 'Canteen', path: '/facilities/canteen' },
      { label: 'Post Office', path: '/facilities/post-office' },
      { label: 'Regional center for geodesy', path: '/facilities/geodesy' },
    ],
  },
  {
    label: 'Contact',
    path: '/contact',
  },
];

export default navigationData;
