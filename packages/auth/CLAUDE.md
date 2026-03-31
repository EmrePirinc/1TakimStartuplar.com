# packages/auth CLAUDE.md

Auth.js v5 config ve RBAC helper'lari.

## Yapi
- config.ts — NextAuthConfig (Google OAuth, PrismaAdapter)
- rbac.ts — hasRole, hasAnyRole, isAdmin helper fonksiyonlari
- index.ts — Config ve RBAC export'lari

## Onemli
- NextAuth() cagrisi apps/web/src/lib/auth.ts'de yapilir (monorepo tip uyumlulugu icin)
- Bu paketten sadece config ve rbac export edilir, handlers/auth/signIn/signOut DEGILDIR.
