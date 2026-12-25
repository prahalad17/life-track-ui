# LifeTrack V1 — UI Planning & Screen Design Decisions

**Document type:** Product/UI planning baseline  
**Status:** Discussion baseline — ready for wireframing, with detailed screen-level decisions still open  
**Primary audience:** Product owner, developers, AI coding agents, UI/UX agents and future ChatGPT sessions  
**Platform for V1:** Desktop/laptop web application  
**Frontend:** Angular  
**Authentication:** Keycloak  
**Business areas:** Execution Management System (EMS) and Goal Management System (GMS)

---

## 1. Purpose of this document

This document captures the UI vision, decisions, rationale, proposed screen inventory and interaction principles established during the LifeTrack V1 UI-planning discussion.

It is intended to be reusable context for other AI agents and development work. An agent should be able to read it and understand:

- What LifeTrack V1 is trying to provide from a user's perspective.
- Which top-level application areas are planned.
- What the dashboard should communicate and enable.
- How EMS and GMS should be presented.
- Why particular UI decisions were made.
- Which decisions are confirmed, which are proposals, and which remain open.
- What should be designed next without restarting the discussions already completed.

This is a UI planning document. It is **not** a replacement for the EMS/GMS domain specifications, architecture documentation, database design, API contracts or V1 scope and acceptance criteria.

## 2. Product context

LifeTrack is a personal goal-management and execution-management application. The intended experience connects longer-term goals with the activities and execution records through which the user works towards those goals.

V1 is intended to provide a usable web application with:

1. An Angular frontend.
2. Keycloak for authentication and user management.
3. An Execution Management Service (EMS).
4. A Goal Management Service (GMS).

The established V1 platform journey is:

`Register / Login → Dashboard → EMS and/or GMS → Logout`

The user is the sole intended user of the initial application. The UI should therefore prioritize the owner's actual workflows, clarity and speed rather than generalized multi-persona product requirements.

### 2.1 V1 platform boundaries

The existing V1 scope establishes Angular, Keycloak, EMS and GMS as the primary components. Detailed EMS and GMS domain behaviour is defined in their respective specifications. Advanced AI functionality, mobile applications, notifications, advanced analytics and external integrations are not part of the initial platform scope unless separately approved.

The UI discussion has considered a longer-term dynamic/intelligent dashboard, but that does not mean an AI engine or advanced intelligence capability must be implemented in V1. The V1 UI should be structured so that contextual highlights can evolve later without requiring a complete dashboard redesign.

## 3. User and device assumptions

### Confirmed decisions

- The initial application is for one primary user.
- Desktop and laptop are the primary access devices for V1.
- A mobile application is a longer-term possibility, not part of the current implementation.
- The desktop UI should be usable and information-rich without trying to look like a generic consumer product.
- The layout should avoid choices that unnecessarily prevent a future responsive/mobile experience.

### Design implications

- Use a persistent left-side navigation area on desktop.
- Use the remaining main area for the selected workspace.
- Prioritize readable information density and efficient operations.
- Keep navigation and page structure consistent across Dashboard, EMS and GMS.
- Avoid making mobile-specific navigation decisions a blocker for the desktop wireframe. Responsive behaviour can be specified when implementation begins.

## 4. Core product and UI philosophy

The most important design requirement is not visual decoration. The UI must help the user understand what matters, take action easily and recognize progress.

The following principles should guide every screen.

### 4.1 Make progress visible

The user should be able to see evidence of effort and completion. Completing an activity and having it disappear immediately can remove a meaningful sense of accomplishment. Completed work should remain visible in an appropriate, compact form.

### 4.2 Make the next action obvious

Pending work and important next steps should be easy to identify. Common operations should not require excessive navigation.

### 4.3 Motivate without discouraging

The UI should recognize improvement, consistency, recovery and achievements. Missed work is useful information, but should not dominate the experience or make the application feel punitive.

### 4.4 Keep operational screens explicit

For CRUD and management workflows, clarity is more important than novelty. The user should be able to understand what record they are viewing and how to create, inspect, update, replan, cancel or delete it where those operations are valid for the domain.

### 4.5 Preserve a predictable core

The overall application layout and the main dashboard sections should remain familiar. Contextual or dynamic content can change within designated areas, but the entire dashboard should not unpredictably rearrange itself.

### 4.6 Do not invent domain rules in the UI

