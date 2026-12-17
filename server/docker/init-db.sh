#!/bin/sh
# Ricrea in locale la situazione di Supabase:
# - ruolo "prisma" che aggira la RLS (come nella guida di Supabase per Prisma) e può creare
#   il database temporaneo (shadow) che serve a `prisma migrate dev`;
# - due database: uno per lo sviluppo, uno per i test automatici.
set -e
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" <<SQL
create role prisma with login password '$PRISMA_DB_PASSWORD' bypassrls createdb;
create database clearmath_dev owner prisma;
create database clearmath_test owner prisma;
SQL
