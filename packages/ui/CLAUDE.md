# packages/ui CLAUDE.md

Paylasimli UI bilesenler. shadcn/ui primitivleri uzerine kurulu.

## Yapi
- cn.ts — clsx + tailwind-merge helper
- button.tsx — Button bilesen (variant + size props)

## Kurallar
- Props arayuzleri ayni dosyada tanimlanir
- forwardRef kullan (ref forwarding icin)
- Named export zorunlu
- Tailwind class'lari ile stillendir, CSS modules YASAK
