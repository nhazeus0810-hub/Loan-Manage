// ══════════════════════════════════════════
//  LANGUAGE SYSTEM
// ══════════════════════════════════════════
const LANG_KEY = 'app_language';
let currentLang = localStorage.getItem(LANG_KEY) || 'en';

const translations = {
  en: {
    dashboard: 'Dashboard',
    dashSub: 'Track loans and daily borrowing activity',
    selectDate: 'Select Date',
    today: 'Today',
    allRecords: 'All Records',
    totalBorrowed: 'Total Borrowed',
    totalInterest: 'Total Interest',
    borrowers: 'Borrowers',
    todaysTotal: "Today's total",
    newLoan: 'New Loan',
    newLoanSub: 'Enter borrower details and generate repayment schedule',
    customerDetails: 'Customer Details',
    fullName: 'Full Name',
    nationalId: 'National ID / Card',
    phone: 'Phone Number',
    email: 'Email',
    address: 'Address',
    loanDetails: 'Loan Details',
    loanDate: 'Loan Date',
    amount: 'Amount ($)',
    duration: 'Duration (months)',
    interestRate: 'Interest Rate (% / month)',
    scheduleMode: 'Schedule Mode',
    paymentInterval: 'Payment Interval (months)',
    interval1: '1 month per payment',
    interval2: '2 months per payment',
    interval3: '3 months per payment',
    interval6: '6 months per payment',
    interval12: '12 months per payment',
    flatInterest: 'Flat Interest (equal interest each month)',
    decliningBalance: 'Declining Balance (interest on remaining)',
    generateSchedule: 'Generate Schedule',
    saveDatabase: 'Save to Database',
    database: 'Database',
    databaseSub: 'All saved borrower records',
    exportExcel: 'Export to Excel',
    exportPdf: 'Export to PDF',
    view: 'View',
    payment: 'Payment',
    delete: 'Delete',
    recordPayment: 'Record Payment',
    paybackLoan: 'Pay back the loan amount',
    remainingBalance: 'Remaining Balance',
    paymentAmount: 'Payment Amount ($)',
    paymentDate: 'Payment Date',
    notes: 'Notes (optional)',
    recordPay: 'Record Payment',
    cancel: 'Cancel',
    logout: 'Logout',
    required: '(required)',
    paid: 'Paid',
    remaining: 'Remaining',
    date: 'Date',
    noRecords: 'No records yet. Create a new loan to get started.',
    noLoansFound: 'No loans found.',
    allRecordsSaved: 'No records saved yet.',
    clickPhoto: 'Click to upload photo',
    expectedReturn: 'Expected return',
    activeLoan: 'Active loans',
    repaymentSchedule: 'Repayment Schedule',
    paymentHistory: 'Payment History',
    fillAllFields: 'Please fill in all required fields',
    paymentSuccess: 'Payment recorded successfully!',
    paymentExceed: 'Payment amount exceeds remaining balance'
  },
  kh: {
    dashboard: 'ផ្ទាំងគ្រប់គ្រងលម្អិត',
    dashSub: 'តាមដានឥណទាននិងសកម្មភាពការខ្ចីប្រចាំថ្ងៃ',
    selectDate: 'ជ្រើសរើសកាលបរិច្ឆេទ',
    today: 'ថ្ងៃនេះ',
    allRecords: 'កម្មវិធីទាំងអស់',
    totalBorrowed: 'សរុបប្រាក់ខ្ចី',
    totalInterest: 'ការប្រាក់សរុប',
    borrowers: 'អ្នកខ្ចី',
    todaysTotal: 'សរុបថ្ងៃនេះ',
    newLoan: 'ឥណទាននថ្មី',
    newLoanSub: 'បញ្ចូលព័ត៌មានលម្អិតអ្នកខ្ចីនិងបង្កើតកាលវិភាគការត្រឡប់មក',
    customerDetails: 'ព័ត៌មានលម្អិតលក្ខណៈ',
    fullName: 'ឈ្មោះលេខ',
    nationalId: 'លេខសម្បត្តិប័ណ្ណ / កាតឯកសារ',
    phone: 'លេខទូរស័ព្ទ',
    email: 'អ៊ីមែល',
    address: 'ទម្ងន់',
    loanDetails: 'ព័ត៌មានលម្អិតលម្ហ',
    loanDate: 'កាលបរិច្ឆេទឥណទាន',
    amount: 'ចំនួនប្រាក់ ($)',
    duration: 'រយៈពេល (ខែ)',
    interestRate: 'អត្រាការប្រាក់ (% / ខែ)',
    scheduleMode: 'របៀបកាលវិភាគ',
    paymentInterval: 'រយៈពេលបង់ប្រាក់ (ខែ)',
    interval1: '1 ខែក្នុងការទូទាត់មួយដង',
    interval2: '2 ខែក្នុងការទូទាត់មួយដង',
    interval3: '3 ខែក្នុងការទូទាត់មួយដង',
    interval6: '6 ខែក្នុងការទូទាត់មួយដង',
    interval12: '12 ខែក្នុងការទូទាត់មួយដង',
    flatInterest: 'ការប្រាក់ផ្ទាល់ (ការប្រាក់ស្មើគ្នាក្នុងរៀងរាល់ខែ)',
    decliningBalance: 'ការថយចុះក្នុងផ្នែក (ការប្រាក់លើលេខដែលនៅសល់)',
    generateSchedule: 'បង្កើតកាលវិភាគ',
    saveDatabase: 'រក្សាទុកក្នុងមូលដ្ឋានទិន្នន័យ',
    database: 'មូលដ្ឋានទិន្នន័យ',
    databaseSub: 'កម្មវិធីបង្រាយលម្អិតលក្ខណៈបានរក្សាទុក',
    exportExcel: 'នាំចេក Excel',
    exportPdf: 'នាំចេក PDF',
    view: 'មើល',
    payment: 'ការទូទាត់',
    delete: 'លុប',
    recordPayment: 'ចូលការទូទាត់',
    paybackLoan: 'ត្រឡប់ប្រាក់ឥណទាន',
    remainingBalance: 'សមតុល្យដែលនៅសល់',
    paymentAmount: 'ចំនួនការទូទាត់ ($)',
    paymentDate: 'កាលបរិច្ឆេទការទូទាត់',
    notes: 'មតិយោបល់ (ស្ថិតក្នុងលក្ខណៈស្របច្ចាប់)',
    recordPay: 'ការទូទាត់ឯកសារ',
    cancel: 'បោះបង់',
    logout: 'ចាកចេញ',
    required: '(ត្រូវការ)',
    paid: 'បានបង់',
    remaining: 'នៅសល់',
    date: 'កាលបរិច្ឆេទ',
    noRecords: 'មិនមានកម្មវិធីទេ។ បង្កើតឥណទាននថ្មីដើម្បីចាប់ផ្តើម។',
    noLoansFound: 'មិនបានរកឃើញឥណទាន។',
    allRecordsSaved: 'មិនមានកម្មវិធីបានរក្សាទុក។',
    clickPhoto: 'ចូលក្នុងរូបថតបង្ហូរ',
    expectedReturn: 'ការត្រឡប់មកដែលរំពឹងទុក',
    activeLoan: 'ឥណទាននដែលសកម្ម',
    repaymentSchedule: 'កាលវិភាគការត្រឡប់មក',
    paymentHistory: 'ប្រវត្តិការទូទាត់',
    fillAllFields: 'សូមបំពេញវាលដែលបានស្នើសុំទាំងអស់',
    paymentSuccess: 'ការទូទាត់បានកត់ត្រាដោយជោគជ័យ!',
    paymentExceed: 'ចំនួនការទូទាត់លើសពីសមតុល្យដែលនៅសល់'
  },
  zh: {
    dashboard: '仪表板',
    dashSub: '跟踪日常借贷活动',
    selectDate: '选择日期',
    today: '今天',
    allRecords: '所有记录',
    totalBorrowed: '总借款',
    totalInterest: '总利息',
    borrowers: '借款人',
    todaysTotal: '今日总计',
    newLoan: '新贷款',
    newLoanSub: '输入借款人详细信息并生成还款计划',
    customerDetails: '客户详情',
    fullName: '全名',
    nationalId: '国家身份证/卡',
    phone: '电话号码',
    email: '电子邮件',
    address: '地址',
    loanDetails: '贷款详情',
    loanDate: '贷款日期',
    amount: '金额 ($)',
    duration: '期限 (月)',
    interestRate: '利率 (% / 月)',
    scheduleMode: '计划模式',
    paymentInterval: '付款间隔（月）',
    interval1: '每次付款 1 个月',
    interval2: '每次付款 2 个月',
    interval3: '每次付款 3 个月',
    interval6: '每次付款 6 个月',
    interval12: '每次付款 12 个月',
    flatInterest: '固定利息 (每月等额利息)',
    decliningBalance: '递减余额 (剩余本金的利息)',
    generateSchedule: '生成计划',
    saveDatabase: '保存到数据库',
    database: '数据库',
    databaseSub: '所有保存的借款人记录',
    exportExcel: '导出为 Excel',
    exportPdf: '导出为 PDF',
    view: '查看',
    payment: '付款',
    delete: '删除',
    recordPayment: '记录付款',
    paybackLoan: '偿还贷款金额',
    remainingBalance: '剩余余额',
    paymentAmount: '付款金额 ($)',
    paymentDate: '付款日期',
    notes: '备注 (可选)',
    recordPay: '记录付款',
    cancel: '取消',
    logout: '登出',
    required: '(必需)',
    paid: '已付款',
    remaining: '剩余',
    date: '日期',
    noRecords: '没有记录。创建新贷款以开始。',
    noLoansFound: '未找到贷款。',
    allRecordsSaved: '没有保存的记录。',
    clickPhoto: '点击上传照片',
    expectedReturn: '预期回报',
    activeLoan: '活跃贷款',
    repaymentSchedule: '还款计划',
    paymentHistory: '付款历史',
    fillAllFields: '请填写所有必需字段',
    paymentSuccess: '付款记录成功!',
    paymentExceed: '付款金额超过剩余余额'
  }
};

