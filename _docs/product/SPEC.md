# Mellune Wellbeing — First slice

**Status:** Specification for the first slice.  
**Sources:** [Product scope](SCOPE.md), [Architecture](ARCHITECTURE.md) (open decisions only), [Design](../design/DESIGN.md), [Design system](../design/design-system.md), and the six Stitch screens under `_docs/design/screens/`.

This document specifies the shared header and the Home, Explore, Progress, and Journal destinations. It names destinations and does not choose URL paths. It does not choose application breakpoints or a database.

The Stitch files are visual references. Acceptance criteria in this document are checks on a running page. Items listed under [Unresolved](#unresolved) and [Out of scope](#out-of-scope) are not acceptance criteria.

## Names

The nav label **Home** is the dashboard screen. The Stitch title of that screen is **Dashboard** (`Mellune Wellbeing — Dashboard` on desktop, `Mellune Wellbeing — Dashboard (Mobile)` on mobile). This spec uses **Home** for the product destination and **Dashboard** only for that Stitch title.

Explore keeps the name **Explore**. Journal keeps the name **Journal**. The Journal Stitch title is **My Journal**. There is no Stitch screen for Progress.

## Header

Home, Explore, and Journal each show this header.

- The wordmark is the text **Mellune Wellbeing**. The mark image in the exports has an empty text alternative, so the image does not add a name. The wordmark leads to Home.
- The navigation has the accessible name **Main navigation**. Its destinations are **Home**, **Explore**, and **Progress**, in that order.
- A settings control has the accessible name **Settings**.
- A profile control has the accessible name **Open profile menu**.

Current destination, exposed as the current page (`aria-current="page"` in the exports):

- On Home, Home is current.
- On Explore, Explore is current.
- On Journal, no navigation item is current.
- This spec does not specify a current item for Progress. No Progress screen exists to show one.

The header names these destinations and does not choose paths.

### Desktop and mobile

On the desktop exports the header is one row: the wordmark, then the navigation, then Settings and the profile control.

On the mobile exports the header is two rows. The first row is the wordmark with Settings and the profile control. The second row is the navigation.

### Acceptance criteria

- The wordmark **Mellune Wellbeing** is shown and leads to Home.
- The navigation is named **Main navigation** and offers Home, Explore, and Progress.
- A control named **Settings** is shown.
- A control named **Open profile menu** is shown.
- On Home, Home is the current navigation item.
- On Explore, Explore is the current navigation item.
- On Journal, no navigation item is current.
- On a desktop layout the navigation sits in the header row. On a mobile layout it sits on a second row.

## Home

Home is the dashboard screen. Its Stitch title is Dashboard.

Home shows a greeting and a **Check In** control. In the exports the greeting and the Check In label are one control: activating that control is Check In. The export greeting reads “Hi Luke, how are you feeling today?”. The name Luke is sample, not required copy. See [Sample, not requirements](#sample-not-requirements).

The check-in composer is hidden until Check In is used. The composer contains:

- a field whose accessible name is **How are you feeling today?**
- a **Close** control
- a **Save check-in** control

The check-in placeholder in the export is sample, not required copy.

Home shows four shortcuts: **My Goals**, **My Journal**, **My Calendar**, and **My Progress**. My Journal leads to Journal. My Progress leads to Progress. This slice names My Goals and My Calendar as shortcuts and does not specify goals behaviour or calendar behaviour.

Home shows a footer date line. The date written in the export is sample, not required copy.

On the desktop export the shortcuts are four across. That file’s shortcut grid is two columns until its own `md` class, then four. On the mobile export the shortcuts are two across. This spec records that difference and does not choose an application breakpoint.

The exports give this content the region names **Daily check-in** and **Personal shortcuts**. Shortcut illustrations are decorative and have no text alternative.

### Prototype behaviour

- While the composer is closed, Check In shows it, focuses the check-in field, and exposes the composer as open.
- Activating Check In while the composer is open hides it and exposes it as closed.
- Close hides the composer and exposes it as closed.
- Save check-in hides the composer and exposes it as closed.
- The composer is exposed as open or closed on the Check In control (`aria-expanded` true when open, false when closed).
- The prototype does not clear the check-in text and does not store it.

Empty text and persistence are unresolved. They are not acceptance criteria.

### Acceptance criteria

- Home shows a greeting together with a **Check In** control.
- Before Check In is used, the composer is hidden and Check In exposes it as closed.
- The composer has a field named **How are you feeling today?**, a **Close** control, and a **Save check-in** control.
- Activating Check In while the composer is closed shows the composer, focuses the check-in field, and exposes the composer as open.
- Activating Check In while the composer is open hides the composer and exposes it as closed.
- Close hides the composer and exposes it as closed.
- Save check-in hides the composer and exposes it as closed.
- Hiding the composer leaves the check-in text in the field.
- **My Goals**, **My Journal**, **My Calendar**, and **My Progress** are shown. My Journal leads to Journal. My Progress leads to Progress.
- Home shows a footer date line.
- The shortcuts are four across on a desktop layout and two across on a mobile layout.

## Journal

Journal opens from **My Journal** on Home. **Back to Home** returns to Home.

Journal shows the shared header with no navigation item current.

Journal shows a previous-day control with the accessible name **Previous day**, a next-day control with the accessible name **Next day**, and a date heading. The dates in the export are sample, not required copy.

The journal spread is a region named **Open journal**. That name is the page content, not a further control. Back to Home and the day controls sit outside that region.

Inside Open journal the exports use two regions:

- **Daily check-in summary**, with the labels **Sleep Score**, **Mood**, and **Achievements**, and the label **Daily Check-in**.
- **Daily journal notes**, with **Reflections & Notes**, the heading **Today's Journal**, the status, the notes field, and **Save Entry**.

The notes field’s accessible name is **Write notes about your day**.

The page footer line is **Mellune Wellbeing · Personal Journal**.

On the desktop export Journal is two columns: the summary, then the notes. That file is one column until its own `md` class, then two. On the mobile export Journal is one column, with the summary before the notes. This spec records that difference and does not choose an application breakpoint.

The sleep score, the mood copy, the three achievements, the lorem ipsum in the notes, and the page numbers 12 and 13 are sample, not requirements.

### Prototype behaviour

- The status starts as **Saved**.
- Changing the notes sets the status to **Editing**. The prototype sets Editing on a change and leaves it as Editing until Save Entry. It does not compare the text with an earlier value.
- Save Entry sets the status to **Saved**.
- Save Entry does not store the text.

Storage of an entry is unresolved. It is not an acceptance criterion.

The previous-day and next-day controls are visible. In the prototype, activating them does not change the date. Their behaviour is unresolved. It is not an acceptance criterion.

### Acceptance criteria

- My Journal on Home opens Journal.
- **Back to Home** returns to Home.
- The shared header is shown and no navigation item is current.
- **Previous day** and **Next day** are visible, with those accessible names.
- A date heading is shown.
- The journal spread is a region named **Open journal**, and that region is not a control.
- **Sleep Score**, **Mood**, **Achievements**, and **Daily Check-in** are shown.
- **Reflections & Notes**, **Today's Journal**, and **Save Entry** are shown.
- The notes field’s accessible name is **Write notes about your day**.
- The status starts as **Saved**.
- Changing the notes sets the status to **Editing**.
- Save Entry sets the status to **Saved**.
- The footer line **Mellune Wellbeing · Personal Journal** is shown.
- Journal is two columns on a desktop layout and one column on a mobile layout.

## Explore

Explore shows the heading **What shall we work on?**

It offers six topics, each a button with an illustration that has a text alternative, in this order:

1. Sleep
2. Exercise
3. Nutrition
4. Reduce Screentime
5. Mindfulness
6. Habit Forming

The export’s illustration descriptions are sample, not requirements. See [Sample, not requirements](#sample-not-requirements).

The page footer line is **Mellune Wellbeing · Explore Topics**.

The exports give the topic group the region name **Wellbeing topics**.

The desktop Explore export steps from one column to two to three (`grid-cols-1`, then `sm:grid-cols-2`, then `lg:grid-cols-3`). The mobile Explore export uses two columns. Those classes describe the export. This spec does not choose application breakpoints.

### Prototype behaviour

The prototype does not open a topic. Activating a topic button stays on Explore.

Explore taxonomy and topic destinations are unresolved. They are not acceptance criteria.

### Acceptance criteria

- The heading **What shall we work on?** is shown.
- Sleep, Exercise, Nutrition, Reduce Screentime, Mindfulness, and Habit Forming are shown, in that order.
- Each topic is a button with an illustration that has a text alternative.
- Activating a topic does not open a topic.
- The footer line **Mellune Wellbeing · Explore Topics** is shown.
- Explore is the current navigation item.
- On a desktop layout the topics step from one column to two to three. On a mobile layout they are two columns.

## Progress

No Stitch screen exists for Progress. This spec does not invent Progress content.

Progress is a header destination. It is also the target of **My Progress** on Home.

This spec does not specify a current navigation item for Progress.

### Acceptance criteria

- The header destination Progress and the Home shortcut My Progress lead to the same Progress destination.

## Settings and profile

Settings and the profile control are header controls. The exports give them no screen and no action.

Account behaviour is unresolved. What activating Settings or Open profile menu does is not an acceptance criterion.

### Acceptance criteria

- Settings and Open profile menu are present in the header, with the accessible names in [Header](#header).

## Layout and export paths

The desktop and mobile exports differ in these ways:

- The navigation sits in the header row on desktop and on a second row on mobile.
- Home shortcuts are four across on desktop and two across on mobile.
- Journal is two columns on desktop and one column on mobile.
- The desktop Explore export steps from one column to two to three. The mobile Explore export uses two columns.

This spec does not choose application breakpoints. Responsive classes inside an export file are part of that export. They are not a decision about the application’s breakpoints.

Links in the six screens to `WellbeingDashboard.html`, `WellbeingDashboardMobile.html`, `ExploreMobile.html`, and `JournalMobile.html`, and the hash links `#home`, `#explore`, `#progress`, `#goals`, `#journal`, and `#calendar`, are export paths. They are not the application’s routes.

## Sample, not requirements

The following appear in the Stitch exports. They are sample. They are not required copy, and they are not acceptance criteria.

- The name **Luke** in the Home greeting.
- The initials **CH** on the profile control. The control’s accessible name remains **Open profile menu**.
- The Home footer date **Thursday, December 17**.
- The Journal dates **Thursday** and **December 17, 2026**.
- The sleep score **84 / 100** and the line **7h 40m · Restful, steady overnight rhythm**.
- The mood **Calm & Grounded** and the line **Steady morning energy with a quiet afternoon pace.**
- The three achievements: **25-minute morning walk outdoors**, **Drank 6 glasses of water before 4 PM**, and **15 minutes of screen-free reading**.
- The lorem ipsum in the journal notes field.
- The page numbers **12** and **13**.
- The check-in placeholder **Write a few words about your energy, mood, or whatever is on your mind...**
- The journal placeholder **Write about your day...**
- The Explore illustration descriptions: “A small woodland fox curled up asleep”, “A badger running on a track wearing a headband and wristband”, “A woodland rabbit eating a carrot”, “A woodland rabbit sitting down reading a book”, “A sheep sitting peacefully meditating”, and “A small woodland creature surrounded by a semi-circle of daily routine objects”.

## Unresolved

These stay unresolved. None of them is an acceptance criterion.

- Empty check-in text, and persistence of a check-in.
- Storage of a journal entry.
- What the previous-day and next-day controls do. The prototype does not change the date.
- Explore taxonomy and where a topic leads.
- Account behaviour, including what Settings and Open profile menu do.
- URL paths. This spec names destinations only.
- Application breakpoints.
- The database: Firestore versus PostgreSQL.
- Whether people can create custom trackers.
- Monetisation.
- Additional encryption beyond the platform’s encryption in transit and at rest.
- Multi-factor authentication.
- Observability.

## Out of scope

This slice does not specify:

- Goals behaviour.
- Calendar behaviour.
- Accounts.
- Stored check-ins.
- Stored journal entries.
- Score calculation.
- Topic pages.

The wider product scope still describes those areas for the MVP. They are not part of this slice, and this spec does not copy them into requirements.

Firestore versus PostgreSQL, custom trackers, monetisation, encryption, MFA, and observability are named in [Unresolved](#unresolved) and are left unresolved.