The UI must reflect the approved EMS and GMS specifications. Screen design must not silently introduce new entities, statuses, relationships or lifecycle rules. Where a UI operation depends on an unresolved domain rule, mark it as an open question rather than assuming behaviour.

---

## 5. Overall application structure

### 5.1 Primary navigation

The agreed top-level application navigation has three primary destinations:

1. Dashboard
2. Execution Management
3. Goal Management

A persistent sidebar is the preferred desktop navigation pattern. A common application header may contain the LifeTrack identity and user/profile or session controls.

Conceptual structure:

```text
┌──────────────────────────────────────────────────────────────────┐
│ LifeTrack                                          User / Profile │
├──────────────────┬───────────────────────────────────────────────┤
│                  │                                               │
│  Dashboard       │                                               │
│                  │                                               │
│  Execution       │                Main Content                   │
│  Management      │                                               │
│                  │                                               │
│  Goal            │                                               │
│  Management      │                                               │
│                  │                                               │
└──────────────────┴───────────────────────────────────────────────┘
```

The sidebar is the primary way to move between the three workspaces. Sub-navigation for EMS and GMS should appear within the selected workspace rather than adding every operational screen to the global sidebar.

### 5.2 Authentication

Registration, login and logout are part of the V1 user journey. Keycloak is responsible for authentication and user management; the Angular application should not duplicate authentication functionality that Keycloak provides.

After successful authentication, the user is taken to the Dashboard.

### 5.3 Workspace distinction

The three workspaces have distinct purposes:

- **Dashboard — What is happening, and what deserves my attention?**
- **EMS — What have I planned, and what did I actually execute?**
- **GMS — What am I trying to achieve, and how are those goals progressing?**

This distinction should be reflected in navigation labels, page headings, metrics and interactions.

---

## 6. Dashboard

### 6.1 Purpose

The Dashboard is the user's quick-glance home screen. It should present the most relevant and important information across LifeTrack without attempting to display every piece of data.

The Dashboard has three primary behavioural objectives:

1. **Motivate:** Show meaningful evidence that effort is producing progress.
2. **Direct:** Make it clear what needs attention or action today.
3. **Reflect:** Help the user understand recent performance and what is coming next.

The Dashboard is not merely a reporting page. It should also support quick execution actions.

### 6.2 Agreed dashboard structure

The following sections form the current dashboard baseline.

#### A. Motivation and personal progress

This should be one of the first elements the user sees after opening the Dashboard.

Its content should be contextual rather than a fixed greeting or permanently static motivational quote. Examples of possible messages include:

- Recognition of strong execution consistency.
- Recognition of improvement compared with a previous period.
- Recognition of recovery after a difficult period.
- A goal milestone approaching.
- A meaningful achievement or completed milestone.
- A constructive prompt when a goal or execution pattern needs attention.

The content may combine:
- Achievement-oriented information.
- Performance-oriented information.
- Goal-oriented information.

**Agreed direction:** A combination of all three, selected according to the current situation.

**Longer-term concept:** A motivation/highlight selection mechanism can choose the most relevant message or insight based on current system data, time period and priority. Different systems may contribute potential highlights. The dashboard can then select which one deserves prominence.

**V1 design guidance:** Reserve a clear component/slot for this content. It is acceptable for the initial implementation to use simple deterministic rules or mock content. Do not make delivery of an advanced AI engine a prerequisite for the V1 dashboard.

**Psychological rationale:** Motivation should be based on real progress and meaningful context, not generic praise. Avoid relying only on streaks or perfect completion; improvement and recovery should also be recognized.

#### B. Today's execution

This is the most important operational section of the Dashboard.

It should show the activities planned for the current day and make common status updates easy.

The user explicitly wants to see both pending and completed activities. A completed activity should not simply disappear from the Dashboard after being marked complete.

**Agreed display behaviour:**

- Pending activities receive greater visual prominence and space.
- Completed activities remain visible, but are visually separated and compact.
- Completed activities should still provide a clear visual sense of accomplishment.
- The user should be able to distinguish the states at a glance.
- The Dashboard should support appropriate quick actions without requiring navigation to the EMS for every routine update.

Conceptual example:

```text
TODAY'S EXECUTION

Progress: 4 of 7 completed

PENDING
[ ] Activity A                       [Update]
[ ] Activity B                       [Update]
[ ] Activity C                       [Update]

COMPLETED
[✓] Activity D
[✓] Activity E
[✓] Activity F
[✓] Activity G
```