function t(key) {
  return translations[currentLang][key] || translations['en'][key] || key;
}

// ══════════════════════════════════════════
//  DATABASE STORAGE (localStorage)
// ══════════════════════════════════════════
const DB_KEY = 'loan_records_db';

function saveDB(records) {
  localStorage.setItem(DB_KEY, JSON.stringify(records));
}

function loadDB() {
  try {
    const data = localStorage.getItem(DB_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.warn('loadDB: invalid data in localStorage, clearing key', error);
    localStorage.removeItem(DB_KEY);
    return [];
  }
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  applyTranslations();
}

function applyTranslations() {
  // Page titles and subtitles
  const dashboardTitle = document.querySelector('#page-dashboard .page-title');
  const dashboardSub = document.querySelector('#page-dashboard .page-sub');
  const createTitle = document.querySelector('#page-create .page-title');
  const createSub = document.querySelector('#page-create .page-sub');
  
  if(dashboardTitle) dashboardTitle.textContent = t('dashboard');
  if(dashboardSub) dashboardSub.textContent = t('dashSub');
  if(createTitle) createTitle.textContent = t('newLoan');
  if(createSub) createSub.textContent = t('newLoanSub');
  
  // Sidebar navigation
  const navItems = document.querySelectorAll('.nav-item');
  const navTexts = [t('dashboard'), t('newLoan')];
  navItems.forEach((item, idx) => {
    if(idx < navTexts.length) {
      const svg = item.querySelector('svg');
      item.textContent = '';
      if(svg) item.appendChild(svg.cloneNode(true));
      item.appendChild(document.createTextNode(' ' + navTexts[idx]));
    }
  });
  
  // Dashboard filter and buttons
  const dateLabel = document.querySelector('.card[style*="background:linear-gradient"] label');
  if(dateLabel) dateLabel.textContent = t('selectDate');
  const todayBtn = document.querySelector('button[onclick="dashShowToday()"]');
  const allBtn = document.querySelector('button[onclick="dashShowAll()"]');
  if(todayBtn) todayBtn.textContent = t('today');
  if(allBtn) allBtn.textContent = t('allRecords');
  
  // Stats labels
  const statLabels = document.querySelectorAll('.stat-label');
  if(statLabels[0]) statLabels[0].textContent = t('totalBorrowed');
  if(statLabels[1]) statLabels[1].textContent = t('totalInterest');
  if(statLabels[2]) statLabels[2].textContent = t('borrowers');
  
  // Stats subs
  const statSubs = document.querySelectorAll('.stat-sub');
  if(statSubs[0]) statSubs[0].textContent = t('todaysTotal');
  if(statSubs[1]) statSubs[1].textContent = t('expectedReturn');
  if(statSubs[2]) statSubs[2].textContent = t('activeLoan');
  
  // Form sections and labels - Customer Details
  const fullNameLabel = document.querySelector('label[for="f_name"]') || Array.from(document.querySelectorAll('label')).find(l => l.textContent.includes('Full Name'));
  const idCardLabel = document.querySelector('label[for="f_idcard"]') || Array.from(document.querySelectorAll('label')).find(l => l.textContent.includes('National ID'));
  const phoneLabel = document.querySelector('label[for="f_phone"]') || Array.from(document.querySelectorAll('label')).find(l => l.textContent.includes('Phone'));
  const emailLabel = document.querySelector('label[for="f_email"]') || Array.from(document.querySelectorAll('label')).find(l => l.textContent.includes('Email'));
  const addressLabel = document.querySelector('label[for="f_address"]') || Array.from(document.querySelectorAll('label')).find(l => l.textContent.includes('Address'));
  
  if(fullNameLabel) fullNameLabel.innerHTML = t('fullName') + ' <span style="color:var(--red)">*</span>';
  if(idCardLabel) idCardLabel.textContent = t('nationalId');
  if(phoneLabel) phoneLabel.textContent = t('phone');
  if(emailLabel) emailLabel.textContent = t('email');
  if(addressLabel) addressLabel.textContent = t('address');
  
  // Input placeholders
  const f_name = document.getElementById('f_name');
  const f_idcard = document.getElementById('f_idcard');
  const f_phone = document.getElementById('f_phone');
  const f_email = document.getElementById('f_email');
  const f_address = document.getElementById('f_address');
  
  if(f_name) f_name.placeholder = t('fullName');
  if(f_idcard) f_idcard.placeholder = t('nationalId');
  if(f_phone) f_phone.placeholder = t('phone');
  if(f_email) f_email.placeholder = t('email');
  if(f_address) f_address.placeholder = t('address');
  
  // Photo upload text
  const photoSpan = document.querySelector('span[style*="font-size:11px"]');
  if(photoSpan && photoSpan.textContent.includes('Click to add')) photoSpan.textContent = t('clickPhoto');
  
  // Loan form labels
  const loanDateLabel = document.querySelector('label[for="f_date"]');
  const amountLabel = document.querySelector('label[for="f_amount"]');
  const durationLabel = document.querySelector('label[for="f_duration"]');
  const interestLabel = document.querySelector('label[for="f_interest"]');
  const intervalLabel = document.querySelector('label[for="f_interval"]');
  const modeLabel = document.querySelector('label[for="f_mode"]');
  
  if(loanDateLabel) loanDateLabel.innerHTML = t('loanDate') + ' <span style="color:var(--red)">*</span>';
  if(amountLabel) amountLabel.innerHTML = t('amount') + ' <span style="color:var(--red)">*</span>';
  if(durationLabel) durationLabel.innerHTML = t('duration') + ' <span style="color:var(--red)">*</span>';
  if(interestLabel) interestLabel.innerHTML = t('interestRate') + ' <span style="color:var(--red)">*</span>';
  if(intervalLabel) intervalLabel.textContent = t('paymentInterval');
  if(modeLabel) modeLabel.innerHTML = t('scheduleMode') + ' <span style="color:var(--red)">*</span>';
  
  // Loan form inputs
  const f_amount = document.getElementById('f_amount');
  const f_duration = document.getElementById('f_duration');
  const f_interest = document.getElementById('f_interest');
  
  if(f_amount) f_amount.placeholder = t('amount');
  if(f_duration) f_duration.placeholder = t('duration');
  if(f_interest) f_interest.placeholder = t('interestRate');
  
  // Schedule mode select options
  const f_mode = document.getElementById('f_mode');
  const f_interval = document.getElementById('f_interval');
  if(f_mode) {
    f_mode.options[0].text = t('flatInterest');
    f_mode.options[1].text = t('decliningBalance');
  }
  if(f_interval){
    f_interval.options[0].text = t('interval1');
    f_interval.options[1].text = t('interval2');
    f_interval.options[2].text = t('interval3');
    f_interval.options[3].text = t('interval6');
    f_interval.options[4].text = t('interval12');
  }
  
  // Buttons
  const generateBtn = document.querySelector('button[onclick="generateSchedule()"]');
  const saveBtn = document.getElementById('btnSave');
  const exportExcelBtn = document.getElementById('btnExportExcel');
  const exportPdfBtn = document.getElementById('btnExportPDF');
  
  if(generateBtn) generateBtn.innerHTML = '<svg viewBox="0 0 24 24"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>' + t('generateSchedule');
  if(saveBtn) saveBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>' + t('saveDatabase');
  if(exportExcelBtn) exportExcelBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' + t('exportExcel');
  if(exportPdfBtn) exportPdfBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>' + t('exportPdf');
  
  // Schedule title
  const scheduleTitle = document.getElementById('scheduleTitle');
  if(scheduleTitle) scheduleTitle.textContent = t('repaymentSchedule');
  
  // Modal titles and labels
  const paymentTitle = document.getElementById('paymentTitle');
  if(paymentTitle) paymentTitle.textContent = t('recordPayment');
  
  const paymentSubtitle = document.querySelector('#paymentModal .modal-header p');
  if(paymentSubtitle) paymentSubtitle.textContent = t('paybackLoan');
  
  // Payment modal labels
  const payAmountLabel = document.querySelector('label[for="payAmount"]');
  const payDateLabel = document.querySelector('label[for="payDate"]');
  const payNotesLabel = document.querySelector('label[for="payNotes"]');
  
  if(payAmountLabel) payAmountLabel.textContent = t('paymentAmount');
  if(payDateLabel) payDateLabel.textContent = t('paymentDate');
  if(payNotesLabel) payNotesLabel.textContent = t('notes');
  
  // Payment modal inputs
  const payAmount = document.getElementById('payAmount');
  const payNotes = document.getElementById('payNotes');
  if(payAmount) payAmount.placeholder = t('paymentAmount');
  if(payNotes) payNotes.placeholder = t('notes');
  
  // Remaining balance label
  const remainBalLabel = document.querySelector('label[for="payRemaining"]') || document.querySelector('div[style*="remaining Balance"] div:first-child, div[style*="UPPERCASE"] div:first-child');
  const allRemainLabels = document.querySelectorAll('div[style*="uppercase"]');
  allRemainLabels.forEach(label => {
    if(label.textContent.includes('Remaining')) label.textContent = t('remainingBalance');
  });
  
  // Payment buttons
  const submitPayBtn = document.querySelector('button[onclick="submitPayment()"]');
  const closePayBtn = document.querySelector('button[onclick="closePaymentModal()"]');
  if(submitPayBtn) submitPayBtn.textContent = t('recordPay');
  if(closePayBtn) closePayBtn.textContent = t('cancel');
  
  // Logout button
  const logoutBtn = document.querySelector('button.btn-logout');
  if(logoutBtn) logoutBtn.textContent = t('logout');
  
  console.log('Translations applied for language:', currentLang);
}

// Photo handling
let currentPhotoData = null;

function handlePhotoUpload(input) {
  const file = input.files[0];
  if(!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    currentPhotoData = e.target.result;
    document.getElementById('photoPreview').style.backgroundImage = `url('${currentPhotoData}')`;
    document.getElementById('photoPreview').style.backgroundSize = 'cover';
    document.getElementById('photoPreview').style.backgroundPosition = 'center';
    document.getElementById('photoPreview').textContent = '';
  };
  reader.readAsDataURL(file);
}

// ══════════════════════════════════════════
//  AUTH
// ══════════════════════════════════════════
const USERS = { admin:'1234', nara:'1234', staff:'staff123' };

function doLogin(){
  const u = document.getElementById('loginUser').value.trim().toLowerCase();
  const p = document.getElementById('loginPass').value;
  const err = document.getElementById('loginError');
  if(USERS[u] && USERS[u]===p){
    err.style.display='none';
    document.getElementById('loginPage').style.display='none';
    const app = document.getElementById('app');
    app.style.display='flex';
    const av = u.charAt(0).toUpperCase();
    document.getElementById('userAvatar').textContent=av;
    document.getElementById('userNameDisplay').textContent=u.charAt(0).toUpperCase()+u.slice(1);
    refreshDashboard();
    // set default date
    document.getElementById('f_date').value=new Date().toISOString().split('T')[0];
    // Apply translations for the current language
    applyTranslations();
  } else {
    err.style.display='block';
  }
}
document.addEventListener('keydown',e=>{ if(e.key==='Enter' && document.getElementById('loginPage').style.display!=='none') doLogin(); });

function doLogout(){
  document.getElementById('app').style.display='none';
  document.getElementById('loginPage').style.display='flex';
  document.getElementById('loginUser').value='';
  document.getElementById('loginPass').value='';
}

// ══════════════════════════════════════════
//  NAV
// ══════════════════════════════════════════
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  document.querySelectorAll('.nav-item')[['dashboard','create'].indexOf(id)].classList.add('active');
  if(id==='dashboard') refreshDashboard();
}

