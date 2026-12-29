# NOOK experience direction

Proposal for review. This supplements the [discovery plan](discovery.md). Visual choices and feature priorities remain open for approval.

## What the videos show

I sampled the supplied recordings at roughly one frame per second. The screens are filmed at an angle, which limits reading small labels. The recordings demonstrate visible views and some interactions. They do not establish backend behavior, keyboard support or mobile layouts.

| Reference | Observations | Adopt | Improve or avoid |
| --- | --- | --- | --- |
| V1, 0–11 seconds | Navy cards, a life-balance graphic, weekly charts, daily task lists, habit rows and travel goal checklists. The dashboard makes the breadth of the planner immediately visible. | A rich overview and expandable goal details. | Give the next action more space. Avoid scores for areas of life unless users define what those scores mean. Small labels and many similar cards compete for attention. |
| V2, 0–14 seconds | Pink panels, morning/afternoon/evening task groups, habit controls, charts and a dialog offering another time or day for unfinished items. | Flexible rescheduling and clear time-of-day grouping. | Use stronger text contrast and a restrained palette. Offer rescheduling as an option, without implying unfinished tasks must be moved. |
| V3, 0–25 seconds | A dark interface with a circular day view, colored timeline blocks, a focus timer, a weekly calendar and appearance settings. The recording also shows the app being customized. | An optional circular day view, a weekly view and personal themes. | Provide a list alternative for precise editing. Keep timers opt-in. Avoid requiring users to account for every hour. Theme controls should preserve contrast. |

## The proposed identity

Make NOOK feel like a personal space that responds to real activity. Use warm ivory surfaces, deep plum or ink text, muted sage and apricot accents, soft edges and generous spacing. Offer a dusk theme with deep navy surfaces. Treat these as directions to prototype after reference review, with contrast checked for every theme.

The main visual feature is a day dial beside a practical Today list. Scheduled activities appear as colored arcs, with unscheduled tasks in the list. Selecting an arc opens the same task editor as the list. Show overlapping events clearly and provide an accessible text equivalent. The dial is optional on small screens and in user preferences.

## A more expressive experience

| Feature | Interaction and value | Release |
| --- | --- | --- |
| Today workspace | A welcoming date header, next actions and quick capture. Completing a task updates its linked goal immediately, with a brief visual confirmation and Undo. | First |
| Day dial | Select a segment to inspect or edit a scheduled activity. Switch to a list at any time. The current-time marker helps orient the day. | Prototype alongside Today, ship if useful |
| Goal paths | Show a goal as a sequence of real milestones. Opening a milestone reveals its tasks and notes. Progress comes from completed milestones, with the count visible. | First |
| Personal notes | Capture a thought quickly, link it to a goal and retrieve it through search. Pin frequently used notes. | First |
| Routine garden | An optional visual summary shows completed routine days as gentle plant growth. A missed day leaves history intact. A plain history view remains available. | Later, test the metaphor first |
| Focus space | Start an optional timer from a task. Pause or stop freely. Store a session only when the user chooses to save it. | Later |
| Weekly canvas | Review scheduled blocks across the week and move tasks through an accessible editor. Dragging can be an additional shortcut. | Later |
| Personal dashboard | Choose card order, accent and light or dusk appearance. Start with a small set of presets. | Later |
| Contextual suggestions | Offer a clear action such as moving an unfinished task to another date. Explain why it appeared and allow dismissal. | Later |

The creative layer should celebrate actual progress with subtle motion, gentle transitions and optional illustrations. Respect reduced-motion settings. No points, rankings, lost streaks or pressure to return. Avoid decorative charts that imply precision about someone's wellbeing.

## Example journey

1. A person creates a goal to prepare a portfolio and adds a milestone for a first draft.
2. They create a task from that milestone and schedule it for 4 pm. It appears in Today and on the dial.
3. They attach a note with ideas. The goal page shows the note and task without duplicate entry.
4. They complete the task. The milestone view updates and offers Undo.
5. If the task remains unfinished, they can move it, leave it unscheduled or keep it where it is.

## Design and implementation sequence

1. Create a visual prototype of Today, goal details and the task editor. Compare the dial with a list-only version using the same example data. Mark all example data as fictional.
2. Test whether people can capture, find and reschedule work. Check keyboard use, contrast, reduced motion and mobile layout.
3. Build the approved connected task, goal and note flows with authentication and data isolation. Add the dial only if testing shows it helps.
4. Add routines, weekly planning and focus sessions in separate releases. Measure usefulness through voluntary feedback and task success.
5. Expand personalization and illustrations after the core flows are reliable. Keep sensitive vault storage and AI outside the initial release.

## Decisions for review

The proposed first audience is people who already juggle task planners and notes. The first design experiment compares the day dial with a list. The first release centers on connected goals, tasks and notes. Approve or revise these choices before substantial implementation. Hosting, budget and data region also require a decision.
