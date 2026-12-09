# Changelog

## 0.6.8

- **X works again:** X rebuilt its website in December 2026 and the hooks hush used were gone, so X showed up mostly untouched. hush now recognises the new X: its colours become hush's quiet palette, the menu is quiet lowercase words without Grok, Subscription, Creator Studio, Articles, Calls and Follow, the right column (trends, news, who to follow, Premium) goes, the Post button is a quiet solid, posts lose the view counts and Grok's "explain this post", the floating Grok and chat buttons go, ads and suggestion modules leave the timeline, and focus mode, menu style, soft media, hidden counts, mute words and notifications all follow the new layout. The old X keeps working for anyone still served it.
- **Roblox menu:** the menu column no longer clips its contents. The "you are here" pill had run into the edge and unread counts were cut short (113 showed as 11); the account row is now a small avatar beside your name.
- **Roblox profiles:** items, games and favourites sit straight on the page, without Roblox's grey squares behind transparent pictures.

## 0.6.7

- **Roblox loading placeholders, redesigned:** Roblox's sliding grey band becomes a flat, soft surface in hush's tone with a faint glint passing over it (or, with reduced motion on, a gentle breathe), and thumbnails ease in when they arrive.
- **Faster, especially on Roblox:** the Roblox pass runs less often and only measures the page's layout on a new page, a resize or once a second (it used to force Chrome to re-lay out the page several times a second while Roblox loaded). Muted words and calm titles look only at new or changed items, with a full sweep every few seconds, instead of re-reading every tile on every change. The calm home feed keeps Roblox's "load more" tile hidden, so it doesn't fetch games behind the three rows you see.
- **Roblox dark mode doesn't flash white** between pages: hush remembers your theme and paints it on the first frame, before Roblox marks it a second or two later.
- **Roblox verified checkmarks** are blue again (they'd turned grey with hush's calm buttons).
- **Never stuck off:** settings also save locally, so Chrome refusing synced saves (it rate-limits them) can't leave hush switched off; `Ctrl K` opens even where hush is off; switching off or updating hush leaves nothing behind on open pages.
- **Discord:** hush now calms discord.com. Nitro, Shop, Quests, gift, app-launcher, Discover and "download apps" go; avatar decorations, nameplates and profile effects go; Discord's colours become hush's neutral palette (light and dark) with hush's type; unread counts become quiet grey pills; "Active Now" hides; and `Alt Z` focus mode leaves just the conversation, with a small island for messages, discover, inbox and settings.
- **Discord messages in the island:** a new message pops up in the top island on whatever tab you're on, with who wrote and what they said and Discord's icon. Click it and Discord opens that conversation. If no tab could show it, Discord's own notification shows instead.
- **Clicking a notification goes there:** X's notifications and chats, YouTube's bell, Roblox friend requests, inbox, notifications and chats (the right conversation), GitHub notifications and Reddit's inbox and chats now open the page or panel the banner is about, not just the tab.
- **Support hush with crypto:** the support page lists SOL, BTC, ETH and USDT (on Ethereum) addresses, each with a copy button.

## 0.6.6