The example is illustrative only. Actual fields, statuses and operations must follow the EMS specification.

**Psychological rationale:**

- Pending work stays prominent because it needs attention.
- Completed work remains visible because seeing what has been accomplished reinforces progress.
- Completed items take less space so they do not compete with unfinished work.
- Missed and cancelled work should not be visually conflated with completed work.

The discussion established that completed items should be visually separated. It did not finalize whether completed items are always expanded or can be collapsed; the wireframe should preserve their visibility while allowing a compact presentation.

#### C. Execution trends

The Dashboard should show a concise view of recent execution performance.

The current direction includes a view of the previous week, allowing the user to recognize patterns and compare days. Potential measures include planned activities, completed activities, missed activities and daily execution percentage, subject to the EMS data model and metric definitions.

A simple chart is preferred over a dense analytics page.

**Purpose:** Help the user recognize consistency, improvement and patterns, not just inspect isolated daily totals.

The exact metrics, formulas, time boundaries and chart type remain to be finalized.

#### D. Upcoming schedule

The Dashboard should provide a simple preview of upcoming work over the next several days or week(s).

The user wants to understand:
- What is scheduled next.
- How much work is planned.
- Whether upcoming days look unusually heavy or light.
- Which pending activities are approaching.

This should remain simple in V1. Do not turn it into a complicated calendar-planning experience unless a later discussion establishes that need.

The exact presentation (compact day list, summary cards or another simple form) remains open.

#### E. Dynamic system highlights

Reserve a section for important contextual information contributed by EMS and GMS, with the possibility of future AI-generated insights.

Examples:
- A goal is approaching its target date.
- A goal may be falling behind.
- Execution consistency has improved.
- Today's workload is unusually high.
- A meaningful milestone has been reached.

**Agreed design principle:** Keep the core Dashboard layout predictable; allow contextual highlights to change within a designated area. Do not make the entire Dashboard dynamically rearrange.

### 6.3 Hybrid goal-to-execution visibility

**Confirmed decision: Use a hybrid approach.**

Today's activities remain execution-centric and are listed as activities, not forced into goal groups. Where an activity is associated with a goal, the Dashboard should also make that association visible.

Illustrative example:

| Today's activity | Associated goal | Status |
|---|---|---|
| Push-up training | 100 continuous push-ups | Pending |
| Pull-up training | 20 continuous pull-ups | Completed |
| Java DSA practice | Complete DSA roadmap | Pending |
| Reading | Read 12 books | Completed |

Not every activity needs to be associated with a goal. Independent activities must remain valid and should not be given artificial goal associations.

**Rationale:**
- The execution perspective answers: "What am I doing today?"
- The goal perspective answers: "Why am I doing it?"
- Keeping the activity list primary preserves operational clarity.
- Showing a goal association where available reinforces the connection between daily effort and longer-term outcomes.

### 6.4 Daily closure — proposed enhancement

A small end-of-day summary was proposed for consideration. It could show planned, completed, missed and cancelled activities, execution percentage and comparison with previous days.

Its purpose would be to create a sense of closure and help the user reflect on the day.

**Status:** Proposed, not yet confirmed as a V1 screen or mandatory feature. Validate against the EMS lifecycle and existing V1 scope before implementation.

### 6.5 Dashboard content priority

The current priority order is:

1. Motivation and personal progress.
2. Today's execution, with pending activities prominent and completed activities visible.
3. Execution trends.
4. Upcoming schedule.
5. Dynamic system highlights.
6. Goal association shown alongside activities where applicable.

This is a content-priority direction, not a finalized pixel layout or responsive grid.

---

## 7. Execution Management System (EMS)

### 7.1 Purpose

EMS is the operational workspace for planned actions and actual execution. It should provide its own execution-specific dashboard and the screens required to manage EMS records.

The UI discussion did not attempt to redesign the EMS domain. The existing project reference identifies the V1 EMS around two primary concepts:

- **Action Plan:** The intended/planned action.
- **Action Entry:** The actual execution/done record.

The EMS should remain focused and independent for V1. Refer to the EMS specification for the authoritative domain model, entity fields, relationships, statuses, lifecycle rules and business constraints.

