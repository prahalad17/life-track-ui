# LifeTrack UI Prototype

Angular desktop-first UI prototype for LifeTrack. The screen structure follows [`docs/LifeTrack_V1_UI_Planning_and_Decisions.md`](docs/LifeTrack_V1_UI_Planning_and_Decisions.md).

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`, choose **Sign In**, then select **Explore with sample data**. This enters the navigable prototype without calling EMS or GMS services.

## Prototype workspaces

- **Dashboard** — motivation, today's pending and completed activities, a recent execution trend, upcoming workload, and optional goal associations.
- **Execution Management** — an EMS dashboard, Action Plans, and Action Entries.
- **Goal Management** — a GMS dashboard and goal management.

The in-memory sample store supports create, view, update, delete, plan replanning, goal replanning, and marking a plan complete. Changes last for the current browser session and are not persisted to an API.

## Product and domain boundary

The planning document is UI guidance. The mock goal fields, progress values, statistics, and sample statuses are for prototype review; they are not approved EMS/GMS contracts or metric definitions. Confirm forms, status transitions, and calculations against the detailed domain specifications before service integration.

The existing landing, registration, login, and authentication code remains available. The prototype preview is an explicit UI-only session. Legacy admin, pillar, and activity routes are no longer exposed in the LifeTrack workspace navigation; their source files remain available until the domain references have been reviewed.
