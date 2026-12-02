# ArchiDesignSystem
**Archi Design System is a strong call for change, addressing the challenges within BNI Life's existing design workflow. Hopefully, Archi will become the catalyst for a refreshed and more structured UI/UX process across BNI Life.**

---

## Development Lokal

```bash
npm install
npm run storybook        # Menjalankan Storybook di http://localhost:6006
npm run build            # TypeScript check + Vite app build
npm run build-storybook  # Build statis Storybook ke storybook-static/
npm run build:lib        # Build package library ESM/CJS/CSS/d.ts ke dist/
```

---

## Publish Private Package (GitHub Packages)

Package dikonfigurasi dengan nama `@uixbnil/archi-design-system`, `license: "UNLICENSED"`, dan target registry internal `https://npm.pkg.github.com`.

### Opsi A — Otomatis via GitHub Actions (Disarankan)
1. Naikkan versi di `package.json` (`npm version patch` / `minor` / `major`).
2. Push commit & tag ke GitHub lalu buat **Release** baru (atau jalankan workflow **Publish Private Package** secara manual via tab **Actions**).
3. Workflow `.github/workflows/publish-package.yml` otomatis membangun library (`npm run build:lib`) dan mem-publish ke GitHub Packages dengan akses privat organisasi `UIXBNIL`.

### Opsi B — Manual dari Mesin Lokal
1. Buat **GitHub Personal Access Token (Classic)** dengan scope `read:packages` dan `write:packages`.
2. Login ke registry GitHub Packages:
   ```bash
   npm login --scope=@uixbnil --auth-type=legacy --registry=https://npm.pkg.github.com
   ```
   *(Masukkan username GitHub Anda, lalu tempel PAT sebagai password.)*
3. Jalankan build & publish:
   ```bash
   npm run build:lib
   npm publish
   ```

---

## Cara Install di Aplikasi React Internal

1. Di root proyek aplikasi consumer, tambahkan file `.npmrc`:
   ```ini
   @uixbnil:registry=https://npm.pkg.github.com
   ```

2. Login ke GitHub Packages menggunakan akun GitHub yang memiliki akses ke organisasi `UIXBNIL` dan **Personal Access Token (Classic)** dengan scope `read:packages`:
   ```bash
   npm login --scope=@uixbnil --auth-type=legacy --registry=https://npm.pkg.github.com
   ```
   *(Masukkan username GitHub Anda, lalu tempel GitHub PAT sebagai password. Untuk CI/CD, gunakan environment variable `NODE_AUTH_TOKEN`.)*

3. Install package:
   ```bash
   npm install @uixbnil/archi-design-system
   ```

4. Import stylesheet dan komponen di root aplikasi (`src/main.tsx` atau `src/App.tsx`):
   ```tsx
   import '@uixbnil/archi-design-system/style.css';
   import { Button, Dialog, NavigationBar } from '@uixbnil/archi-design-system';
   ```

5. **Siapkan Aset Ikon Material (`@material-design-icons/svg`):**
   Salin folder SVG dari dependency ikon ke folder `public/icons/material` aplikasi Anda:
   ```bash
   mkdir -p public/icons && cp -R node_modules/@material-design-icons/svg public/icons/material
   ```
   *(Atau arahkan ke path kustom menggunakan `setArchiIconBaseUrl('/path/ikon')`.)*
