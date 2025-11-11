# BreakAtlas Full Scaffold

This archive contains a development scaffold for BreakAtlas (server + client).

## Quick start

Server:
```
cd server
npm install
npm run migrate
npm run seed
npm run dev
```
Client:
```
cd client
npm install
npm run dev
```

The client expects API at http://localhost:4000/api. Configure `VITE_API_BASE` to change.

## Notes
- OAuth: set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and GOOGLE_CALLBACK in server env to enable Google sign-in.
- Image uploads: server stores files in `uploads/` and serves them at `/uploads/<filename>`.
- Geocoding: client can use Nominatim or other services to convert addresses to coordinates (not bundled here).
