/* ค่าขององค์กรตัวอย่าง: Pillar ระดับ ช่วงอายุงาน และหน่วยงาน เปลี่ยนลูกค้าให้แก้ไฟล์นี้กับ data */
window.BP_CFG = (() => {
  const PILLARS = [
    { n: 1, s: 'SMART', th: 'SMART Program', en: 'Core Competency', c: '#F062BE', on: '#33001F', b: ['Standard and Quality', 'Marketing and Service', 'Accountability and Ethics', 'Readiness to Learn', 'Teamwork'] },
    { n: 2, s: 'Step-Up', th: 'Step-Up Program', en: 'Managerial Competency', c: '#17A9E6', on: '#00202E', b: ['Strategic Thinking', 'Expert Coach', 'Problem Solving and Decision Making', 'Understanding Business', 'Planning, Assignment and Follow Up'] },
    { n: 3, s: 'หน่วยงาน', th: 'Functional Program', en: 'Functional Competency', c: '#1F9D78', on: '#fff', nt: 'แต่ละหน่วยงานสร้างเองใน Blueprint', b: ['หลักสูตรตามหน้าที่ของแต่ละหน่วยงาน', 'สร้างผ่าน Blueprint รายหน่วยงาน'] },
    { n: 4, s: 'Other', th: 'Other Program', en: 'New Topics and Policy', c: '#FF7A1F', on: '#2b1200', b: ['กฎหมายและมาตรฐาน', 'การพัฒนาตัวเองและการบริหารคน', 'ดิจิทัล เทคโนโลยี และความคิดสร้างสรรค์', 'ลูกค้าและการตลาด', 'ESG และอื่น ๆ'] },
    { n: 5, s: 'Talent', th: 'Talent & Successor', en: 'Talent & Successor Program', c: '#6426C4', on: '#fff', nt: 'ข้อมูลอยู่ในระบบ Successor', b: ['Talent Group', 'Successor Group'] }
  ];
  const MAIN = { O: { th: 'ปฏิบัติการ (O)', ic: 'staff', g: ['O'] }, S: { th: 'หัวหน้างาน (S)', ic: 'all', g: ['S1', 'S3'] }, M: { th: 'ผู้บริหาร (M)', ic: 'crown', g: ['M1', 'M3'] } };
  const ST = [['0–1 ปี', 'New boarding', 'พื้นฐาน'], ['1–3 ปี', 'Pre boarding', 'เจาะลึก'], ['4–7 ปี', 'Onboarding', 'ยกระดับ'], ['8–10 ปี', 'Post boarding', 'ทบทวน'], ['10 ปีขึ้นไป', 'Re boarding', 'อัปเดต']];
  const NM = { O: 'ระดับ O1–O4', S1: 'ระดับ S1–S2', S3: 'ระดับ S3–S4', M1: 'ระดับ M1–M2', M3: 'ระดับ M3–M4' };
  const GROUPS = Object.fromEntries(Object.entries(NM).map(([k, th]) => [k, { th, cat: [k], st: ST.map(([t, be, key], i) => ({ k: `${k}:${i}`, th: t, lv: '', be, key })), lim: [1, 4, 8, 10] }]));
  const MOD = { 'P1-M1': 'Standard and Quality', 'P1-M2': 'Marketing and Service', 'P1-M3': 'Accountability and Ethics', 'P1-M4': 'Readiness to Learn', 'P1-M5': 'Teamwork', 'P2-M1': 'Business, Strategy and Corporate Direction', 'P2-M2': 'Leadership and People Management', 'P2-M3': 'Digital and Technology', 'P2-M4': 'Service and Marketing', 'P2-M5': 'ESG และอื่น ๆ', 'P4-M1': 'กฎหมายและมาตรฐาน', 'P4-M2': 'การพัฒนาตัวเองและการบริหารคน', 'P4-M3': 'ดิจิทัล เทคโนโลยี และความคิดสร้างสรรค์', 'P4-M4': 'ลูกค้าและการตลาด', 'P4-M5': 'ESG และอื่น ๆ' };
  const UNITS = ['ฝ่ายบริหาร', 'ฝ่ายยุทธศาสตร์', 'ฝ่ายปฏิบัติการ', 'ฝ่ายพัฒนาธุรกิจ', 'ฝ่ายมาตรฐานและคุณภาพ', 'ฝ่ายเทคโนโลยีสารสนเทศ'];
  return { PILLARS, MAIN, GROUPS, MOD, UNITS, CATS: Object.entries(NM).map(([k, t]) => [k, t, k]), NEXT: { O: 'S1', S1: 'S3', S3: 'M1', M1: 'M3' }, OWNP: 3,
    BASE: 'ออกแบบบนฐานของ Career, Criteria, Competency และ Talent & Successor',
    BOSS: { g: 'M1' }, MIX: [['O', .4], ['O', 1.6], ['O', 5], ['S1', 2.5], ['S1', 9], ['S3', 2], ['O', 12]], EXTRA: [['M3', 2], ['S3', 5], ['O', 2.5], ['S1', 11], ['O', .5], ['M1', 8]],
    SES: ['P1-M1-O-01', 'P2-M2-BDP-01', 'P4-M3-ORG-02', 'P2-M1-CDP-01', 'P2-M1-DDP-01'],
    SEED: { g: 'O', ids: ['P1-M1-O-01', 'P1-M5-O-05', 'P2-M3-ADP-01', 'P4-M3-ORG-02'], own: [{ id: 'U-OP-1', name: 'การใช้เครื่องมือทดสอบอย่างปลอดภัย', p: 3, dur: '1 วัน', obj: ['ใช้เครื่องมือได้ถูกต้องตามขั้นตอนของหน่วยงาน'], topics: ['ขั้นตอนก่อนเริ่มงาน', 'ฝึกกับเครื่องมือจริง'], by: 'หัวหน้าหน่วยงาน', cost: 500, cells: { 'O:0': 'gate', 'O:1': 'gate' } }, { id: 'U-OP-2', name: 'การบันทึกและตรวจทานผลทดสอบ', p: 3, dur: '1/2 วัน', obj: ['บันทึกผลได้ครบถ้วนและตรวจทานซ้ำได้'], topics: ['แบบบันทึกของหน่วยงาน', 'ข้อผิดพลาดที่พบบ่อย'], by: 'หัวหน้าหน่วยงาน', cost: 300, cells: { 'O:1': 'once', 'O:2': 'brush' } }] } };
})();
