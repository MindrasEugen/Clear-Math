-- CreateTable
CREATE TABLE "AAA1_clearmath_User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'student',
    "age" INTEGER NOT NULL,
    "parentalConsent" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "AAA1_clearmath_User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AAA1_clearmath_Session" (
    "id" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "token" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "AAA1_clearmath_Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AAA1_clearmath_Account" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "password" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AAA1_clearmath_Account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AAA1_clearmath_Verification" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AAA1_clearmath_Verification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AAA1_clearmath_Progress" (
    "userId" TEXT NOT NULL,
    "selectedGrade" INTEGER NOT NULL DEFAULT 1,
    "selectedTopics" JSONB NOT NULL DEFAULT '[]',
    "globalDiff" TEXT NOT NULL DEFAULT 'low',
    "topicDiffs" JSONB NOT NULL DEFAULT '{}',
    "studentAnswers" JSONB NOT NULL DEFAULT '{}',
    "recordedExerciseIds" JSONB NOT NULL DEFAULT '[]',
    "progressStats" JSONB NOT NULL DEFAULT '{}',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AAA1_clearmath_Progress_pkey" PRIMARY KEY ("userId")
);

-- CreateIndex
CREATE UNIQUE INDEX "AAA1_clearmath_User_email_key" ON "AAA1_clearmath_User"("email");

-- CreateIndex
CREATE INDEX "AAA1_clearmath_Session_userId_idx" ON "AAA1_clearmath_Session"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "AAA1_clearmath_Session_token_key" ON "AAA1_clearmath_Session"("token");

-- CreateIndex
CREATE INDEX "AAA1_clearmath_Account_userId_idx" ON "AAA1_clearmath_Account"("userId");

-- CreateIndex
CREATE INDEX "AAA1_clearmath_Verification_identifier_idx" ON "AAA1_clearmath_Verification"("identifier");

-- AddForeignKey
ALTER TABLE "AAA1_clearmath_Session" ADD CONSTRAINT "AAA1_clearmath_Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "AAA1_clearmath_User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AAA1_clearmath_Account" ADD CONSTRAINT "AAA1_clearmath_Account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "AAA1_clearmath_User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AAA1_clearmath_Progress" ADD CONSTRAINT "AAA1_clearmath_Progress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "AAA1_clearmath_User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