// ══════════════════════════════════════════
//  SCHEDULE LOGIC
// ══════════════════════════════════════════
function addMonths(dateStr, months){
  const d = new Date(dateStr);
  d.setMonth(d.getMonth()+months);
  return d;
}
function fmtDate(d){
  const dd=String(d.getDate()).padStart(2,'0');
  const mm=String(d.getMonth()+1).padStart(2,'0');
  const yy=String(d.getFullYear()).slice(-2);
  return `${dd}/${mm}/${yy}`;
}
function fmt(n){ return parseFloat(n.toFixed(4)); }
function fmtDisp(n){ 
  const v=Math.round(n*100)/100;
  return v%1===0 ? v.toLocaleString() : v.toLocaleString(undefined,{minimumFractionDigits:0,maximumFractionDigits:2});
}

function buildFlatSchedule(amount, rate, duration, startDate, interval){
  const monthlyPrincipal = amount / duration;
  const monthlyInterest  = amount * (rate/100);
  const rows=[];
  let totalP=0,totalI=0, remaining=amount, paymentNo=0;
  for(let month=1; month<=duration; month += interval){
    paymentNo++;
    const monthsCount = Math.min(interval, duration - month + 1);
    const dt = addMonths(startDate, month + monthsCount - 1);
    const p = monthsCount === duration - month + 1 ? fmt(remaining) : fmt(monthlyPrincipal * monthsCount);
    const iAmt = fmt(monthlyInterest * monthsCount);
    const tot = fmt(p + iAmt);
    remaining = fmt(remaining - p);
    totalP += p; totalI += iAmt;
    rows.push({no:paymentNo, date:fmtDate(dt), principle:p, interest:iAmt, total:tot});
  }
  return {rows, totalP:fmt(totalP), totalI:fmt(totalI), totalAll:fmt(totalP+totalI)};
}

