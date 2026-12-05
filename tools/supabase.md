# Připomínky testerů – nastavení databáze (Supabase, zdarma)

Web je statický (GitHub Pages), takže připomínky ukládá databáze Supabase. Nastavení zabere asi 10 minut a dělá se jednou.

1. **Účet a projekt.** Na <https://supabase.com> se zaregistruj a založ nový projekt (region např. Frankfurt, tarif Free).
2. **Tabulky.** V projektu otevři **SQL Editor → New query**, vlož celý obsah `tools/supabase.sql` a klikni **Run**.
3. **Anonymní přihlášení testerů.** **Authentication → Sign In / Providers** (dřív *Settings*) → zapni **Allow anonymous sign-ins** → Save.
   Tester nic nevyplňuje; každý prohlížeč dostane vlastní anonymní účet a vidí jen svoje připomínky.
4. **Účet správce.** **Authentication → Users → Add user → Create new user**: tvůj e-mail a heslo, zaškrtni *Auto Confirm User*.
   Pak v SQL Editoru spusť (s tvým e-mailem):
   ```sql
   insert into public.spravci (user_id) select id from auth.users where email = 'TVUJ@EMAIL.CZ';
   ```
5. **Klíče do webu.** **Project Settings → API** (nebo *Data API*): zkopíruj **Project URL** a veřejný klíč
   **anon / publishable** (ne `service_role` ani *secret*!). Vlož je do `js/tester.js`:
   ```js
   const SB_URL = 'https://xxxx.supabase.co';
   const SB_KEY = 'eyJ…' ; // nebo sb_publishable_…
   ```
   Veřejný klíč smí být ve zdrojáku webu; data chrání pravidla RLS z kroku 2.
6. Zvyš `?v=` v `index.html`, nahraj na GitHub a otevři `…/#/sprava`, přihlas se e-mailem a heslem ze kroku 4.

## Jak to funguje

- **Přezdívka**: při první návštěvě se web zeptá na přezdívku (dá se přeskočit, změnit vpravo nahoře). Ukládá se jen v prohlížeči
  a posílá se s každou připomínkou.
- **✎ Připomínka** v hlavičce: druh (chyba, chyba v řešení, nejasný výklad, nápad, jiné) a text. Automaticky se přiloží stránka a oddíl,
  u cvičení i jeho id.
- **👍 / 👎 u každého cvičení**: uloží hodnocení; při 👎 se rovnou nabídne formulář na připomínku.
- **Moje připomínky** (`#/pripominky`): tester vidí svoje odeslané připomínky, stav a tvoji odpověď. U tlačítka Připomínka se objeví
  tečka, když přijde nová odpověď.
- **Správa** (`#/sprava`): filtry (nevyřízené / stav / druh / tester / hledání), odpověď a stav u každé připomínky, mazání,
  přehled testerů, souhrn hodnocení cvičení (nejhůř hodnocená nahoře) a export do CSV pro Excel.
- Dokud `SB_URL` a `SB_KEY` nejsou vyplněné, připomínky čekají v prohlížeči testera a odešlou se samy při další návštěvě po nastavení.

## Omezení

- Anonymní účet patří prohlížeči: když tester přejde na jiný počítač nebo smaže data prohlížeče, staré odpovědi tam neuvidí
  (ty je ve správě vidíš dál, přezdívka zůstává u každé připomínky).
- Přezdívku si může kdokoli vymyslet; slouží k rozlišení testerů, ne jako ověření totožnosti.
- Bezplatný projekt Supabase se po týdnu bez provozu uspí; probudíš ho v dashboardu tlačítkem *Restore*.
