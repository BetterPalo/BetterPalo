---
title: Tourism photo brief
---

For #64. The tourism page has no photos because none of the portal's photos
have clear terms ([licensing](../licensing.md)). Two ways to fix that.

## Option A: ask the LGU (best)

Write to the Palo Tourism Office asking to use their photos of the listed
spots on BetterPalo, with credit. Ask for the answer in writing (email or a
signed letter) and keep it on file. Say the site is unofficial and run by
volunteers.

## Option B: openly licensed or own photos

- Wikimedia Commons photos with CC BY, CC BY-SA or CC0. Record the author,
  licence and file page URL.
- Photos a team member took. Record "own work", the photographer and the
  licence they give (CC BY 4.0 suggested).

## Shot list

Start with the spots people visit most:

1. Palo Cathedral
2. MacArthur Landing Memorial
3. Guinhangdan Hill
4. Red Beach
5. Leyte Gulf View Deck
6. Palo Municipal Park

## Technical

- At least 800 px wide, landscape. The card crops to 4:3.
- Add `image` and `image_alt` to the spot's YAML in `src/content/tourism/`.
  The alt text says what is in the photo, not "photo of".
- Add a row per photo to `docs/data-sources.md`: source, owner, licence,
  permission.
- No people's faces without their consent.
