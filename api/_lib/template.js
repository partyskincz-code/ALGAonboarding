// Onboarding checklist template for Centre Algatech.
// Consolidated checklist: related steps are merged into fewer, broader tasks;
// the detail lives in the sub-line (scs/sen) so nothing is lost.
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
  // A · Před nástupem
  { id: 'p_permit', phase: 'pre', offset: -45, owner: 'Jana', cond: 'noneu',
    cs: 'Pobytové oprávnění vyřízeno', en: 'Residence permit arranged',
    scs: 'vízum nebo karta, účel vědecký výzkum, hostitelská dohoda', sen: 'visa or card, purpose scientific research, hosting agreement' },
  { id: 'p_reloc', phase: 'pre', offset: -21, owner: 'Jana', cond: 'foreign',
    cs: 'Ubytování a relokace', en: 'Accommodation and relocation',
    scs: 'ubytování v centru nebo pronájem, příjezd, klíče', sen: 'on-site accommodation or rental, arrival, keys' },
  { id: 'p_contract', phase: 'pre', offset: -12, owner: 'Markéta',
    cs: 'Nástup domluven, smlouva a nástupní dokumenty připravené', en: 'Start agreed, contract and onboarding documents ready',
    scs: 'uvítací e-mail s příručkou a osobním onboardingem, předvyplněná smlouva, prohlášení poplatníka, GDPR', sen: 'welcome e-mail with handbook and personal onboarding, pre-filled contract, taxpayer declaration, GDPR' },
  { id: 'p_data', phase: 'pre', offset: -10, owner: 'Nováček', nh: true,
    cs: 'Poslat HR podklady ke smlouvě a přečíst si příručku', en: 'Send HR your contract details and read the handbook',
    scs: 'doklad totožnosti, adresa, číslo účtu, zdravotní pojišťovna, vzdělání', sen: 'ID document, address, bank account, health insurer, education', link: '/' },
  { id: 'p_medical', phase: 'pre', offset: -3, owner: 'Markéta', legal: '§59 zák. č. 373/2011 Sb.',
    cs: 'Vstupní lékařská prohlídka proběhla, posudek doručen', en: 'Entry medical examination completed, certificate delivered',
    scs: 'před podpisem smlouvy', sen: 'required before the contract is signed' },
  { id: 'p_workplace', phase: 'pre', offset: -2, owner: 'Vedoucí + IT',
    cs: 'Pracovní místo, počítač a buddy připravené', en: 'Workplace, computer and buddy ready',
    scs: 'stůl, židle, jmenovka na dveře; funkční PC, účty, e-mail, sdílené disky; určený buddy', sen: 'desk, chair, name tag; working PC, accounts, e-mail, shared drives; buddy assigned' },

  // B · První den
  { id: 'd_contract', phase: 'd1', offset: 0, owner: 'Markéta', legal: '§38k zák. č. 586/1992 Sb.',
    cs: 'Podpis smlouvy a nástupních formulářů', en: 'Sign the contract and onboarding forms',
    scs: 'pracovní smlouva / DPP / DPČ, prohlášení poplatníka, zdravotní pojišťovna, číslo účtu', sen: 'employment contract / DPP / DPČ, taxpayer declaration, health insurer, bank account' },
  { id: 'd_training', phase: 'd1', offset: 0, owner: 'Bezpečnostní technik', legal: '§103 zákoníku práce',
    cs: 'Vstupní školení BOZP, PO a GDPR', en: 'Induction training: health & safety, fire safety and GDPR',
    scs: 'bez školení nelze začít pracovat', sen: 'work cannot begin without this training' },
  { id: 'd_access', phase: 'd1', offset: 0, owner: 'Vrátnice + IT',
    cs: 'Předání karty, klíčů, přístupů a uvítacího balíčku', en: 'Chip card, keys, accounts and welcome pack handed over',
    scs: 'čipová karta, klíče, e-mail, Wi-Fi, docházka, sdílené disky, taška Centra', sen: 'chip card, keys, e-mail, Wi-Fi, attendance, shared drives, Centre tote' },
  { id: 'd_tour', phase: 'd1', offset: 0, owner: 'Vedoucí + buddy',
    cs: 'Prohlídka areálu a seznámení s docházkou', en: 'Site tour and attendance system',
    scs: 'vstupy, sociální zázemí, kuchyňka, knihovna; pracovní doba, sick days', sen: 'entrances, restrooms, kitchen, library; working hours, sick days' },

  // C · První týden
  { id: 'w_addr', phase: 'w1', offset: 3, owner: 'Nováček + Jana', nh: true, cond: 'noneu',
    cs: 'Ohlásit místo pobytu (cizinecká policie / OAMP)', en: 'Register your address (Foreign Police / OAMP)',
    scs: 'v zákonné lhůtě po příjezdu, HR pomůže', sen: 'within the legal deadline after arrival, HR will help' },
  { id: 'w_people', phase: 'w1', offset: 5, owner: 'Vedoucí + buddy',
    cs: 'Seznámení s lidmi a klíčovými kontakty', en: 'Meet the team and key contacts',
    scs: 'vedoucí laboratoří, manažer centra, administrativa, mzdová účtárna, recepce, IT, údržba', sen: 'lab heads, Centre manager, administration, payroll, reception, IT, maintenance' },
  { id: 'w_lab', phase: 'w1', offset: 5, owner: 'Vedoucí + buddy',
    cs: 'Laboratorní zaškolení a technické zázemí', en: 'Laboratory training and technical facilities',
    scs: 'přístroje, chemikálie, laboratorní deník; dílny strojní, sklářská, elektro', sen: 'instruments, chemicals, lab notebook; mechanical, glass and electrical workshops' },
  { id: 'w_docs', phase: 'w1', offset: 5, owner: 'Markéta',
    cs: 'Interní dokumenty a provozní informace', en: 'Internal documents and practical information',
    scs: 'SOP, etický kodex, pravidla publikování, IP politika; rezervace aut a kol', sen: 'SOPs, code of ethics, publication rules, IP policy; car and bicycle reservations' },

  // D · První měsíc
  { id: 'm_goals', phase: 'm1', offset: 30, owner: 'Vedoucí + HR',
    cs: 'Cíle na zkušební dobu a check-in po 30 dnech', en: 'Probation goals and 30-day check-in',
    scs: 'domluvit cíle, jak se nový kolega zabydluje', sen: 'agree goals, how the newcomer is settling in' },

  // E · Do konce 3. měsíce
  { id: 'q_probation', phase: 'm3', offset: 70, owner: 'Vedoucí + HR',
    cs: 'Rozhovor a zhodnocení zkušební doby (před jejím koncem)', en: 'Conversation and probation review (before it ends)' },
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
