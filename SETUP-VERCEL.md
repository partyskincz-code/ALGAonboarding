# Onboarding nástroj: nasazení na Vercel

Veřejná HR příručka (`index.html`) zůstává otevřená. Zaheslovaná část je na `/onboarding`.

## Co je v repozitáři
| Cesta | K čemu |
|---|---|
| `onboarding/index.html` | Aplikace: přihlášení, přehled nástupů (HR), stránka nováčka |
| `api/*.js` | Serverové funkce Vercelu (přihlášení, nástupy, úkoly, export CSV) |
| `api/_lib/template.js` | **Šablona checklistu**: úkoly, fáze, termíny, kdo odpovídá. Úpravy šablony dělat tady. |
| `vercel.json`, `package.json` | Nastavení pro Vercel |

## Proměnné prostředí (Vercel → Project → Settings → Environment Variables)
| Název | Hodnota |
|---|---|
| `ADMIN_PASSWORD` | Heslo pro HR (min. 10 znaků). Změna hesla odhlásí všechna HR přihlášení. |
| `SESSION_SECRET` | Náhodný řetězec, min. 32 znaků (podpis přihlášení). |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Doplní se samy po připojení Upstash Redis (Storage → Marketplace → Upstash → Redis). |

## Postup
1. Vercel → Add New → Project → importovat GitHub repozitář `ALGAonboarding`. Framework: **Other**, bez build příkazu.
2. Storage → Upstash Redis → vytvořit databázi (region Frankfurt, eu-central-1) → Connect to project.
3. Nastavit `ADMIN_PASSWORD` a `SESSION_SECRET` → Redeploy.
4. Vyzkoušet na adrese `*.vercel.app/onboarding`.
5. Settings → Domains → přidat `welcometoalgatech.cz` (+ `www`). U registrátora domény nahradit 4 A záznamy GitHubu (185.199.108.153 až .111.153) záznamem, který ukáže Vercel.
6. Po přepnutí DNS vypnout GitHub Pages (GitHub → Settings → Pages) a smazat `.github/workflows/static.yml`.

## Ochrana osobních údajů
Data o nováčcích jsou jen v databázi Upstash (EU region), nikdy v Gitu. Ukládat jen údaje nutné pro nástup; žádná rodná čísla, čísla dokladů ani kopie dokumentů. Po skončení onboardingu záznam archivovat, po uplynutí potřebné doby smazat.
