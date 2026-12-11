# Our Advent Calendar

Two mobile-friendly advent calendars: one for Dave (filled in by Kaisla) and one for Kaisla (filled in by Dave).
It is plain HTML, CSS and JavaScript, so there is no build step.

## Who edits what

| Calendar | Edited by | File | Photos go in |
| --- | --- | --- | --- |
| Dave's | Kaisla | `doors-for-dave.js` | `images/dave/` |
| Kaisla's | Dave | `doors-for-kaisla.js` | `images/kaisla/` |

Each door has a `message` and, optionally, a `title` and `image`, for example:

```js
5: { title: "Coffee date", message: "Saturday morning, my treat ☕", image: "images/kaisla/day5.jpg" },
```

### Editing on GitHub (works on a phone)

1. Open the repository on github.com and tap your file (e.g. `doors-for-kaisla.js`).
2. Tap the ✏️ pencil icon, change the messages, then **Commit changes**.
3. To add a photo, open the `images/dave` or `images/kaisla` folder, choose **Add file → Upload files**, and then reference it in your file.

The live site updates about a minute after each commit.

## Links

- Picker: `https://daveschmidt1604.github.io/advent-calendar/`
- Dave's calendar: `https://daveschmidt1604.github.io/advent-calendar/#dave`
- Kaisla's calendar: `https://daveschmidt1604.github.io/advent-calendar/#kaisla`

## Host on GitHub Pages

1. Create a repository on GitHub and upload/push these files.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
3. Add each other as collaborators under **Settings → Collaborators** so both of you can edit.

On a phone, open your link and use **Add to Home Screen** to get an app icon.

Note: everything in the repository is public on the site, so either of you *could* peek at the other's file. No peeking!
