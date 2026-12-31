import { useEffect, useMemo, useState } from 'react';

const courses = [
  { slug: 'advance-diploma-electrical-engineering', code: 'ADEE', title: 'Advance Diploma in Electrical Engineering', category: 'Technical', duration: '1 year', eligibility: 'HSC with work experience', fee: 17950, summary: 'A focused introduction to electrical engineering fundamentals and technology.', subjects: ['Basic Electrical Engineering', 'Engineering Materials', 'Engineering Drawings', 'Electrical Technology'] },
  { slug: 'diploma-mechanical-engineering', code: 'DME', title: 'Diploma in Mechanical Engineering', category: 'Technical', duration: '3 years · 6 semesters', eligibility: 'HSC with work experience', fee: 45950, summary: 'Explore mechanical systems, manufacturing, materials, and project work.', subjects: ['Applied Mathematics', 'Manufacturing Process', 'Engineering Materials', 'Thermodynamics', 'Project Work'] },
  { slug: 'bachelor-computer-application', code: 'BCA', title: 'Bachelor of Computer Application', category: 'Technical', duration: '3 years · 6 semesters', eligibility: 'HSC with work experience', fee: 47950, summary: 'Study programming, databases, operating systems, networking, and web technology.', subjects: ['Fundamentals of IT & Programming', 'Programming in C', 'Data Structures', 'Java Programming', 'Web Technology'] },
  { slug: 'bachelor-business-administration', code: 'BBA', title: 'Bachelor of Business Administration', category: 'Management', duration: '3 years · 6 semesters', eligibility: 'HSC with work experience', fee: 47950, summary: 'Build a foundation in management, communication, marketing, and finance.', subjects: ['Principles of Management', 'Business Communication', 'Financial Accounting', 'Marketing Management', 'Entrepreneurship'] },
  { slug: 'executive-diploma-export-management', code: 'EDEM', title: 'Executive Diploma in Export Management', category: 'Management', duration: '1 year', eligibility: 'Any graduate with work experience', fee: 32950, summary: 'Learn key areas of export, vendor, and merchandising management.', subjects: ['General Marketing', 'Export Management', 'Vendor Management', 'Merchandising'] },
  { slug: 'master-business-administration', code: 'MBA', title: 'Master of Business Administration · Dual Specialization', category: 'Management', duration: '2 years · 4 semesters', eligibility: 'Any graduate with work experience', fee: 60950, summary: 'Develop a broad management base with major and minor specialization areas.', subjects: ['Consumer Behaviour', 'Business Communication', 'Financial Management', 'International Business', 'Strategic Management'] },
  { slug: 'post-graduate-diploma-business-management', code: 'PGDBM', title: 'Post Graduate Diploma in Business Management', category: 'Management', duration: '2 years · 4 semesters', eligibility: 'Graduation with work experience', fee: 45950, summary: 'A management programme covering business, people, research, and project work.', subjects: ['Principles of Management', 'Managerial Economics', 'Management Information System', 'Business Law', 'Research Methodology'] },
  { slug: 'advance-diploma-business-management', code: 'ADBM', title: 'Advance Diploma in Business Management', category: 'Management', duration: '1 year', eligibility: '10th with work experience', fee: 24950, summary: 'An introductory programme in business management with specialization options.', subjects: ['General Management'] },
  { slug: 'bachelors-hotel-management', code: 'BHM', title: 'Bachelor in Hotel Management', category: 'Management', duration: '3 years · 6 semesters', eligibility: 'HSC with work experience', fee: 47950, summary: 'Study hospitality operations, guest services, food management, and hotel practice.', subjects: ['Front Office Management', 'Accommodation Management', 'Food Management', 'Hospitality & Customer Care', 'Practical Training & Project'] },
  { slug: 'executive-diploma-hotel-management', code: 'EDHM', title: 'Executive Diploma in Hotel Management', category: 'Management', duration: '1 year', eligibility: 'Any graduate with work experience', fee: 32950, summary: 'A focused programme covering hotel, client service, and front office management.', subjects: ['General Management', 'Client Service Management', 'Hotel Management', 'Front Office Management'] },
  { slug: 'executive-diploma-retail-management', code: 'EDRM', title: 'Executive Diploma in Retail Management', category: 'Management', duration: '1 year', eligibility: 'Any graduate with work experience', fee: 32950, summary: 'Explore retail operations, merchandising, marketing, and store management.', subjects: ['General Marketing', 'Vendor Management', 'Retail Management', 'Store Management'] },
  { slug: 'executive-mba', code: 'EMBA', title: 'Executive Master in Business Administration', category: 'Management', duration: '1 year · 2 semesters', eligibility: 'Any graduate with work experience', fee: 39950, summary: 'A compact management programme with specialization and project components.', subjects: ['Organizational Behaviour', 'International Business Management', 'Business Communication', 'Project Work'] },
  { slug: 'advance-diploma-electronics-engineering', badge: 'ADV DIP', title: 'Advance Diploma in Electronics Engineering', category: 'Technical', duration: '1 year', eligibility: 'HSC with work experience', fee: 17950, summary: 'Cover electronics fundamentals, devices, circuits, and instrumentation.', subjects: ['Engineering Materials', 'Devices & Circuits', 'Basic Electronics', 'Electronics Instrumentation'] },
  { slug: 'advance-diploma-civil-engineering', badge: 'ADV DIP', title: 'Advance Diploma in Civil Engineering', category: 'Technical', duration: '1 year', eligibility: 'HSC with work experience', fee: 17950, summary: 'Build introductory knowledge across civil engineering foundations and materials.', subjects: ['Foundation Design', 'Material Science', 'Transportation', 'Elements of Civil Engineering'] },
  { slug: 'advance-diploma-mechanical-engineering', badge: 'ADV DIP', title: 'Advance Diploma in Mechanical Engineering', category: 'Technical', duration: '1 year', eligibility: 'HSC with work experience', fee: 17950, summary: 'Study mechanical fundamentals, machines, materials, and applied thermodynamics.', subjects: ['Engineering Mechanics', 'Engineering Drawings', 'Theory of Machines', 'Applied Thermodynamics'] },
  { slug: 'advance-diploma-electronics-communication', badge: 'ADV DIP', title: 'Advance Diploma in Electronics & Communication Engineering', category: 'Technical', duration: '1 year', eligibility: 'HSC with work experience', fee: 17950, summary: 'Explore basic electronics, signals, systems, and circuit design.', subjects: ['Engineering Graphics', 'Basic Electronics', 'Signals and Systems', 'Circuit Theory and Design'] },
  { slug: 'advance-diploma-automobile-engineering', badge: 'ADV DIP', title: 'Advance Diploma in Automobile Engineering', category: 'Technical', duration: '1 year', eligibility: 'HSC with work experience', fee: 17950, summary: 'Study automobile engineering foundations and manufacturing methods.', subjects: ['Maintenance of Records and Schedule', 'Strength of Materials', 'Manufacturing Methods', 'Theory of Machine'] },
  { slug: 'diploma-civil-engineering', code: 'DCE', title: 'Diploma in Civil Engineering', category: 'Technical', duration: '3 years · 6 semesters', eligibility: 'HSC with work experience', fee: 45950, summary: 'Explore construction, surveying, hydraulics, structures, and project work.', subjects: ['Elements of Civil Engineering', 'Building Construction', 'Surveying', 'Concrete Technology', 'Project Work'] },
  { slug: 'diploma-electrical-engineering', code: 'DEE', title: 'Diploma in Electrical Engineering', category: 'Technical', duration: '3 years · 6 semesters', eligibility: 'HSC with work experience', fee: 45950, summary: 'Study electrical circuits, machines, generation, and power systems.', subjects: ['Electrical Circuits', 'Electrical Machines', 'Power Generation', 'Switchgear & Protection', 'Project Work'] },
  { slug: 'diploma-electronics-engineering', code: 'DE', title: 'Diploma in Electronics Engineering', category: 'Technical', duration: '3 years · 6 semesters', eligibility: 'HSC with work experience', fee: 45950, summary: 'Build knowledge of electronics, circuits, measurements, and control.', subjects: ['Basics of Electronics', 'Electrical Circuits', 'Power Electronics', 'Device & Circuits', 'Project Work'] },
  { slug: 'diploma-electronics-communication-engineering', code: 'DECE', title: 'Diploma in Electronics & Communication Engineering', category: 'Technical', duration: '3 years · 6 semesters', eligibility: 'HSC with work experience', fee: 45950, summary: 'Explore communication systems, network analysis, and electronics.', subjects: ['Electronics Components & Devices', 'Signals & Systems', 'Analog Communication', 'Digital Communication', 'Project Work'] },
  { slug: 'diploma-textile-engineering', code: 'DTE', title: 'Diploma in Textile Engineering', category: 'Technical', duration: '3 years · 6 semesters', eligibility: 'HSC with work experience', fee: 45950, summary: 'Study textile design, fabric structure, printing, and textile craft.', subjects: ['Textile Art', 'Fashion Design & Illustration', 'Fabric Structure & Design', 'Dyeing & Printing', 'Project Work'] },
  { slug: 'diploma-computer-application', code: 'DCA', title: 'Diploma in Computer Application', category: 'Technical', duration: '1 year', eligibility: 'HSC with work experience', fee: 26950, summary: 'Study computer fundamentals, internet, multimedia, and web applications.', subjects: ['Fundamentals of Computers', 'Internet', 'Multimedia', 'Web Application'] },
  { slug: 'diploma-chemical-engineering', code: 'DCE', title: 'Diploma in Chemical Engineering', category: 'Technical', duration: '3 years · 6 semesters', eligibility: 'HSC with work experience', fee: 45950, summary: 'Explore chemical engineering foundations, process topics, and project work.', subjects: ['Elements of Chemical Engineering', 'Physical Chemistry', 'Fluid Flow & Heat Transfer', 'Environmental Engineering', 'Project Work'] },
  { slug: 'bachelor-civil-engineering', code: 'BE', title: 'Bachelor of Engineering in Civil Engineering', category: 'Technical', duration: '4 years · 8 semesters', eligibility: 'HSC with work experience', fee: 64950, summary: 'Explore civil engineering topics from materials and structures to project work.', subjects: ['Engineering Mathematics', 'Surveying', 'Foundation Design', 'Concrete Structure Design', 'Project Work'] },
  { slug: 'bachelor-mechanical-engineering', code: 'BE', title: 'Bachelor of Engineering in Mechanical Engineering', category: 'Technical', duration: '4 years · 8 semesters', eligibility: 'HSC with work experience', fee: 64950, summary: 'Study mechanical systems, production technology, and computer-aided manufacturing.', subjects: ['Manufacturing Process', 'Applied Thermodynamics', 'Strength of Material', 'Computer Aided Manufacturing', 'Project Work'] },
  { slug: 'bachelor-electrical-engineering', code: 'BE', title: 'Bachelor of Engineering in Electrical Engineering', category: 'Technical', duration: '4 years · 8 semesters', eligibility: 'HSC with work experience', fee: 64950, summary: 'Explore electrical machines, power systems, controls, and engineering projects.', subjects: ['Basic Electrical Engineering', 'Electrical Machines', 'Power Generation', 'Electrical Drives', 'Major Project'] },
  { slug: 'post-graduate-diploma-computer-application', code: 'PGDCA', title: 'Post Graduate Diploma in Computer Application', category: 'Technical', duration: '2 years · 4 semesters', eligibility: 'Graduation or equivalent with work experience', fee: 45950, summary: 'Study computer applications, operating systems, programming, and web applications.', subjects: ['Computer Fundamentals & Architecture', 'Programming in C', 'Networking', 'OOPS using C++', 'Software Engineering'] },
  { slug: 'master-computer-application', code: 'MCA', title: 'Master of Computer Application', category: 'Technical', duration: '2 years · 4 semesters', eligibility: 'Graduation or equivalent with work experience', fee: 54950, summary: 'Explore software, data, algorithms, systems, and project work.', subjects: ['Computer Organization & Architecture', 'Data Structure with C', 'Design & Analysis of Algorithms', 'Database Management', 'Project Work'] }
];