function buildDecliningSchedule(amount, rate, duration, startDate, interval){
  // Declining balance: interest on remaining principal with delayed payments
  const monthlyPrincipal = amount / duration;
  const rows=[];
  let remaining=amount, totalP=0, totalI=0, paymentNo=0;
  for(let month=1; month<=duration; month += interval){
    paymentNo++;
    const monthsCount = Math.min(interval, duration - month + 1);
    const dt = addMonths(startDate, month + monthsCount - 1);
    const interest = fmt(remaining * (rate/100) * monthsCount);
    const p = monthsCount === duration - month + 1 ? fmt(remaining) : fmt(monthlyPrincipal * monthsCount);
    const tot = fmt(p + interest);
    remaining = fmt(remaining - p);
    totalP += p; totalI += interest;
    rows.push({no:paymentNo, date:fmtDate(dt), principle:p, interest:interest, total:tot});
  }
  return {rows, totalP:fmt(totalP), totalI:fmt(totalI), totalAll:fmt(totalP+totalI)};
}

function buildTable(data, highlightDecline){
  let html=`<table><thead><tr>
    <th style="text-align:center">No</th>
    <th style="text-align:center">Date</th>
    <th>Principle</th><th>Interest</th><th>Total</th>
  </tr></thead><tbody>`;
  data.rows.forEach(r=>{
    html+=`<tr>
      <td style="text-align:center">${r.no}</td>
      <td style="text-align:center">${r.date}</td>
      <td>${fmtDisp(r.principle)}</td>
      <td>${fmtDisp(r.interest)}</td>
      <td>${fmtDisp(r.total)} <span class="badge-check">▼</span></td>
    </tr>`;
  });
  html+=`<tr class="total-row">
    <td colspan="2" style="text-align:left;padding-left:14px">Total:</td>
    <td>${fmtDisp(data.totalP)}</td>
    <td>${fmtDisp(data.totalI)}</td>
    <td>${fmtDisp(data.totalAll)}</td>
  </tr></tbody></table>`;
  return html;
}

let currentScheduleData = null;

function clearSchedule(){
  currentScheduleData=null;
  currentPhotoData=null;
  document.getElementById('photoPreview').style.backgroundImage = '';
  document.getElementById('photoPreview').textContent = '📸';
  document.getElementById('scheduleCard').style.display='none';
}

