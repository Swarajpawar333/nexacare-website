export interface DashboardRole {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  accent: string;
  badgeText: string;
  primaryImage: string;
  secondaryImage?: string;
  secondaryCaption?: string;
  metrics: { label: string; value: string; note: string }[];
  modules: string[];
  advantages: string[];
}

export const DASHBOARD_ROLES: DashboardRole[] = [
  {
    id: 'admin',
    name: 'Hospital Admin Dashboard',
    shortName: 'Hospital Admin',
    tagline: 'Command Center for Multi-Department Hospital Operations',
    description:
      'Gain real-time visibility across patient admissions, doctor availability, bed allocation, department performance, billing, and hospital-wide revenue from one unified executive workspace.',
    accent: '#0057ff',
    badgeText: 'Executive Control',
    primaryImage: '/images/dashboard-admin.jpg',
    metrics: [
      { label: 'Live Census & Appts', value: '360° View', note: 'Patients, Doctors & Today’s Appts' },
      { label: 'Department Analytics', value: 'Real-Time', note: 'Gynecology, General Med, Oncology, Urology' },
      { label: 'Revenue & Clearances', value: 'Instant', note: 'IPD, Bed Allocation & Discharge tracking' },
    ],
    modules: [
      'Appointment & Patient Management',
      'IPD Admissions & Bed Allocation',
      'Discharge & Clearances Workflow',
      'Billing & Inventory Oversight',
      'Doctor, Department & Staff Management',
      'Analytics & Executive Reports',
    ],
    advantages: [
      'Eliminate department silos with live cross-hospital telemetry',
      'Track department-wise appointment volume and clinician utilization',
      'Accelerate IPD discharge clearances and bed turnaround time',
    ],
  },
  {
    id: 'doctor',
    name: 'Doctor Workspace',
    shortName: 'Doctors',
    tagline: 'AI-Assisted Clinical Workspace for Faster, Safer Consultations',
    description:
      'Designed around clinician speed—review today’s patients, upcoming appointments, completed consultations, pending & urgent lab reports, and digital prescriptions in seconds.',
    accent: '#0ea5e9',
    badgeText: 'Clinical Intelligence',
    primaryImage: '/images/dashboard-doctor.jpg',
    metrics: [
      { label: 'Consultation Queue', value: 'Live Sync', note: 'Today’s Patients & Upcoming Schedule' },
      { label: 'Lab Report Triage', value: 'Priority Tags', note: 'Urgent / High Priority & Sample Collected' },
      { label: 'AI Healthcare Module', value: 'Built-In', note: 'Clinical decision support & prescriptions' },
    ],
    modules: [
      'Patient Management & Medical Records',
      'Appointment Management',
      'Prescription Management',
      'Lab Test Orders & Report Approval',
      'IPD Admissions Tracking',
      'AI Healthcare Assistant & Decision Support',
    ],
    advantages: [
      'Instant access to complete patient history, visits, and past prescriptions',
      'Highlight urgent and high-priority lab results before complications arise',
      'Approve diagnostic reports and issue digital prescriptions with one click',
    ],
  },
  {
    id: 'nurse',
    name: 'Nurse Station & Clinical Inpatient Workspace',
    shortName: 'Nurse Station',
    tagline: 'Real-Time Ward Monitoring, Medication Rounds & Emergency Code Blue',
    description:
      'Empower nursing teams with live inpatient station tables, critical patient alerts, scheduled medication doses, doctor tasks, bed census, and one-tap Emergency Code Blue activation.',
    accent: '#ef4444',
    badgeText: 'Inpatient Care',
    primaryImage: '/images/dashboard-nurse.jpg',
    metrics: [
      { label: 'Critical Alerts', value: 'Instant', note: 'Emergency Code Blue & Critical Patients' },
      { label: 'Bed Census', value: 'Live Map', note: 'Occupied vs. Available Beds in real time' },
      { label: '4 Live Station Tables', value: 'Inline Sync', note: 'Inpatients, Upcoming Meds, Shift Logs, Beds' },
    ],
    modules: [
      'Vitals Monitoring & Critical Alerts',
      'Medications & Scheduled Dose Tracking',
      'Doctor Tasks & Shift Management',
      'Clinical Inpatient Station Tables',
      'IPD Admissions & Bed Census',
      'Emergency Code Blue Rapid Alert',
    ],
    advantages: [
      'Zero missed medication rounds with shift-synchronized dose schedules',
      'Immediate escalation of critical patients and doctor task handoffs',
      'Live bed availability visibility across every ward',
    ],
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy Dashboard',
    shortName: 'Pharmacy',
    tagline: 'Smart Inventory Health, Expiry Prevention & Rapid Dispensing',
    description:
      'Monitor catalog health mix (In Stock, Low Stock, Expiring Soon, Out of Stock), prevent medicine wastage with expiry alerts, manage suppliers, and track daily sales & pending prescriptions.',
    accent: '#10b981',
    badgeText: 'Zero-Waste Inventory',
    primaryImage: '/images/dashboard-pharmacy.jpg',
    secondaryImage: '/images/dashboard-pharmacy-health.jpg',
    secondaryCaption: 'Inventory Status Mix, Health Progress & Monthly Dispensed Summary',
    metrics: [
      { label: 'Catalog Health Mix', value: '100% Live', note: 'In Stock, Low Stock, Expiring & Out of Stock' },
      { label: 'Expiry & Reorder Alerts', value: 'Automated', note: 'Batch/SKU level expiration tracking' },
      { label: 'Sales & Billing', value: 'Real-Time', note: 'Paid vs. Pending walk-in & IPD invoices' },
    ],
    modules: [
      'Medicine & Inventory Management',
      'Expiry & Low-Stock Alert Engine',
      'Prescriptions Queue & Dispensing',
      'Pharmacy Billing & Walk-In Invoices',
      'Purchase Management & Suppliers',
      'Top Medicines & Revenue Analytics',
    ],
    advantages: [
      'Eliminate stock-outs and expired inventory losses with proactive alerts',
      'Sync doctor prescriptions directly to the pharmacy dispensing queue',
      'Track top dispensed medicines and daily billing breakdown effortlessly',
    ],
  },
  {
    id: 'laboratory',
    name: 'Laboratory Dashboard',
    shortName: 'Laboratory',
    tagline: 'End-to-End Diagnostic Pipeline from Sample Collection to Doctor Approval',
    description:
      'Track every test order through its complete lifecycle—Samples Collected, In Progress, Tech Verified, Doctor Approved, Critical Reports, and Delivered—with downloadable analytics.',
    accent: '#06b6d4',
    badgeText: 'Lab Automation',
    primaryImage: '/images/dashboard-laboratory.png',
    metrics: [
      { label: 'Pipeline Visibility', value: '10 KPIs', note: 'Orders, In Progress, Verified & Delivered' },
      { label: 'Multi-Stage Signoff', value: '2-Tier QA', note: 'Tech Verified → Doctor Approved' },
      { label: 'Critical Reports', value: 'Flagged', note: 'Priority sorting & instant result sharing' },
    ],
    modules: [
      'New Lab Test & Test Orders',
      'Sample Collection Tracking',
      'Test Processing & Status Pipeline',
      'Reports & Dual-Approval Workflow',
      'Instant Result Sharing',
      'Lab Reports & Turnaround Analytics',
    ],
    advantages: [
      'Cut diagnostic turnaround time with real-time sample-to-report tracking',
      'Ensure clinical accuracy with Technician Verification + Doctor Approval gates',
      'Share digital lab reports instantly with doctors and patients online',
    ],
  },
  {
    id: 'accountant',
    name: 'Accountant & Finance Dashboard',
    shortName: 'Accountant',
    tagline: 'AI-Driven Revenue Forecasting, Billing Control & Expense Prediction',
    description:
      'Monitor Total Billed, Total Revenue, Pending & Overdue amounts, Today’s Collection, and Refunds—augmented by AI Revenue Forecasts and Monthly Expense Predictions.',
    accent: '#7c3aed',
    badgeText: 'AI Financial Intelligence',
    primaryImage: '/images/dashboard-finance.jpg',
    secondaryImage: '/images/dashboard-accountant-forecast.jpg',
    secondaryCaption: 'AI Revenue Forecast & Monthly Expense Prediction (Actual vs. Predicted)',
    metrics: [
      { label: 'AI Revenue Forecast', value: 'Predictive', note: 'Monthly Actual vs. AI Predicted curves' },
      { label: 'Billing Health Donut', value: 'Live Split', note: 'Paid, Pending & Overdue Bills tracking' },
      { label: 'Expense Prediction', value: 'Automated', note: 'Actual vs. Predicted monthly expenses' },
    ],
    modules: [
      'Hospital & Pharmacy Billing',
      'Expense & Transaction Management',
      'Discharge & Financial Clearances',
      'AI Revenue Forecast Engine',
      'Monthly Expense Prediction',
      'Financial Analytics & Insurance Claims',
    ],
    advantages: [
      'Forecast monthly hospital revenue and expenses with built-in AI models',
      'Spot overdue bills and pending clearances immediately to protect cash flow',
      'Unify OPD, IPD, Pharmacy, and Lab billing in one auditable ledger',
    ],
  },
];