const categoryItems = [
  { title: 'Technical', description: 'Engineering and computing programmes', icon: 'engineering', path: '/courses/technical', tone: 'peach' },
  { title: 'Management', description: 'Business and management programmes', icon: 'business', path: '/courses/management', tone: 'mint' },
  { title: 'Regular', description: 'Regular and vocational programme information', icon: 'learning', path: '/courses/regular', tone: 'lavender' }
];

const courseImages = {
  electrical: '/images/electrical.jpg',
  chemical: '/images/chemical.jpg',
  mechanical: '/images/mechanical.jpg',
  civil: '/images/civil.jpg',
  computer: '/images/computing.jpg',
  business: '/images/business.jpg',
  hospitality: '/images/hospitality.jpg',
  textile: '/images/textile.jpg'
};

function getCourseType(...labels) {
  const text = labels.filter(Boolean).join(' ').toLowerCase();
  if (/textile|fashion|fabric|dyeing|garment/.test(text)) return 'textile';
  if (/computer|programming|software|network|database|algorithm|web application|internet|\bit\b|data structure/.test(text)) return 'computer';
  if (/hotel|hospitality|front office|accommodation|food management|customer care|client service/.test(text)) return 'hospitality';
  if (/chemical|chemistry|fluid flow|heat transfer/.test(text)) return 'chemical';
  if (/civil|building construction|surveying|concrete|foundation design|transportation/.test(text)) return 'civil';
  if (/electrical|electronics|power generation|power system|circuit|signal|switchgear/.test(text)) return 'electrical';
  if (/mechanical|automobile|manufactur|thermodynamics|machine|engineering mechanics/.test(text)) return 'mechanical';
  if (/business|management|marketing|finance|accounting|entrepreneur|retail|export|vendor|merchandising|economics|strategic|consumer behaviour/.test(text)) return 'business';
  return labels.some((label) => label === 'Technical') ? 'engineering' : 'learning';
}