function generateSchedule(){
  const name     = document.getElementById('f_name').value.trim();
  const idcard   = document.getElementById('f_idcard').value.trim();
  const phone    = document.getElementById('f_phone').value.trim();
  const email    = document.getElementById('f_email').value.trim();
  const address  = document.getElementById('f_address').value.trim();
  const dateStr  = document.getElementById('f_date').value;
  const amount   = parseFloat(document.getElementById('f_amount').value);
  const duration = parseInt(document.getElementById('f_duration').value);
  const rate     = parseFloat(document.getElementById('f_interest').value);
  const interval = parseInt(document.getElementById('f_interval').value);
  const mode     = document.getElementById('f_mode').value;

  if(!name||!dateStr||!amount||!duration||isNaN(rate)||isNaN(interval)||interval < 1){
    alert('Please fill in all required fields (marked with *)'); return;
  }

  const data = mode==='flat'
    ? buildFlatSchedule(amount, rate, duration, dateStr, interval)
    : buildDecliningSchedule(amount, rate, duration, dateStr, interval);

  currentScheduleData = {name, idcard, phone, email, address, photo: currentPhotoData, date:dateStr, amount, duration, rate, interval, mode, ...data};

  const modeLabel = mode==='flat' ? 'Flat Interest' : 'Declining Balance';
  document.getElementById('scheduleTitle').textContent=`${name} — ${modeLabel} Schedule`;

  // Info bar
  const d = new Date(dateStr);
  const startLabel = fmtDate(d);
  let infoHtml=`<div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:16px;padding:12px 16px;background:var(--primary-light);border-radius:8px;font-size:12px">
    <div><strong>Name:</strong> <span style="color:var(--red);font-weight:700">${name}</span></div>
    ${idcard?`<div><strong>ID:</strong> <span style="font-family:'IBM Plex Mono',monospace">${idcard}</span></div>`:''}
    <div><strong>Date:</strong> <span style="color:var(--primary-dark)">${startLabel}</span></div>
    <div><strong>Amount:</strong> <span style="color:var(--red);font-weight:700">${fmtDisp(amount)}</span></div>
    <div><strong>Duration:</strong> ${duration} months</div>
    <div><strong>Interval:</strong> Every ${interval} month${interval===1?'':'s'}</div>
    <div><strong>Interest:</strong> ${rate}% / month</div>
  </div>`;

  document.getElementById('scheduleTableWrap').innerHTML = infoHtml + buildTable(data);
  document.getElementById('scheduleCard').style.display='block';
}

// ══════════════════════════════════════════
//  SAVE
// ══════════════════════════════════════════
function showToast(message, type='success'){
  const wrapper = document.getElementById('toastWrapper');
  if(!wrapper) return;

  const toast = document.createElement('div');
  toast.className = `toast-message ${type}`;
  toast.innerHTML = `<span class="toast-icon">${type==='success'?'✓':type==='error'?'⚠':'ℹ'}</span><span>${message}</span>`;
  wrapper.appendChild(toast);

  setTimeout(()=>{
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    setTimeout(()=>wrapper.removeChild(toast), 300);
  }, 2800);
}

function saveRecord(){
  if(!currentScheduleData){
    showToast('Generating schedule automatically before saving...', 'info');
    generateSchedule();
    if(!currentScheduleData){
      return;
    }
  }
  const records = loadDB();
  const id = Date.now();
  records.push({
    id,
    savedAt: new Date().toISOString(),
    ...currentScheduleData,
    payments: []
  });
  saveDB(records);
  showToast(`Record for "${currentScheduleData.name}" saved successfully!`, 'success');

  // reset form
  ['f_name','f_idcard','f_phone','f_email','f_address','f_amount','f_duration'].forEach(id=>document.getElementById(id).value='');
  currentPhotoData = null;
  document.getElementById('photoPreview').style.backgroundImage = '';
  document.getElementById('photoPreview').textContent = '📸';
  document.getElementById('f_photo').value = '';
  clearSchedule();

  // Update dashboard immediately
  refreshDashboard();
}

