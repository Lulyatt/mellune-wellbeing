# Mellune Wellbeing — Product Scope

**Status:** Working scope, based on decisions agreed on 18 December 2026  
**Purpose:** Product source of truth for the MVP. This is a scope document, not a complete implementation specification.

## 1. Product vision

Mellune Wellbeing is a private, self-guided wellbeing and personal-development application. It brings together mental wellbeing, physical wellbeing, self-care and personal development in one configurable space.

The product should help people build sustainable routines, reflect on how they are feeling, set and work towards goals, and understand their progress over time. It should feel calm, welcoming, positive and uncluttered.

The app is not a diagnostic tool and does not replace professional care. It should provide appropriate signposting to professional support where relevant.

## 2. Product principles

- **User choice:** People choose which features, trackers, goals and targets they want to use.
- **Private by default:** Personal wellbeing data is private and individual. There are no community or social features in scope.
- **Self-guided:** No AI wellbeing assistant in the MVP.
- **Connected experience:** Relevant information should flow between features, the dashboard and the calendar without unnecessary duplication.
- **Flexible tracking:** Support user-defined goals and indicators, as well as templates and structured programmes.
- **Progress without pressure:** Show useful trends, milestones and streaks without points, leaderboards or competitive mechanics.
- **Incremental delivery:** Build a sound foundation, then add features in manageable, independently testable increments.

## 3. Users, accounts and access

- Users have individual accounts using email and password authentication.
- Optional multi-factor authentication should be offered, subject to confirming the supported Firebase provider and implementation requirements.
- Password recovery is handled by email-based password reset.
- Users can choose persistent or temporary session behaviour.
- Users can sign out explicitly.
- Each user can access only their own personal records and uploaded files.
- The app is private and individual; no sharing between users or social/community functionality is planned.

## 4. Core experience and navigation

- Feature-based navigation rather than category-based navigation.
- A central dashboard provides an overview of selected wellbeing activity.
- Dashboard widgets can be shown or hidden by the user. Complex drag-and-drop rearrangement is not required initially.
- A dedicated Calendar page aggregates relevant activity from across the application.
- A dedicated Explore page provides a browsable library of wellbeing activities, exercises and resources.
- Responsive web application for desktop, tablet and mobile. Dedicated native mobile apps may be considered in the future.

## 5. Feature scope

### 5.1 Dashboard

- Configurable show/hide widgets.
- Widgets reflect the latest relevant information from their source features.
- Overview of goals, habits, wellbeing tracking and recent activity, depending on user choices.
- No complex widget rearrangement requirement for the MVP.

### 5.2 Goals and programmes

- User-defined goals.
- Goal templates and structured programmes.
- Flexible daily, weekly and monthly targets.
- Users decide which activities or trackers contribute to which goals.
- Historical target values are preserved when a target changes; new values apply from their effective date onwards.
- Goals can be archived or deleted.

### 5.3 Habits and routines

- Habit tracking with flexible frequencies and targets.
- Suggested routine templates and user-created routines.
- Individual completion records are retained as the source of truth.
- Streaks and completion summaries are calculated from historical records where practical.
- Habits and routines can be archived or deleted.

### 5.4 Journal

- Text entries.
- Optional photos.
- Mood tags and reflection prompts.
- Flexible, user-led reflection.
- Journal entries have additional privacy controls.
- Optional PIN or biometric protection may be offered where supported by the device/browser; limitations must be explained accurately.
- Daily intentions are optional journalling prompts, not a separate standalone feature.

### 5.5 Mood and emotional wellbeing

- Quick daily mood check-ins.
- Optional detailed entries including emotions, intensity and contributing factors.
- User-selected wellbeing indicators.
- Self-help resources, coping strategies and exercises for stress, anxiety and emotional wellbeing.
- Appropriate signposting to professional support.
- The app must not diagnose or imply that it replaces professional care.

### 5.6 Physical activity and sleep

- Physical activity is manually logged initially; no wearable/device integration is required for the MVP.
- Sleep tracking includes bedtime, wake time and duration, with optional quality ratings and notes.

### 5.7 Nutrition and hydration

- Nutrition tracking.
- Hydration tracking with user-defined targets.
- Historical targets remain associated with the dates on which they applied.

### 5.8 Explore library

- Dedicated browsable library of wellbeing activities, exercises and resources.
- Content should be organised so users can discover relevant activities without requiring an AI assistant.

### 5.9 Calendar

