# Happy Birthday, Metrin

A handcrafted interactive birthday gift webpage with zero build steps or external assets required.

## Open locally
Open [index.html](./index.html) directly in a browser, or run a local server:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Quick personalization
- **Without editing code:** Append `?to=Metrin&from=YourName` to the URL when sharing.
- **Full customization:** Edit the `CONFIG` object at the top of [script.js](./script.js) to update the greeting, letter paragraphs, appreciation cards, coupons, and year-ahead wheel forecasts.

## What's inside
1. **Ribbon-tied gift box** you tap to unwrap with confetti and optional chime audio.
2. **Twilight birthday cake** with 5 flickering candles you can tap, hold-to-blow, or blow out with your microphone, plus a private secret wish jar.
3. **Wax-sealed envelope** stamped with `M` that breaks open to reveal the birthday letter.
4. **Flip polaroid deck** of 5 illustrated notes with reshuffle and flip-all controls.
5. **Redeemable birthday coupons** with animated `REDEEMED` stamps saved in `localStorage`.
6. **Year-ahead fortune wheel** with eased spin physics and tick sounds.
7. **Downloadable PNG keepsake card** generated directly in the browser.
