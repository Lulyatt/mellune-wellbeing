# Mellune Wellbeing — Data Model Principles

**Status:** Conceptual model only. The database technology and detailed schema have not yet been finalised.

## 1. Purpose

This document records the data relationships and persistence principles agreed during product planning. It is not a final Firestore schema or PostgreSQL schema. Final modelling must follow the database comparison and query prototypes documented in `ARCHITECTURE.md`.

## 2. Core modelling principles

1. **User ownership:** Every personal record belongs to one user and must be inaccessible to other users by default.
2. **Feature ownership:** Features own their domain-specific records (for example, journal entries, sleep records and goals).
3. **Shared references:** Related records reference one another rather than duplicating the same underlying information.
4. **Source of truth:** Individual activity/completion records are the source of truth for historical tracking. Summaries may be calculated or cached for performance, but must be rebuildable or reconcilable.
5. **Historical integrity:** Changes to targets or configuration must not rewrite the meaning of historical records.
6. **Consistent deletion:** Deleting or restoring a source record must update linked displays and derived progress consistently.
7. **Time-zone correctness:** Distinguish a real point-in-time timestamp from a user's local calendar date.
8. **Privacy:** Store only what the feature needs; apply user-level access controls and minimise sensitive data in logs/telemetry.

## 3. Conceptual entities

The following are candidate domain entities. Their exact fields, relationships and storage layout remain to be designed.

| Domain | Candidate records | Notes |
|---|---|---|
| Account | User, profile, preferences, consent settings | Identity is managed by the authentication provider; application profile/preferences are separate user-owned data. |
| Goals | Goal, goal target/version, goal-activity link | User-defined goals, templates/programmes and effective-dated targets. |
| Habits | Habit, habit schedule/configuration, habit completion | Completion records are individual historical events. |
| Routines | Routine, routine template, routine step/schedule, routine completion | Support both suggested templates and user-created routines. |
| Journal | Journal entry, attachment/photo reference, prompt/tag | Journal content requires additional privacy controls. |
| Mood | Mood check-in, emotion/intensity/factor detail | Quick and detailed check-ins; user-defined indicators may need a flexible representation. |
| Exercise | Activity record, activity type/details | Manually logged initially; may contribute to user-selected goals. |
| Sleep | Sleep record, quality rating, notes | Store sleep interval and local date semantics carefully. |
| Nutrition | Nutrition entry/record | Exact level of detail is not yet specified. |
| Hydration | Hydration entry, target/version | Individual intake records and effective-dated targets. |
| Calendar | Calendar projection/reference, reminder, scheduled activity | Calendar should aggregate source records rather than become a second source of truth for feature records. |
| Explore | Activity/resource content, category/tag | Library content may be shared/static rather than user-owned; user interactions may be user-owned. |
| Reviews | Weekly/monthly summary, guided reflection | Derived from underlying records; distinguish generated summaries from user-authored reflections. |
| Data lifecycle | Deletion state, deletion timestamp, restore metadata | Supports Recently Deleted for 7 days, restore and permanent deletion. |

## 4. Relationships and feature integration

Examples of intended relationships:

- A user owns goals, habits, routines, journal entries, mood entries and tracking records.
- A habit has many completion records.
- A goal may be linked to one or more activity types or specific records according to user configuration.
- A logged activity may contribute to a selected goal, appear on the calendar and update dashboard summaries.
- A journal or mood entry may appear on the calendar as a reference to the source record.
- A reminder or scheduled activity is distinct from a completed activity record.
- Weekly/monthly summaries derive from underlying records and should not replace them.

Avoid copying the full contents of a journal entry, activity or goal into the calendar or dashboard. Store a reference or generate a projection that can be refreshed when the source changes.

## 5. Historical target changes

When a user changes a goal, habit or tracking target:

- Preserve the previous target and the period during which it applied.
- Apply the new target from its effective date onwards.
- Historical completion and progress should be evaluated against the target that applied at the time.
- Do not simply overwrite the old target value if doing so would change historical reports.

A versioned/effective-dated target model is likely appropriate, but the exact representation depends on the selected database.

## 6. Completions, activities and summaries