> Terminology guardrail: Earlier conversational examples used the generic word "task" and discussed an "Actions" area. The project reference identifies Action Plan and Action Entry as the established V1 EMS concepts. Do not introduce a separate Action entity or rename domain concepts based only on illustrative UI examples. Confirm terminology against the detailed EMS specification.

### 7.2 EMS dashboard

The EMS should have its own dashboard, separate from the cross-system LifeTrack Dashboard.

Its purpose is to provide an execution-focused view with data-specific statistics and trends.

Candidate content discussed or proposed:

- Overall execution score or summary.
- Completion rate.
- Planned versus completed activities.
- Weekly/monthly execution trends.
- Missed and cancelled activity statistics.
- Upcoming execution workload.
- Consistency indicators.

These are candidate UI metrics, not approved metric definitions. Before implementation, verify that each measure is supported by EMS data and define its calculation consistently.

**Psychological direction:**
- Make improvement and consistency easy to recognize.
- Give missed or cancelled records enough visibility for honest review, but do not make them dominate the screen.
- Present statistics as feedback for better planning and execution, not as punishment.
- Keep the dashboard useful for deciding what to inspect or do next.

### 7.3 EMS screen inventory — proposed baseline

| Screen | Responsibility |
|---|---|
| EMS Dashboard | Execution-specific overview, statistics, trends and workload |
| Action Plans | Browse and manage planned actions |
| Create Action Plan | Create a planned action |
| Action Plan Details | Inspect a selected plan and access applicable operations |
| Edit Action Plan | Update an existing plan |
| Action Entries | Browse actual execution records/history |
| Action Entry Details | Inspect an execution record |
| Edit Action Entry | Update an execution record where allowed by the domain |

The list is a proposed screen inventory. Some create/edit/detail experiences may be implemented as dedicated pages, drawers or dialogs. That interaction choice is still open.

### 7.4 EMS CRUD and management expectations

The user explicitly expects comprehensive management capability, not read-only dashboards.

The UI should provide the applicable operations for EMS records, including:

- Create.
- Read/view details.
- Update/edit.
- Delete, where permitted by domain rules.
- Replan, where applicable.
- Cancel or change lifecycle state, where supported by the EMS rules.

These operations must not be assumed to be universally valid for every record or status. The detailed EMS specification is authoritative.

**Interaction principles:**
- Common operations should be easy to discover.
- A record's details view should make its available operations obvious.
- Forms should use clear labels and domain-appropriate validation.
- Destructive operations should require explicit confirmation.
- Replanning should be an understandable workflow, not hidden behind an ambiguous edit action.
- Status changes should communicate their result clearly.
- Search, filtering and sorting should help the user find records without making the list screen complicated.

### 7.5 EMS list screens

The Action Plans and Action Entries list screens should be designed for efficient record management.

Potential common capabilities:
- Search.
- Relevant filters (for example, date range and domain-supported status).
- Sorting.
- Clear record summaries.
- A visible create action.
- Access to details and permitted operations.

The exact columns, filters and fields must be derived from the EMS specification. Do not fabricate columns or statuses.

---

## 8. Goal Management System (GMS)

### 8.1 Purpose

GMS is the workspace for managing goals and understanding progress towards them.

The GMS should have its own goal-specific dashboard, distinct from the cross-system LifeTrack Dashboard. It should also provide the screens and operations needed to manage goals throughout their supported lifecycle.

The existing project reference says that GMS has been explored conceptually and should be finalized only to the level needed for V1. Use the existing GMS domain work as the starting point. Do not expand the goal model merely to fill out a UI.

### 8.2 GMS dashboard

Candidate content proposed during the UI discussion:

- Total active goals.
- Completed goals.
- Goals approaching deadlines.
- Goals falling behind.
- Overall goal progress.
- Progress trends.
- Goal-wise performance.
- Important goal highlights.

These are candidate dashboard elements, not finalized GMS metrics. Their definitions and availability must be checked against the GMS specification.

**Psychological direction:**
- Make achievements and progress visible.
- Make goals needing attention identifiable.
- Help the user understand where attention may be required.
- Avoid presenting the dashboard as a wall of failures or overdue indicators.
- Keep the overview focused on useful decisions.

### 8.3 GMS screen inventory — proposed baseline

