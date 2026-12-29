# NOOK discovery proposal

Status: for founder review. No application implementation is approved by this document.

## A. Product understanding

NOOK is a personal workspace that brings daily plans, notes, routines and longer-term goals together. Its promise is a welcoming place to understand what matters today and keep useful context close to the work. The dashboard is the front door to shared records across the product.

The strongest idea is the connection between a goal, its next task and the notes that explain it. Warm design can make returning pleasant. Progress should remain visible after missed days, with no points, rankings or penalties.

The main risk is breadth. Existing planners and note apps already cover individual jobs well. Test whether the connected daily view saves effort before investing in a full knowledge system. Start with people who already plan tasks and keep notes in separate places. Validate that audience with interviews before treating it as settled.

## B. Reference analysis

The three supplied videos have been reviewed through sampled visual frames. See [Reference review and experience proposal](experience-direction.md) for observations and the enhanced direction. The recordings show desktop screens filmed at an angle, so small text and some interactions cannot be verified. Mobile behavior is not demonstrated.

### V1 — dark life overview

The footage shows a navy dashboard with charts, tasks, health, mind, goals and travel. Adopt the overview and concise progress summaries. Modify the density by prioritizing today and using detail views for other areas. Avoid charts without a decision they support and avoid assuming every life category belongs on the home screen.

### V2 — pastel daily planner

The footage shows rounded pastel panels, time-of-day tasks, habits, charts and a rescheduling dialog. Adopt the approachable spacing and flexible rescheduling. Modify pastel colors with strong text contrast and restrained accents. Avoid rigid schedules and decorative elements that compete with content.

V3 shows a dark timeline with a circular day view, a focus timer, a weekly schedule and appearance controls. Adopt the optional visual day view and theme customization. Keep a list alternative and make time tracking optional. The video does not establish data persistence or accessibility.

## C. Product scope

**Essential first release**

- Account sign-in and private workspace, with account deletion and an export path.
- Today dashboard with dated tasks, upcoming items and linked goals.
- Create, edit, complete, reschedule and delete tasks. Times are optional.
- Quick plain-text notes with title, pinning and search.
- Goals with simple milestones and linked tasks and notes.
- Daily or selected-weekday routines with completion history and flexible skipping. Ship after the task and goal flow works.
- Responsive navigation, timezone preference and accessible empty and error states.

**Important subsequent features**

- User-controlled reminders, broader recurrence rules, tags and folders.
- Dashboard preferences, richer note editing and search improvements.
- Goal history and opt-in reflections, based on observed demand.

**Long-term possibilities**

- Calendar integration, linked notes, document storage and a carefully scoped vault.
- Optional AI suggestions with explicit consent and user review.

**Avoid**

- XP, leaderboards, punitive streaks, automatic emotional inference and compulsory daily check-ins.
- Storing passwords or sensitive documents in the initial release, and displaying invented statistics.

## D. Technical architecture proposal

