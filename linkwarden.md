# Linkwarden upstream notes

Fetched 2026-12-19T10:28:32.124Z. Cite the Source URL of the section you used, never this file.

## https://github.com/linkwarden/linkwarden

### v2.17.0 - 2026-11-10
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.17.0

Hello everyone!

Today, we’re excited to announce Linkwarden 2.17, with updates across the web app, the mobile app, and the browser extension.

For those who are wondering, [Linkwarden](https://linkwarden.app) is an open-source collaborative bookmarking tool that keeps a permanent snapshot of the content of the links you save, so you can still access them even if the original content is no longer available. Linkwarden is available as a [Cloud offering](https://linkwarden.app), or you can get the source code on [GitHub](https://github.com/linkwarden/linkwarden) and self-host it on your own server with no strings attached. If you find it useful, consider starring the repo so others can discover it too!

Let's get into it.

## What's new

### Custom order for links

You can now drag the links inside a collection into any order you like. **Custom Order** is the new default sort for collections, and you can switch back to sorting by date or name from the sort menu at any time. The order is saved with the collection, and new links are added to the top.

<img width="1280" height="720" alt="custom-order" src="https://github.com/user-attachments/assets/9627bef1-1a7c-46c3-a424-945ea4c191a3" />

### Much faster rendering of huge lists

Links, collections, and tags now only render what's on screen, so scrolling through thousands of links stays smooth. The collection page got the same treatment, which helps a lot if you have thousands of collections.

<img width="1024" height="576" alt="huge-lists" src="https://github.com/user-attachments/assets/f4ec16ae-19e8-4302-9958-d0db02d29e48" />

### Choose the details when saving a link

The new link sheet in the mobile app now lets you set a link's name, collection, tags, description, and banner before saving it, instead of editing the link afterwards.

<img width="1206" height="1166" alt="mobile-new-link" src="https://github.com/user-attachments/assets/5f54c136-ac84-42cb-94ba-c650be3b6247" />

### Email verification with a 6-digit code

Instead of a sign-in link, Linkwarden now emails you a 6-digit code to verify your email address.

<img width="1126" height="858" alt="email-verification" src="https://github.com/user-attachments/assets/dc86bb92-48dc-41a2-88fe-0a55a0b81ab1" />

## Other noticeable improvements

- **Password changes sign out other devices:** Changing your password now signs you out on every other device and revokes your access tokens. Resetting a forgotten password signs you out everywhere. If you use the browser extension or integrations like Floccus with an access token, you'll need to sign them back in afterwards.
- **Password rate limiting:** After 15 wrong passwords in a row, an account accepts only one attempt every 25 seconds. This makes guessing a password **much** slower without locking you out of your own account.
- **More security fixes:** This release also fixes a number of moderate-severity security issues, thanks to everyone who reported them responsibly. We recommend updating to 2.17.
- **Search from the address bar:** With the browser extension installed, type `lw`, press space, then type what you're looking for and press Enter to search your Linkwarden links straight from the address bar. This works in Chrome, Firefox, and other Chromium-based browsers.
- **Import fixes:** Imported links now keep the order of their original dates no matter in what order they were imported, Wallabag dates are read correctly, and larger imports are more reliable.
- **Custom AI tagging prompts:** Self-hosted instances can now replace the prompt sent to the model for each AI tagging method with the `AI_GENERATE_TAGS_PROMPT`, `AI_PREDEFINED_TAGS_PROMPT`, and `AI_EXISTING_TAGS_PROMPT` environment variables. Check it out in the [docs](https://docs.linkwarden.app/self-hosting/ai-worker#custom-prompts)!
- **And more:** As always, there's a long tail of smaller fixes and improvements across the web app, the mobile app, and the browser extension.

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.16.3...v2.17.0

## Thanks!

Thanks to everyone using Linkwarden, reporting bugs, suggesting improvements, contributing to the project, responsibly disclosing security issues, and supporting its development. A special thanks to all the security researchers who reported the issues fixed in this release. 💙

If you'd like to try Linkwarden without dealing with server setup and maintenance, our [Cloud offering](https://linkwarden.app) is the easiest way to get started.

We hope you enjoy the latest Linkwarden updates!

### v2.16.3 - 2026-09-09
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.16.3

## What's Changed
* Significantly improved the performance of link, search, tag, collection, and dashboard queries at scale.


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.16.2...v2.16.3

### v2.16.2 - 2026-08-31
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.16.2

## What's Changed

- Case-insensitive sorting in Docker (fixes #645).
- Other bugs fixed.
- Bump dependancies.


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.16.1...v2.16.2

### v2.16.1 - 2026-08-17
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.16.1

## What's Changed

### Web
- Announcement dismissals are now saved to your account, so they stay dismissed across devices.
- Updated Japanese translations.
- Added support for running the Docker container as a non-root user, read the guide: https://docs.linkwarden.app/self-hosting/non-root
- Fixed manual installation on Windows.
- Fixed sign-in issues with Azure AD B2C and improved OIDC account handling.
- Faster Docker builds.
- Bug fixes.

### Mobile
- Offline support was rebuilt on SQLite for faster and more reliable syncing.
- The app now sends your device name when signing in, so sessions are easier to identify on the web.
- Bug fixes.

P.S. Discord and Reddit are where most issues get resolved, and where we hang out every day. Come join us:
💬 [discord.linkwarden.app](https://discord.linkwarden.app)
🤖 [reddit.com/r/Linkwarden](https://www.reddit.com/r/Linkwarden)

## New Contributors
* @woernsn made their first contribution in https://github.com/linkwarden/linkwarden/pull/1770
* @Chronophylos made their first contribution in https://github.com/linkwarden/linkwarden/pull/1771

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.16.0...v2.16.1

### v2.16.0 - 2026-07-28
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.16.0

Hello everyone!

Today, we’re excited to announce a new Linkwarden release across web and mobile.

<img width="1400" height="1003" alt="linkwarden-hero" src="https://github.com/user-attachments/assets/b3282f2b-f113-41c5-b072-cb1d73f52a1a" />

For those who are wondering, [Linkwarden](https://linkwarden.app) is an open-source collaborative bookmarking tool that keeps permanent snapshot of the content of the links you save, so you can still access them even if the original content is no longer available. Linkwarden is available as a [Cloud offering](https://linkwarden.app), or you can get the source code on [GitHub](https://github.com/linkwarden/linkwarden) and self-host it on your own server with no strings attached. If you find it useful, consider starring the repo so others can discover it too!

So let’s get into it.

## What's new in mobile:

- **Support for self-signed certificates and custom request headers:** Android now accepts self-signed certificates, and you can add custom request headers to the app's requests. This makes the app usable with instances behind a reverse proxy or auth layer like Authelia or Cloudflare Access.
- **Re-preserve link formats:** You can now re-generate a link's preserved formats (screenshot, PDF, readable view) from the mobile app, useful if the original preservation failed or the page has changed since.
- **Change link's banner:** You can now set a custom banner image for a link when editing it.
- **Access more account options in Settings:** Settings now has a "More Account Settings" option that opens your full account settings inside the app, using your existing session.

(Android is out, iOS is still in review and it should be out later today.)

## What's new in web:

- **Refreshed, more modern design:** The top navbar is removed and its functionality moved into the sidebar, plus a number of smaller UX fixes.
<img width="2940" height="1662" alt="new-design" src="https://github.com/user-attachments/assets/9f86a857-a2da-4afd-8336-5f941e4a7932" />

- **New search modal with recent search history:** Press `⌘K` (or `Ctrl+K`) anywhere to open a search modal. It also keeps your recent searches stored locally in the browser.
<img width="1268" height="880" alt="search-modal" src="https://github.com/user-attachments/assets/bbafe6dc-7064-42fc-9105-5b04ac5ef2a2" />

- **New "System" theme option:** The theme can now follow your OS light/dark preference instead of being set manually.
<img width="1656" height="444" alt="system-theme" src="https://github.com/user-attachments/assets/c9214af6-989b-48a7-9211-a658b2a31f87" />

- **PNG support for link banners:** Link banners now accept PNG uploads in addition to JPEG.

## There’s more…

As always, there's a long tail of smaller improvements across the web and the mobile app.

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.15.1...v2.16.0

## Thanks!

Thanks to everyone using Linkwarden, reporting bugs, suggesting improvements, contributing to the project, responsibly disclosing security issues, and supporting its development. Your contributions genuinely shape every release. 💙

If you'd like to try Linkwarden without dealing with server setup and maintenance, our [Cloud offering](https://linkwarden.app) is the easiest way to get started.

We hope you enjoy the latest updates!

### v2.15.1 - 2026-07-11
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.15.1

## What's Changed
* minor fix by @daniel31x13 in https://github.com/linkwarden/linkwarden/pull/1743


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.15.0...v2.15.1

### v2.15.0 - 2026-07-10
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.15.0

Hello everyone!

Today, we’re excited to announce that Linkwarden is getting one of its largest mobile updates so far, along with a web app that’s much lighter to run.

For those who are new here, Linkwarden is a tool for collecting, organizing, reading, and preserving webpages, articles, and documents in one place. Linkwarden is available as a **[Cloud offering](https://linkwarden.app)**, or you can **[self-host](https://docs.linkwarden.app/self-hosting/installation)** it on your own server.

Let's get into it.

## What's new on mobile:

### 🖍️ Highlight and annotate

You can now highlight text in the reader view, pick from four colors, and attach a note to any highlight.

There's also a new Notes & Highlights view per article which lets you skim what you've marked and jump to it in the text.

<img width="230" height="500" alt="highlight-1" src="https://github.com/user-attachments/assets/df23fd89-9521-496e-bb8e-ea6178506ad2" />
<img width="230" height="500" alt="highlight-2" src="https://github.com/user-attachments/assets/f6d8f262-0c6e-4eb0-89cc-6af14e60398a" />


### 📥 True offline mode

Previously, the app only saved preserved formats for links you had already opened. Now, you can turn on **Save for offline access** in the settings, and the app will download every preserved format in the background as you browse.

<img width="230" height="168" alt="offline-support" src="https://github.com/user-attachments/assets/f0eb94e0-9cf1-4ef1-9409-4aacbd0ce55f" />

### 🪪 Link details sheet

Long-press any link to open Link Details, which shows all the information about a link in one sheet, similar to the web app.

<img width="230" height="500" alt="link-details" src="https://github.com/user-attachments/assets/338c7a6f-418c-4bf5-b67e-35e84760c314" />

### 📖 Customizable reader view

Adjust font, text size, line height, and background color as you read.

<img width="230" height="500" alt="display-settings" src="https://github.com/user-attachments/assets/34d93244-f283-4572-a6a5-bff8033b3798" />

## What's new on the web:

### 🧠 Much lower memory usage

Linkwarden 2.15 roughly halves idle memory usage, from around 700 MB down to about 350 MB.

It's worth mentioning that after a heavy workload, memory may stay higher because the runtime keeps previously allocated memory ready for reuse. This is expected and is not a memory leak.

If you don't need webpage preservation, setting `DISABLE_BROWSER=true` skips that work entirely, keeping the instance right at the ~350 MB mark. Otherwise, for a leaner setup, you can use:

```
MALLOC_ARENA_MAX=2
NODE_OPTIONS=--max-old-space-size=400
ARCHIVE_TAKE_COUNT=1
```

These settings limit memory pools, cap the app's heap, and preserve one link at a time to keep spikes smaller.

### 🐳 A much smaller Docker image

The Docker image has also been cut in half, dropping from roughly 3.0 GB to 1.5 GB.

### 🔑 Generic OIDC provider

Self-hosters can now connect **any** OpenID Connect identity provider. Check it out in the [docs](https://docs.linkwarden.app/self-hosting/sso-oauth#generic-oidc)!

### 🔒 Increased security

A good chunk of this release went into security hardening. We **strongly** recommend updating to 2.15.

## There's more...

As always, there's a long tail of smaller improvements across the web and the mobile app.

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.14.1...v2.15.0

## Thanks!

Thanks to everyone using Linkwarden, reporting bugs, suggesting improvements, contributing to the project, responsibly disclosing security issues, and supporting its development. Your contributions genuinely shape every release.

Special thanks to @profiteroles1, @bebound, @zero77, @idarlafish, @martiGIT, @Anthomos, @christopherjnash, @saschabuehrle, @ppfeister, @nekros1xx, @mvalentsev, @datosh, @Dredsen, @SakusenSec, @kah-ja, @kocaemre, @eddieran, @5ud0er, @clzoom, @guervild, @ashvinctrl, @456789TZ, and @Faze-up for their code contributions, bug reports, testing, security research, and responsible vulnerability disclosures. They all rock! 💙

If you'd like to try Linkwarden without dealing with server setup and maintenance, our **[Cloud offering](https://linkwarden.app)** is the easiest way to get started.

We hope you enjoy the latest Linkwarden updates!

### v2.14.1 - 2026-04-22
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.14.1

## What's Changed
- Added support for serving preserved HTML archives from a separate public hostname so that untrusted archived pages are isolated from your main Linkwarden app; see [Setting Up a User Content Domain](https://docs.linkwarden.app/self-hosting/user-content-domain) for more information
- Improved UX while selecting tags
- Bug fixes

## New Contributors
* @xiebaiyuan made their first contribution in https://github.com/linkwarden/linkwarden/pull/1667

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.14.0...v2.14.1

### v2.14.0 - 2026-03-25
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.14.0

# Announcing Linkwarden 2.14

Hello everyone!

It’s been about 3 months since the last release, and this one took a bit longer than usual. A lot of work went into polishing and refining both the web and mobile apps to make sure it was worth the wait.

Today, we’re excited to announce **Linkwarden 2.14**!

For those who are new to Linkwarden, it’s a tool for collecting, organizing, reading, and preserving webpages, articles, and documents in one place. Linkwarden is available as a **[Cloud offering](https://linkwarden.app)**, or you can **[self-host](https://docs.linkwarden.app/self-hosting/installation)** it on your own server.

This release focuses on performance, usability, security, and platform upgrades.

## What’s new:

### 🗂️ Improved team collaboration

Collections and subcollections got some important improvements.

Members and their permissions can now be propagated to subcollections, and collection admins can now create subcollections as well.

### 🏷️ Improved tag browsing with pagination

Tags now support pagination, making large tag lists easier to browse.

This helps keep things faster and more manageable, especially in places like the sidebar and tags page.

### ⚡ Faster interface with optimistic rendering

We added optimistic rendering to some of the slower parts of the app, especially around links and collections.

That means actions like updating or deleting items can now feel much more immediate, since the UI updates right away instead of waiting for the full request to finish.

### 🚀 Platform upgrades: Next.js 15 and Expo 54

Linkwarden now runs on newer foundations across both web and mobile:

- **Next.js 15** for the web app
- **Expo 54** for the mobile app

These upgrades improve compatibility and give us a stronger base for future improvements.

### ✨ Improved user experience

This release brings a number of user experience improvements across the app, especially around search and settings.

Search is now more helpful and easier to discover, while settings are cleaner and easier to navigate.

### 🔒 Security improvements for submitted links

We improved how submitted links are validated on the server for safer and more reliable processing. We recommend updating to 2.14 as soon as possible.

### ✅ And more...

As always, this release also includes smaller fixes, UI cleanups, dependency updates, and under-the-hood improvements across the app.

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.13.5...v2.14.0

## Thanks!

Thanks to everyone who’s been using Linkwarden, reporting bugs, suggesting improvements, contributing, and supporting the project along the way.

**Special thanks** to **@9helix**, **@roelven**, and **@krim404** for contributing to this release.

This release took a little longer than usual, but a lot of care went into making sure it was worth the wait. It also gives us a much stronger foundation for what’s coming next, and we’re looking forward to sharing more with you in the coming months.

If you’re interested in trying Linkwarden without dealing with server setup and maintenance, our **[Cloud offering](https://linkwarden.app)** is the easiest way to get started.

We hope you enjoy **Linkwarden 2.14**!

### v2.13.5 - 2025-12-28
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.13.5

## What's Changed
* Fixes #1543 thanks to @khanguyen74


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.13.4...v2.13.5

### v2.13.4 - 2025-12-25
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.13.4

## What's Changed
* Fix new version announcement keeps showing by @khanguyen74 in https://github.com/linkwarden/linkwarden/pull/1547
* New Translation updates in https://github.com/linkwarden/linkwarden/pull/1542


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.13.3...v2.13.4

### v2.13.3 - 2025-12-23
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.13.3

> [!IMPORTANT]  
> This update is highly recommended for ALL users.
> Self-hosted users who installed Linkwarden manually must enable Corepack to run the project with the pinned Yarn v4.12.0:
> ```
> corepack enable
> ```

## What's Changed

**TL;DR:** Faster, lighter, and more secure.
- Upgraded the dependencies (which also patches the recent NextJS CVEs out there)
- Refactored the code (which drastically improves the performance)
- Fixed favicon-related error logs (no more `upstream image response failed…`)
- And a lot more...

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.13.2...v2.13.3

### v2.13.2 - 2025-12-11
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.13.2

# Announcing Linkwarden for iOS & Android

Hello everyone,

Before we talk about today’s announcement, let's take a moment to appreciate what this community has built together. What started as a project to preserve webpages and articles has quietly grown into [Linkwarden](https://linkwarden.app), a tool used by researchers, journalists, and knowledge collectors all over the world.

As we’ve grown, the Linkwarden community has helped us reach:

- 16,000+ GitHub stars
- 11M+ Docker downloads
- Thousands of self-hosted instances running in different companies, universities, agencies, and homelabs
- A thriving ecosystem of contributors, donors, and Cloud subscribers keeping the project sustainable

None of this would've happened without you. Thank you! 🚀

Today, we’re excited to launch something you’ve been asking for since the very beginning: **the official Linkwarden mobile app**, now available on **[iOS](https://apps.apple.com/app/linkwarden/id6752550960)** and **[Android](https://play.google.com/store/apps/details?id=app.linkwarden)**.

<img width="640" height="640" alt="Different screens (iPad, Pixel, and iPhone)" src="https://github.com/user-attachments/assets/327d61ff-9e27-4e44-a489-26f519c8785b" />

Here are the highlights so far:

- 🧩 **Create, organize, and browse your links:** A native, mobile-first experience with collections, tags, and powerful search.

- 📤 **Save links directly from the share sheet:** Send interesting articles from the browser or any other app straight into Linkwarden, no copy-paste required.

- 📚 **Cached data for offline reading:** Catch up on long reads, articles, or saved blog posts when you’re away from Wi-Fi.

- ☁️ **Works with Linkwarden Cloud and self-hosted:** Use the same app whether you’re on Linkwarden Cloud or your own self-hosted instance, just point it at your server and sign in.

- 📱 **Built for different screen sizes:** Supports iOS / iPadOS, and Android (phones and tablets).

- 🔜 **And more coming soon:** This first release is just the foundation, expect many improvements and new features soon.

## Get the app

**To use the app you’ll first need a Linkwarden account (version v2.13+ recommended).**

You can choose between:

- [**Linkwarden Cloud**](https://linkwarden.app/#pricing) – instant setup, and your subscription directly supports ongoing development.
- [**Self-hosted Linkwarden**](https://docs.linkwarden.app/self-hosting/installation) – free, but you’ll need to deploy and maintain a Linkwarden instance on a server.

After creating an account, download the app from your preferred store:

[![Download on the App Store](https://github.com/user-attachments/assets/250937ff-794c-4713-8cec-0c1fb174cc49)](https://apps.apple.com/app/linkwarden/id6752550960)
[![Get it on Google Play](https://github.com/user-attachments/assets/e022d8a0-878a-45af-b5b8-3910794ff957)](https://play.google.com/store/apps/details?id=app.linkwarden)

(To get the app as an APK outside Google Play, check out our [builds](https://github.com/linkwarden/builds) repository.)

## How you can support Linkwarden

Linkwarden exists because of people like you. Other than using our official [Cloud](https://linkwarden.app/#pricing) offering and [dontations](https://opencollective.com/linkwarden), here are the other ways to help us grow and stay sustainable:

- Leaving a review on [App Store](https://apps.apple.com/app/linkwarden/id6752550960) or [Google Play](https://play.google.com/store/apps/details?id=app.linkwarden)
- Starring our repository on [GitHub](https://github.com/linkwarden/linkwarden)
- Joining us and sharing your setup on [Reddit](https://www.reddit.com/r/Linkwarden/)
- Joining us on [Discord](https://discord.com/invite/CtuYV47nuJ)
- Telling a friend or colleague about Linkwarden

Thank you for being part of this community. 💫

### v2.13.1 - 2025-10-15
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.13.1

## What's Changed
* Support using SingleFile content for other archive formats by @supercoolspy in https://github.com/linkwarden/linkwarden/pull/1448
* Fix SingleFile title by @supercoolspy in https://github.com/linkwarden/linkwarden/pull/1451
* Fix INVALID_PROTOCOL when saving http website by @jvanbruegge in https://github.com/linkwarden/linkwarden/pull/1290
* Add Perplexity provider by @tcriess in https://github.com/linkwarden/linkwarden/pull/1214
* Add Synology OIDC as login option based upon Authelia settings successful login by @claflico in https://github.com/linkwarden/linkwarden/pull/1215
* Fix support for Passbolt for login page by @Tchoupinax in https://github.com/linkwarden/linkwarden/pull/1271
* New Crowdin updates by the community in https://github.com/linkwarden/linkwarden/pull/1441

## New Contributors
* @tcriess made their first contribution in https://github.com/linkwarden/linkwarden/pull/1214
* @claflico made their first contribution in https://github.com/linkwarden/linkwarden/pull/1215
* @Tchoupinax made their first contribution in https://github.com/linkwarden/linkwarden/pull/1271
* @supercoolspy made their first contribution in https://github.com/linkwarden/linkwarden/pull/1448

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.13.0...v2.13.1

### v2.13.0 - 2025-09-25
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.13.0

# Announcing Linkwarden 2.13

Read the full blog: https://blog.linkwarden.app/releases/2.13

## What’s new:

### 🏷️ New Tag Management Page

We added a dedicated page where you can view, sort, add, bulk merge, and bulk delete you Tags, all in one place.

https://github.com/user-attachments/assets/7622db3e-e0c0-4bb3-a5b9-0073dd6fe089

### ⚙️ Compact Sidebar

You can now shrink the sidebar for a more compact and minimal look.

### 🐞 Bug fixes and Optimizations

This release comes with many bug fixes, security fixes, and optimizations that's recommended for all users.

### ✅ And more...

There are also a bunch of smaller improvements and fixes in this release to keep everything running smoothly.

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.12.2...v2.13.0

## Want to skip the technical setup?

If you’d rather skip server setup and maintenance, our **[Cloud Plan](https://linkwarden.app/#pricing)** takes care of everything for you. It’s a great way to access all of Linkwarden’s features—plus future updates—without the technical overhead.

---

We hope you enjoy these new enhancements, and as always, we'd like to express our sincere thanks to all of our supporters and contributors. Your feedback and contributions have been invaluable in shaping Linkwarden into what it is today. 🚀

Also, the Official Mobile App for iOS and Android is coming very soon! Follow us on **[Mastodon](https://fosstodon.org/@linkwarden)**, **[Twitter (X)](https://x.com/linkwardenhq)**, and **[Bluesky](https://bsky.app/profile/linkwarden.bsky.social)** for the latest updates.

### v2.12.2 - 2025-08-28
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.12.2

## What's Changed
* bug fix


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.12.1...v2.12.2

### v2.12.1 - 2025-08-27
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.12.1

## What's Changed
* Minor fix


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.12.0...v2.12.1

### v2.12.0 - 2025-08-27
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.12.0

# Announcing Linkwarden 2.12

Read the full blog: https://blog.linkwarden.app/releases/2.12

## What’s new:

### 🫧 Drag and Drop Support

One of our most requested features is finally here! You can now drag and drop Links onto Collections and Tags. This makes it much easier to organize your bookmarks and keep everything tidy. (Special thanks to @khanguyen74 for implementing this!)

### 📤 Upload from SingleFile

SingleFile is an awesome browser extension that allows you to save complete webpages as a single HTML file on your device. As of Linkwarden 2.12, you can upload your saved links directly from the SingleFile browser extension into Linkwarden. This allows you to easily save articles which are behind paywalls or require authentication directly from your browser.

To use this feature, simply install the SingleFile extension, and then follow the [documentation](https://docs.linkwarden.app/usage/upload-from-singlefile).

### 🌐 Progressed Translations

We’ve made significant progress in our translations, with many languages now fully supported. If you’re interested in helping out with translations, check out our [Crowdin page](https://crowdin.com/project/linkwarden).

### ✅ And more...

There are also a bunch of smaller improvements and fixes in this release to keep everything running smoothly.

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.11.8...v2.12.0

## Want to skip the technical setup?

If you’d rather skip server setup and maintenance, our **[Cloud Plan](https://linkwarden.app/#pricing)** takes care of everything for you. It’s a great way to access all of Linkwarden’s features—plus future updates—without the technical overhead.

---

We hope you enjoy these new enhancements, and as always, we'd like to express our sincere thanks to all of our supporters and contributors. Your feedback and contributions have been invaluable in shaping Linkwarden into what it is today. 🚀

### v2.11.8 - 2025-08-25
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.11.8

## What's Changed
* Bug fixes and optimizations

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.11.7...v2.11.8

### v2.11.7 - 2025-08-14
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.11.7

## What's Changed
* Fix for new self-hosted users (special thanks to @khanguyen74 for reporting this!)
* Fix hold shift to delete bug


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.11.6...v2.11.7

### v2.11.6 - 2025-08-14
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.11.6

## What's Changed
* Optimizations


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.11.5...v2.11.6

### v2.11.5 - 2025-07-20
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.11.5

## What's Changed
* bug fixed


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.11.4...v2.11.5

### v2.11.4 - 2025-07-16
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.11.4

## What's Changed
* Improved user experience


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.11.3...v2.11.4

### v2.11.3 - 2025-07-05
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.11.3

## What's Changed
* Spanish translation is complete (thanks to the community!)
* Preservation content delay fixed


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.11.2...v2.11.3

### v2.11.2 - 2025-06-28
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.11.2

## What's Changed
* French translation is complete (thanks to the community!)
* Pocket CSV file now imports the tags as well :) 


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.11.1...v2.11.2

### v2.11.1 - 2025-06-27
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.11.1

## What's Changed
* Fixed a major bug in v2.11.0


**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v.2.11.0...v2.11.1

### v.2.11.0 - 2025-06-27
Source: https://github.com/linkwarden/linkwarden/releases/tag/v.2.11.0

# Announcing Linkwarden 2.11

Read the full blog: https://blog.linkwarden.app/releases/2.11

## What’s new:

### ✨ Customizable Readable View

You can now configure the font style, font size, line height, and line width for the readable view. This allows you to create a more personalized reading experience that suits your preferences.

This feature essentially gives Linkwarden what other read-it-later apps like [Pocket](https://getpocket.com/) offered.

![readable](https://github.com/user-attachments/assets/48dcff73-ba2a-4902-a16e-4ae22ecf15fa)

### 📝 Add Notes to Highlights

You can now add notes to your highlights in the readable view and view them in the highlights sidebar. This is a great way to jot down your thoughts or insights while reading, making it easier to remember key points later.

### ⚙️ Customizable Dashboard

The dashboard has received a major overhaul! You can now customize it to show the information that matters most to you. Choose from various widgets like recent links, pinned links, or your saved collections. This makes it easier to access the content you care about right from the dashboard.

### 📥 Import from Pocket

Good news for Pocket users! You can now import your saved links from Pocket into Linkwarden. This makes it easy to transition to Linkwarden without losing your existing bookmarks.

### 🌐 Crowdin translation

We’ve integrated Crowdin for translations, making it easier to contribute translations for Linkwarden. If you’re interested in helping out with translations, check out our [Crowdin page](https://crowdin.com/project/linkwarden).

To start translating a new language, please contact us so we can set it up for you. New languages will be added once they reach at least 50% translation completion.

[![Crowdin](https://badges.crowdin.net/linkwarden/localized.svg)](https://crowdin.com/project/linkwarden)

### 🎨 Improved UI

Thanks to Shadcn UI, the user interface has been improved with a more modern and polished look. This update enhances the overall user interface, making it easier to use Linkwarden.

### ✅ And more...

There are also a bunch of smaller improvements and fixes in this release to keep everything running smoothly.

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.10.2...v2.11.0

## Want to skip the technical setup?

If you’d rather skip server setup and maintenance, our **[Cloud Plan](https://linkwarden.app/#pricing)** takes care of everything for you. It’s a great way to access all of Linkwarden’s features—plus future updates—without the technical overhead.

---

We hope you enjoy these new enhancements, and as always, we'd like to express our sincere thanks to all of our supporters and contributors. Your feedback and contributions have been invaluable in shaping Linkwarden into what it is today. 🚀

### v2.10.2 - 2025-05-06
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.10.2

## What's Changed
* Cleaner logs.
* Fixed cases where the worker fails to exit Monolith processes appropriately.

## New Contributors
* @wnor543 made their first contribution in https://github.com/linkwarden/linkwarden/pull/1174

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.10.1...v2.10.2

### v2.10.1 - 2025-05-03
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.10.1

## What's Changed
* Refactored the folder structure into a monorepo-style filesystem for better maintainability and scalability. If you previously followed the **manual installation instructions**, this change may affect your setup. Please review the updated [manual installation](https://docs.linkwarden.app/self-hosting/installation#manual-installation) docs to ensure compatibility.
* Added support for defining a [`CUSTOM_OPENAI_BASE_URL`](https://github.com/linkwarden/linkwarden/blob/dev/.env.sample#L55) to use OpenAI-compatible providers as the AI tagging model.
* The worker now logs the link processing queue to the console.
* Various bug fixes and small improvements.

And a small surprise for the more active users: The official mobile app is already in [development](https://github.com/linkwarden/linkwarden/tree/main/apps/mobile) :)

## New Contributors
* @simcop2387 made their first contribution in https://github.com/linkwarden/linkwarden/pull/1168

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.10.0...v2.10.1

### v2.10.0 - 2025-04-08
Source: https://github.com/linkwarden/linkwarden/releases/tag/v2.10.0

# Announcing Linkwarden 2.10

Today, we're excited to announce the release of **[Linkwarden 2.10](https://linkwarden.app/?utm_source=GitHub&utm_medium=social&utm_campaign=v2_10_announcement)**! 🥳 This update brings significant improvements and new features to enhance your experience.

For those who are new to Linkwarden, it's basically a tool for preserving and organizing webpages, articles, and documents in one place. You can also share your resources with others, create public collections, and collaborate with your team. Linkwarden is available as a **[Cloud](https://linkwarden.app/#pricing)** subscription or you can **[self-host](https://docs.linkwarden.app/self-hosting/installation)** it on your own server.

This release brings a range of updates to make your bookmarking and archiving experience even smoother. Let’s take a look:

<!--truncate-->

## What’s new:

### ⚡️ Text Highlighting

You can now highlight text in your saved articles while in the readable view! Whether you’re studying, researching, or just storing interesting articles, you’ll be able to quickly locate the key ideas and insights you saved.

<p align="center">
   <img src="https://github.com/user-attachments/assets/e3bbb9ba-69cb-4877-9fd2-2d0efeadf3f3" alt="Highlight Image" />
</p>

### 🔍 Search Is Now _Much_ More Capable

Our search engine got a big boost! Not only is it faster, but you can now use advanced search operators like `title:`, `url:`, `tag:`, `before:`, `after:` to really narrow down your results. To see all the available operators, check out the [advanced search](https://docs.linkwarden.app/usage/advanced-search) page in the documentation.

For example, to find links tagged “ai tools” before 2020 that aren’t in the “unorganized” collection, you can use the following search query:

```
tag:"ai tools" before:2020-01-01 !collection:unorganized
```

This feature makes it easier than ever to locate the links you need, especially if you have a large number of saved links.

### 🏷️ Tag-Based Preservation

You can now decide how different tags affect the preservation of links. For example, you can set up a tag to automatically preserve links when they are saved, or you can choose to skip preservation for certain tags. This gives you more control over how your links are archived and preserved.

<p align="center">
  <img src="https://github.com/user-attachments/assets/8515cf96-47d8-4dcf-94e2-c795db8dfa7e" alt="Tag-Based Preservation Image" />
</p>

### 👾 Use External Providers for AI Tagging

Previously, Linkwarden offered automated tagging through a local LLM (via Ollama). Now, you can also choose OpenAI, Anthropic, or other external AI providers. This is especially useful if you’re running Linkwarden on lower-end servers to offload the AI tasks to a remote service.

### 🚀 Enhanced AI Tagging

We’ve improved the AI tagging feature to make it even more effective. You can now tag existing links using AI, not just new ones. On top of that, you can also auto-categorize links to existing tags based on the content of each link.

<p align="center">
   <img src="https://github.com/user-attachments/assets/17cc59cd-7413-408f-83d6-ff5a412746c6" alt="AI Tagging Image" />
</p>

### ⚙️ Worker Management (Admin Only)

For admins, Linkwarden 2.10 makes it easier to manage the archiving process. Clear old preservations or re-archive any failed ones whenever you need to, helping you keep your setup tidy and up to date.

<p align="center">
   <img src="https://github.com/user-attachments/assets/57f9c81d-92b5-48ec-b512-e66322d032a2" alt="Worker Page Image" />
</p>

### ✅ And more...

There are also a bunch of smaller improvements and fixes in this release to keep everything running smoothly.

**Full Changelog**: https://github.com/linkwarden/linkwarden/compare/v2.9.3...v2.10.0

## Want to skip the technical setup?

If you’d rather skip server setup and maintenance, our **[Cloud Plan](https://linkwarden.app/#pricing)** takes care of everything for you. It’s a great way to access all of Linkwarden’s features—plus future updates—without the technical overhead.

---

We hope you enjoy these new enhancements, and as always, we'd like to express our sincere thanks to all of our supporters and contributors. Your feedback and contributions have been invaluable in shaping Linkwarden into what it is today. 🚀

Also a special shout-out to **[Isaac](https://github.com/il516)**, who's been a key contributor across multiple releases. He's currently open to work, so if you're looking for someone who’s sharp, collaborative, and genuinely passionate about open source, definitely consider reaching out to him!