| Screen | Responsibility |
|---|---|
| GMS Dashboard | Goal-specific overview, progress and highlights |
| Goals | Browse and manage goals |
| Create Goal | Create a goal |
| Goal Details | View the complete information and progress for a goal |
| Edit Goal | Update a goal |
| Goal Progress | Review or update progress, according to GMS rules |
| Goal Replanning | Adjust/replan a goal where supported |

This is a proposed screen inventory, not a finalized GMS domain workflow. The exact separation between Goal Details, Goal Progress and Goal Replanning must be validated against the existing GMS model. Some may be sections or actions within a single details page rather than separate routes.

### 8.4 GMS CRUD and management expectations

The user expects the ability to manage goals, including applicable operations such as:

- Create.
- View details.
- Update/edit.
- Delete, where permitted.
- Replan or adjust.
- Review and update progress, where supported by GMS rules.

The exact operations and restrictions must follow the GMS domain specification.

**Interaction principles:**
- Goal details should make the goal's current state and progress understandable.
- Update and replan operations should be easy to locate.
- Destructive operations should require confirmation.
- Forms should clearly distinguish required and optional information.
- Progress should be presented visually where the domain provides meaningful progress data.
- The user should be able to move between the goals list and a selected goal without losing context unnecessarily.

---

## 9. Cross-system relationship in the UI

The Dashboard is the cross-system overview. EMS and GMS remain distinct workspaces with their own operational responsibilities and dashboards.

The agreed hybrid approach allows the Dashboard to show the goal associated with an activity when such an association exists.

Conceptually:

```text
                 LifeTrack Dashboard
                         |
             Today's execution activities
                         |
             Optional goal association
                    /          \
                  EMS          GMS
            Planned action    Goal context
            Execution record  Goal progress
```

This is a UI-level conceptual relationship, not a statement about database ownership, service-to-service calls or API design. Those details must follow the architecture and service-boundary documents.

The UI should not imply that every execution record must belong to a goal.

---

## 10. Common interaction and visual behaviour

The following principles apply across Dashboard, EMS and GMS.

### 10.1 Lists and record management

- Use clear tables or cards based on the type and amount of information.
- Provide an obvious create action.
- Keep search and relevant filters easy to find.
- Make record status understandable without opening every record.
- Provide a clear path to record details.
- Keep common actions discoverable and consistent.

### 10.2 Forms

- Use explicit field labels.
- Group related fields logically.
- Show validation errors near the relevant fields.
- Distinguish save, cancel and destructive actions.
- Avoid unnecessary fields not supported by the domain.
- Preserve user-entered data when recoverable validation errors occur.

### 10.3 Details views

A details view should make the selected record understandable and provide the applicable actions. The user should not need to guess where edit, replan, cancel or delete operations are located.

### 10.4 Destructive and lifecycle operations

- Confirm destructive operations before execution.
- Explain the record or operation affected.
- Do not label a lifecycle transition as deletion.
- Do not assume that cancel, miss, complete and delete mean the same thing.
- Follow the domain specification for valid state transitions.

### 10.5 Feedback

After a successful create/update/status operation, provide clear feedback. On failure, explain what happened in a useful way and preserve context where possible.

### 10.6 Visual hierarchy

- Pending work: prominent.
- Completed work: visible but compact and visually distinct.
- Missed/cancelled work: distinct from completed work and presented without unnecessary emphasis.
- Important goal insights: noticeable but not overwhelming.
- Charts: simple and interpretable.
- CRUD actions: explicit and predictable.

No final colour palette, typography system, component library, chart library or detailed visual style has been selected yet.

---

## 11. Proposed V1 screen inventory summary

This is the current consolidated inventory for wireframing.

| Area | Screen / view | Status |
|---|---|---|
| Authentication | Registration | In existing V1 platform scope |
| Authentication | Login | In existing V1 platform scope |
| Application | Shared shell and navigation | Agreed direction |
| Dashboard | Main LifeTrack Dashboard | Agreed |
| Dashboard | Motivation and personal progress | Agreed concept; implementation detail open |
| Dashboard | Today's execution | Agreed |
| Dashboard | Execution trends | Agreed concept; metrics open |
| Dashboard | Upcoming schedule | Agreed concept; presentation open |
| Dashboard | Dynamic system highlights | Agreed concept; V1 implementation can be simple |
| Dashboard | Goal association on activities | Agreed hybrid approach |
| Dashboard | Daily closure summary | Proposed; not yet confirmed |
| EMS | EMS Dashboard | Agreed requirement; metrics open |
| EMS | Action Plans list | Proposed screen based on established EMS concepts |
| EMS | Create Action Plan | Proposed |
| EMS | Action Plan details | Proposed |
| EMS | Edit Action Plan | Proposed |
| EMS | Action Entries list/history | Proposed screen based on established EMS concepts |
| EMS | Action Entry details | Proposed |
| EMS | Edit Action Entry | Proposed, subject to lifecycle rules |
| GMS | GMS Dashboard | Agreed requirement; metrics open |
| GMS | Goals list | Proposed |
| GMS | Create Goal | Proposed |
| GMS | Goal details | Proposed |
| GMS | Edit Goal | Proposed |
| GMS | Goal progress | Proposed; validate against GMS model |
| GMS | Goal replanning | Proposed; validate against GMS model |

