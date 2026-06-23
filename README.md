# SkyRoute Frontend

Angular standalone frontend for the SkyRoute sample project.

## Prerequisites

- Node.js (16+)
- npm

## Quick setup

1. Install deps

   ```bash
   npm install
   ```

2. Run dev server

   ```bash
   npm run dev
   ```

3. Build

   ```bash
   npm run build
   ```

## Notes

- Project uses Angular standalone components and an ApplicationConfig (src/app/app.config.ts). Ensure required providers (FormsModule, MatDatepickerModule, MatNativeDateModule, BrowserAnimationsModule or NoopAnimationsModule, etc.) are added via importProvidersFrom in app.config.ts.
- Backend endpoints:
  - SaveTraveler currently expects JSON [FromBody] with Dob as a date-only string `yyyy-MM-dd` (C# DateOnly). If you need file upload, change backend to [FromForm] or use a separate upload endpoint.
- If you see Material datepicker issues inside MatDialog, provide MatDatepicker/MatNativeDate providers at app level (app.config.ts) so overlay/dialog injector can resolve DateAdapter.
