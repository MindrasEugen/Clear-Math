-- CreateTable
CREATE TABLE "AAA1_clearmath_Worksheet" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "kind" TEXT NOT NULL DEFAULT 'worksheet',
    "grade" INTEGER NOT NULL,
    "exercises" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AAA1_clearmath_Worksheet_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AAA1_clearmath_Worksheet_userId_idx" ON "AAA1_clearmath_Worksheet"("userId");

-- CreateIndex
CREATE INDEX "AAA1_clearmath_Worksheet_expiresAt_idx" ON "AAA1_clearmath_Worksheet"("expiresAt");

-- AddForeignKey
ALTER TABLE "AAA1_clearmath_Worksheet" ADD CONSTRAINT "AAA1_clearmath_Worksheet_userId_fkey" FOREIGN KEY ("userId") REFERENCES "AAA1_clearmath_User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- RLS attiva anche sulla nuova tabella, senza policy (aggiunta a mano, come in enable_rls):
-- nessuno la legge senza passare dal backend.
ALTER TABLE "AAA1_clearmath_Worksheet" ENABLE ROW LEVEL SECURITY;