The inventory is intentionally a planning baseline. It does not mean every row must become a separate Angular route or component. A create/edit form may be a page, modal or side panel depending on the wireframe and workflow.

---

## 12. Decisions confirmed during discussion

The following decisions should be treated as established unless the product owner explicitly changes them.

1. V1 UI is desktop/laptop-first. A mobile application is not part of the current implementation.
2. The application has three primary navigation areas: Dashboard, Execution Management and Goal Management.
3. A persistent left sidebar is the preferred desktop navigation pattern.
4. The Dashboard is a quick-glance view of relevant information, not an attempt to display all system data.
5. The Dashboard should help motivate, direct and reflect.
6. Motivation content should be contextual and capable of changing based on what is happening; it should not be a permanently static message.
7. The Dashboard's core layout should remain predictable even if contextual highlights change.
8. Today's activities should show pending and completed work.
9. Pending activities should receive more visual prominence and space.
10. Completed activities must remain visible and be visually separated in a more compact presentation.
11. The Dashboard should provide a simple upcoming schedule preview.
12. The Dashboard should show execution trends over a recent period; exact metrics are still open.
13. The Dashboard should use a hybrid execution/goal presentation: list activities as activities and show their associated goal when applicable.
14. Activities are allowed to exist without a goal association.
15. EMS and GMS each need their own domain-specific dashboards.
16. EMS and GMS must provide the applicable create, view, update and delete management capabilities, plus relevant domain operations such as replanning.
17. Dashboard sections should follow psychological and behavioural considerations, not just display raw numbers.
18. EMS/GMS operational screens should be clear, explicit and easy to use rather than visually experimental.
19. The current task is to prepare screen-level wireframes and a usable UI prototype with mock data where needed; detailed technical integration can be handled later.
20. Existing domain specifications and architecture documents remain authoritative. UI planning must not silently redefine them.

---

## 13. Open decisions and items to validate

These items have not been finalized. Future agents should not present them as confirmed decisions.

### Dashboard

- Exact dimensions and layout of the dashboard cards/sections.
- Exact motivation-selection rules and priority logic.
- Initial V1 source of motivation/highlight content.
- Exact daily execution summary metrics and formulas.
- Whether completed activities are always expanded or can be collapsed while remaining visibly represented.
- Exact visual treatment of missed and cancelled activities.
- Exact trend chart, date range and metric definitions.
- Exact upcoming schedule presentation and time horizon.
- Whether daily closure is included in V1.
- Loading, empty and error states for each dashboard section.

### EMS

- Exact EMS dashboard metrics and formulas.
- Exact Action Plan and Action Entry list columns.
- Exact filters and sorting options.
- Which operations are valid for each record and lifecycle state.
- Which forms should be separate pages versus dialogs/drawers.
- Exact details-page structure.
- Whether any operation is a quick inline action or requires a dedicated workflow.

### GMS

- Exact GMS dashboard metrics and formulas.
- Exact goal list columns and filters.
- Exact goal details layout.
- Whether progress and replanning are separate screens, sections or actions.
- Which CRUD and lifecycle operations are valid under the GMS specification.
- How goal progress is represented visually.

### Shared UI

- Visual theme, colour palette, typography and component library.
- Exact header contents and profile/session interaction.
- Toast, inline feedback and confirmation-dialog patterns.
- Responsive breakpoints and mobile adaptation.
- Accessibility details and keyboard interaction.
- Route structure and Angular component boundaries.

---

## 14. Guidance for AI agents

Any AI agent working on LifeTrack UI, wireframes or implementation should follow these instructions.

### 14.1 Understand before changing

