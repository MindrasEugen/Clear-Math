-- RLS anche sulla tabella delle migrazioni di Prisma (scritta a mano): Supabase la segnala come
-- esposta se la RLS è spenta. L'utente "prisma" ha BYPASSRLS, quindi le migrazioni funzionano come prima.
-- Il controllo con to_regclass serve per il database temporaneo (shadow) di `migrate dev`,
-- dove la tabella delle migrazioni non esiste.
DO $$
BEGIN
  IF to_regclass('_prisma_migrations') IS NOT NULL THEN
    ALTER TABLE "_prisma_migrations" ENABLE ROW LEVEL SECURITY;
  END IF;
END $$;