- **Dynamic island at the top of the page (on by default):** an Apple-style black pill that only appears when something is happening.
  - **Now playing from another tab:** Spotify, YouTube, YouTube Music, SoundCloud and any player that tells the browser what it plays. Compact, it shows the art and a waveform; point at it for the title, artist, progress and previous / play / next. Click the art or title to jump to that tab. While the tab you're on is playing something, it only shows another tab if that's playing too, and muted previews (YouTube's hover previews) never count.
  - **Timers:** type `timer 10` or `timer 25 study` in `Ctrl K`. The countdown shows on every tab, with +1 minute and cancel, and a soft chime when it's done.
  - **Notifications, like a phone's banners (on by default):** a new Roblox chat message (who and what they said), friend request or inbox message; X notifications and chats; YouTube's bell; GitHub notifications; Reddit's inbox and chats. When a count goes up in another tab, a banner drops into the island on the tab you're on, with the app's icon. Click it to jump there. It only reads what those pages already show; nothing is fetched or sent. Turn it off in settings or `Ctrl K` ("notifications in the island").
  - **hush's notes** (focus mode on, muted a word, time nudges) appear in the island instead of a toast.
  - **Stays out of the way:** at its usual spot it looks at what the site puts at the top (YouTube's and Roblox's search, X's tabs, Reddit's and GitHub's headers) and slides into the nearest gap instead of sitting on a search box or button. If the bar has no gap, it waits just under it. It also slides away when you click into a field under it, and in fullscreen.
  - **Smoother:** it drops in and springs open like the real thing, its contents fade up one after another, and it gives a little bounce on a new song or note.
  - **Put it anywhere:** drag it to any spot on the screen and it stays there on every tab (near the bottom it opens upward). Double-click it, or pick "put the island back at the top" in `Ctrl K`, to send it home.
  - **On or off:** `Alt Shift I`, the switch in settings, or `Ctrl K` ("dynamic island").
- **Bottom islands:** no search button on YouTube and Roblox (both keep their own search bar in focus mode). They stay on YouTube video pages and step aside the moment a video goes fullscreen. Roblox's island now has communities.
- **Homepage:** a new dynamic island section that plays out each state (now playing, getting out of the way, timers, notifications) on a pretend page. The demo at the top shows focus mode on X, YouTube and Roblox (the menu as the bottom island), says "hush on" in a top island, and uses the current logo.
- **X search:** the search box is one quiet pill with the icon inside it (it was an icon in its own box beside a boxed field) and a single soft ring while you type; the recent-searches dropdown is a plain card without X's glow.

## 0.6.5

- **Focus mode's island on YouTube and Roblox:** press `z` and the menu becomes the same small floating pill as on X (home, subscriptions, history, you and search on YouTube; home, charts, marketplace, avatar, friends, messages, profile and search on Roblox). It names where you are, shows a dot for unread friends and messages on Roblox, and shrinks while you scroll down. One shared island now runs on all three sites.
- **Roblox profiles:** Roblox's own layout, made quieter: a flat rounded avatar stage, your headshot with a ring where it overlaps, a bigger name, quiet buttons and stat pills, strips of tiles you can scroll sideways, and badges as one small row of round icons (names on hover).

## 0.6.4

- **X focus mode (z):** the menu becomes a small "dynamic island" at the bottom of the screen. It springs up when focus mode turns on, names the page you're on (and others as you point at them), shows a dot for unread notifications and chats, and shrinks to just where you are while you scroll down. Post and leave focus sit at its end.
- **X profiles:** the profile picture and its ring shrink together, so the ring no longer sticks out from behind a smaller picture.
- **Roblox chat:** the friends button is gone (your chats list already opens beside a conversation); the message box has no outline or glow, it just gets a touch lighter while you type.

## 0.6.3

- **Roblox chat:** the message box is one clean pill (it was a pill inside a pill), with a round friends button beside it that opens and closes your chats list. "Hide chat list" now only sets whether that list starts closed.
- **Roblox chat:** no settings gear in a conversation's header, and the first-chat card shows who it is without the safety paragraph.

## 0.6.2

- **Roblox chat, redesigned:** a floating rounded card above the corner, a pill search, roomy rows with a dot for unread, soft message bubbles that join up in runs, a pill to type in, and a gentle open animation. Chat now shows by default. "Hide chat" now hides only the friends list in the corner: a chat you open from a friend always shows.
- **Roblox:** message and friend counts are plain numbers again (Roblox renamed its badge).
- **YouTube:** titles no longer pile up when you go from one video to the next; the search box keeps room for its magnifier, so it no longer covers what you type.

## 0.6.1

- **YouTube, exactly like the homepage:** a 64px header with the colour logo, one wide search pill and just your avatar (Create, the bell and voice search go); a list sidebar with 40px rows and a soft pill for where you are; filled pill chips; three videos to a row with 16px corners, one-line titles and just the channel on home. Geist now ships with hush so YouTube reads the same on every computer.
- **X:** "Follows you" is a quiet note after the handle instead of a grey box.
- **YouTube subscriptions:** "Show all" now loads every channel you follow (YouTube only sends the first few until asked) and shows the real count; it no longer counts the Explore links.
- **YouTube thumbnails:** four to a row (three, then two on narrower windows), a step darker until you point at one.
- **YouTube home:** a 3 × 3 grid of nine videos, then a quiet "Show more" (was five rows).
- **YouTube sidebar:** the You section's own "Show more" works again. Expanding it added a store link, which made an old promo rule hide the whole section; your own sections are never hidden now.
- **Brave:** the homepage recognises Brave (and Edge, Opera): the button says "Add to Brave" and the install steps give `brave://extensions`. The README notes that hush and Shields work side by side.

## 0.6.0

- **Easy install:** each release ships one `hush.zip`; the homepage walks you through the three steps (download, open extensions, load), with the right extensions address for your browser. `npm run pack` builds the zip.
- **GitHub, tighter:** the Copilot button in the header and the Agents tab go with "hide Copilot"; the languages bar, contribution activity bar and selected year turn grey.
- **Homepage:** GitHub joins the before / after demo.
- **GitHub (new):** Primer's tokens remapped to hush's palette in light and dark, following GitHub's own theme; no Copilot nudges or app banner; a quiet repo sidebar (about, releases, languages); grey contribution graph and language colours; no achievement badges; a calmer dashboard; READMEs at a readable width; pages and file rows fade in. `Ctrl K` gets GitHub pages, repo sections and search.
- **Reddit (new, untested live):** ads and promoted posts gone; no app, Premium or advertise links; no awards; a quiet menu without games or Reddit Answers; no "recent posts" column on home; votes in greys; outlined flairs; calm titles; mute words; posts settle in. `Ctrl K` gets Reddit pages, community sorts and search.
- **Calm every site (universal mode, on by default):** on sites without an adapter, display ads and link farms, chat bubbles and notification nags go; empty ad boxes collapse; "subscribe / membership / newsletter" pop-ups are hidden in the first minute of a visit and the page can scroll again.
- **Arriving:** every site fades in when it loads.
- **YouTube:** Subscriptions fold to seven with Show all / Show fewer; a grey logo; like, dislike, share and save as ghost buttons; cinema dim (the page darkens around a playing video, anything you point at comes back). hush's own animations now run with still motion on, as they were meant to.
- **X:** fixed the bookmarks link flickering in and out.
- **YouTube, sleeker:** lighter type in a single quiet font, a frosted header with one seamless search pill (the bell and Create stay, a count becomes a dot), slim sidebar rows, outlined chips, a centred column of rounded thumbnails that zoom gently on hover, titles on two lines with views and dates kept, a slim channel banner, and motion throughout: pages fade up on navigation, cards settle in, menus and chips ease.
- **YouTube, rebuilt from scratch** to match Roblox and X: a sidebar that works expanded (icon + word rows, a soft pill for the current page) and collapsed (a tight rail), pill chips, Home with a quiet greeting, three videos to a row, search as one calm list, a calmer watch page (small up-next thumbnails, a soft description card, no New badges, no doodle logo), quieter channel pages and soft menus. The old 1,400-line stylesheet of layered overrides is now one 700-line file.
- **Mute words:** hide posts (X), videos (YouTube) and games (Roblox) that mention words or phrases you choose. Type `mute …` in `Ctrl K`, or add them in settings.
- **Calm titles:** YouTube and Roblox titles lose ALL CAPS, leading [TAGS], emoji and "!!!". The original is in the tooltip. On by default, per site.
- **Time nudges:** optional quiet toasts after 20, 45 or 90 minutes on a site each day; time per site in the weekly report.
- **Roblox:** a plainer layout. Normal-case menu and header with a soft pill for the current page, a wide pill search, Home with a quiet greeting under it, sentence-case section titles, bigger tiles. The Robux balance and app download button go; the plain Robux link stays.
- **YouTube:** three big videos to a row, a 76px rail (home, subscriptions, history), one pill search, pill chips and duration badges, the colour logo back. Each video shows its title and channel only. Create, notifications and voice search go.

## 0.5.0

- **Hush this:** right-click any element and hide it for good, with undo and a list in the popup to bring things back.
- **Weekly quiet report:** a Week tab in the popup with this week's total, a seven-day chart and the top sites. Counted on your device only.
- New app icon.
- Pages can opt out of still motion with `<meta name="hush" content="allow-motion">`.

## 0.4.0

- The popup rebuilt with React, shadcn/ui and Tailwind v4.
- Menu style (words, icons or both) for every sidebar, with **both** as the default.
- Image colour slider for soft thumbnails and soft media.
- Roblox: two-pane communities and portrait profiles.
- Support page.

## 0.3.0

- Roblox adapter.

## 0.2.0

- X and YouTube adapters, the `Ctrl K` palette, toasts and still motion.
