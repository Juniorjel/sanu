# Our Story — Birthday Timeline Website (December 25, 2026)

A romantic, standalone birthday story timeline built for **December 25, 2026** — tracing your journey from your first conversation on **June 30, 2026**, through your first movie date on **August 9**, every single meetup across August, September, October, and November, the trip to **Hetauda** on **December 6**, and all the chapters still ahead.

## Quick Personalization

Open `story-config.js` to customize everything in seconds:
1. **Names**: Update `herName` and `yourName` at the top of `story-config.js`.
2. **Memories**: Edit the `title`, `note`, or `handwritten` captions for any date.
3. **Photos** (optional): Place any photos inside the `photos/` folder and set `photo: "photos/your-photo.jpg"` (and optional `photoCaption`) on any milestone in `story-config.js`.
4. **Birthday Love Letter**: Edit the `letter` section at the bottom of `story-config.js`.

## Viewing Locally

You can open `index.html` directly in any browser, or run a quick local server from `/var/www/story`:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.
