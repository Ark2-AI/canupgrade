# Firefly III upstream notes

Fetched 2026-12-19T10:28:25.308Z. Cite the Source URL of the section you used, never this file.

## https://github.com/firefly-iii/firefly-iii

### v6.7.22 - 2026-12-19
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.22

Welcome to release v6.7.22 of Firefly III. 

"Firefly III" is a (self-hosted) manager for your personal finances. It can help you keep track of your expenses and income, so you can spend less and save more. It runs as a web app, so it needs a web server or a Docker installation.

This release contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes some minor bugs and security issues. -->

### Fixed

- [Issue 13481](https://github.com/firefly-iii/firefly-iii/issues/13481) (Expected subscription total incorrectly increases every time a column is sorted) reported by @Xorbio
- [Issue 13482](https://github.com/firefly-iii/firefly-iii/issues/13482) (Transaction links are retained when creating a new transaction, even when "Reset form after submission" is enabled) reported by @Xorbio
- [Issue 13483](https://github.com/firefly-iii/firefly-iii/issues/13483) (Uncategorized income is counted twice in the default financial report when no categories exist) reported by @Xorbio
- [Issue 13485](https://github.com/firefly-iii/firefly-iii/issues/13485) (Automation rules can modify the amount of reconciled transactions without clearing their reconciled status) reported by @Xorbio
- [Issue 13489](https://github.com/firefly-iii/firefly-iii/issues/13489) (Date filters are applied correctly but missing from the search conditions summary) reported by @Xorbio

### Added

- [Issue 13487](https://github.com/firefly-iii/firefly-iii/issues/13487) (Auto-fill the object group name from the "create new thing" button) reported by @NIvo172


### Security

- Fixed an issue where search terms were rendered unescaped in the search results, found by @momenbasel.
- Fixed an issue where audit logs would render piggy bank names unescaped, found by @momenbasel.
- Fixed the incorrect application of a sanitization function in the rule engine, found by @momenbasel.
- Fixed invalid preference name filter application, found by Prince Ashvin Shah (@princeshahgithub)
- The remote_user_guard doesn't correct for àccénts, found by ebadfd

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### develop-20261219 (pre-release) - 2026-12-19
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/develop-20261219

Welcome to the latest development release of Firefly III. 

"Firefly III" is a (self-hosted) manager for your personal finances. It can help you keep track of your expenses and income, so you can spend less and save more. It runs as a web app, so it needs a web server or a Docker installation.

This test release contains the absolute latest fixes, translations and features. It is probably buggy and may not work as expected. You can download the release below, and adventurous Docker users can find this release under the `develop` tag.

> [!WARNING]
> Please be careful with this pre-release, as it may not work as expected.

This release was created on 2026-12-19 @ 06:12 and may contain unexpected bugs. Data loss is rare but possible.

## Changelog

The changelog for this release may not be up-to-date, so it is not included. However, [changelog.md](https://github.com/firefly-iii/firefly-iii/blob/develop/changelog.md) may already contain entries for the future release.

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### develop-20261218.1 (pre-release) - 2026-12-18
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/develop-20261218.1

Welcome to the latest development release of Firefly III. 

"Firefly III" is a (self-hosted) manager for your personal finances. It can help you keep track of your expenses and income, so you can spend less and save more. It runs as a web app, so it needs a web server or a Docker installation.

This test release contains the absolute latest fixes, translations and features. It is probably buggy and may not work as expected. You can download the release below, and adventurous Docker users can find this release under the `develop` tag.

> [!WARNING]
> Please be careful with this pre-release, as it may not work as expected.

This release was created on 2026-12-18 @ 19:23 and may contain unexpected bugs. Data loss is rare but possible.

## Changelog

The changelog for this release may not be up-to-date, so it is not included. However, [changelog.md](https://github.com/firefly-iii/firefly-iii/blob/develop/changelog.md) may already contain entries for the future release.

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.21 - 2026-12-17
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.21

Welcome to release v6.7.21 of Firefly III. 

"Firefly III" is a (self-hosted) manager for your personal finances. It can help you keep track of your expenses and income, so you can spend less and save more. It runs as a web app, so it needs a web server or a Docker installation.

This release contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes some minor bugs, and a security issue. -->

### Fixed

- [Issue 13465](https://github.com/firefly-iii/firefly-iii/issues/13465) (Reset form checkbox is not resetting form after withdrawal submission) reported by @forrest-wilson
- [Issue 13467](https://github.com/firefly-iii/firefly-iii/issues/13467) (Submitting with "after storing, return here to create another one" and submitting another one creates it as a "fake" split) reported by @ThibaultNocchi
- [Issue 13469](https://github.com/firefly-iii/firefly-iii/issues/13469) (Cloning from search results) reported by @PhilM44
- [Issue 13470](https://github.com/firefly-iii/firefly-iii/issues/13470) (Subscriptions sum for (active subscription only) includes full value of yearly repeats) reported by @Petersoj

### Added

- You can hide charts on the dashboard.

### Security

- Accented security preference names were not filtered out, found by ZimamL

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.20 - 2026-12-16
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.20

Welcome to release v6.7.20 of Firefly III. 

"Firefly III" is a (self-hosted) manager for your personal finances. It can help you keep track of your expenses and income, so you can spend less and save more. It runs as a web app, so it needs a web server or a Docker installation.

This release contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes some minor bugs in date selection. -->

### Fixed

- Fix duplicate action when using clone and edit buttons.
- [Issue 13411](https://github.com/firefly-iii/firefly-iii/issues/13411) (Suggestions for input fields floating elsewhere on iPhone/iOS (new theme)) reported by @Azlond
- [Issue 13455](https://github.com/firefly-iii/firefly-iii/issues/13455) (Date selection is broken due to preference case) reported by @edbingo

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.19 - 2026-12-15
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.19

Welcome to release v6.7.19 of Firefly III. 

"Firefly III" is a (self-hosted) manager for your personal finances. It can help you keep track of your expenses and income, so you can spend less and save more. It runs as a web app, so it needs a web server or a Docker installation.

This release contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes some minor bugs. -->

### Fixed

- Redirect after edit should work on more pages (all)
- [Issue 13442](https://github.com/firefly-iii/firefly-iii/issues/13442) (Several graph boxes are empty or contain spinning arrows) reported by @PAS-BC
- [Discussion 13443](https://github.com/orgs/firefly-iii/discussions/13443) (Several graph boxes are empty or contain spinning arrows) started by @PAS-BC
- [Issue 13445](https://github.com/firefly-iii/firefly-iii/issues/13445) (getDate issue since FFIII v6.7.18, can’t display any page properly) reported by @hylobates-agilis
- [Issue 13448](https://github.com/firefly-iii/firefly-iii/issues/13448) (Primary currency amount is cleared on every recalculation when a transaction's foreign currency is the primary currency) reported by @okuyanf61

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.18 - 2026-12-14
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.18

Welcome to release v6.7.18 of Firefly III. 

"Firefly III" is a (self-hosted) manager for your personal finances. It can help you keep track of your expenses and income, so you can spend less and save more. It runs as a web app, so it needs a web server or a Docker installation.

This release contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes some minor bugs, and credits the right people for the security issues they found. -->

### Fixed

- [Issue 13419](https://github.com/firefly-iii/firefly-iii/issues/13419) ("Left to spend" widget stopped subtracting foreign currency expenses in 6.7.16+) reported by @absdjfh
- [Issue 13420](https://github.com/firefly-iii/firefly-iii/issues/13420) (Preferences with mixed-case names (e.g. frontpageAccounts) never persist on PostgreSQL) reported by @absamue
- [Discussion 13422](https://github.com/orgs/firefly-iii/discussions/13422) (DATE ERROR in date range selector) started by @cody42
- [Issue 13424](https://github.com/firefly-iii/firefly-iii/issues/13424) (Mass delete from a transaction page redirects to a 404) reported by @tommygood
- [Issue 13434](https://github.com/firefly-iii/firefly-iii/issues/13434) (Transaction edit redirects to duplicated base path when Firefly III is installed in a subdirectory) reported by @lverissimo
- [Issue 13437](https://github.com/firefly-iii/firefly-iii/issues/13437) (Return after updating clears form when combined with store as new transaction) reported by @FuckThisAlias
- Fix some minor issues in accounts overview.
- Date display improved.

### Security

- Fixed an issue reported by [AssistSec](https://assistsec.ai/) where the rule engine could inadvertently lead to system access (yes really).
- Fixed issues in user registration and validation, found by AWS Security.

### API

- Autocomplete endpoints now use user groups, ready for future migrations.

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.17 - 2026-12-11
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.17

Welcome to release v6.7.17 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release some security issues, and will be one of the last to support PHP 8.5 -->

> [!WARNING]
> This is the last release that requires PHP 8.5. After this one, it's PHP 8.6.

### Added

- You can mark expense and revenue accounts as "payment processor". When you do, importing data should be less of a PITA.

### Fixed

- [Issue 13329](https://github.com/firefly-iii/firefly-iii/issues/13329) (Left to spend calculation is wrong for annual budgets) reported by @DireMunchkin
- [Issue 13361](https://github.com/firefly-iii/firefly-iii/issues/13361) (Route \[debug\] not defined, so login page does not load) reported by @davidpgomez
- [Issue 13363](https://github.com/firefly-iii/firefly-iii/issues/13363) (Missing localizations in transaction link edit form) reported by @pvieira84
- [Issue 13398](https://github.com/firefly-iii/firefly-iii/issues/13398) (Non-active subscriptions are not displayed in the new view) reported by @absdjfh
- [Issue 13399](https://github.com/firefly-iii/firefly-iii/issues/13399) (Remote User Guard Auth broken) reported by @edbingo
- [Issue 13402](https://github.com/firefly-iii/firefly-iii/issues/13402) (Firefly III 6.7.17 - 500 Internal Server Error : Firefly III broke. The error is:  Registration is currently not available) reported by @pinalgirkar
- Warn about missing authentication in the logs.
- Fixed missing cells in default financial report.
- Edit button is only visible on hover in the account list.
- Experimental overview for subscriptions.

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.16 - 2026-12-11
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.16

Welcome to release v6.7.16 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release some security issues, and will be one of the last to support PHP 8.5 -->

> [!WARNING]
> This is the last release that requires PHP 8.5. After this one, it's PHP 8.6.

### Added

- You can mark expense and revenue accounts as "payment processor". When you do, importing data should be less of a PITA.

### Fixed

- [Issue 13329](https://github.com/firefly-iii/firefly-iii/issues/13329) (Left to spend calculation is wrong for annual budgets) reported by @DireMunchkin
- [Issue 13361](https://github.com/firefly-iii/firefly-iii/issues/13361) (Route \[debug\] not defined, so login page does not load) reported by @davidpgomez
- [Issue 13363](https://github.com/firefly-iii/firefly-iii/issues/13363) (Missing localizations in transaction link edit form) reported by @pvieira84
- Warn about missing authentication in the logs.
- Fixed missing cells in default financial report.
- Edit button is only visible on hover in the account list.
- Experimental overview for subscriptions.

### Security

- Fixed session security issues and [race conditions](https://en.wikipedia.org/wiki/Race_condition), reported by an anonymous benefactor.
- Various users and Claude reported mentioned that secure preferences could be set by using a different CaSe.
- Various users and Claude reported that MFA was not always honoured.
- You can still submit a webhook that points to an internal IP. I still don't care. Please stop reporting this.
- You can still access the `/flush` route even when you're not (completely) authenticated, and it will still clear everybody's cache. This is by design. Please stop reporting this.

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.15 - 2026-12-01
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.15

Welcome to release v6.7.15 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: Minor fixes from the previous release. -->

### Fixed

- [Issue 13331](https://github.com/firefly-iii/firefly-iii/issues/13331) (Unable to manually sort asset accounts) reported by @MaxMapo
- [Issue 13339](https://github.com/firefly-iii/firefly-iii/issues/13339) (Firefly 6.7.14 category page blank) reported by @pinalgirkar
- [Issue 13346](https://github.com/firefly-iii/firefly-iii/issues/13346) (Experimental In+Out shows 12 decimal places (with $A values)) reported by @PAS-BC
- Clamp ID values so they can't overrun.
- Webhooks were not fired after an import batch.
- Restore notifications-settings on the preferences page.

### Changed
- Move notifications to a new page.

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.14 - 2026-11-28
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.14

Welcome to release v6.7.14 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

### Fixed

- [Issue 13321](https://github.com/firefly-iii/firefly-iii/issues/13321) (User group rename routine will hit a query violation) reported by @Tealk

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.13 - 2026-11-28
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.13

Welcome to release v6.7.13 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: Minor fixes from the previous release. -->

### Fixed

- [Issue 13296](https://github.com/firefly-iii/firefly-iii/issues/13296) (API: all past transactions returned when querying a tag currently without transactions) reported by @pvieira84
- [Issue 13310](https://github.com/firefly-iii/firefly-iii/issues/13310) (Missing localisation? default_group_title_name) reported by @davidschlachter
- [Issue 13314](https://github.com/firefly-iii/firefly-iii/issues/13314) (Left to spend widget only considers primary currency budgets) reported by @absdjfh

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.12 - 2026-11-27
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.12

Welcome to release v6.7.12 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes several (security) issues and introduces a sankey chart. -->

### Added

- A rule action to change the transaction's date.
- Inline edit for account names.
- Groupable accounts and categories.
- Available budget amounts will now correct for expenses made before their own period.
- Fancy new chart on the dashboard

### Changed

- The Docker container runs PHP 8.6.0

### Fixed

- [Issue 12432](https://github.com/firefly-iii/firefly-iii/issues/12432) (Account balance shown in overview header is incorrect while transaction list and API are correct) reported by @LordTsum
- [Issue 12747](https://github.com/firefly-iii/firefly-iii/issues/12747) (Store as a new transaction instead of updating is not respected) reported by @JC5
- [Issue 13044](https://github.com/firefly-iii/firefly-iii/issues/13044) (Auto-budget with correct overspending issue when end month at 0.0 for next month) reported by @Optimus266
- [Issue 13046](https://github.com/firefly-iii/firefly-iii/issues/13046) (Currency exchange transfers missing foreign amount and foreign currency fields) reported by @Tracachang
- [Issue 13051](https://github.com/firefly-iii/firefly-iii/issues/13051) (Wrong "No category" link in reports) reported by @jlauwers
- [Discussion 13052](https://github.com/orgs/firefly-iii/discussions/13052) (Menu ToolTip Popups to embellish the minimised left panel view) started by @PAS-BC
- [Issue 13053](https://github.com/firefly-iii/firefly-iii/issues/13053) (API: cannot submit category color without also submitting the name) reported by @JC5
- [Issue 13057](https://github.com/firefly-iii/firefly-iii/issues/13057) (Can't create recurring transactions) reported by @numerfolt
- [PR 13060](https://github.com/firefly-iii/firefly-iii/pull/13060) (v3 UI tweaks and improvements) reported by @K3das
- [Issue 13063](https://github.com/firefly-iii/firefly-iii/issues/13063) (API: PUT /api/v1/piggy-banks/{id} with "accounts" fails with 500 "bcsub(): Argument #2 ($num2) must be of type string, int given") reported by @danixland
- [Issue 13067](https://github.com/firefly-iii/firefly-iii/issues/13067) (Brazilian Portuguese (pt_BR) date range displays incorrect numeric values) reported by @jeanfrantiesco
- [Issue 13077](https://github.com/firefly-iii/firefly-iii/issues/13077) (transfer creation with liability) reported by @danielpngr
- [Discussion 13080](https://github.com/orgs/firefly-iii/discussions/13080) (Thousands grouping in sl-SI locale) started by @marc22polo
- [Issue 13081](https://github.com/firefly-iii/firefly-iii/issues/13081) (Tag transactions API runs out of memory (256M) for a tag on 117 journals) reported by @andrewvaughan
- [Issue 13084](https://github.com/firefly-iii/firefly-iii/issues/13084) (Drag and drop only works in top subscription group) reported by @PAS-BC
- [Issue 13103](https://github.com/firefly-iii/firefly-iii/issues/13103) (Integrity constraint violation with multiple account filters) reported by @GunoH
- [Issue 13106](https://github.com/firefly-iii/firefly-iii/issues/13106) (No suggestion/autocompletion when typing in Source/Destination Account when editing transactions individually) reported by @Vermoot
- [Issue 13107](https://github.com/firefly-iii/firefly-iii/issues/13107) (Shared fields no longer editable after removing first split of split transaction) reported by @GunoH
- [Issue 13108](https://github.com/firefly-iii/firefly-iii/issues/13108) (Removing PATs introduces duplicate visual entries) reported by @WinnerWind
- [Issue 13109](https://github.com/firefly-iii/firefly-iii/issues/13109) (Debug page's title is "Login") reported by @WinnerWind
- [Issue 13110](https://github.com/firefly-iii/firefly-iii/issues/13110) (Total of split transactions not updated when split is removed) reported by @GunoH
- [Issue 13116](https://github.com/firefly-iii/firefly-iii/issues/13116) (API: `/v1/budget-limits` returns wrong type for `pc_spent` -> `currency_id`) reported by @dreautall
- [Issue 13121](https://github.com/firefly-iii/firefly-iii/issues/13121) (Autocomplete not working due to /api ignoring base path) reported by @NotoriousSHIB
- [Issue 13134](https://github.com/firefly-iii/firefly-iii/issues/13134) (UserGroupTransformer crashes with 500 on orphan group_memberships; administrations page silently hides table on fetch failure) reported by @karagath-sgtsnips
- [Issue 13150](https://github.com/firefly-iii/firefly-iii/issues/13150) (Undefined constant "row" in DoubleController.php) reported by @GunoH
- [Issue 13165](https://github.com/firefly-iii/firefly-iii/issues/13165) (Error during migration "Base table or view already exists: 1050 Table   'oauth_device_codes' already exists") reported by @mwswartwout
- [Issue 13195](https://github.com/firefly-iii/firefly-iii/issues/13195) (GroupUpdateService: failed multi-journal update soft-deletes the whole transaction group (data loss)) reported by @aitkar
- [Issue 13217](https://github.com/firefly-iii/firefly-iii/issues/13217) (Budget dropdow behavior is insconsistent acrosse Firefly III) reported by @pvieira84
- [Issue 13229](https://github.com/firefly-iii/firefly-iii/issues/13229) (Creating a Division always show current datetime) reported by @no-coders
- [Issue 13230](https://github.com/firefly-iii/firefly-iii/issues/13230) (Transaction save fail the first attempt if you have expense account and active account with the same name) reported by @no-coders
- [Issue 13231](https://github.com/firefly-iii/firefly-iii/issues/13231) (API: updating a rule saves its actions as inactive when "active" is left out) reported by @YakupEmreYerli
- [Issue 13273](https://github.com/firefly-iii/firefly-iii/issues/13273) (Updating a transaction link through the API breaks it (link_type_id 0 on 6.7.9, 500 on develop)) reported by @YakupEmreYerli
- [Issue 13261](https://github.com/firefly-iii/firefly-iii/issues/13261) (Improve transaction link localization and visibility in transaction details) reported by @Xorbio
- [Issue 13280](https://github.com/firefly-iii/firefly-iii/issues/13280) (Unchecking "Is Reconciled" checkbox does not remove reconciliation from record) reported by @shanelynn321
- [Issue 13284](https://github.com/firefly-iii/firefly-iii/issues/13284) (Page which displays transactions per link type is crashing) reported by @pvieira84

### API

- Could not submit category color without also submitting its name.

### Security

- Email change undo codes were valid indefinitely, discovered by Claude.
- You could submit the admin preferences before the 2FA check was done, discovered by Claude.
- Some secure preferences could be read by the user, discovered by Claude.
- System should not accept default values, found by ozgun kultekin, wakefield (wakefield.co).

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.11 - 2026-11-27
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.11

See .12

### v6.7.10 - 2026-11-27
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.10

See .12

### v6.7.9 - 2026-10-11
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.9

Welcome to release v6.7.9 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes an issue for self-hosted users and fixes some minor other issues. -->

### Fixed

- Self-hosted users should no longer run into `Target class [hash] does not exist` errors.
- Explain in the release notes how to clear your cache, as suggested by @Kage1
- [Issue 12972](https://github.com/firefly-iii/firefly-iii/issues/12972) (Updating transaction from account reconciliation results in JSON/HTML output) reported by @Tommy78649
- [Issue 13022](https://github.com/firefly-iii/firefly-iii/issues/13022) (Category list does not render actions-menu) reported by @JC5
- [Issue 13034](https://github.com/firefly-iii/firefly-iii/issues/13034) (Account list shows "January 1st" when there is no last activity) reported by @JC5
- [Issue 13037](https://github.com/firefly-iii/firefly-iii/issues/13037) (Account lists are missing sums) reported by @JC5
- [Issue 13039](https://github.com/firefly-iii/firefly-iii/issues/13039) (Budget column empty values on transaction view) reported by @no-coders

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.8 - 2026-10-10
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.8

Welcome to release v6.7.8 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release adds a fancy new "release notes"-popup and fixed many bugs. -->

### Added

- [Issue 8405](https://github.com/firefly-iii/firefly-iii/issues/8405) (Feature Request: New color field for category object) reported by @victorbalssa
- A "release notes" popup will tell you about the current releases most important changes.
- The list of categories can be sorted and filtered.

### Fixed

- [Issue 12841](https://github.com/firefly-iii/firefly-iii/issues/12841) (Default financial report does not display left amount of yearly budgets correctly) reported by @DireMunchkin
- [Issue 12847](https://github.com/firefly-iii/firefly-iii/issues/12847) (Feature Request: Add a total sum row for "Current balance" in the accounts list) reported by @secqyl-alt
- [Issue 12965](https://github.com/firefly-iii/firefly-iii/issues/12965) (Unnecessary float conversion in input field when creating or editing transactions) reported by @JC5
- [Issue 12967](https://github.com/firefly-iii/firefly-iii/issues/12967) (Cannot close popup when a pesonal access token is created) reported by @rdjong80
- [Issue 12968](https://github.com/firefly-iii/firefly-iii/issues/12968) (Report option Income/Outcome Account show multiple duplicate account in the "Select Account List") reported by @no-coders
- [Issue 12973](https://github.com/firefly-iii/firefly-iii/issues/12973) (Text on secondary buttons is hard to read in light theme) reported by @Tommy78649
- [Issue 12978](https://github.com/firefly-iii/firefly-iii/issues/12978) (When making an internal transfer between asset accounts, amount shows a minus sign on both accounts) reported by @rdjong80
- [Issue 12979](https://github.com/firefly-iii/firefly-iii/issues/12979) (\[Translation/UI\] Inconsistent French apostrophe ("aujourd'hui" vs "aujourd&;hui") on account charts) reported by @carlgregoire
- [Issue 12980](https://github.com/firefly-iii/firefly-iii/issues/12980) (Display amounts in your primary currency not doing exchange rate properly in account page) reported by @kyalpha313
- [Issue 12983](https://github.com/firefly-iii/firefly-iii/issues/12983) (links to inactive accounts not working after disabling all liabilities accounts) reported by @kyalpha313
- [Issue 12988](https://github.com/firefly-iii/firefly-iii/issues/12988) (Auto-completion in Rules triggers offers phantom selectors) reported by @ppslim
- [Issue 12990](https://github.com/firefly-iii/firefly-iii/issues/12990) (csp for reverse proxy broken in 6.7.7) reported by @zapovit
- [Issue 12991](https://github.com/firefly-iii/firefly-iii/issues/12991) (Changing Date for recurring transaction changes Type of Repetition to "Every day") reported by @Tommy78649
- [Issue 12992](https://github.com/firefly-iii/firefly-iii/issues/12992) ("Reset form after submission" doesn't reset tags) reported by @Tommy78649
- [Issue 13003](https://github.com/firefly-iii/firefly-iii/issues/13003) (Firefly stopped sync exchange rates) reported by @Toshik1978
- [Issue 13006](https://github.com/firefly-iii/firefly-iii/issues/13006) (No "Expires At" date for all my PATs) reported by @Toshik1978
- [Issue 13016](https://github.com/firefly-iii/firefly-iii/issues/13016) (Test group rules endpoint always returns no results unless optional accounts argument is passed) reported by @oerkel47

### Security

- @ppslim found a place where your static access token was logged in full.

### API

- Added new end point for release notes.
- Fixed missing info for delete data endpoint.

## Installation and upgrade instructions

- Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
- Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.7 - 2026-10-03
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.7

Welcome to release v6.7.7 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes various bugs in the new layout. -->

### Fixed

- [Issue 12433](https://github.com/firefly-iii/firefly-iii/issues/12433) (The running balance is displayed incorrectly when a transfer is made to a wallet-type account and a foreign currency reference is assigned) reported by @jgmm81
- [Discussion 12616](https://github.com/orgs/firefly-iii/discussions/12616) (My transaction date gets converted to ??? time zone) started by @PAS-BC
- [Issue 12756](https://github.com/firefly-iii/firefly-iii/issues/12756) (Transaction creation - Doesn't switch to view mode after submit) reported by @fabienfitoussi
- [Issue 12786](https://github.com/firefly-iii/firefly-iii/issues/12786) (Language / locale display is mixed with each other in some places) reported by @leppa
- [Issue 12833](https://github.com/firefly-iii/firefly-iii/issues/12833) (Rules: strict rule option enabled doesn't work) reported by @rdjong80
- [Issue 12868](https://github.com/firefly-iii/firefly-iii/issues/12868) (Recurrence API: cannot remove all tags) reported by @Toshik1978
- [Issue 12871](https://github.com/firefly-iii/firefly-iii/issues/12871) (Timezone update error) reported by @dragonguy
- [Issue 12873](https://github.com/firefly-iii/firefly-iii/issues/12873) (Now able to update/delete reconciled transaction) reported by @fabienfitoussi
- [Issue 12891](https://github.com/firefly-iii/firefly-iii/issues/12891) ("The Query may not be greater than 50 characters" on Transaction Description) reported by @Kage1
- [Issue 12894](https://github.com/firefly-iii/firefly-iii/issues/12894) (Location Enable/Disable Conflict) reported by @Unsantae
- [Issue 12902](https://github.com/firefly-iii/firefly-iii/issues/12902) (Action-buttons inside recurring transaction doesn't do anything) reported by @Tommy78649
- [Issue 12907](https://github.com/firefly-iii/firefly-iii/issues/12907) (CSS glitch at keywords overview) reported by @vmario89
- [Issue 12909](https://github.com/firefly-iii/firefly-iii/issues/12909) (Withdrawal Split Unable to Select destination Account) reported by @gthbusrr
- [Issue 12919](https://github.com/firefly-iii/firefly-iii/issues/12919) (RangeError: Format string contains an unescaped latin alphabet character 'o' when using pl-PL locale) reported by @lukaszfilo-agh
- [Issue 12921](https://github.com/firefly-iii/firefly-iii/issues/12921) (Firefly III - 500 Internal Server Error when opening importer after last upgrad) reported by @sttehh
- [Issue 12922](https://github.com/firefly-iii/firefly-iii/issues/12922) (Undefined variable $incomeTopLength in category graphs) reported by @GunoH
- [Issue 12926](https://github.com/firefly-iii/firefly-iii/issues/12926) (SimpleFIN conversion fails when account IDs contain only digits due to PHP array-key coercion - small change with solution (AI helped)) reported by @Grish-Lon
- [Issue 12927](https://github.com/firefly-iii/firefly-iii/issues/12927) (Use `d` instead of `D` (in `D MMMM y`) for formatting days) reported by @zynexiz
- [Issue 12928](https://github.com/firefly-iii/firefly-iii/issues/12928) (Webhook creation fails) reported by @Xav-v
- [Issue 12929](https://github.com/firefly-iii/firefly-iii/issues/12929) (v6.7.6 Alpine.js requires 'unsafe-eval' in CSP – breaks behind strict proxies) reported by @37-b-j
- [Issue 12932](https://github.com/firefly-iii/firefly-iii/issues/12932) (Dashboard graph - currency conversion) reported by @marc22polo
- [Issue 12934](https://github.com/firefly-iii/firefly-iii/issues/12934) (API: PUT /v1/bills/{id} refuses empty notes, so a bill's notes can't be cleared (the web form allows it)) reported by @mkloouo
- [Issue 12937](https://github.com/firefly-iii/firefly-iii/issues/12937) (accounts>current balance column not showing original currency only converted currency) reported by @fate8383
- [Issue 12941](https://github.com/firefly-iii/firefly-iii/issues/12941) (Creating or cloning a transaction from an Asset Account no longer returns to the originating account) reported by @Playlist9661
- [Issue 12945](https://github.com/firefly-iii/firefly-iii/issues/12945) (Unable to deselect a Piggy Bank during deposit creation) reported by @ppslim
- [Issue 12947](https://github.com/firefly-iii/firefly-iii/issues/12947) (Raw HTML Responses Shown to User) reported by @alpacasec
- [Issue 12951](https://github.com/firefly-iii/firefly-iii/issues/12951) (Date range selector redirects to home, instead of reloading current page) reported by @davidschlachter
- [Issue 12952](https://github.com/firefly-iii/firefly-iii/issues/12952) (Date range selector can choose an invalid date range) reported by @davidschlachter
- [Issue 12953](https://github.com/firefly-iii/firefly-iii/issues/12953) (Cannot add tags to recurring transaction) reported by @ziegwald
- [Issue 12957](https://github.com/firefly-iii/firefly-iii/issues/12957) (New transaction - withdrawal / expense account) reported by @marc22polo

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.6 - 2026-09-28
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.6

Welcome to release v6.7.6 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

### Fixed

- [Issue 12908](https://github.com/firefly-iii/firefly-iii/issues/12908) (OAuth redirect breaks due to broken function call) reported by @OutOfSpoons

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.5 - 2026-09-27
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.5

Welcome to release v6.7.5 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes various bugs in the new layout and picks up a security fix for  possible MFA bypass -->

### Fixed

- [Issue 12878](https://github.com/firefly-iii/firefly-iii/issues/12878) (Reconciling Accounts directly from Assets Account page causes 404) reported by @DipeshAggarwal
- [Issue 12860](https://github.com/firefly-iii/firefly-iii/issues/12860) (Not yet stored attachments, return false) reported by @Tealk
- [Issue 12885](https://github.com/firefly-iii/firefly-iii/issues/12885) (Some fields on the Extra Information are blank when editing a transaction) reported by @rvelasq
- [Issue 12889](https://github.com/firefly-iii/firefly-iii/issues/12889) (Dashboard 'Your Accounts' graph repeats accounts) reported by @PAS-BC
- [Issue 12897](https://github.com/firefly-iii/firefly-iii/issues/12897) (Edit transaction form shows the first subscription, when the transaction has no subscription.) reported by @dfensom

### Security

- If you have a username password combination AND a client ID, you can bypass the MFA, found by Muhamad Luis Zaenudin.

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.4 - 2026-09-25
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.4

Welcome to release v6.7.4 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes various bugs in the new layout, but also leaves some open. Please read the release notes :-) -->

Many issues fixed with [some lingering issues](https://github.com/firefly-iii/firefly-iii/issues?q=is%3Aissue%20is%3Aopen%20type%3ABug%20-label%3Afixed%20milestone%3Afirefly-iii-v6.7.5) still on my list.

### Added

- Improved fonts.
- Ability to sort account list on a limited number of fields.

### Fixed

- Many issues from [Discussion 12746](https://github.com/orgs/firefly-iii/discussions/12746) (New UI feedback) started by @Insprill
- [Issue 12793](https://github.com/firefly-iii/firefly-iii/issues/12793) (v6.7: Printing Reports to PDF creates huge files (40 MB), blank first page and artefacts) reported by @tofublock
- [Issue 12819](https://github.com/firefly-iii/firefly-iii/issues/12819) (Suscriptions with attachment in show page returns 500 error page) reported by @jsaneu
- [Issue 12822](https://github.com/firefly-iii/firefly-iii/issues/12822) (Dashboard - long text breaks alignment in top boxes) reported by @kirby0025
- [Issue 12823](https://github.com/firefly-iii/firefly-iii/issues/12823) (Date range selector doesn't account for today's date) reported by @adam50hhh
- [Issue 12824](https://github.com/firefly-iii/firefly-iii/issues/12824) (Can not create or modify any transaction) reported by @somethingGoneWrong
- [Issue 12825](https://github.com/firefly-iii/firefly-iii/issues/12825) (Finish editing a post does not redirect) reported by @gthbusrr
- [Issue 12827](https://github.com/firefly-iii/firefly-iii/issues/12827) (Bulk category change broken on 6.7.3) reported by @vitaliprenger
- [Issue 12828](https://github.com/firefly-iii/firefly-iii/issues/12828) (Tag report: Average expense per destination account) reported by @marc22polo
- [Issue 12848](https://github.com/firefly-iii/firefly-iii/issues/12848) (Dashboard graph - multi currency) reported by @marc22polo
- [Issue 12851](https://github.com/firefly-iii/firefly-iii/issues/12851) (Date selector Month to Date start date inaccurate month selection) reported by @ppslim
- [Issue 12855](https://github.com/firefly-iii/firefly-iii/issues/12855) (Currency exchange transfers missing foreign amount and foreign currency fields) reported by @absdjfh
- [Issue 12859](https://github.com/firefly-iii/firefly-iii/issues/12859) (Using debt account as source account doesn't automatically get registered as withdrawal transaction on v6.7.x UI) reported by @CinnamonPyro
- [Issue 12862](https://github.com/firefly-iii/firefly-iii/issues/12862) (Wrong running balance: new transaction on a later date uses the first transaction of the previous day as its previous balance) reported by @Jerem59
- [Issue 12864](https://github.com/firefly-iii/firefly-iii/issues/12864) (Undoing reconciliation on v6.7.x UI causes 405 Method Not Allowed response) reported by @CinnamonPyro

### API

- There is a new filter for the `GET /api/v1/accounts` that allows you to select active or inactive accounts.

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.3 - 2026-09-18
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.3

Welcome to release v6.7.3 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

<!-- summary: This release fixes many of the bugs found in the original v6.7.0 release. -->

## Changelog

### Fixed
- [Discussion 12760](https://github.com/orgs/firefly-iii/discussions/12760) (419 Page expired when selecting a different date range) started by @wecoyote5
- [Issue 12779](https://github.com/firefly-iii/firefly-iii/issues/12779) ("Create new ..." button on homepage doesn't pre-fill the corresponding account field) reported by @leppa
- [Issue 12781](https://github.com/firefly-iii/firefly-iii/issues/12781) (When mass editing transactions, only the last tag is kept) reported by @bertille-ddp
- [Issue 12782](https://github.com/firefly-iii/firefly-iii/issues/12782) (accounts with attachement in show page returns 500 error page) reported by @SL1c3R57
- [Issue 12783](https://github.com/firefly-iii/firefly-iii/issues/12783) (Clone / Clone & Edit doesn't work) reported by @gthbusrr
- [Issue 12784](https://github.com/firefly-iii/firefly-iii/issues/12784) (Creating a transaction doesn't put the focus into the title field) reported by @ThibaultNocchi
- [Issue 12789](https://github.com/firefly-iii/firefly-iii/issues/12789) (Text in table cells is vertically off-center) reported by @davidschlachter
- [Issue 12794](https://github.com/firefly-iii/firefly-iii/issues/12794) (Mobile layout: Budget and Spending chart is not displayed) reported by @MaxMapo
- [Issue 12795](https://github.com/firefly-iii/firefly-iii/issues/12795) (Clicking dates in reporting section with mouse always reset both dateboxes to "gg/mm/yyyy".) reported by @no-coders
- [Issue 12803](https://github.com/firefly-iii/firefly-iii/issues/12803) (Error "The description.xxxxxx field is required." when mass updating transactions) reported by @andyesten
- [Issue 12815](https://github.com/firefly-iii/firefly-iii/issues/12815) (Reports shows disabled accounts) reported by @jlauwers
- References to layout `v2` will no longer break Firefly III.
- The show/hide password button is separated from the password field more clearly.
- Login throttle is a little more strict.
- Improved budget chart on the home page.

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.2 - 2026-09-16
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.2

Welcome to release v6.7.2 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

### Changed

- Use font Roboto again
- Smaller text, less white space

### Fixed
- [Issue 12757](https://github.com/firefly-iii/firefly-iii/issues/12757) (Transaction List - "Clone" and "Clone and Edit" button doesn't work) reported by @fabienfitoussi
- [Issue 12758](https://github.com/firefly-iii/firefly-iii/issues/12758) (Dashboard shows transactions values when value hiding is enabled) reported by @ppslim
- [Issue 12761](https://github.com/firefly-iii/firefly-iii/issues/12761) (Fiscal year start date not showing it settings) reported by @ppslim
- [Issue 12755](https://github.com/firefly-iii/firefly-iii/issues/12755) (Tags are not visible when editing transactions) reported by @fabienfitoussi
- [Issue 12768](https://github.com/firefly-iii/firefly-iii/issues/12768) (redundant shadow for session logo) reported by @zhiiwg
- [Issue 12765](https://github.com/firefly-iii/firefly-iii/issues/12765) (Transaction Group Title not Showing on `/transactions/show/<id>` (& some tagged-along questions)) reported by @gthbusrr
- [Issue 12766](https://github.com/firefly-iii/firefly-iii/issues/12766) (Transaction Journals in the same Transaction Group have different `dates`) reported by @gthbusrr
- [Issue 12740](https://github.com/firefly-iii/firefly-iii/issues/12740) (Custom date range does not work) reported by @JC5
- [Issue 12764](https://github.com/firefly-iii/firefly-iii/issues/12764) (Restore Categories in transaction view) reported by @CountMurphy
- [Issue 12776](https://github.com/firefly-iii/firefly-iii/issues/12776) (Validating new transaction title suggestion with Enter key submits the form) reported by @ThibaultNocchi

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.1 - 2026-09-15
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.1

Welcome to release v6.7.1 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release introduces a new layout and fixes many bugs and security issues. -->

### Known issues
- Editing and creating split transactions may sometimes mix up the order of the splits. The data itself is never mixed up however.
- Some user managed to get a PR co-authored by Claude past my eagle eyes. Sorry about that. Luckily just a small fix.
- Many small and large usability issues still exist in the new layout. My humble apologies. I could not catch them all (sad Pikachu face).

### Added

- Added a view for all transactions.

### Changed

- oAuth tokens are now on a separate page.
- The rule engine features an "expression engine". It is now disabled by default and must be turned on again in `/settings`.
- Switched from Twig template engine to Blade.
- Introduced a new version of the AdminLTE template.
- Introduces new forms for creating and editing transactions
- Switched from Font Awesome to Bootstrap Icons
- Login page now no longer advertises it's Firefly III
- Cron jobs are now per user, only users with the "owner" role can force the cron job or run it for different users.

### Removed

- Old forms, old code, old images.

### Fixed

- [Issue 10652](https://github.com/firefly-iii/firefly-iii/issues/10652) (Handling split transactions has some issues (user interface)) reported by @jgmm81
- [Issue 11161](https://github.com/firefly-iii/firefly-iii/issues/11161) (Can't select autocomplete when using a screen reader) reported by @hamiltlr
- [Issue 11802](https://github.com/firefly-iii/firefly-iii/issues/11802) (Some attachment uploads fail silently) reported by @JC5
- [Issue 12435](https://github.com/firefly-iii/firefly-iii/issues/12435) (The "Related piggy banks" info card assigns the native currency symbol when dealing with a foreign currency) reported by @jgmm81
- [Issue 12453](https://github.com/firefly-iii/firefly-iii/issues/12453) (Subscriptions: Return to form checkbox doesn't work) reported by @SteffoSpieler
- [Issue 12455](https://github.com/firefly-iii/firefly-iii/issues/12455) (native_amount conversion uses now() instead of transaction date) reported by @tarzan77cz
- [Issue 12468](https://github.com/firefly-iii/firefly-iii/issues/12468) (Weekly subscription not accounted to be paid if there were already a payment on that month) reported by @brunofontes
- [Issue 12500](https://github.com/firefly-iii/firefly-iii/issues/12500) (Subscriptions widget  show incorrect numbers.) reported by @wascarreyes01
- [Discussion 12559](https://github.com/orgs/firefly-iii/discussions/12559) (Credit Card Balance vs Available Credit) started by @SWellock
- [Issue 12577](https://github.com/firefly-iii/firefly-iii/issues/12577) (API: /accounts endpoint never returns credit_card_type / monthly_payment_date (missing from AccountEnrichment allowlist)) reported by @chigia001
- [Issue 12578](https://github.com/firefly-iii/firefly-iii/issues/12578) (API PUT/POST /accounts stores monthly_payment_date in a format incompatible with the web UI's date input) reported by @chigia001
- [Discussion 12583](https://github.com/orgs/firefly-iii/discussions/12583) (How to search for non-foreign currency transactions) started by @skogsvik
- [Issue 12607](https://github.com/firefly-iii/firefly-iii/issues/12607) (Foreign amount can be added but not removed from transaction) reported by @RyanMcClean
- [Issue 12608](https://github.com/firefly-iii/firefly-iii/issues/12608) (Add a Search icon (and function) near top of collapsed menu list) reported by @PAS-BC
- [Issue 12626](https://github.com/firefly-iii/firefly-iii/issues/12626) (MySQL/MariaDB SSL options not checked for empty strings) reported by @hhhuut
- [Issue 12639](https://github.com/firefly-iii/firefly-iii/issues/12639) (Test rules endpoint always returns no results unless optional accounts argument is passed) reported by @grgar
- [PR 12642](https://github.com/firefly-iii/firefly-iii/pull/12642) (Fix [Issue 12639](https://github.com/firefly-iii/firefly-iii/issues/12639) (Test rules endpoint always returns no results unless optional accounts argument is passed) reported by @grgar: match accounts arg of rule trigger & test) reported by @grgar
- [Issue 12662](https://github.com/firefly-iii/firefly-iii/issues/12662) (A Search for Tags returns more page groups than required) reported by @PAS-BC
- [Issue 12687](https://github.com/firefly-iii/firefly-iii/issues/12687) (Changing budgeted amount in a budget deletes notes.) reported by @rdesbo
- [Issue 12692](https://github.com/firefly-iii/firefly-iii/issues/12692) (Updating accounts of a deposit recurrence via API is rejected because the validator assumes "withdrawal") reported by @Toshik1978
- [Issue 12694](https://github.com/firefly-iii/firefly-iii/issues/12694) (Updating an amount in transaction doesn't make it discoverable in search using `updated_at_after:`) reported by @Toshik1978
- [Issue 12710](https://github.com/firefly-iii/firefly-iii/issues/12710) (Last row in CSV import imported as duplicate) reported by @sabbath4294
- [Issue 12743](https://github.com/firefly-iii/firefly-iii/issues/12743) (ViewException on /settings/users) reported by @GunoH
- [Issue 12744](https://github.com/firefly-iii/firefly-iii/issues/12744) (Cloning transactions doesn't work) reported by @Insprill
- [Issue 12745](https://github.com/firefly-iii/firefly-iii/issues/12745) (500 error when viewing recurring transactions) reported by @Insprill
- [Issue 12748](https://github.com/firefly-iii/firefly-iii/issues/12748) (500 Internal Server Error when visiting `/rules` page) reported by @gthbusrr
- [Issue 12749](https://github.com/firefly-iii/firefly-iii/issues/12749) (Unable to reconcile accounts) reported by @gthbusrr
- Setting an invalid language would break your account.

### Security

If you believe your credits are missing, please let me know.

- [PR 12497](https://github.com/firefly-iii/firefly-iii/pull/12497) (ci: pin github-action-get-latest-release to a full commit SHA) reported by @kobihikri
- A variety of security findings by Alwen Roselio, Don Werner Salas and Allan Glenn Aceres touching CSV export, installer security and many more.
- User "@1diot9" discovered that you can overwrite arbitrary preferences. This means you can also overwrite security sensitive preferences, like your email reset code. [GHSA-3wcx-g7jc-h9vc](https://github.com/firefly-iii/firefly-iii/security/advisories/GHSA-3wcx-g7jc-h9vc)
- Removed security sensitive info from the debug page.
- Removed identifying information from the login and registration pages.
- It was possible to brute force 2FA code attempts.
- URL validation could be circumvented.
- Flushing the cache would reset some timeouts.
- A stolen password against a 2FA-protected account could lead to remote code execution, found by Adam K.
- A budget limit spanning centuries was accepted, and then recalculated day by day, found by Adam K.
- Five bad logins would let anyone take the app offline, found by Adam K.
- A small search query could cost the server many seconds of CPU, found by Adam K.
- A 2.5 KB search query could exhaust the PHP memory limit, found by Adam K.
- One GET request could make the server compute tens of thousands of dates, found by Adam K.
- Account search could return every user's bank accounts (unconfirmed but measures taken), found by Adam K.
- One search query could return every user's transactions (unconfirmed but measures taken), found by Adam K.
- State-changing requests woyld execute before the two-factor check decides to reject them, found by Adam K.
- Any logged-in user could run shell commands on the server through a rule action, found by Adam K.
- The audit logger would your your MFA secret, which is a potential security issue, found by Mathias K.

#### Unresolved security issues

- You can still use the webhooks API to connect to arbitrary and weird URLs and internal IPs.
- You will still delete everybody's purged notes when you delete your own purged notes.
- The (static) cron job token is still part of the URL if you call it over the web.
- Other issues please get in touch.

### API

- [Issue 12689](https://github.com/firefly-iii/firefly-iii/issues/12689) (Unable to update monthly_payment_date via API) reported by @Toshik1978
- See https://api-docs.firefly-iii.org/

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.7.0 - 2026-09-14
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.7.0

Welcome to release v6.7.0 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release introduces a new layout and fixes many bugs and security issues. -->

### Known issues
- Editing and creating split transactions may sometimes mix up the order of the splits. The data itself is never mixed up however.
- Some user managed to get a PR co-authored by Claude past my eagle eyes. Sorry about that. Luckily just a small fix.
- Many small and large usability issues still exist in the new layout. My humble apologies. I could not catch them all (sad Pikachu face).

### Added

- Added a view for all transactions.

### Changed

- oAuth tokens are now on a separate page.
- The rule engine features an "expression engine". It is now disabled by default and must be turned on again in `/settings`.
- Switched from Twig template engine to Blade.
- Introduced a new version of the AdminLTE template.
- Introduces new forms for creating and editing transactions
- Switched from Font Awesome to Bootstrap Icons
- Login page now no longer advertises it's Firefly III
- Cron jobs are now per user, only users with the "owner" role can force the cron job or run it for different users.

### Removed

- Old forms, old code, old images.

### Fixed

- [Issue 10652](https://github.com/firefly-iii/firefly-iii/issues/10652) (Handling split transactions has some issues (user interface)) reported by @jgmm81
- [Issue 11161](https://github.com/firefly-iii/firefly-iii/issues/11161) (Can't select autocomplete when using a screen reader) reported by @hamiltlr
- [Issue 11802](https://github.com/firefly-iii/firefly-iii/issues/11802) (Some attachment uploads fail silently) reported by @JC5
- [Issue 12435](https://github.com/firefly-iii/firefly-iii/issues/12435) (The "Related piggy banks" info card assigns the native currency symbol when dealing with a foreign currency) reported by @jgmm81
- [Issue 12453](https://github.com/firefly-iii/firefly-iii/issues/12453) (Subscriptions: Return to form checkbox doesn't work) reported by @SteffoSpieler
- [Issue 12455](https://github.com/firefly-iii/firefly-iii/issues/12455) (native_amount conversion uses now() instead of transaction date) reported by @tarzan77cz
- [Issue 12468](https://github.com/firefly-iii/firefly-iii/issues/12468) (Weekly subscription not accounted to be paid if there were already a payment on that month) reported by @brunofontes
- [Issue 12500](https://github.com/firefly-iii/firefly-iii/issues/12500) (Subscriptions widget  show incorrect numbers.) reported by @wascarreyes01
- [Discussion 12559](https://github.com/orgs/firefly-iii/discussions/12559) (Credit Card Balance vs Available Credit) started by @SWellock
- [Issue 12577](https://github.com/firefly-iii/firefly-iii/issues/12577) (API: /accounts endpoint never returns credit_card_type / monthly_payment_date (missing from AccountEnrichment allowlist)) reported by @chigia001
- [Issue 12578](https://github.com/firefly-iii/firefly-iii/issues/12578) (API PUT/POST /accounts stores monthly_payment_date in a format incompatible with the web UI's date input) reported by @chigia001
- [Discussion 12583](https://github.com/orgs/firefly-iii/discussions/12583) (How to search for non-foreign currency transactions) started by @skogsvik
- [Issue 12607](https://github.com/firefly-iii/firefly-iii/issues/12607) (Foreign amount can be added but not removed from transaction) reported by @RyanMcClean
- [Issue 12608](https://github.com/firefly-iii/firefly-iii/issues/12608) (Add a Search icon (and function) near top of collapsed menu list) reported by @PAS-BC
- [Issue 12626](https://github.com/firefly-iii/firefly-iii/issues/12626) (MySQL/MariaDB SSL options not checked for empty strings) reported by @hhhuut
- [Issue 12639](https://github.com/firefly-iii/firefly-iii/issues/12639) (Test rules endpoint always returns no results unless optional accounts argument is passed) reported by @grgar
- [PR 12642](https://github.com/firefly-iii/firefly-iii/pull/12642) (Fix [Issue 12639](https://github.com/firefly-iii/firefly-iii/issues/12639) (Test rules endpoint always returns no results unless optional accounts argument is passed) reported by @grgar: match accounts arg of rule trigger & test) reported by @grgar
- [Issue 12662](https://github.com/firefly-iii/firefly-iii/issues/12662) (A Search for Tags returns more page groups than required) reported by @PAS-BC
- [Issue 12687](https://github.com/firefly-iii/firefly-iii/issues/12687) (Changing budgeted amount in a budget deletes notes.) reported by @rdesbo
- [Issue 12692](https://github.com/firefly-iii/firefly-iii/issues/12692) (Updating accounts of a deposit recurrence via API is rejected because the validator assumes "withdrawal") reported by @Toshik1978
- [Issue 12694](https://github.com/firefly-iii/firefly-iii/issues/12694) (Updating an amount in transaction doesn't make it discoverable in search using `updated_at_after:`) reported by @Toshik1978
- [Issue 12710](https://github.com/firefly-iii/firefly-iii/issues/12710) (Last row in CSV import imported as duplicate) reported by @sabbath4294
- Setting an invalid language would break your account.

### Security

If you believe your credits are missing, please let me know.

- [PR 12497](https://github.com/firefly-iii/firefly-iii/pull/12497) (ci: pin github-action-get-latest-release to a full commit SHA) reported by @kobihikri
- A variety of security findings by Alwen Roselio, Don Werner Salas and Allan Glenn Aceres touching CSV export, installer security and many more.
- User "@1diot9" discovered that you can overwrite arbitrary preferences. This means you can also overwrite security sensitive preferences, like your email reset code. [GHSA-3wcx-g7jc-h9vc](https://github.com/firefly-iii/firefly-iii/security/advisories/GHSA-3wcx-g7jc-h9vc)
- Removed security sensitive info from the debug page.
- Removed identifying information from the login and registration pages.
- It was possible to brute force 2FA code attempts.
- URL validation could be circumvented.
- Flushing the cache would reset some timeouts.
- A stolen password against a 2FA-protected account could lead to remote code execution, found by Adam K.
- A budget limit spanning centuries was accepted, and then recalculated day by day, found by Adam K.
- Five bad logins would let anyone take the app offline, found by Adam K.
- A small search query could cost the server many seconds of CPU, found by Adam K.
- A 2.5 KB search query could exhaust the PHP memory limit, found by Adam K.
- One GET request could make the server compute tens of thousands of dates, found by Adam K.
- Account search could return every user's bank accounts (unconfirmed but measures taken), found by Adam K.
- One search query could return every user's transactions (unconfirmed but measures taken), found by Adam K.
- State-changing requests woyld execute before the two-factor check decides to reject them, found by Adam K.
- Any logged-in user could run shell commands on the server through a rule action, found by Adam K.
- The audit logger would your your MFA secret, which is a potential security issue, found by Mathias K.

#### Unresolved security issues

- You can still use the webhooks API to connect to arbitrary and weird URLs and internal IPs.
- You will still delete everybody's purged notes when you delete your own purged notes.
- The (static) cron job token is still part of the URL if you call it over the web.
- Other issues please get in touch.

### API

- [Issue 12689](https://github.com/firefly-iii/firefly-iii/issues/12689) (Unable to update monthly_payment_date via API) reported by @Toshik1978
- See https://api-docs.firefly-iii.org/

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.6.6 - 2026-07-01
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.6.6

Welcome to release v6.6.6 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes a bug in v6.6.5 that will remove foreign currency information from deposits. -->
### Fixed

- [Issue 12426](https://github.com/firefly-iii/firefly-iii/issues/12426) (Important: The latest version removed all references to foreign currency in income) reported by @jgmm81

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.6.4 - 2026-06-30
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.6.4

Welcome to release v6.6.4 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes some security issues and many other ones. -->

### Changed

- Expanded AI disclosure rules and security issue disclosure rules.

### Fixed

- [Issue 12296](https://github.com/firefly-iii/firefly-iii/issues/12296) (Limit on the number of repetition of a recurring operation is inconsistent between API & web form) reported by @AlexRNL
- [Issue 12297](https://github.com/firefly-iii/firefly-iii/issues/12297) (CurrencyRepository::enable() sets enabled = false (copy/paste from disable())) reported by @abhibalu
- [Issue 12305](https://github.com/firefly-iii/firefly-iii/issues/12305) (2FA QR code not rendered: enable-mfa.twig outputs google2fa-qrcode v4 data-URI as text, not an image) reported by @Pioszym
- [Issue 12306](https://github.com/firefly-iii/firefly-iii/issues/12306) (Deprecated apple-mobile-web-app-capable meta tag - add standard mobile-web-app-capable) reported by @Pioszym
- [Issue 12309](https://github.com/firefly-iii/firefly-iii/issues/12309) (Incorrect account total on account overview page) reported by @halilim
- [Issue 12339](https://github.com/firefly-iii/firefly-iii/issues/12339) (Default currency resets / coult not find transaction currency with code) reported by @rarosalion
- [Issue 12354](https://github.com/firefly-iii/firefly-iii/issues/12354) (Redirect after session expiry on mobile leads to 404 /transactions/:tag) reported by @boosnie
- [Issue 12353](https://github.com/firefly-iii/firefly-iii/issues/12353) ([UI] add margin or padding to tags) reported by @zhiiwg
- [Issue 12356](https://github.com/firefly-iii/firefly-iii/issues/12356) (Tags page all transaction link invalid) reported by @ppslim
- [Issue 12370](https://github.com/firefly-iii/firefly-iii/issues/12370) (Running balance uses an incorrect currency indicator when dealing with cash accounts) reported by @jgmm81
- [Issue 12396](https://github.com/firefly-iii/firefly-iii/issues/12396) (User creation using API error - user has no user group.) reported by @gesdomuscom
- [Issue 12401](https://github.com/firefly-iii/firefly-iii/issues/12401) (Minimal amount of subscription can be above max amount) reported by @bastantoine

### Security

- Fix issue with cron API call not recognizing cron tokens, found by Rajib Mahmud
- Fix issue with installer, found by Rajib Mahmud and others

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.6.3 - 2026-05-21
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.6.3

Welcome to release v6.6.3 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This release fixes an XSS issue and some minor other bugs -->

### Changed

- Better explanation text for the password validation code.
- [Discussion 11408](https://github.com/orgs/firefly-iii/discussions/11408) (How do I see the content of link notes?) started by @Coderdude112

### Fixed

- [Discussion 11455](https://github.com/orgs/firefly-iii/discussions/11455) ("Sum" Line In Account Charts) started by @PVTejas
- [Discussion 12097](https://github.com/orgs/firefly-iii/discussions/12097) (Error updating Exchange Rates) started by @gpampuro
- [Issue 12204](https://github.com/firefly-iii/firefly-iii/issues/12204) (A change is shown in "Audit log entries" when there was actually no movement (currency values fields)) reported by @jgmm81
- [Issue 12207](https://github.com/firefly-iii/firefly-iii/issues/12207) (Rule triggers hidden on rules page for rules with multiple triggers) reported by @frankakn7
- [Discussion 12210](https://github.com/orgs/firefly-iii/discussions/12210) (PiggyBanks and suggested amount per month) started by @Thieume
- [Issue 12223](https://github.com/firefly-iii/firefly-iii/issues/12223) (Budget figures on the default financial report does not include transactions in liability accounts) reported by @likinon1981
- [Issue 12243](https://github.com/firefly-iii/firefly-iii/issues/12243) (Abacus App is not working with the new OAuth) reported by @darkmatter18
- [Issue 12254](https://github.com/firefly-iii/firefly-iii/issues/12254) (Personal Access Tokens not listed on web UI) reported by @imjuzcy
- [Issue 12257](https://github.com/firefly-iii/firefly-iii/issues/12257) (getLatestBalance(): Argument #2 ($currencyId) must be of type int, string given) reported by @LaCarotteSauvage
- [Issue 12258](https://github.com/firefly-iii/firefly-iii/issues/12258) (500 Internal Server Error when creating piggy bank) reported by @davbrito

### Security

- [PR 12271](https://github.com/firefly-iii/firefly-iii/pull/12271) (Fix stored XSS in audit log view via piggy bank name (ale.twig)) reported by @alanturing881

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.6.2 - 2026-04-27
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.6.2

Welcome to release v6.6.2 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This releases fixes a security issue and some small UI issues. Please upgrade at your earliest convenience. -->

### Added

- [PR 12179](https://github.com/firefly-iii/firefly-iii/pull/12179) (implement password validation JS script) reported by @tasnim0tantawi
- [PR 12182](https://github.com/firefly-iii/firefly-iii/pull/12182) (fix shrinked sidebar expanding when navigating by clicking on icons) reported by @tasnim0tantawi

### Fixed

- [Issue 12169](https://github.com/firefly-iii/firefly-iii/issues/12169) (The 'Running balance' column is not showing the respective calculation instantly for new records that use 'Rules') reported by @jgmm81
- [Issue 12186](https://github.com/firefly-iii/firefly-iii/issues/12186) (Set a year validator accepted by the system when saving or editing a transaction) reported by @jgmm81

### Security

- Fixed an issue where oAuth tokens could be generated before you confirmed your 2FA state. This would allow access to your data when your password was stolen, despite you having MFA enabled.

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.

### v6.6.1 - 2026-04-19
Source: https://github.com/firefly-iii/firefly-iii/releases/tag/v6.6.1

Welcome to release v6.6.1 of Firefly III. It contains the latest fixes, translations and features. Docker users can find this release under the `latest` tag.

## Changelog

<!-- summary: This releases upgrades many dependencies and will invalidate all of your OAuth-tokens and clients. -->

> [!WARNING]
> This releases will invalidate ALL of your OAuth-tokens and clients. Integrations with Home Assistant, AI-agents or the Firefly III Data Importer must be reconfigured with newly generated tokens. Old tokens and clients will no longer work. Sorry about that.

### Changed

- Updated many dependencies, amongst which are some backwards incompatible ones. Sorry about your OAuth-tokens.

### Fixed

- [Issue 12029](https://github.com/firefly-iii/firefly-iii/issues/12029) (PrimaryAmountRecalculationService - Attempt to read property "data" on null.) reported by @MihataBG
- [Issue 12030](https://github.com/firefly-iii/firefly-iii/issues/12030) (Rule engine fires twice in some cases) reported by @Robubble
- [Issue 12034](https://github.com/firefly-iii/firefly-iii/issues/12034) (The new Piggy Banks accounts are not being displayed properly grouped in the record creation form) reported by @jgmm81
- [Issue 12035](https://github.com/firefly-iii/firefly-iii/issues/12035) (Foreign currency account value in primary currency does not update after changing exchange rates (Dashboard)) reported by @gattacus
- [Issue 12043](https://github.com/firefly-iii/firefly-iii/issues/12043) (Detail in the Running balance indicator through the Liabilities accounts (multi currencies)) reported by @jgmm81
- [Discussion 12044](https://github.com/orgs/firefly-iii/discussions/12044) (Very slow startup) started by @pelaxa
- [Issue 12056](https://github.com/firefly-iii/firefly-iii/issues/12056) (Details regarding the Note records in the Database and the "Purge data from Firefly III" function) reported by @jgmm81
- [Issue 12063](https://github.com/firefly-iii/firefly-iii/issues/12063) (Cannot set budget higher than 268435456) reported by @Permagate
- [Issue 12066](https://github.com/firefly-iii/firefly-iii/issues/12066) (Email notifications ignore user language preferences) reported by @examosa
- [Issue 12070](https://github.com/firefly-iii/firefly-iii/issues/12070) (can't add money to piggy bank) reported by @4e868df3
- [Issue 12081](https://github.com/firefly-iii/firefly-iii/issues/12081) (Discord changes webhook domain) reported by @MinDBreaK
- [Issue 12083](https://github.com/firefly-iii/firefly-iii/issues/12083) (Hide or remove the Ntfy fields if they dont work.) reported by @OrakMoya
- [Issue 12107](https://github.com/firefly-iii/firefly-iii/issues/12107) (Exception sending test email notification) reported by @antrv
- [Issue 12154](https://github.com/firefly-iii/firefly-iii/issues/12154) (Error on artisan firefly-iii:upgrade-database v6.6.0) reported by @Tealk

## Installation and upgrade instructions

* Please read the installation instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/installation/docker/), [Portainer](https://docs.firefly-iii.org/how-to/firefly-iii/installation/portainer/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/installation/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/installation/self-managed/).
* Alternatively, read the upgrade instructions for [Docker](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/docker/), [Kubernetes](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/kubernetes/) or [self-managed servers](https://docs.firefly-iii.org/how-to/firefly-iii/upgrade/self-managed/)

The releases are signed, and you can verify them using the [Firefly III releases PGP key](https://docs.firefly-iii.org/explanation/more-information/signatures/).

## Develop with Firefly III

Are you interested in (future) API changes to Firefly III, or other interesting dev-related updates? Sign up to the [Firefly III developer newsletter](https://firefly-iii.kit.com/dev) to receive low-frequency updates about the development of Firefly III.

## Support Firefly III

Did you know you can support the development of Firefly III? You can donate in many ways, like GitHub Sponsors or Patreon. Please [follow this link](https://bit.ly/donate-to-Firefly-III) for more information. Thank you for your consideration.