export const AI_FEATURES = [
  {
    id: 'assistant',
    title: 'AI Healthcare Assistant',
    description: 'Your smart clinical & operational companion for faster tasks, scheduling, patient search, and instant answers.',
    tag: 'Conversational AI',
    color: '#60a5fa',
  },
  {
    id: 'cds',
    title: 'Clinical Decision Support',
    description: 'AI-driven risk prediction, treatment suggestions, and personalized care plans to support accurate diagnosis.',
    tag: 'Diagnostic Aid',
    color: '#22d3ee',
  },
  {
    id: 'ocr',
    title: 'OCR Document Processing',
    description: 'Extract structured text from handwritten prescriptions, lab reports, and medical documents in seconds.',
    tag: 'Vision & OCR',
    color: '#f59e0b',
  },
  {
    id: 'reports',
    title: 'Automated Reports',
    description: 'Generate accurate, standardized clinical summaries, discharge notes, and financial reports automatically.',
    tag: 'Zero Manual Entry',
    color: '#10b981',
  },
  {
    id: 'notifications',
    title: 'Smart Notifications',
    description: 'Timely, priority-aware alerts for critical vitals, urgent lab results, expiring medicines, and overdue invoices.',
    tag: 'Real-Time Alerts',
    color: '#3b82f6',
  },
  {
    id: 'analytics',
    title: 'AI Revenue & Expense Analytics',
    description: 'Live dashboards plus predictive AI forecasting for monthly hospital revenue, expenses, and bed utilization.',
    tag: 'Predictive BI',
    color: '#a855f7',
  },
];

