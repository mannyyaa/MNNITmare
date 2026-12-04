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
          },
          {
            label: 'Finance Committee',
            path: '/institute/administration/finance',
          },
          {
            label: 'Building Works Of Committee',
            path: '/institute/administration/bwc',
          },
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
      { label: 'Academic Portal', path: '/academic-portal' },
      { label: 'Academic Calender', path: '/academic/calendar' },
      { label: 'Course Catalogue', path: '/academic/courses' },
      { label: 'UG Programme', path: '/academic/ug' },
      { label: 'PG Programme', path: '/academic/pg' },
      { label: 'Doctoral Programmes', path: '/academic/phd' },
    ],
  },
  {
    label: 'Department',
    path: '/department',
    children: [
      { label: 'Applied Mechanics',          path: '/department' },
      { label: 'Biotechnology',              path: '/department' },
      { label: 'Chemical Engineering',       path: '/department' },
      { label: 'Civil Engineering',          path: '/department' },
      { label: 'Computer Science & Engg.',   path: '/department' },
      { label: 'Electrical Engineering',     path: '/department' },
      { label: 'Electronics & Comm. Engg.',  path: '/department' },
      { label: 'Mechanical Engineering',     path: '/department' },
      { label: 'Chemistry',                  path: '/department' },
      { label: 'Mathematics',               path: '/department' },
      { label: 'Physics',                    path: '/department' },
      { label: 'School of Mgmt. Studies',    path: '/department' },
      { label: 'Humanities & Social Science',path: '/department' },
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