function CourseIcon({ type = 'learning' }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const shapes = {
    bolt: <path d="M13 2 4.7 12.5h5.1L9 22l8.3-11h-5.1L13 2Z" />,
    building: <><path d="M4 21V5l8-3 8 3v16" /><path d="M2 21h20M8 8h1m6 0h1M8 12h1m6 0h1M10 21v-4h4v4" /></>,
    computer: <><rect x="3" y="3" width="18" height="13" rx="1.5" /><path d="M8 21h8m-4-5v5m-4-12 2-2m-2 2 2 2m6-4-2 2m2-2-2-2" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-13 5h18m-11 0v2h4v-2" /></>,
    hospitality: <><path d="M3 19v-7m0 3h18v4M5 15v-3a3 3 0 0 1 6 0v3m1 0v-2a3 3 0 0 1 6 0v2M3 21v-2m18 2v-2" /></>,
    textile: <><path d="m4 20 12-12m-9 9 3 3m7-12 3-3a2 2 0 0 0-3-3l-3 3m-1 1 4 4m-2-2-2 2" /><circle cx="17" cy="5" r=".6" fill="currentColor" /></>,
    flask: <><path d="M9 3h6m-5 0v6l-5.5 9.1A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.9L14 9V3m-6 11h8" /></>,
    engineering: <><circle cx="12" cy="12" r="8.2" /><circle cx="12" cy="12" r="3.2" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" /></>,
    learning: <><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11v17H5.5A2.5 2.5 0 0 0 3 22V5.5Zm18 0A2.5 2.5 0 0 0 18.5 3H13v17h5.5a2.5 2.5 0 0 1 2.5 2V5.5Z" /></>
  };
  const visualType = type === 'electrical' ? 'bolt' : type === 'mechanical' ? 'engineering' : type === 'civil' ? 'building' : type === 'computer' ? 'computer' : type === 'business' ? 'briefcase' : type === 'hospitality' ? 'hospitality' : type === 'textile' ? 'textile' : type === 'chemical' ? 'flask' : type;
  return <svg className="course-icon-svg" viewBox="0 0 24 24" aria-hidden="true" {...common}>{shapes[visualType] || shapes.learning}</svg>;
}

function getCourseImage(course) {
  const type = getCourseType(course.title, course.category);
  return courseImages[type] || courseImages.mechanical;
}

function formatFee(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
}

function readRoute() {
  const hash = window.location.hash;
  return hash ? decodeURIComponent(hash.slice(1)) : '/';
}

function Link({ to = '/', className = '', children, onClick, ...props }) {
  return <a href={'#' + to} className={className} onClick={onClick} {...props}>{children}</a>;
}

