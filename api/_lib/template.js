// Onboarding checklist template for Centre Algatech.
// Based on the official checklist (algatech-checklist-cs/en, May 2026)
// plus best-practice additions: pre-boarding, buddy, 30/60/90 day check-ins, feedback.
//
// Fields:
//   id      stable identifier (do not rename once in use)
//   phase   pre | d1 | w1 | m1 | m3
//   offset  days relative to the start date (negative = before start)
//   owner   who is responsible; "HR" resolves to Markéta (Czech staff) or Jana (international staff)
//   nh      true = the newcomer can tick it off themselves
//   cond    null | "foreign" (everyone not from CZ) | "noneu" (third-country nationals only)
//   legal   legal reference, shown as a "required by law" badge

export const PHASES = [
  { id: 'pre', cs: 'Před nástupem', en: 'Before you start' },
  { id: 'd1', cs: 'První den', en: 'First day' },
  { id: 'w1', cs: 'První týden', en: 'First week' },
  { id: 'm1', cs: 'První měsíc', en: 'First month' },
  { id: 'm3', cs: 'Do konce 3. měsíce', en: 'By the end of month 3' },
];

export const TEMPLATE = [
  // A · Before start
  { id: 'p_visa', phase: 'pre', offset: -45, owner: 'Jana', cond: 'noneu',
    cs: 'Pobytové oprávnění: žádost o vízum nebo kartu podána a schválena', en: 'Residence permit: visa or card application filed and approved',
    scs: 'účel vědecký výzkum, hostitelská dohoda', sen: 'purpose scientific research, hosting agreement' },
  { id: 'p_foreign', phase: 'pre', offset: -21, owner: 'Jana', cond: 'foreign',
    cs: 'Ubytování a relokace', en: 'Accommodation and relocation',
    scs: 'ubytování v centru nebo pronájem, příjezd, klíče', sen: 'on-site accommodation or rental, arrival, keys' },
  { id: 'p_welcome', phase: 'pre', offset: -14, owner: 'HR',
    cs: 'Uvítací e-mail s odkazem na HR příručku a osobní onboarding', en: 'Welcome e-mail with the HR handbook and personal onboarding link' },
  { id: 'p_contract', phase: 'pre', offset: -10, owner: 'Markéta',
    cs: 'Domluvený termín nástupu a příprava pracovní smlouvy', en: 'Start date agreed and employment contract drafted',
    scs: 'předvyplněná smlouva, prohlášení poplatníka, souhlas GDPR', sen: 'pre-filled contract, taxpayer declaration, GDPR consent' },
  { id: 'p_data', phase: 'pre', offset: -10, owner: 'Nováček', nh: true,
    cs: 'Poslat HR podklady ke smlouvě', en: 'Send HR the details for your contract',
    scs: 'doklad totožnosti, adresa, číslo účtu, zdravotní pojišťovna, vzdělání', sen: 'ID document, address, bank account, health insurer, education' },
  { id: 'p_buddy', phase: 'pre', offset: -7, owner: 'Vedoucí',
    cs: 'Určit kolegu průvodce (buddy)', en: 'Assign a buddy' },
  { id: 'p_medical', phase: 'pre', offset: -3, owner: 'Markéta', legal: '§59 zák. č. 373/2011 Sb.',
    cs: 'Vstupní lékařská prohlídka proběhla, posudek doručen', en: 'Entry medical examination completed, certificate delivered',
    scs: 'před podpisem smlouvy', sen: 'required before the contract is signed' },
  { id: 'p_read', phase: 'pre', offset: -3, owner: 'Nováček', nh: true,
    cs: 'Přečíst si HR příručku', en: 'Read the HR handbook', link: '/' },
  { id: 'p_desk', phase: 'pre', offset: -2, owner: 'Vedoucí + administrativa',
    cs: 'Připravené pracovní místo, kancelář, židle', en: 'Workplace prepared: desk, office, chair',
    scs: 'úklid, klíče, jmenovka na dveře', sen: 'cleaning, keys, name tag on the door' },
  { id: 'p_pc', phase: 'pre', offset: -2, owner: 'IT + vedoucí',
    cs: 'Připravený počítač', en: 'Computer ready',
    scs: 'funkční OS, přístupy, e-mail, sdílené disky', sen: 'working OS, accounts, e-mail, shared drives' },
  { id: 'p_pack', phase: 'pre', offset: -2, owner: 'Jana',
    cs: 'Připravený uvítací balíček', en: 'Welcome pack prepared',
    scs: 'taška Centra s PR věcmi', sen: 'Centre tote with PR materials' },

  // B · First day
  { id: 'd_contract', phase: 'd1', offset: 0, owner: 'Markéta',
    cs: 'Podpis pracovní smlouvy / DPP / DPČ', en: 'Sign employment contract / DPP / DPČ' },
  { id: 'd_tax', phase: 'd1', offset: 0, owner: 'Markéta', legal: '§38k zák. č. 586/1992 Sb.',
    cs: 'Podpis prohlášení poplatníka daně z příjmů', en: 'Sign the income-tax payer declaration' },
  { id: 'd_ins', phase: 'd1', offset: 0, owner: 'Markéta',
    cs: 'Sdělení zdravotní pojišťovny a čísla účtu', en: 'Health insurer and bank account details provided' },
  { id: 'd_bozp', phase: 'd1', offset: 0, owner: 'Bezpečnostní technik', legal: '§103 zákoníku práce',
    cs: 'Vstupní školení BOZP a PO', en: 'Health & safety and fire-safety induction',
    scs: 'bez školení nelze začít pracovat', sen: 'work cannot begin without this training' },
  { id: 'd_gdpr', phase: 'd1', offset: 0, owner: 'Markéta',
    cs: 'Proškolení GDPR a mlčenlivost', en: 'GDPR and confidentiality training' },
  { id: 'd_keys', phase: 'd1', offset: 0, owner: 'Vrátnice + vedoucí',
    cs: 'Předání čipové karty a klíčů', en: 'Chip card and keys handed over' },
  { id: 'd_access', phase: 'd1', offset: 0, owner: 'IT',
    cs: 'Předání přístupových údajů a hesel', en: 'Login credentials handed over',
    scs: 'e-mail, Wi-Fi, docházka, sdílené disky, osobně', sen: 'e-mail, Wi-Fi, attendance system, shared drives, in person' },
  { id: 'd_pack', phase: 'd1', offset: 0, owner: 'Jana',
    cs: 'Předání uvítacího balíčku', en: 'Welcome pack handed over' },
  { id: 'd_tour', phase: 'd1', offset: 0, owner: 'Vedoucí + buddy',
    cs: 'Prohlídka areálu', en: 'Site tour',
    scs: 'vstupy, sociální zázemí, kuchyňka, knihovna', sen: 'entrances, restrooms, kitchen, library' },
  { id: 'd_att', phase: 'd1', offset: 0, owner: 'Markéta',
    cs: 'Seznámení s docházkovým systémem', en: 'Introduction to the attendance system',
    scs: 'pracovní doba, sick days', sen: 'working hours, sick days' },

  // C · First week
  { id: 'w_addr', phase: 'w1', offset: 3, owner: 'Nováček + Jana', nh: true, cond: 'noneu',
    cs: 'Ohlásit místo pobytu (cizinecká policie / OAMP)', en: 'Register your address (Foreign Police / OAMP)',
    scs: 'v zákonné lhůtě po příjezdu, HR pomůže', sen: 'within the legal deadline after arrival, HR will help' },
  { id: 'w_heads', phase: 'w1', offset: 5, owner: 'Vedoucí + buddy',
    cs: 'Seznámení s vedoucími laboratoří a manažerem centra', en: 'Meet the laboratory heads and the Centre manager' },
  { id: 'w_admin', phase: 'w1', offset: 5, owner: 'Markéta',
    cs: 'Seznámení s administrativou, mzdovou účtárnou a recepcí', en: 'Meet administration, payroll and reception' },
  { id: 'w_workshops', phase: 'w1', offset: 5, owner: 'Vedoucí + buddy',
    cs: 'Seznámení s dílnami a technickým zázemím', en: 'Workshops and technical facilities',
    scs: 'strojní, sklářská, elektro', sen: 'mechanical, glass, electrical' },
  { id: 'w_docs', phase: 'w1', offset: 5, owner: 'Markéta',
    cs: 'Předání seznamu interních dokumentů a směrnic', en: 'List of internal documents and directives',
    scs: 'SOP, etický kodex, pravidla publikování, IP politika', sen: 'SOPs, code of ethics, publication rules, IP policy' },
  { id: 'w_cars', phase: 'w1', offset: 5, owner: 'Markéta',
    cs: 'Informace o rezervaci aut a kol', en: 'Car and bicycle reservation system' },
  { id: 'w_lab', phase: 'w1', offset: 5, owner: 'Vedoucí + buddy',
    cs: 'Vstupní laboratorní zaškolení', en: 'Initial laboratory training',
    scs: 'přístroje, chemikálie, laboratorní deník', sen: 'instruments, chemicals, lab notebook' },
  { id: 'w_contacts', phase: 'w1', offset: 5, owner: 'HR',
    cs: 'Předání klíčových kontaktů', en: 'Key contacts handed over',
    scs: 'vedoucí, HR, IT, vrátnice, údržba', sen: 'supervisor, HR, IT, reception, maintenance' },

  // First month
  { id: 'm_goals', phase: 'm1', offset: 21, owner: 'Vedoucí',
    cs: 'Domluvit cíle na zkušební dobu a první měsíce', en: 'Agree goals for the probation period and first months' },
  { id: 'm_check30', phase: 'm1', offset: 30, owner: 'HR',
    cs: 'Check-in po 30 dnech: jak se zabydlujete', en: '30-day check-in: how are you settling in' },

  // By month 3
  { id: 'q_check60', phase: 'm3', offset: 60, owner: 'Vedoucí',
    cs: 'Rozhovor s vedoucím po 60 dnech', en: '60-day conversation with your supervisor' },
  { id: 'q_probation', phase: 'm3', offset: 80, owner: 'Vedoucí + HR',
    cs: 'Zhodnocení zkušební doby (před jejím koncem)', en: 'Probation review (before it ends)' },
  { id: 'q_feedback', phase: 'm3', offset: 90, owner: 'Nováček', nh: true,
    cs: 'Krátká zpětná vazba k nástupu', en: 'Short feedback on your onboarding' },
  { id: 'q_close', phase: 'm3', offset: 95, owner: 'HR',
    cs: 'Uzavřít onboarding, checklist do osobního spisu', en: 'Close onboarding, checklist filed' },
];

export function buildTasks(origin) {
  return TEMPLATE
    .filter(t => !t.cond || (t.cond === 'foreign' && origin !== 'cz') || (t.cond === 'noneu' && origin === 'noneu'))
    .map(t => ({
      id: t.id, phase: t.phase, offset: t.offset, owner: t.owner, nh: !!t.nh,
      cs: t.cs, en: t.en, scs: t.scs || '', sen: t.sen || '', legal: t.legal || '', link: t.link || '',
      status: 'open', doneAt: null, doneBy: null, note: '', due: null, custom: false,
    }));
}
