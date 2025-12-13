# Banka Uygulamasi Backend

Veritabani dersi proje odevi. Node.js + TypeScript + PostgreSQL.

## Kurulum

```
npm install
npm start
```

Not: PostgreSQL kurulu olmali (localhost:5432, user: postgres, pass: 123456)

## API

- POST /api/auth/register - kayit ol
- POST /api/auth/login - giris yap
- GET /api/accounts - hesaplari listele
- POST /api/accounts - hesap olustur
- POST /api/transfer - havale yap

## Notlar

- Seed datasi icin: `npm run seed`
- Test: `npm test` (db calisiyor olmali)