export const PATIENT_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Online Appointment Booking',
    description: 'Easy self-service scheduling with real-time doctor slot availability and instant confirmations.',
    color: '#0057ff',
  },
  {
    step: '02',
    title: 'OPD Management',
    description: 'Streamlined outpatient consultations, smart queue management, and reception check-in.',
    color: '#10b981',
  },
  {
    step: '03',
    title: 'IPD Management',
    description: 'Seamless inpatient admission, clinical care tracking, ward transfers, and structured discharge.',
    color: '#0284c7',
  },
  {
    step: '04',
    title: 'Emergency & Triage System',
    description: 'Rapid Emergency Code Blue alerts and severity-based triage to prioritize critical lives.',
    color: '#7c3aed',
  },
  {
    step: '05',
    title: 'Bed Management',
    description: 'Real-time ward & bed availability census, allocation, and housekeeping turnaround tracking.',
    color: '#16a34a',
  },
  {
    step: '06',
    title: 'Medication Tracking',
    description: 'End-to-end tracking of prescriptions, inpatient nurse dosages, pharmacy dispensing, and adherence.',
    color: '#2563eb',
  },
  {
    step: '07',
    title: 'Digital Patient Records',
    description: 'Secure, paperless, cloud-accessible medical history, lab reports, and imaging anytime, anywhere.',
    color: '#6366f1',
  },
];

export const CLINICAL_DEPARTMENTS = [
  {
    num: '01',
    title: 'Doctor & Nursing Management',
    description: 'Manage doctors, nurses, shift schedules, ward assignments, and clinical performance efficiently.',
    color: '#6366f1',
  },
  {
    num: '02',
    title: 'OT & Surgery Scheduling',
    description: 'Smart scheduling of operating theaters, surgical teams, equipment, and pre/post-op checklists.',
    color: '#f97316',
  },
  {
    num: '03',
    title: 'Laboratory Automation',
    description: 'Automate sample collection, test processing, technician verification, doctor signoff, and digital delivery.',
    color: '#ec4899',
  },
  {
    num: '04',
    title: 'Radiology Integration',
    description: 'Seamless integration of radiology workflows, scan orders, diagnostic reporting, and clinician alerts.',
    color: '#0284c7',
  },
  {
    num: '05',
    title: 'PACS Imaging Viewer',
    description: 'Advanced PACS imaging viewer supporting all medical imaging formats with real-time browser access.',
    color: '#0d9488',
  },
  {
    num: '06',
    title: 'EMR / EHR Management',
    description: 'Complete paperless electronic medical records with instant history lookup and role-based security.',
    color: '#16a34a',
  },
];

export const PATIENT_PLATFORM_PILLARS = [
  {
    title: 'Complete Patient History',
    description: 'Keep all past records, visits, prescriptions, lab reports, and treatments unified in one timeline.',
  },
  {
    title: 'Online Doctor Assignment',
    description: 'Assign the right specialist to each patient instantly based on department and availability.',
  },
  {
    title: 'Video Counselling',
    description: 'Secure, built-in HD video consultations connecting doctors and patients from anywhere.',
  },
  {
    title: 'Online Reports',
    description: 'Access, download, and share verified lab and treatment reports anytime, anywhere.',
  },
  {
    title: 'Patient Portal',
    description: 'Empower patients to book appointments, track treatments, and manage health records online.',
  },
  {
    title: 'AI-Powered Care',
    description: 'Smart risk prediction, treatment suggestions, follow-up reminders, and personalized care plans.',
  },
];

export const HOSPITAL_ADVANTAGES = [
  {
    metric: '100%',
    label: 'Paperless Workflows',
    title: 'Enhanced Patient Safety',
    description: 'Eliminate illegible handwritten orders with digital prescriptions, dual-verified lab reports, and critical alert escalations.',
  },
  {
    metric: '40%',
    label: 'Faster Turnaround',
    title: 'Improved Clinical Efficiency',
    description: 'Automate reception queues, OPD-to-Pharmacy syncing, and IPD discharge clearances across all 6 role dashboards.',
  },
  {
    metric: '24/7',
    label: 'AI Predictive BI',
    title: 'Data-Driven Financial Clarity',
    description: 'Forecast monthly revenue and expenses with AI models while tracking paid, pending, and overdue bills in real time.',
  },
  {
    metric: '360°',
    label: 'Connected Care',
    title: 'Higher Patient Satisfaction',
    description: 'Deliver shorter wait times, online booking, HD video counselling, and instant digital report access.',
  },
];
