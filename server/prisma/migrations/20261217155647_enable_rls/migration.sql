-- RLS attiva su tutte le tabelle di Clear-Math, senza policy (scritta a mano).
-- Su Supabase blocca la Data API (chiave anon/authenticated): nessuno legge queste tabelle senza passare
-- dal backend. L'utente "prisma" del backend ha BYPASSRLS, quindi per l'app non cambia nulla:
-- il controllo vero degli accessi resta nelle rotte Express (ADR 0005).
ALTER TABLE "AAA1_clearmath_User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AAA1_clearmath_Session" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AAA1_clearmath_Account" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AAA1_clearmath_Verification" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AAA1_clearmath_Progress" ENABLE ROW LEVEL SECURITY;