function Arrow({ diagonal = false }) {
  return <span className="arrow-mark" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function Brand({ onNavigate }) {
  return (
    <Link to="/" className="brand" onClick={onNavigate} aria-label="EIPS home">
      <img className="brand-logo" src="https://www.eips.in/img/logo2.png" alt="Eastern Institute of Professional Study" />
    </Link>
  );
}

function Header({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const route = readRoute();
  const isHome = route === '/' || route === '/home';
  const isCourses = route === '/courses' || route.startsWith('/courses/');
  const isExamination = route === '/student/exam-help' || route === '/student/grading';
  const isStudents = route === '/students' || route.startsWith('/student/') || route === '/apply';
  const supportsHover = () => window.matchMedia('(hover: hover)').matches;
  const openDropdownOnHover = (event) => { if (supportsHover()) event.currentTarget.open = true; };
  const closeDropdownOnLeave = (event) => { if (supportsHover()) event.currentTarget.open = false; };
  const toggleDropdown = (event) => {
    event.preventDefault();
    const dropdown = event.currentTarget.parentElement;
    dropdown.open = supportsHover() && event.detail > 0 ? true : !dropdown.open;
  };
  const close = (event) => {
    setOpen(false);
    event?.currentTarget?.closest('details')?.removeAttribute('open');
    if (onNavigate) onNavigate();
  };

  return (
    <header className="eips-header">
      <div className="eips-masthead"><div className="shell eips-masthead-inner">
        <Brand onNavigate={close} />
        <div className="masthead-tools">
          <div className="masthead-info"><span className="masthead-icon" aria-hidden="true">◷</span><p><b>WORKING TIME:</b><span>Monday - Friday: 08 AM - 06 PM</span></p></div>
          <a className="masthead-info masthead-pay" href="https://www.payumoney.com/" target="_blank" rel="noreferrer"><span className="masthead-icon" aria-hidden="true">⌖</span><p><b>PAY YOUR FEES:</b><span>Online</span></p></a>
        </div>
      </div></div>
      <div className="eips-nav-wrap"><div className="shell eips-nav-inner">
        <button className="eips-menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <nav id="primary-navigation" className={'eips-primary-nav' + (open ? ' is-open' : '')} aria-label="Main navigation">
          <Link to="/" className={isHome ? 'active' : ''} onClick={close}>Home</Link>
          <Link to="/about" onClick={close}>About us</Link>
          <details className="eips-nav-dropdown eips-match-dropdown" onMouseEnter={openDropdownOnHover} onMouseLeave={closeDropdownOnLeave}><summary className={isCourses ? 'active' : ''} onClick={toggleDropdown}>Courses</summary><div className="eips-dropdown-panel"><Link to="/courses" onClick={close}>All courses</Link><Link to="/courses/technical" onClick={close}>Technical courses</Link><Link to="/courses/management" onClick={close}>Management courses</Link><Link to="/courses/regular" onClick={close}>Regular courses</Link></div></details>
          <Link to="/partners" onClick={close}>Academics partners</Link>
          <details className="eips-nav-dropdown eips-match-dropdown" onMouseEnter={openDropdownOnHover} onMouseLeave={closeDropdownOnLeave}><summary className={isExamination ? 'active' : ''} onClick={toggleDropdown}>Examination</summary><div className="eips-dropdown-panel"><Link to="/student/exam-help" onClick={close}>Exam information</Link><Link to="/student/grading" onClick={close}>Grading system</Link><Link to="/student/results" onClick={close}>Results</Link></div></details>
          <details
            className="eips-nav-dropdown eips-match-dropdown"
            onMouseEnter={openDropdownOnHover}
            onMouseLeave={closeDropdownOnLeave}
          >
            <summary className={isStudents ? 'active' : ''} onClick={toggleDropdown}>Students corner</summary>
            <div className="eips-dropdown-panel">
              <Link to="/student/results" onClick={close}>Results</Link>
              <Link to="/apply" onClick={close}>Online application form</Link>
              <a href="https://www.eips.in/applicationForm.pdf" target="_blank" rel="noreferrer" onClick={close}>Download application form</a>
              <Link to="/student/verification" onClick={close}>Students verification</Link>
            </div>
          </details>
          <Link to="/contact" onClick={close}>Contact</Link>
        </nav>
      </div></div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer eips-footer">
      <div className="shell footer-top">
        <div className="footer-brand-col"><Link to="/" className="brand footer-brand" aria-label="EIPS home"><img className="brand-logo" src="https://www.eips.in/img/logo2W.png" alt="Eastern Institute of Professional Study" /></Link><p>Eastern Institute of Professional Studies.</p><div className="footer-social"><a href="https://www.facebook.com/" aria-label="Facebook">f</a><a href="https://www.linkedin.com/" aria-label="LinkedIn">in</a><a href="https://www.youtube.com/" aria-label="YouTube">▶</a></div></div>
        <div><h3>Useful link</h3><Link to="/">Home</Link><Link to="/about">About us</Link><Link to="/courses/technical">Technical courses</Link><Link to="/courses/management">Management courses</Link><Link to="/courses/regular">Regular courses</Link></div>
        <div><h3>Useful link</h3><Link to="/courses">Specializations</Link><Link to="/student/exam-help">Download exam form</Link><Link to="/student/results">Results</Link><Link to="/apply">Download application form</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Contact</h3><p>Mairang, West Khasi Hills District,<br />Meghalaya - 793120</p><a href="tel:9899726347">9899726347</a><a href="mailto:info@eips.in">info@eips.in</a><p>Monday - Friday, 08:00AM - 06:00 PM</p></div>
      </div>
      <div className="footer-bottom"><div className="shell footer-bottom-inner"><span>© {new Date().getFullYear()} Eastern Institute of Professional Studies</span><span>Powered by <a href="https://softelixir.com/" target="_blank" rel="noreferrer">SoftElixir InfoTech (P) Ltd.</a></span></div></div>
    </footer>
  );
}

function PageIntro({ eyebrow, title, text, action, image, imageAlt }) {
  return <section className={'page-intro' + (image ? ' page-intro-has-image' : '')}><div className="shell page-intro-inner"><div className="page-intro-copy"><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1>{text && <p className="page-lede">{text}</p>}</div>{image && action && <div className="page-intro-action">{action}</div>}</div>{image && <img className="page-intro-image" src={image} alt={imageAlt || ''} />}{!image && action}</div></section>;
}

function CourseCard({ course }) {
  const visualType = getCourseType(course.title, course.category);
  return (
    <Link to={'/courses/' + course.slug} className="course-card">
      <div className="course-card-image"><img src={getCourseImage(course)} alt={`${course.title} course image`} loading="lazy" /><div className="course-card-top"><span className="course-visual-icon"><CourseIcon type={visualType} /></span><span className="card-arrow"><Arrow diagonal /></span></div></div>
      <div className="course-card-body"><span className="course-category">{course.category}</span>
        <h3>{course.title}</h3>
        <p>{course.summary}</p>
        <div className="course-card-meta"><span>{course.duration}</span><span>{formatFee(course.fee)} listed fee</span></div>
      </div>
    </Link>
  );
}

function HomePage() {
  const courseCategories = [
    { title: 'Technical courses', image: '/images/mechanical.jpg', alt: 'Students learning in an engineering workshop', text: 'Diploma, graduate, and postgraduate programmes in engineering and computing.', to: '/courses/technical' },
    { title: 'Management courses', image: '/images/business.jpg', alt: 'Students reviewing a business course project', text: 'Diploma, graduate, and postgraduate programmes in management.', to: '/courses/management' },
    { title: 'Regular courses', image: '/images/computing.jpg', alt: 'Student using a computer for learning', text: 'Regular and vocational programme information, with guidance from EIPS.', to: '/courses/regular' }
  ];
  const benefits = [
    ['Corporate Environment', 'Understand the corporate environment in which a responsible business has to be conducted by a good corporate manager.'],
    ['Ethics', 'Understand business situations, corporate governance, personal integrity, and values.'],
    ['Management', 'Build leadership skills and learn to work effectively with groups and teams.'],
    ['Global Vision', 'Develop a global view of business operations and professional responsibility.'],
    ['Communication', 'Strengthen verbal, written, and presentation communication skills.'],
    ['Decision Analysis', 'Build problem-solving skills to analyze situations, use facts, and draw conclusions.']
  ];
  return (
    <>
      <section className="original-home-hero" role="img" aria-label="Students at the Eastern Institute of Professional Studies">
        <div className="shell original-hero-copy"><p>Welcome to our institute</p><h1>Eastern Institute of Professional Study</h1><span>An investment in knowledge pays the best interest.</span></div>
      </section>
      <section className="original-news-strip"><div className="shell original-news-inner"><div className="original-news-label"><span aria-hidden="true">▤</span><h2>Latest news</h2></div><p className="original-news-message">Explore EIPS certificate and diploma programmes. Contact the institute for current enrollment dates and course details.</p><div><Link to="/student/results">Results</Link><Link to="/apply">Application form</Link></div></div></section>
      <section className="home-welcome-section"><div className="shell home-welcome-grid"><div className="home-welcome-copy"><h2>Welcome to our institute</h2><p className="home-welcome-subtitle">Eastern Institute of Professional Studies</p><div className="home-welcome-points"><p className="home-welcome-point"><span className="home-point-number">1</span><span>We (EASTERN INSTITUTE OF PROFESSIONAL STUDIES) (EIPS) are extremely proud of our ongoing tradition of excellence in imparting Fast Track Distance Learning Management Education &amp; Regular programmes in India. Today, we consistently provide ongoing measurable outcomes to substantiate our legacy of quality in business and management education as above. We welcome you to discover for yourself the other dimensions that make (EASTERN INSTITUTE OF PROFESSIONAL STUDIES) (EIPS) a fountainhead of managerial talents.</span></p><p className="home-welcome-point"><span className="home-point-number">2</span><span>(EASTERN INSTITUTE OF PROFESSIONAL STUDIES) (EIPS) is an autonomous body, comes under the non-profitable EASTERN EDUCATION TRUST dedicated to the development of personality and skills in the Students with its quality education &amp; research methodology. The Institute stands for humanism and tolerance, for reason, for adventure of ideas and for the search of truth. It stands for the forward march of the human race towards even higher objectives.</span></p></div></div><img className="home-welcome-image" src="/images/business.jpg" alt="Students learning together in a business programme" loading="lazy" /></div></section>
      <section className="home-courses-section"><div className="shell"><div className="home-section-heading"><h2>Our courses</h2></div><div className="home-course-categories">{courseCategories.map((item) => <article className="home-course-category" key={item.title}><div className="home-course-image"><img src={item.image} alt={item.alt} loading="lazy" /><p>{item.title}</p></div><div className="home-course-content"><h3>{item.text}</h3><Link to={item.to} className="home-register">Explore courses <Arrow /></Link></div></article>)}</div></div></section>
      <section className="home-enrollment-section"><div className="shell"><div className="home-enrollment-heading"><h2>Enrollment</h2><p>Get started with us and explore your next step</p></div><div className="enrollment-steps">{[['Contact', 'Contact the institute online or by phone. The counseling team can help with course questions and next steps.'], ['Consulting', 'Discuss programme details, eligibility, and fees with a counseling team member before deciding.'], ['Registration', 'Ask EIPS for the current form, required documents, and registration process before submitting an application.']].map(([title, text], index) => <article className="enrollment-step" key={title}><span>{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><img className="home-enrollment-image" src="/images/business.jpg" alt="Students taking part in a learning session" loading="lazy" /></div></section>
      <section className="home-benefits-section"><div className="shell"><div className="home-section-heading benefits-heading"><h2>Course benefits</h2><p>Skills and knowledge you can build through study</p></div><div className="home-benefits-grid">{benefits.map(([title, text], index) => <article className="home-benefit" key={title}><span className="benefit-icon"><CourseIcon type={['business', 'business', 'learning', 'learning', 'learning', 'engineering'][index]} /></span><div><h3>{title}</h3><p>{index === 1 ? 'Empower yourself with the skills of understanding business situations, laws regarding corporate governance and the role of your personal integrity and values.' : index === 2 ? 'Equip yourself with the leadership skills and help you to understand group and individual dynamics to work effectively in teams.' : index === 3 ? 'Have the global vision of business operations and a high level of responsibilities. This makes the difference with most specialized masters.' : index === 4 ? 'Acquire enhanced verbal, written and presentation communication skills.' : index === 5 ? 'Develop problem solving skills which will help you to analyze uncertain situations, utilize facts and draw conclusions out of it.' : text}</p></div></article>)}</div></div></section>
    </>
  );
}
function CoursesPage({ route }) {
  const part = route.split('?')[0].split('/')[2] || 'all';
  const category = part === 'technical' ? 'Technical' : part === 'management' ? 'Management' : part === 'regular' ? 'Regular' : 'All';
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => courses.filter((course) => {
    const matchesCategory = category === 'All' || course.category === category;
    const matchesQuery = (course.title + ' ' + course.code + ' ' + course.category).toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query]);

  return (
    <>
      <PageIntro eyebrow="Course catalogue" title={category === 'All' ? 'Explore programmes.' : category + ' programmes.'} text="Compare programme length, listed fees, eligibility, and subjects. Contact EIPS to confirm current details before applying." image={category === 'Management' ? '/images/business.jpg' : category === 'Regular' ? '/images/computing.jpg' : '/images/mechanical.jpg'} imageAlt={category === 'Management' ? 'Students reviewing a business course project' : category === 'Regular' ? 'Student using a computer for learning' : 'Students learning in an engineering workshop'} />
      <section className="section catalogue-section"><div className="shell">
        <div className="catalogue-toolbar">
          <div className="filter-pills" aria-label="Filter courses by category">{['All', 'Technical', 'Management', 'Regular'].map((item) => <Link key={item} to={item === 'All' ? '/courses' : '/courses/' + item.toLowerCase()} className={'filter-pill' + (category === item ? ' active' : '')}>{item}</Link>)}</div>
          <label className="search-field"><span className="sr-only">Search courses</span><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search courses" /></label>
        </div>
        {category === 'Regular' ? (
          <div className="empty-panel"><span className="empty-icon">03</span><div><p className="eyebrow">Regular programmes</p><h2>Programme details are being updated.</h2><p>Contact EIPS for the current list of regular and vocational programmes.</p></div><Link to="/contact" className="button button-primary">Ask about regular courses <Arrow /></Link></div>
        ) : filtered.length ? (
          <div className="course-grid">{filtered.map((course) => <CourseCard key={course.slug} course={course} />)}</div>
        ) : (
          <div className="empty-panel compact-empty"><span className="empty-icon">⌕</span><div><h2>No matching courses</h2><p>Try another course name or category.</p></div></div>
        )}
        <div className="catalogue-note"><span className="note-star">✦</span><p><b>Please confirm before applying.</b> Course fees, eligibility, and availability are shown for reference and should be checked with EIPS.</p></div>
      </div></section>
    </>
  );
}

function CourseDetailPage({ course, go }) {
  if (!course) return <NotFoundPage />;
  const visualType = getCourseType(course.title, course.category);
  return (
    <>
      <div className="shell breadcrumb"><Link to="/courses">Courses</Link><span>/</span><span>{course.title}</span></div>
      <section className="course-detail-hero"><div className="shell detail-hero-grid">
        <div><p className="eyebrow"><span className="eyebrow-line" /> {course.category} programme</p><span className="course-code detail-code">{course.code}</span><h1>{course.title}</h1><p className="hero-lede">{course.summary}</p><div className="hero-actions"><button className="button button-primary" type="button" onClick={() => go('/apply?course=' + course.slug)}>Start an application <Arrow /></button><Link to="/contact" className="button button-quiet">Ask a question <Arrow /></Link></div></div>
        <aside className="detail-visual-column"><div className="detail-visual"><img src={getCourseImage(course)} alt={`${course.title} learning environment`} /><span className="detail-visual-label"><CourseIcon type={visualType} /> {course.category} course</span></div><div className="detail-summary-card"><p className="eyebrow">At a glance</p><div className="summary-row"><span>Duration</span><b>{course.duration}</b></div><div className="summary-row"><span>Eligibility</span><b>{course.eligibility}</b></div><div className="summary-row"><span>Listed course fee</span><b className="fee-large">{formatFee(course.fee)}</b></div><p className="data-note">Confirm current fees and admission requirements with EIPS.</p></div></aside>
      </div></section>
      <section className="section detail-content-section"><div className="shell detail-content-grid">
        <div><p className="eyebrow">What you’ll study</p><h2>Programme subjects</h2><p className="muted-copy">The subjects below are taken from the published course information. Ask EIPS for the latest complete syllabus and semester structure.</p><div className="subject-list">{course.subjects.map((subject) => <div className="subject-row" key={subject}><span className="subject-icon"><CourseIcon type={getCourseType(subject, course.title)} /></span><b>{subject}</b><span className="subject-check">↗</span></div>)}</div></div>
        <aside className="detail-aside"><div className="aside-card"><span className="aside-symbol">i</span><h3>Before you apply</h3><p>Confirm the course’s current availability, awarding details, eligibility, and total fees with the institute.</p><Link to="/contact" className="text-link">Contact EIPS <Arrow /></Link></div><div className="aside-card aside-card-ink"><p className="eyebrow eyebrow-light">Ready for the next step?</p><h3>Start your application.</h3><button className="button button-white" type="button" onClick={() => go('/apply?course=' + course.slug)}>Apply now <Arrow /></button></div></aside>
      </div></section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About EIPS" title="Learn with a clear view of what comes next." text="Eastern Institute of Professional Studies presents technical and management programmes alongside information and services for applicants and students." image="/images/business.jpg" imageAlt="Students discussing a course project together" action={<Link to="/contact" className="button button-primary">Get in touch <Arrow /></Link>} />
      <section className="section about-section"><div className="shell about-grid"><div className="about-visual"><img src="/images/business.jpg" alt="Students learning together in a business programme" loading="lazy" /><div className="about-statement"><span className="big-quote">“</span><h2>Learning should make the next step easier to understand.</h2></div></div><div className="about-copy"><p className="eyebrow">A student-first information experience</p><p className="lead-copy">This site brings programme information, application details, and student services together so visitors can find the right next action.</p><p>Before making an admission decision, students should be able to see current course requirements, total fees, study mode, and the body that awards the qualification. EIPS can provide the latest approved details for each programme.</p><Link to="/courses" className="text-link">Explore the course catalogue <Arrow /></Link></div></div></section>
      <section className="section section-muted"><div className="shell"><div className="section-heading"><div><p className="eyebrow">What you can find here</p><h2>One site, three useful paths.</h2></div></div><div className="three-paths"><article><img src="/images/mechanical.jpg" alt="Students learning in an engineering workshop" loading="lazy" /><div><span>01</span><h3>Explore courses</h3><p>Review listed programme information and compare categories.</p></div></article><article><img src="/images/business.jpg" alt="Students reviewing a business course project" loading="lazy" /><div><span>02</span><h3>Apply with context</h3><p>Check requirements and contact the institute with questions.</p></div></article><article><img src="/images/computing.jpg" alt="Student using a computer for learning" loading="lazy" /><div><span>03</span><h3>Find student services</h3><p>Open results, verification, and examination resources.</p></div></article></div></div></section>
    </>
  );
}

function PartnersPage() {
  return (
    <>
      <PageIntro eyebrow="Academic partners" title="Partnership information, made easier to verify." text="Review the partner information currently published by EIPS and contact the institute for the latest scope and programme details." image="/images/civil.jpg" imageAlt="Students learning about construction and engineering" />
      <section className="section"><div className="shell partner-grid">
        <article className="partner-card"><img className="partner-image" src="/images/civil.jpg" alt="Students learning about construction and engineering" loading="lazy" /><div className="partner-monogram">CIDC</div><p className="eyebrow">Listed academic partner</p><h2>Civil Industry Development Council</h2><p>The current EIPS website describes CIDC as an organisation involved in construction-industry development and training. Confirm the current relationship and the programmes it applies to directly with EIPS.</p><Link to="/contact" className="text-link">Ask about this partnership <Arrow /></Link></article>
        <article className="partner-card partner-card-soft"><img className="partner-image" src="/images/hospitality.jpg" alt="Students learning together in a vocational programme" loading="lazy" /><div className="partner-monogram partner-monogram-orange">WA</div><p className="eyebrow">Listed academic partner</p><h2>World Wide Aviation</h2><p>Programme details and the current partnership scope should be confirmed with the institute before applying.</p><Link to="/contact" className="text-link">Request current details <Arrow /></Link></article>
      </div></section>
    </>
  );
}

const serviceCards = [
  { number: '01', title: 'Check results', text: 'Look up an examination result using your enrollment details.', to: '/student/results', icon: '↗', image: '/images/computing.jpg', alt: 'Student using a computer to review learning information' },
  { number: '02', title: 'Student verification', text: 'Open the student verification lookup.', to: '/student/verification', icon: '✓', image: '/images/business.jpg', alt: 'Students reviewing course information together' },
  { number: '03', title: 'Examination information', text: 'Find exam forms and get help with examination questions.', to: '/student/exam-help', icon: '≡', image: '/images/mechanical.jpg', alt: 'Students working through an engineering study task' },
  { number: '04', title: 'Grading system', text: 'Review grading information published by the institute.', to: '/student/grading', icon: '◫', image: '/images/computing.jpg', alt: 'Student studying at a computer' },
  { number: '05', title: 'Application form', text: 'Start or download an application form.', to: '/apply', icon: '＋', image: '/images/civil.jpg', alt: 'Students learning in a technical programme' }
];

function StudentsPage() {
  return (
    <>
      <PageIntro eyebrow="Student corner" title="Student services, all in one place." text="Choose the service you need. If you’re unsure about a form or result, contact EIPS for help." image="/images/computing.jpg" imageAlt="Student using a computer for learning" />
      <section className="section"><div className="shell service-grid">{serviceCards.map((card) => <Link key={card.number} to={card.to} className="service-card"><img className="service-card-image" src={card.image} alt={card.alt} loading="lazy" /><span className="service-number">{card.number}</span><span className="service-icon">{card.icon}</span><h2>{card.title}</h2><p>{card.text}</p><span className="text-link">Open service <Arrow /></span></Link>)}</div></section>
      <section className="section section-muted"><div className="shell resource-banner"><div className="resource-banner-copy"><img src="/images/business.jpg" alt="Students discussing their study plans" loading="lazy" /><div><p className="eyebrow">Need a paper form?</p><h2>Exam and application downloads</h2><p>Download the current form from EIPS and check submission instructions before sending it.</p></div></div><div className="resource-actions"><a className="button button-outline" href="https://www.eips.in/examForm.pdf" target="_blank" rel="noreferrer">Exam form <Arrow diagonal /></a><a className="button button-primary" href="https://www.eips.in/applicationForm.pdf" target="_blank" rel="noreferrer">Application PDF <Arrow diagonal /></a></div></div></section>
    </>
  );
}

function LookupPage({ kind }) {
  const [number, setNumber] = useState('');
  const [showInfo, setShowInfo] = useState(false);
  const isResults = kind === 'results';
  return (
    <>
      <PageIntro eyebrow="Student services" title={isResults ? 'Search your result.' : 'Verify student details.'} text={isResults ? 'Enter your enrollment number to start a results lookup.' : 'Enter the enrollment number to start a student verification lookup.'} image="/images/computing.jpg" imageAlt={isResults ? 'Student using a computer to check course information' : 'Student reviewing education records'} />
      <section className="section lookup-section"><div className="shell lookup-layout">
        <form className="lookup-card" onSubmit={(event) => { event.preventDefault(); setShowInfo(true); }}>
          <label className="field-label" htmlFor="enrollment">Enrollment number</label><input id="enrollment" className="form-control" value={number} onChange={(event) => setNumber(event.target.value)} placeholder="Enter enrollment number" required />
          {isResults && <><label className="field-label" htmlFor="term">Semester or year</label><select className="form-control" id="term" defaultValue=""><option value="" disabled>Select semester or year</option>{['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Final year'].map((item) => <option key={item}>{item}</option>)}</select></>}
          <button className="button button-primary full-button" type="submit">Continue <Arrow /></button>
          {showInfo && <div className="inline-notice" role="status"><b>Student lookup is not connected yet.</b><span>This frontend demo does not access or display student records. Contact EIPS for an official lookup.</span></div>}
        </form>
        <aside className="lookup-help"><img src="/images/business.jpg" alt="Students discussing a course question" loading="lazy" /><span className="help-symbol">?</span><p className="eyebrow">Need help?</p><h2>Can’t find your enrollment number?</h2><p>Contact the institute and include your name and course when asking for help.</p><Link to="/contact" className="text-link">Contact EIPS <Arrow /></Link></aside>
      </div></section>
    </>
  );
}

function ResourcePage({ type }) {
  const isExam = type === 'exam-help';
  return (
    <>
      <PageIntro eyebrow="Student services" title={isExam ? 'Examination information.' : 'Grading system.'} text={isExam ? 'Find examination resources and contact EIPS for current dates, eligibility, and submission guidance.' : 'Review the grading criteria shared by EIPS. Contact the institute for the latest official rules.'} image={isExam ? '/images/mechanical.jpg' : '/images/computing.jpg'} imageAlt={isExam ? 'Students working through an engineering study task' : 'Student using a computer for learning'} />
      <section className="section"><div className="shell resource-page-grid">
        {isExam ? <>
          <article className="resource-card"><img className="resource-card-image" src="/images/mechanical.jpg" alt="Students preparing for an examination" loading="lazy" /><span className="resource-icon">PDF</span><p className="eyebrow">Download</p><h2>Examination form</h2><p>Open the examination form published on the EIPS website.</p><a className="text-link" href="https://www.eips.in/examForm.pdf" target="_blank" rel="noreferrer">Open exam form <Arrow diagonal /></a></article>
          <article className="resource-card"><img className="resource-card-image" src="/images/business.jpg" alt="Students asking a course question" loading="lazy" /><span className="resource-icon">FAQ</span><p className="eyebrow">Get guidance</p><h2>Exam questions?</h2><p>Ask about exam sessions, required documents, and submission steps.</p><Link to="/contact" className="text-link">Contact EIPS <Arrow /></Link></article>
          <article className="resource-card"><img className="resource-card-image" src="/images/computing.jpg" alt="Student checking study information online" loading="lazy" /><span className="resource-icon">01</span><p className="eyebrow">Before submitting</p><h2>Check the latest instructions</h2><p>Exam dates and eligibility can change. Confirm the current instructions before sending a form.</p><Link to="/student/results" className="text-link">Go to results <Arrow /></Link></article>
        </> : <div className="empty-panel grading-panel"><img src="/images/computing.jpg" alt="Student reviewing course information online" loading="lazy" /><span className="empty-icon">◫</span><div><p className="eyebrow">Grading details</p><h2>Official grading criteria belong here.</h2><p>The current criteria and scale need to be supplied by EIPS before this page can be completed.</p><Link to="/contact" className="text-link">Request the latest grading information <Arrow /></Link></div></div>}
      </div></section>
    </>
  );
}

function ApplicationPage({ initialCourse }) {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [form, setForm] = useState({ course: initialCourse || '', fullName: '', dob: '', gender: '', email: '', phone: '', fatherName: '', motherName: '', address: '', permanentAddress: '' });

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const next = () => {
    if (step === 0 && (!form.course || !form.fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) || !form.phone.trim())) {
      setError('Choose a course, enter a valid email, and complete the required contact details to continue.');
      return;
    }
    if (step === 1 && (!form.address.trim() || !form.permanentAddress.trim())) {
      setError('Please complete both address fields to continue.');
      return;
    }
    setError('');
    setStep(Math.min(2, step + 1));
  };
  const back = () => { setError(''); setStep(Math.max(0, step - 1)); };
  const submit = (event) => {
    event.preventDefault();
    if (!accepted) { setError('Please confirm that you have reviewed the information.'); return; }
    setError('');
    setSent(true);
  };

  if (sent) return (
    <>
      <PageIntro eyebrow="Application" title="Application preview complete." text="This front end is not connected to the admissions system, so no information was sent or saved." image="/images/computing.jpg" imageAlt="Student reviewing application information on a computer" />
      <section className="section"><div className="shell success-card"><span className="success-check">✓</span><div><p className="eyebrow">Demo complete</p><h2>Nothing has been submitted.</h2><p>Your entries stayed in this browser session. Connect the approved admissions service before using this as a live application form.</p><Link to="/courses" className="button button-primary">Return to courses <Arrow /></Link></div></div></section>
    </>
  );

  return (
    <>
      <PageIntro eyebrow="Admissions" title="Start an application." text="Complete the steps below. This is a front end preview and does not send information to EIPS." image="/images/business.jpg" imageAlt="Students reviewing a study plan together" />
      <section className="section application-section"><div className="shell application-layout">
        <div className="application-main">
          <div className="stepper" aria-label={'Step ' + (step + 1) + ' of 3'}>{['Course & contact', 'Your details', 'Documents'].map((title, index) => <div className={'stepper-item' + (index <= step ? ' current' : '')} key={title}><span>{index < step ? '✓' : '0' + (index + 1)}</span><b>{title}</b></div>)}</div>
          <form onSubmit={submit} noValidate>
            {step === 0 && <div className="form-panel"><p className="eyebrow">Step 1 of 3</p><h2>Course and contact details</h2><div className="form-grid">
              <div className="form-field field-wide"><label className="field-label" htmlFor="course">Course applied for <span>*</span></label><select id="course" className="form-control" name="course" value={form.course} onChange={update}><option value="">Select a course</option>{courses.map((course) => <option value={course.slug} key={course.slug}>{course.title}</option>)}</select></div>
              <div className="form-field field-wide"><label className="field-label" htmlFor="fullName">Full name <span>*</span></label><input id="fullName" className="form-control" name="fullName" value={form.fullName} onChange={update} placeholder="Enter your full name" autoComplete="name" /></div>
              <div className="form-field"><label className="field-label" htmlFor="email">Email address <span>*</span></label><input id="email" className="form-control" type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" /></div>
              <div className="form-field"><label className="field-label" htmlFor="phone">Phone number <span>*</span></label><input id="phone" className="form-control" type="tel" name="phone" value={form.phone} onChange={update} placeholder="Enter phone number" autoComplete="tel" /></div>
              <div className="form-field"><label className="field-label" htmlFor="dob">Date of birth</label><input id="dob" className="form-control" type="date" name="dob" value={form.dob} onChange={update} /></div>
              <div className="form-field"><label className="field-label" htmlFor="gender">Gender</label><select id="gender" className="form-control" name="gender" value={form.gender} onChange={update}><option value="">Select if applicable</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select></div>
            </div></div>}
            {step === 1 && <div className="form-panel"><p className="eyebrow">Step 2 of 3</p><h2>Personal details</h2><div className="form-grid">
              <div className="form-field"><label className="field-label" htmlFor="fatherName">Father’s name</label><input id="fatherName" className="form-control" name="fatherName" value={form.fatherName} onChange={update} /></div>
              <div className="form-field"><label className="field-label" htmlFor="motherName">Mother’s name</label><input id="motherName" className="form-control" name="motherName" value={form.motherName} onChange={update} /></div>
              <div className="form-field field-wide"><label className="field-label" htmlFor="address">Correspondence address <span>*</span></label><textarea id="address" className="form-control" name="address" rows="3" value={form.address} onChange={update} /></div>
              <div className="form-field field-wide"><label className="field-label" htmlFor="permanentAddress">Permanent address <span>*</span></label><textarea id="permanentAddress" className="form-control" name="permanentAddress" rows="3" value={form.permanentAddress} onChange={update} /></div>
            </div></div>}
            {step === 2 && <div className="form-panel"><p className="eyebrow">Step 3 of 3</p><h2>Supporting documents</h2><p className="muted-copy">The document list and file requirements need confirmation from EIPS. No file is uploaded in this preview.</p>
              <div className="upload-list">{['Identity document', 'Academic records', 'Work experience proof', 'Additional document 1', 'Additional document 2'].map((label, index) => <label className="upload-field" key={label}><span className="upload-index">0{index + 1}</span><span><b>{label}</b><small>PDF, JPG, or PNG · confirm requirements with admissions</small></span><input type="file" accept=".pdf,.jpg,.jpeg,.png" /></label>)}</div>
              <label className="consent-row"><input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} /><span>I have reviewed my entries. I understand this preview does not send or store my information.</span></label>
            </div>}
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="form-actions">{step > 0 && <button className="button button-outline" type="button" onClick={back}>Back</button>}{step < 2 ? <button className="button button-primary" type="button" onClick={next}>Continue <Arrow /></button> : <button className="button button-primary" type="submit">Finish preview <Arrow /></button>}</div>
          </form>
        </div>
        <aside className="application-aside"><img src="/images/business.jpg" alt="Students discussing their study plans" loading="lazy" /><p className="eyebrow">Application help</p><h2>Questions before you apply?</h2><p>Check the course details and ask EIPS to confirm current eligibility, documents, and fees.</p><Link to="/contact" className="text-link">Contact EIPS <Arrow /></Link><div className="privacy-note"><span>i</span><p>This demo does not upload, store, or transmit the form information.</p></div></aside>
      </div></section>
    </>
  );
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <>
      <PageIntro eyebrow="Contact EIPS" title="Let’s answer your questions." text="For current course, admission, fee, or student-service information, contact the institute directly." image="/images/business.jpg" imageAlt="Students discussing a course question" />
      <section className="section contact-section"><div className="shell contact-grid">
        <div className="contact-details">
          <img className="contact-image" src="/images/business.jpg" alt="Students learning together at a table" loading="lazy" />
          <div className="contact-detail"><span className="contact-detail-icon">01</span><div><small>Visit</small><b>Mairang, West Khasi Hills District,<br />Meghalaya · 793120</b></div></div>
          <div className="contact-detail"><span className="contact-detail-icon">02</span><div><small>Call</small><a href="tel:9899726347">98997 26347</a></div></div>
          <div className="contact-detail"><span className="contact-detail-icon">03</span><div><small>Email</small><a href="mailto:info@eips.in">info@eips.in</a></div></div>
          <div className="contact-detail"><span className="contact-detail-icon">04</span><div><small>Working hours</small><b>Monday–Friday · 8:00 AM–6:00 PM</b></div></div>
          <div className="contact-note"><p className="eyebrow">Before you contact us</p><p>Include the course name and the question you need answered. Avoid sharing sensitive documents in a general inquiry.</p></div>
        </div>
        <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
          <p className="eyebrow">Send an inquiry</p><h2>How can we help?</h2>
          <label className="field-label" htmlFor="contact-name">Your name</label><input id="contact-name" className="form-control" placeholder="Enter your name" required />
          <label className="field-label" htmlFor="contact-email">Email address</label><input id="contact-email" className="form-control" type="email" placeholder="you@example.com" required />
          <label className="field-label" htmlFor="contact-topic">What is your question about?</label><select id="contact-topic" className="form-control" defaultValue="Course information"><option>Course information</option><option>Admissions</option><option>Student services</option><option>Other</option></select>
          <label className="field-label" htmlFor="contact-message">Message</label><textarea id="contact-message" className="form-control" rows="4" placeholder="Tell us what you need help with" required />
          {submitted && <p className="inline-notice" role="status"><b>Inquiry preview only.</b><span>This form is not connected and no message was sent. Please use the phone or email links.</span></p>}
          <button type="submit" className="button button-primary">Preview inquiry <Arrow /></button><p className="form-footnote">This preview does not send your message.</p>
        </form>
      </div></section>
    </>
  );
}

function NotFoundPage() {
  return <section className="section not-found"><div className="shell"><p className="eyebrow">Page not found</p><h1>That page isn’t here.</h1><p>Try the course catalogue or student services.</p><Link className="button button-primary" to="/">Go home <Arrow /></Link></div></section>;
}

export default function App() {
  const [route, setRoute] = useState(readRoute());
  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const go = (path) => { window.location.hash = path; };
  const [path, query = ''] = route.split('?');
  const pathParts = path.split('/').filter(Boolean);
  const course = pathParts[0] === 'courses' && pathParts[1] && !['technical', 'management', 'regular'].includes(pathParts[1]) ? courses.find((item) => item.slug === pathParts[1]) : null;
  const applicationCourse = new URLSearchParams(query).get('course') || '';
  useEffect(() => {
    const section = path === '/' ? 'Home' : pathParts[pathParts.length - 1] || 'Home';
    document.title = section.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()) + ' | Eastern Institute of Professional Studies';
  }, [path]);

  let page;
  if (path === '/' || path === '/home') page = <HomePage />;
  else if (path === '/courses' || (path.startsWith('/courses/') && ['technical', 'management', 'regular'].includes(pathParts[1]))) page = <CoursesPage route={route} />;
  else if (path.startsWith('/courses/')) page = <CourseDetailPage course={course} go={go} />;
  else if (path === '/about') page = <AboutPage />;
  else if (path === '/partners') page = <PartnersPage />;
  else if (path === '/students') page = <StudentsPage />;
  else if (path === '/student/results') page = <LookupPage kind="results" />;
  else if (path === '/student/verification') page = <LookupPage kind="verification" />;
  else if (path === '/student/exam-help') page = <ResourcePage type="exam-help" />;
  else if (path === '/student/grading') page = <ResourcePage type="grading" />;
  else if (path === '/apply') page = <ApplicationPage key={route} initialCourse={applicationCourse} />;
  else if (path === '/contact') page = <ContactPage />;
  else page = <NotFoundPage />;

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [route]);

  return (
    <div className="app-shell">
      <Header />
      <main>{page}</main>
      <Footer />
      <a className="mobile-apply" href="#/apply">Apply now <Arrow /></a>
    </div>
  );
}