- Dedicated calendar page.
- Automatically displays relevant records from across features, including goals/deadlines, habit completions, journal entries, mood check-ins, exercise, sleep, nutrition, hydration, reminders and scheduled activities.
- Users should not need to manually recreate records as calendar events when those records already exist in a feature.
- User-created reminders are supported. Automatic prompts are not required.
- Calendar entries should link back to their source feature/record.

### 5.10 Profile and preferences

- Personal details, preferences, interests and goals.
- Overview of wellbeing activity.
- Users can edit personal information and preferences at any time.
- Profile completion is optional.

### 5.11 Reviews and summaries

- Visual progress tracking, charts and trends.
- Weekly and monthly automatic summaries.
- Optional guided weekly/monthly reflections.
- Milestones, habit streaks and progress celebrations.
- No points, leaderboards or competitive gamification.

## 6. Onboarding

- Short welcome/introduction.
- Optional selection of interests and priorities.
- Optional dashboard customisation.
- Onboarding is skippable.
- Users can access the dashboard and Explore immediately; some features may require setup.
- Profile completion is optional.
- Optional sample content may include example goals, habits, journal entries/prompts, routines and demonstration charts. Sample content must be clearly distinguished from real user records and can be dismissed or replaced by starting blank.
- Onboarding choices inform suggestions; they must not silently create assumptions or unwanted tracking. Users accept or change suggestions.

## 7. Privacy, security and data controls

- Private by default.
- Optional data sharing for research or service improvement requires explicit opt-in, can be withdrawn, and must not be a condition of access.
- Journal records have additional privacy controls.
- Users can move individual records to Recently Deleted or permanently delete them immediately.
- Recently Deleted records are retained for 7 days, can be restored during that period, and are permanently deleted after 7 days.
- Ordinary record deletion uses an in-app confirmation. Password confirmation is required for account deletion and significant account security changes.
- Self-service account deletion is available in settings, with a clear explanation and password confirmation.
- Account deletion must cover associated data and document any backup-retention limitations; do not promise immediate removal from every backup copy.
- Dedicated Privacy & Data Settings cover consent, journal privacy, exports and account deletion.
- Users can export personal data as readable PDF documents. Exports should support journal entries, mood history, goals/habits, wellbeing tracking history and weekly/monthly reviews, with feature/date-range selection where practical.
- Full data deletion and export behaviour must be consistent across linked features and records.

## 8. Feature relationships and consistency

- The calendar aggregates records from their source features.
- Dashboard widgets reflect current information from source features.
- Features can be linked; users choose which activities contribute to which goals or targets.
- Editing or deleting a source record updates its calendar/dashboard representation and any linked progress.
- Avoid maintaining separate copies of the same underlying information.
- Feature-specific records may reference shared activity records where that makes sense.

## 9. Accessibility and responsive behaviour

- Target WCAG 2.2 AA.
- Responsive desktop, tablet and mobile layouts within the same web application.
- Use the existing Google Stitch desktop and mobile designs for Dashboard, Journal and Explore as visual references; they have already been created and should be exported/integrated into the project as part of the design handoff.
- Support browser/device text scaling.
- Respect the operating system/device reduced-motion preference.
- Support keyboard navigation, screen readers, readable contrast, accessible forms and clear error messages.
- No separate in-app font-size setting is required initially.
- One consistent visual identity; no user-selectable themes or appearance settings initially.

## 10. MVP delivery approach and definition of done

- Foundation-first: establish architecture, authentication, database foundations and design system, integrate the existing Stitch designs and build the core dashboard before progressively adding features.
- Use dependency-led planning while building shared navigation and UX foundations early.
- Deliver features in manageable, independently testable increments and deliberately integrate related features.
- Avoid premature infrastructure and unnecessary abstractions.
- Account for plausible future requirements in architectural decisions, but do not build infrastructure until it is genuinely needed.
- A feature is complete only when it works to the agreed requirements, has appropriate automated tests, handles errors and edge cases, meets accessibility requirements, works responsively across supported screen sizes, and has passed review before release.

## 11. Explicitly out of scope for the MVP

- AI wellbeing assistant.
- Social/community features or sharing personal records with other users.
- Wearable/device integrations for physical activity or sleep.
- Dedicated native mobile applications (responsive web first).
- Points, leaderboards and competitive gamification.
- Complex dashboard drag-and-drop rearrangement.
- Automatic prompts or unsolicited reminders.

## 12. Open product decisions

- Whether users can create fully custom tracker categories (not yet decided).
- Exact MVP feature prioritisation and sequencing will be established in the backlog.
- Detailed Explore library content and taxonomy remain to be specified.
- Monetisation remains undecided and is deferred.

---

This scope should be expanded into a detailed `SPEC.md` with user journeys, edge cases and acceptance criteria before implementation begins.
