# Mellune Wellbeing — Design references

**Status:** Visual handoff from Google Stitch. These files are references, not the application.

## What to read

- [Design system](design-system.md) — colour, type (DM Sans), spacing, shape, motion, and voice.
- [Brand mark](brand/mark.png) — the M-and-sun mark on warm ivory. The Stitch export stored this as `sage_embrace_rising_sun_7eee04.png/screen.png`.

## Screens

Open `index.html` in a browser. Each screen is a static Tailwind page. Explore keeps its illustrations in a local `images/` folder. The other screens embed artwork in the HTML.

| Screen | Desktop | Mobile |
|---|---|---|
| Dashboard | [screens/dashboard](screens/dashboard/index.html) | [screens/dashboard-mobile](screens/dashboard-mobile/index.html) |
| Journal | [screens/journal](screens/journal/index.html) | [screens/journal-mobile](screens/journal-mobile/index.html) |
| Explore | [screens/explore](screens/explore/index.html) | [screens/explore-mobile](screens/explore-mobile/index.html) |

Dashboard shortcuts are My Goals, My Journal, My Calendar, and My Progress. Explore topics are Sleep, Exercise, Nutrition, Reduce Screentime, Mindfulness, and Habit Forming.

## Not in this export

The design system points at a `components/` sticker sheet (avatar, button, card, typography). Those HTML files were not included. Screen markup uses `<!-- COMPONENT: name -->` comments where those components would apply.