// ══════════════════════════════════════════
//  DATABASE VIEW
// ══════════════════════════════════════════
function renderDB(){
  const records = loadDB();
  const wrap = document.getElementById('dbTableWrap');
  const infoCard = document.getElementById('dbInfoCard');
  const infoContent = document.getElementById('dbInfoContent');
  const btnExcel = document.getElementById('btnExportExcel');
  const btnPDF = document.getElementById('btnExportPDF');

  if(!records.length){ 
    infoCard.style.display='none';
    wrap.innerHTML='<div class="empty">'+t('allRecordsSaved')+'</div>';
    btnExcel.style.display='none';
    btnPDF.style.display='none';
    return; 
  }

  const latest = records[records.length-1];
  infoCard.style.display = 'block';
  infoContent.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:12px">
      <div><strong>Name:</strong> ${latest.name || '-'} </div>
      <div><strong>ID:</strong> ${latest.idcard || '-'} </div>
      <div><strong>Phone:</strong> ${latest.phone || '-'} </div>
      <div><strong>Date:</strong> ${latest.date ? fmtDate(new Date(latest.date)) : '-'} </div>
      <div><strong>Amount:</strong> $${fmtDisp(latest.amount || 0)} </div>
      <div><strong>Remaining:</strong> $${fmtDisp(Math.max(0, (latest.totalAll||0) - (latest.payments||[]).reduce((a,p)=>a+p.amount,0)))} </div>
    </div>
  `;
  
  btnExcel.style.display='inline-flex';
  btnPDF.style.display='inline-flex';
  
  let html=`<table class="db-table"><thead><tr>
    <th>#</th><th>${t('fullName')}</th><th>${t('nationalId')}</th><th>${t('phone')}</th><th>${t('date')}</th><th>${t('amount')}</th><th>${t('paid')}</th><th>${t('remaining')}</th><th>${t('duration')}</th><th>${t('interestRate')}</th><th>Actions</th>
  </tr></thead><tbody>`;
  records.slice().reverse().forEach((r,i)=>{
    const modeLabel = r.mode==='flat'?'Flat':'Declining';
    const modePill  = r.mode==='flat'
      ? '<span class="pill pill-blue">Flat</span>'
      : '<span class="pill pill-green">Declining</span>';
    const paidTotal = (r.payments||[]).reduce((a,p)=>a+p.amount,0);
    const remaining = Math.max(0, r.totalAll - paidTotal);
    const statusColor = remaining === 0 ? '#2e7d32' : remaining < r.totalAll*0.2 ? '#f5a623' : '#e53935';
    
    html+=`<tr>
      <td>${records.length-i}</td>
      <td><strong>${r.name}</strong></td>
      <td style="font-family:'IBM Plex Mono',monospace;font-size:11px">${r.idcard||'-'}</td>
      <td style="font-size:11px">${r.phone||'-'}</td>
      <td>${fmtDate(new Date(r.date))}</td>
      <td style="font-family:'IBM Plex Mono',monospace">${fmtDisp(r.amount)}</td>
      <td style="font-weight:600;color:#2e7d32;font-family:'IBM Plex Mono',monospace">${fmtDisp(paidTotal)}</td>
      <td style="font-weight:700;color:${statusColor};font-family:'IBM Plex Mono',monospace">${fmtDisp(remaining)}</td>
      <td>${r.duration} mo</td>
      <td>${r.rate}%</td>
      <td style="display:flex;gap:4px">
        <button class="btn btn-warning btn-sm" onclick="showRecord(${r.id})" style="margin-right:0">
          ${t('view')}
        </button>
        <button class="btn btn-success btn-sm" onclick="openPaymentModal(${r.id})" style="margin-right:0">
          ${t('payment')}
        </button>
        <button class="btn btn-danger btn-sm" onclick="deleteRecord(${r.id})">${t('delete')}</button>
      </td>
    </tr>`;
  });
  html+=`</tbody></table>`;
  wrap.innerHTML=html;
}

function deleteRecord(id){
  if(!confirm('Delete this record?')) return;
  const records = loadDB().filter(r=>r.id!==id);
  saveDB(records);
  renderDB(); refreshDashboard();
}

function closeModal(){ document.getElementById('showModal').classList.remove('open'); }
document.getElementById('showModal').addEventListener('click',function(e){ if(e.target===this) closeModal(); });

// ══════════════════════════════════════════
//  PAYMENT MODAL
// ══════════════════════════════════════════
let currentPaymentRecord = null;

function openPaymentModal(id){
  const r = loadDB().find(r=>r.id===id);
  if(!r) return;
  currentPaymentRecord = r;
  
  const paidTotal = (r.payments||[]).reduce((a,p)=>a+p.amount,0);
  const remaining = Math.max(0, r.totalAll - paidTotal);
  
  document.getElementById('paymentTitle').textContent = `Payment - ${r.name}`;
  document.getElementById('payRemaining').textContent = '$'+fmtDisp(remaining);
  document.getElementById('payAmount').value = '';
  document.getElementById('payDate').value = new Date().toISOString().split('T')[0];
  document.getElementById('payNotes').value = '';
  document.getElementById('payPreview').textContent = '0.00';
  
  document.getElementById('paymentModal').classList.add('open');
}

function closePaymentModal(){
  document.getElementById('paymentModal').classList.remove('open');
  currentPaymentRecord = null;
}

function updatePaymentPreview(){
  if(!currentPaymentRecord) return;
  const amount = parseFloat(document.getElementById('payAmount').value) || 0;
  const paidTotal = (currentPaymentRecord.payments||[]).reduce((a,p)=>a+p.amount,0);
  const remaining = Math.max(0, currentPaymentRecord.totalAll - paidTotal);
  const afterPayment = Math.max(0, remaining - amount);
  document.getElementById('payPreview').textContent = afterPayment.toFixed(2);
}

function submitPayment(){
  if(!currentPaymentRecord){
    alert('No record selected.');
    return;
  }
  
  const amount = parseFloat(document.getElementById('payAmount').value);
  const paymentDate = document.getElementById('payDate').value;
  const notes = document.getElementById('payNotes').value;
  
  if(!amount || amount <= 0){
    alert('Please enter a valid payment amount.');
    return;
  }
  
  if(!paymentDate){
    alert('Please select a payment date.');
    return;
  }
  
  const paidTotal = (currentPaymentRecord.payments||[]).reduce((a,p)=>a+p.amount,0);
  const remaining = Math.max(0, currentPaymentRecord.totalAll - paidTotal);
  
  if(amount > remaining){
    alert(`Payment amount exceeds remaining balance ($${fmtDisp(remaining)}). Please reduce the amount.`);
    return;
  }
  
  // Record the payment
  const records = loadDB();
  const recordIdx = records.findIndex(r=>r.id === currentPaymentRecord.id);
  if(recordIdx !== -1){
    if(!records[recordIdx].payments) records[recordIdx].payments = [];
    records[recordIdx].payments.push({
      date: paymentDate,
      amount: amount,
      notes: notes,
      recordedAt: new Date().toISOString()
    });
    saveDB(records);
    alert(`✅ Payment of $${fmtDisp(amount)} recorded successfully!`);
    closePaymentModal();
    renderDB();
    refreshDashboard();
  }
}

document.getElementById('paymentModal').addEventListener('click',function(e){ 
  if(e.target===this) closePaymentModal(); 
});

// ══════════════════════════════════════════
//  DASHBOARD
// ══════════════════════════════════════════
let dashboardFilter = 'today'; // 'today' or 'all'

function dashShowToday(){ dashboardFilter='today'; refreshDashboard(); }
function dashShowAll(){ dashboardFilter='all'; document.getElementById('dashDate').value=''; refreshDashboard(); }

function refreshDashboard(){
  const records = loadDB();
  const dashDate = document.getElementById('dashDate');
  
  let filteredRecords = records;
  let filterLabel = t('todaysTotal');
  
  if(dashboardFilter==='all'){
    filterLabel = t('totalBorrowed');
  } else if(dashDate.value){
    const selectedDate = dashDate.value;
    filteredRecords = records.filter(r=>r.date === selectedDate);
    filterLabel = `${t('totalBorrowed')} ${fmtDate(new Date(selectedDate))}`;
  } else {
    const today = new Date().toISOString().split('T')[0];
    filteredRecords = records.filter(r=>r.date === today);
    dashDate.value = today;
  }
  
  document.getElementById('statCountSub').textContent = filterLabel;
  document.getElementById('statCount').textContent = '$'+fmtDisp(filteredRecords.reduce((a,r)=>a+r.amount,0));
  document.getElementById('statInterest').textContent = '$'+fmtDisp(filteredRecords.reduce((a,r)=>a+r.totalI,0));
  document.getElementById('statBorrowers').textContent = filteredRecords.length;
  
  const modeLabel = dashboardFilter==='all' ? t('allRecords') : filterLabel;
  document.getElementById('dashTableTitle').textContent = modeLabel;

  const recent = document.getElementById('dashRecent');
  if(!filteredRecords.length){ 
    recent.innerHTML='<div class="empty">'+t('noRecords')+'</div>'; 
    return; 
  }
  
  let html=`<table class="db-table"><thead><tr>
    <th>${t('fullName')}</th><th>${t('date')}</th><th>${t('amount')}</th><th>${t('paid')}</th><th>${t('remaining')}</th><th>Total Return</th><th>Action</th>
  </tr></thead><tbody>`;
  filteredRecords.slice().reverse().forEach(r=>{
    const paidTotal = (r.payments||[]).reduce((a,p)=>a+p.amount,0);
    const remaining = Math.max(0, r.totalAll - paidTotal);
    const statusColor = remaining === 0 ? 'var(--green)' : remaining < 100 ? 'var(--accent)' : 'var(--primary)';
    html+=`<tr>
      <td><strong>${r.name}</strong></td>
      <td>${fmtDate(new Date(r.date))}</td>
      <td style="font-family:'IBM Plex Mono',monospace">${fmtDisp(r.amount)}</td>
      <td>${fmtDisp(paidTotal)}</td>
      <td style="font-weight:700;color:${statusColor};font-family:'IBM Plex Mono',monospace">${fmtDisp(remaining)}</td>
      <td style="font-family:'IBM Plex Mono',monospace;font-weight:700;color:var(--primary-dark)">${fmtDisp(r.totalAll)}</td>
      <td><button class="btn btn-success btn-sm" onclick="openPaymentModal(${r.id})">${t('payment')}</button></td>
    </tr>`;
  });
  html+=`</tbody></table>`;
  recent.innerHTML=html;
}

// ══════════════════════════════════════════
//  EXPORT FUNCTIONS
// ══════════════════════════════════════════
function exportToExcel(){
  const records = loadDB();
  if(!records.length){ alert('No records to export.'); return; }
  
  // Create workbook and sheet
  const wb = XLSX.utils.book_new();
  const data = [];
  
  // Add header
  data.push(['#','Name','ID Card','Phone','Email','Address','Date','Amount','Duration','Rate','Mode','Total Return','Principal','Interest','Paid','Remaining']);
  
  // Add records
  records.slice().reverse().forEach((r,i)=>{
    const paidTotal = (r.payments||[]).reduce((a,p)=>a+p.amount,0);
    const remaining = Math.max(0, r.totalAll - paidTotal);
    data.push([
      records.length-i,
      r.name,
      r.idcard || '',
      r.phone || '',
      r.email || '',
      r.address || '',
      fmtDate(new Date(r.date)),
      r.amount,
      r.duration,
      r.rate,
      r.mode==='flat'?'Flat':'Declining',
      r.totalAll,
      r.totalP,
      r.totalI,
      paidTotal,
      remaining
    ]);
  });
  
  const ws = XLSX.utils.aoa_to_sheet(data);
  ws['!cols'] = [
    {wch:4},{wch:18},{wch:14},{wch:15},{wch:20},{wch:25},{wch:12},{wch:12},{wch:10},{wch:8},{wch:12},{wch:13},{wch:12},{wch:12},{wch:12},{wch:12}
  ];
  
  XLSX.utils.book_append_sheet(wb, ws, 'Loans');
  const filename = 'Loan_Records_'+new Date().toISOString().split('T')[0]+'.xlsx';
  XLSX.writeFile(wb, filename);
}

function exportToPDF(){
  const records = loadDB();
  if(!records.length){ alert('No records to export.'); return; }
  
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  doc.setFontSize(16);
  doc.text('Loan Management System - All Records', 14, 15);
  
  doc.setFontSize(10);
  doc.text('Generated: '+new Date().toLocaleString(), 14, 22);
  
  let yPos = 30;
  
  records.slice().reverse().forEach((r,idx)=>{
    if(yPos>240){
      doc.addPage();
      yPos=15;
    }
    
    doc.setFontSize(11);
    doc.setFont(undefined,'bold');
    doc.text((records.length-idx)+'. '+r.name, 14, yPos);
    yPos+=6;
    
    doc.setFontSize(9);
    doc.setFont(undefined,'normal');
    const paidTotal = (r.payments||[]).reduce((a,p)=>a+p.amount,0);
    const remaining = Math.max(0, r.totalAll - paidTotal);
    const info = [
      r.idcard ? 'ID Card: '+r.idcard : '',
      r.phone ? 'Phone: '+r.phone : '',
      r.email ? 'Email: '+r.email : '',
      r.address ? 'Address: '+r.address : '',
      'Date: '+fmtDate(new Date(r.date)),
      'Amount: $'+fmtDisp(r.amount),
      'Duration: '+r.duration+' months',
      'Rate: '+r.rate+'% / month',
      'Mode: '+(r.mode==='flat'?'Flat Interest':'Declining Balance'),
      'Total Return: $'+fmtDisp(r.totalAll),
      'Paid: $'+fmtDisp(paidTotal),
      'Remaining: $'+fmtDisp(remaining)
    ].filter(item => item);
    
    info.forEach(line=>{
      doc.text(line, 14, yPos);
      yPos+=4;
    });
    
    yPos+=8;
  });
  
  const filename = 'Loan_Records_'+new Date().toISOString().split('T')[0]+'.pdf';
  doc.save(filename);
}

let currentModalRecord = null;

function showRecord(id){
  const r = loadDB().find(r=>r.id===id);
  if(!r) return;
  currentModalRecord = r;
  document.getElementById('modalTitle').textContent=`${r.name} — Loan Details`;
  const modeLabel = r.mode==='flat' ? 'Flat Interest' : 'Declining Balance';
  const d = new Date(r.date);
  
  let html=`<div style="display:grid;grid-template-columns:100px 1fr;gap:16px;margin-bottom:18px">`;
  
  // Photo
  if(r.photo){
    html+=`<div style="display:flex;flex-direction:column;align-items:center">
      <img src="${r.photo}" style="width:100px;height:100px;border-radius:10px;object-fit:cover;border:2px solid var(--primary)">
    </div>`;
  }
  
  // Customer info
  html+=`<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start;padding:12px 14px;background:var(--primary-light);border-radius:8px;font-size:12px">
    <div><strong>Name:</strong> <span style="color:var(--red);font-weight:700">${r.name}</span></div>`;
  if(r.idcard) html+=`<div><strong>ID Card:</strong> <span style="font-family:'IBM Plex Mono',monospace;font-size:11px">${r.idcard}</span></div>`;
  if(r.phone) html+=`<div><strong>Phone:</strong> <span>${r.phone}</span></div>`;
  if(r.email) html+=`<div><strong>Email:</strong> <span>${r.email}</span></div>`;
  html+=`</div></div>`;
  
  if(r.address){
    html+=`<div style="padding:12px 14px;background:#f9f9f9;border-left:4px solid var(--primary);border-radius:4px;margin-bottom:16px;font-size:12px">
      <strong style="display:block;margin-bottom:3px">Address:</strong>
      <span style="color:var(--text-muted)">${r.address}</span>
    </div>`;
  }
  
  html+=`<div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px;padding:12px 14px;background:#f0f4f8;border-radius:6px;font-size:12px;border:1px solid var(--border)">
    <div><strong>Loan Date:</strong> ${fmtDate(d)}</div>
    <div><strong>Amount:</strong> <span style="font-weight:700">${fmtDisp(r.amount)}</span></div>
    <div><strong>Duration:</strong> ${r.duration} months</div>
    <div><strong>Interest:</strong> ${r.rate}% / mo</div>
    <div><strong>Mode:</strong> ${modeLabel}</div>`;
  
  const paidTotal = (r.payments||[]).reduce((a,p)=>a+p.amount,0);
  const remaining = Math.max(0, r.totalAll - paidTotal);
  html+=`<div><strong>Paid:</strong> <span style="color:#2e7d32;font-weight:700">$${fmtDisp(paidTotal)}</span></div>`;
  html+=`<div><strong>Remaining:</strong> <span style="color:${remaining===0?'#2e7d32':'#e53935'};font-weight:700">$${fmtDisp(remaining)}</span></div>`;
  html+=`</div>`;
  
  html += buildTable(r);
  
  // Show payment history
  if(r.payments && r.payments.length > 0){
    html+= `<div style="margin-top:24px;padding-top:20px;border-top:2px solid var(--border)">
    <h3 style="font-size:13px;font-weight:700;margin-bottom:12px;text-transform:uppercase;letter-spacing:0.05em">Payment History</h3>
    <table style="width:100%;font-size:12px">
    <thead style="background:var(--primary-light)">
    <tr>
      <th style="padding:8px;text-align:left;font-weight:600">Date</th>
      <th style="padding:8px;text-align:right;font-weight:600">Amount</th>
      <th style="padding:8px;text-align:left;font-weight:600">Notes</th>
    </tr>
    </thead>
    <tbody>`;
    r.payments.forEach(p=>{
      html+=`<tr style="border-bottom:1px solid var(--border)">
        <td style="padding:8px">${fmtDate(new Date(p.date))}</td>
        <td style="padding:8px;text-align:right;font-weight:600;color:#2e7d32">$${fmtDisp(p.amount)}</td>
        <td style="padding:8px;color:var(--text-muted)">${p.notes || '-'}</td>
      </tr>`;
    });
    html+=`</tbody></table></div>`;
  }
  
  document.getElementById('modalBody').innerHTML=html;
  document.getElementById('showModal').classList.add('open');
}

function exportRecordToPDF(){
  if(!currentModalRecord){ alert('No record selected.'); return; }
  const r = currentModalRecord;
  
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  doc.setFontSize(16);
  doc.text('Loan Repayment Schedule', 14, 15);
  
  doc.setFontSize(10);
  doc.text('Generated: '+new Date().toLocaleString(), 14, 22);
  
  let yPos = 30;
  
  const modeLabel = r.mode==='flat' ? 'Flat Interest' : 'Declining Balance';
  const d = new Date(r.date);
  
  // Customer Details
  doc.setFontSize(9);
  doc.setFont(undefined,'bold');
  doc.text('CUSTOMER INFORMATION', 14, yPos);
  yPos+=6;
  doc.setFont(undefined,'normal');
  
  const custInfo = [
    'Name: '+r.name,
    r.idcard ? 'ID Card: '+r.idcard : '',
    r.phone ? 'Phone: '+r.phone : '',
    r.email ? 'Email: '+r.email : '',
    r.address ? 'Address: '+r.address : ''
  ].filter(item => item);
  
  custInfo.forEach(line=>{
    doc.text(line, 14, yPos);
    yPos+=4;
  });
  
  yPos+=8;
  
  // Loan Details
  doc.setFont(undefined,'bold');
  doc.text('LOAN DETAILS', 14, yPos);
  yPos+=6;
  doc.setFont(undefined,'normal');
  
  const loanInfo = [
    'Loan Date: '+fmtDate(d),
    'Amount: $'+fmtDisp(r.amount),
    'Duration: '+r.duration+' months',
    'Interest Rate: '+r.rate+'% / month',
    'Mode: '+modeLabel
  ];
  loanInfo.forEach(line=>{
    doc.text(line, 14, yPos);
    yPos+=4;
  });
  
  yPos+=8;
  
  // Table header
  doc.setFont(undefined,'bold');
  doc.setFillColor(41, 91, 138);
  doc.setTextColor(255, 255, 255);
  doc.text('No', 14, yPos);
  doc.text('Date', 24, yPos);
  doc.text('Principal', 50, yPos);
  doc.text('Interest', 100, yPos);
  doc.text('Total', 150, yPos);
  yPos+=6;
  
  // Table data
  doc.setFont(undefined,'normal');
  doc.setTextColor(0, 0, 0);
  r.rows.forEach((row,idx)=>{
    if(yPos>250){
      doc.addPage();
      yPos=15;
      doc.setFont(undefined,'bold');
      doc.setFillColor(41, 91, 138);
      doc.setTextColor(255, 255, 255);
      doc.text('No', 14, yPos);
      doc.text('Date', 24, yPos);
      doc.text('Principal', 50, yPos);
      doc.text('Interest', 100, yPos);
      doc.text('Total', 150, yPos);
      yPos+=6;
      doc.setFont(undefined,'normal');
      doc.setTextColor(0, 0, 0);
    }
    doc.text(String(row.no), 14, yPos);
    doc.text(row.date, 24, yPos);
    doc.text('$'+fmtDisp(row.principle), 50, yPos);
    doc.text('$'+fmtDisp(row.interest), 100, yPos);
    doc.text('$'+fmtDisp(row.total), 150, yPos);
    yPos+=5;
  });
  
  yPos+=6;
  doc.setFont(undefined,'bold');
  doc.text('Total:', 14, yPos);
  doc.text('$'+fmtDisp(r.totalP), 50, yPos);
  doc.text('$'+fmtDisp(r.totalI), 100, yPos);
  doc.text('$'+fmtDisp(r.totalAll), 150, yPos);
  
  const filename = r.name+'_Repayment_Schedule_'+new Date().toISOString().split('T')[0]+'.pdf';
  doc.save(filename);
}