Read this document together with the relevant existing LifeTrack references, especially:

- `LifeTrack_V1_Scope_and_Acceptance_Criteria.md`
- `LifeTrack_V1_Project_Reference.md`
- `LifeTrack_V1_Architecture_and_Service_Boundaries.md`
- The detailed EMS specification and GMS specification, when available.

Do not treat this UI document as a replacement for those sources.

### 14.2 Preserve established decisions

- Do not redesign the three-workspace navigation without an explicit reason and product-owner approval.
- Do not remove completed activities from the Dashboard.
- Do not make all dashboard content dynamic; preserve a predictable core.
- Do not force every activity to be associated with a goal.
- Do not turn EMS/GMS dashboards into generic analytics pages.
- Do not introduce domain entities, fields or lifecycle rules that are not in the approved specifications.

### 14.3 Distinguish facts from proposals

When a detail is not finalized, label it as a proposal or open question. Do not quietly turn a candidate metric, sample table column or illustrative operation into a business requirement.

### 14.4 Prioritize a working prototype

The near-term objective is to produce usable screens that can be tested. Prefer a coherent, navigable UI with realistic mock data over extensive design documentation or premature technical abstraction.

The prototype should let the user experience the main flows:
- Navigate between Dashboard, EMS and GMS.
- Review today's activities and see completed work.
- Inspect execution trends and upcoming work.
- Browse Action Plans and Action Entries.
- Create and manage EMS records according to the established domain.
- Browse, create and manage goals according to the established GMS domain.

Mock data is acceptable during UI prototyping. Do not imply that mock data represents completed backend integration.

### 14.5 Keep scope controlled

LifeTrack has a defined V1 scope. New ideas should be recorded as future considerations unless the product owner explicitly brings them into V1. Do not expand V1 merely because a UI idea is interesting.

### 14.6 Make changes traceable

When a new discussion changes a decision:
1. Identify the existing decision.
2. Record the new decision and its rationale.
3. Update the relevant wireframe or screen inventory.
4. Keep unresolved questions visible.
5. Avoid leaving conflicting versions of the same decision in different documents.

---

## 15. Recommended next steps

The next work should be practical and sequential.

### Step 1 — Review domain references

Confirm the EMS and GMS concepts, record fields, lifecycle operations and relationships against their detailed specifications. This is especially important before designing forms and details pages.

### Step 2 — Finalize screen inventory

Confirm which proposed views are required in V1 and which can be combined into pages, tabs, drawers or dialogs.

### Step 3 — Create low-fidelity wireframes

Create wireframes for:
1. Shared application shell and sidebar.
2. Main LifeTrack Dashboard.
3. EMS Dashboard.
4. Action Plans list and create/details/edit experience.
5. Action Entries list and details/edit experience.
6. GMS Dashboard.
7. Goals list and create/details/edit experience.
8. Goal progress/replanning experience, as supported by the GMS domain.

Wireframes should show content hierarchy, navigation, actions, important states and representative data. They do not need polished branding.

### Step 4 — Build a navigable Angular prototype

Use mock data initially. Implement the major screens and interactions so the owner can test the workflow before backend integration.

### Step 5 — Review through actual usage

Evaluate the prototype against the product principles:
- Is the next action obvious?
- Is progress visible?
- Does completed work remain rewarding to see?
- Are missed activities informative without being discouraging?
- Can records be managed without unnecessary navigation?
- Does the goal association clarify the purpose of execution without cluttering the activity list?

### Step 6 — Integrate with backend services

Once screen structure and domain interactions are validated, connect the UI to Keycloak, EMS and GMS APIs according to the architecture and service contracts.

---

## 16. Final product direction

LifeTrack V1 should feel like a personal operating workspace for goals and execution.

The main Dashboard should make the user's current situation understandable, show what has already been accomplished, make today's pending work actionable and connect daily activities to larger goals where relevant.

EMS should make planning and execution records easy to inspect and manage. GMS should make goals and their progress easy to understand and maintain. Their dashboards should provide meaningful domain-specific feedback, while their operational screens should prioritize clarity and complete, predictable management operations.

The UI should be psychologically supportive without becoming manipulative, operationally useful without becoming cluttered, and structured simply enough to deliver a working V1.

**The immediate deliverable is a low-fidelity, navigable UI prototype—not a perfect visual design and not a redesign of the existing business domains.**