- Store individual completion/activity events as separate records.
- Calculate streaks, completion rates and historical progress from source records where practical.
- Cached summaries may be introduced for performance, but they must not become the only copy of historical truth.
- If a cached summary is used, define how it is invalidated/recalculated after edits, deletions, target changes and restores.
- Users choose which activities count towards which goals/targets.

## 7. Calendar and dashboard projections

- Calendar is a cross-feature view, not a duplicate store for all feature data.
- Dashboard widgets read from or derive from their source feature data.
- Each displayed item should retain enough identity to navigate to its source record.
- Editing/deleting/restoring a source record must update its calendar/dashboard representation and any linked progress.
- Scheduled reminders are their own records because they are not necessarily completed activities.

## 8. Time and dates

Use a combination of UTC timestamps and local calendar dates:

- Store UTC timestamps for events representing an exact moment in time (for example, when a user created a record or completed an activity).
- Store local calendar dates for day-based concepts such as a daily journal entry, habit completion date or daily target.
- Retain the relevant time-zone identifier for scheduled/recurring behaviour where needed to interpret local times correctly.
- Do not assume that converting every date to UTC preserves the user's intended local day.
- Test daylight-saving transitions and travel/time-zone changes.

## 9. Deletion, restore and retention

- Individual records can be moved to Recently Deleted or permanently deleted immediately.
- Recently Deleted retention is 7 days.
- Users can restore records during the 7-day period.
- Records are permanently deleted after 7 days unless restored.
- Linked calendar entries, dashboard projections and goal summaries must be updated when a record is deleted or restored.
- Account deletion must cover associated records and uploaded files, while documenting any backup retention that cannot be removed immediately.
- The implementation must define how references to deleted records behave and prevent orphaned data where possible.

## 10. Security and privacy requirements

- Enforce ownership at the database/storage access layer, not only in the UI.
- Default-deny access and grant only the minimum required permissions.
- Test cross-user access attempts.
- Store uploaded journal photos in user-scoped storage locations with restrictive rules.
- Avoid putting journal text, mood descriptions or other sensitive values in logs, traces, metric labels or error messages.
- Additional client-side encryption remains under investigation and is not yet a committed design.

## 11. Initial Firestore collection sketch (provisional only)

If Firestore is selected after evaluation, a user-centred layout may be explored, for example:

```text
users/{userId}
  profile
  preferences
  goals/{goalId}
  habits/{habitId}
  habitCompletions/{completionId}
  routines/{routineId}
  journalEntries/{entryId}
  moodEntries/{entryId}
  activities/{activityId}
  sleepEntries/{entryId}
  nutritionEntries/{entryId}
  hydrationEntries/{entryId}
  reminders/{reminderId}
  scheduledActivities/{scheduledActivityId}
  reviews/{reviewId}
```

This is illustrative, not a final collection design. Firestore subcollections, top-level collections, denormalised projections and query-specific indexes must be compared against actual access patterns. Do not implement this sketch without first validating required queries and security rules.

## 12. Required database validation before final schema

Prototype representative use cases against Firestore and PostgreSQL, including:

1. Calendar view for a day/week/month combining multiple feature types.
2. Dashboard widgets showing recent and aggregated data.
3. Goal progress derived from linked activity/completion records.
4. Effective-dated target changes with historically accurate reports.
5. Weekly/monthly summaries and charts over longer date ranges.
6. Search/filtering of user records, including journal privacy implications.
7. Exporting a user's data to readable PDFs.
8. Cascading or coordinated delete, restore and permanent-delete workflows.
9. Transactions/concurrency for completion records and goal progress.
10. Security rules/row-level access ensuring users cannot read or mutate another user's data.

Compare developer complexity, query flexibility, consistency/transactions, cost at plausible usage, backup/restore, operational burden and suitability for future reporting. Record the outcome in an Architecture Decision Record before finalising the schema.

## 13. Open data-model decisions

- Final database choice: Firestore versus PostgreSQL.
- Whether users can create fully custom tracker categories and how flexible their fields need to be.
- Exact nutrition data detail and whether entries are manual/simple or more structured.
- Exact representation of shared activities and user-configured goal contribution rules.
- Calendar projection strategy and whether any denormalised records are needed for performance.
- Data retention and backup deletion details for account deletion.
- Additional encryption/key management strategy.
