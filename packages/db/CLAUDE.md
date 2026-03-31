# packages/db CLAUDE.md

Repository pattern kullanilir. Her entity icin ayri dosya.
Prisma schema: prisma/schema.prisma
Client singleton: src/client.ts

## Repository Fonksiyonlari
- startup.repository.ts: getStartups, getStartupBySlug, createStartup, updateStartup, deleteStartup
- user.repository.ts: getUserById, getUserByEmail, updateUser, getUsers

Tum fonksiyonlar async, Prisma client src/client.ts'den import edilir.
Tip tanimlari packages/shared/types/ altinda.

## Komutlar
- npx prisma generate — client olustur
- npx prisma migrate dev — migration olustur ve calistir
- npx prisma db push — schema'yi dogrudan uygula
- npx prisma studio — gorsel DB yonetici