Recommend a responsive web application using TypeScript, React and Next.js App Router, with CSS design tokens and optionally Tailwind for styling. Server components can load private views and client components handle editing interactions. Keep domain validation and authorization in a shared server-side data layer. Use server actions or route handlers for mutations and external endpoints as appropriate. [Next.js components](https://nextjs.org/docs/app/getting-started/server-and-client-components) and [data security](https://nextjs.org/docs/app/guides/data-security).

Recommend PostgreSQL with Supabase for managed database and authentication, subject to approval of hosting region, pricing and data-processing terms. Use email sign-in initially. Enable row-level security on every user-owned table and limit grants. Test policies using two accounts. Keep privileged keys server-side and never use them for ordinary user queries. [Supabase Auth](https://supabase.com/docs/guides/auth), [Supabase row security](https://supabase.com/docs/guides/database/postgres/row-level-security).

Deploy the web app to a managed Next.js host and use a separate staging database. Compare Vercel with a Node-compatible host on cost, region and operational control before committing. A separate API service offers more deployment independence but adds operational work. A self-hosted PostgreSQL and identity stack offers control with more maintenance. A client-only app is simpler to host but still needs secure data access and authentication.

Version database migrations in Git. Validate inputs on the server, verify sessions at each mutation, restrict returned fields, and avoid caching private responses across users. Keep secrets in environment settings. Use structured logs without note content, error monitoring with redaction, rate limits on sensitive endpoints, and tested backups. Start with no external integrations beyond auth and hosting.

## E. Database design proposal

Use UUID primary keys, timestamps for creation and modification, and an owner ID referencing the authenticated user for each private record. Use database constraints and row-level policies for isolation. PostgreSQL policies require explicit configuration and privileged roles can bypass them. [PostgreSQL row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html).

| Entity | Main fields and relationships |
| --- | --- |
| profiles | User ID, display name, timezone, preferences |
| goals | Owner, title, description, optional target date, status |
| milestones | Owner, goal ID, title, status, position |
| tasks | Owner, title, optional scheduled date and time, status, completed timestamp, optional goal and milestone IDs |
| notes | Owner, title, plain-text body, pinned flag, optional goal ID |
| routines | Owner, title, weekdays, start date, optional goal ID, archived flag |
| routine_completions | Owner, routine ID, local date, completion or skip state |

One goal has many milestones, tasks, notes and routines. A task may belong to a milestone. The dashboard queries these same records. Use composite foreign keys or equivalent database constraints to prevent linking records across owners and to ensure a task's milestone belongs to its goal. Make routine ID and local date unique. Store date-only plans as dates and event timestamps with timezone support. Interpret routine dates in the user's chosen timezone and define behavior when it changes.

Index owner and scheduled date, plus foreign keys used for lookups. Derive progress from actual records and explain the denominator. Prefer archiving goals to cascading deletion of related work. Specify deletion and export behavior before release. Add tables for tags, reminders and note links only when needed.

## F. Design direction proposal

The home view starts with a greeting and date, then a primary Today list with quick capture. A secondary column shows upcoming plans, active goals and today's routines when present. Keep notes one action away. Empty states offer a useful first action. Avoid default charts until a real question warrants one.

Navigation uses Home, Planner, Notes, Goals and Routines. On desktop use a compact sidebar. On mobile use a short primary navigation and a clearly labeled menu for remaining sections. Stack content by priority and keep touch targets comfortable.

Provisional palette uses warm neutral surfaces, deep ink text and a restrained accent. Compare light and dark themes after reviewing the videos. Use readable sans-serif body text and consider a restrained serif for prominent greetings. Define tokens for color, spacing, type, radius, elevation and motion. Build reusable buttons, inputs, cards, dialogs, navigation and status indicators. Support visible keyboard focus, reduced motion and accessible labels. Keep animation brief and optional.

### Initial journeys

1. Sign in, choose a display name and timezone, then add a first task from the empty dashboard.
2. Create a goal, add a milestone and task, schedule the task for today, then complete it from Home. The goal view reflects the same change.
3. Capture a note, link it to a goal and find it later through search.
4. Create a routine, record a completion or skip, then review its history without losing prior progress.
5. Reschedule an unfinished task and review the updated day without penalty messages.

## G. Development roadmap

1. Discovery approval. Review the video findings, confirm target users, initial scope, hosting budget and data region. Test the proposed journeys with a few prospective users.
2. Foundation. Set up the app, formatting, tests, design tokens and deployment preview. Add auth, migrations and isolation policies. Verify cross-account access is denied.
3. First connected slice. Build tasks, Home, goals and linked notes end to end. Test validation, persistence, rescheduling, keyboard use and mobile layout.
4. Routines and polish. Add flexible routine records and history. Verify date and timezone boundaries, empty states, loading and error recovery. Review real user feedback.
5. Release preparation. Run end-to-end tests, accessibility checks, security review and performance checks. Exercise backup restoration and account deletion/export. Configure monitoring and document operations.
6. Iterate. Add reminders or richer organization only after observing demand. Test notification consent, scheduling and delivery before enabling reminders.

Quality and security checks belong in each phase. Estimates should follow approval and a small technical spike, since team capacity and budget are unknown.

## H. Risks and recommendations

| Risk | Mitigation |
| --- | --- |
| Scope grows into many disconnected tools | Release the connected goal-to-task journey first and measure whether users find it useful. |
| Dashboard becomes cluttered | Prioritize today, hide empty sections and test information hierarchy. |
| Private data leaks | Apply least-privilege grants, row policies, ownership constraints and two-account tests. Review logs and caches. |
| Managed services become costly | Set a budget and usage alerts, review quotas and backup retention, and keep migrations portable. |
| Routine dates behave unexpectedly | Specify local-date semantics and test daylight saving and timezone changes. |
| Sensitive vault data raises risk | Defer vault storage until a threat model, encryption and recovery design have been reviewed. |
| Visual direction is premature | Review actual references and test accessible designs before locking the visual system. |

## Decisions requested

Approve or revise the initial audience, first-release scope and proposed stack. Confirm hosting budget and region before creating paid services. Supply the two reference videos for a timestamped review. No substantial implementation should begin until the founder approves the plan.
