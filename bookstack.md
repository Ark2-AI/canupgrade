# BookStack upstream notes

Fetched 2026-12-26T11:26:44.799Z. Cite the Source URL of the section you used, never this file.

## https://github.com/BookStackApp/BookStack

### v26.12.1 - 2026-12-16
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.12.1

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-12-1/)

This is a security release to address a range of vulnerabilities:

- SAML2 autoload requests were found to not be verifying peers in HTTPS/TLS certificates.
- When using SAML2/LDAP/OIDC, with a custom ID attribute, an empty ID from the identity provider could mismatch users on login.
- Captured session-specific SAML2 authentication requests could be reused against different sessions, due to weak session-based id validation. 
- Drawing uploads could be manipulated to upload non-drawing content.
- On public instances, where given API access permission, guest accounts could manage API tokens. These would remain active even if app public access was disabled.
- Where a user had permission to manage content permissions, copying shelf permissions to books could be used to expose books previously hidden to them.

Updating is generally advised, but especially so where SAML2 is used for authentication or where a custom authentication ID is used for LDAP/OIDC.

A big thanks to the following researchers for responsibly reporting vulnerabilities which were addressed in this release:

- Satoo Nakano
- Aryan Sakaria ([GitHub](https://github.com/scorpionus007))
- Prerana Wagh ([GitHub](https://github.com/preranawagh))
- Shazin ([Website](https://www.secninjaz.com/))
- Sandra Gutierrez ([GitHub](https://github.com/sandragutierrez16540321-art))
- Yann (Independent security researcher)

**Additional Update Notices**

- **SAML2 Auth** - Metadata fetching (autoloading) and authentication response verification have become stricter in this release. These should hopefully not break existing well configured environments, but test SAML2 authentication after updating to be sure.
- **Shelf Permissions Copying** - The action to copy shelf permissions, to child books, within the UI is now scoped to just the books the user has visibility of. This does not impact the equivalent command-line action at all.

### Full List of Changes

* Added empty ID checks for LDAP/SAML2/OIDC.
* Added NPM min-release-age for JS dependencies. Thanks to [@sosofisan](https://codeberg.org/bookstack/bookstack/pulls/6284). ([#6284](https://codeberg.org/bookstack/bookstack/pulls/6284))
* Updated draw.io integration iframe to not pass a referrer. Thanks to [@rcky844](https://codeberg.org/bookstack/bookstack/pulls/6281). ([#6281](https://codeberg.org/bookstack/bookstack/pulls/6281), [#6245](https://codeberg.org/bookstack/bookstack/issues/6245))
* Updated a range of routes to have consistent handling and avoid 500 errors. ([#6233](https://codeberg.org/bookstack/bookstack/issues/6233))
* Updated API token management to prevent actions from the guest user account, and to prevent token auth when the app is not public.
* Updated automated testing to be more efficient. ([#6286](https://codeberg.org/bookstack/bookstack/pulls/6286))
* Updated drawing data URI parsing to be consistent and to avoid manipulation.
* Updated PHP packages to their latest versions.
* Updated response handling to set opener policy.
* Updated SAML2 authentication with stricter InResponseTo validation.
* Updated SAML2 autodiscovery to fetch metadata via our standard http client, to ensure TLS use/options are consistent.
* Updated shelf permission copy action from in-UI to limit scope to visible books only.
* Updated testing data for SAML2 for more accurate and controllable scenario replication.
* Updated translations with latest changes from Crowdin. ([#6285](https://codeberg.org/bookstack/bookstack/pulls/6285))

### v26.12 - 2026-12-08
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.12

### Links

- [Release video overview](https://foss.video/w/tw6o3UfRD7ptnC7XMeusgK)
- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)
- [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-12/)

### Upgrade Notices

- **Requirements - PHP** - The minimum supported version of PHP has changed from 8.2 to 8.3.
  - If your system is using a version of PHP <= 8.2, you can [find guidance to update your PHP version here](/docs/admin/updating-php/#updating-php)
- **Webhooks** - Any `summary` fields in webhook data will now instead be named `changelog`.
- **Revisions - URLs** - Default URLs for revision preview/changes have changed to use `/revision/<page_local_number>` in the URL path instead of `/revisions/<revision_database_id>`. Old paths are still supported to prevent breaking existing links.
- **Revisions - Restore** - On restore, revisions will now have a changelog message which uses their page-local number, instead of their database ID. Existing revision changelog messages will not be altered, and can therefore show their database ID.
- **Revisions - Numbers** - The page-local number/counter for revisions has now been made unique. In the rare case old duplicate numbers existed for the same page, those duplicates may now use a higher revision number than later revisions. 
- **Page Editor** - New BookStack instances will now use the new WYSIWYG editor by default (can be changed in app settings after install if desired).

### Full List of Changes

* Added in-place editor session-refresh flow. ([#6268](https://codeberg.org/bookstack/bookstack/pulls/6268), [#1975](https://codeberg.org/bookstack/bookstack/issues/1975))
* Added PHP 8.6 support, changed minimum required PHP version to 8.3. ([#6235](https://codeberg.org/bookstack/bookstack/issues/6235), [#6236](https://codeberg.org/bookstack/bookstack/pulls/6236))
* Added Revision API endpoints. Thanks to [@titouv](https://codeberg.org/bookstack/bookstack/pulls/6253). ([#6270](https://codeberg.org/bookstack/bookstack/pulls/6270), [#3103](https://codeberg.org/bookstack/bookstack/issues/3103), [#6253](https://codeberg.org/bookstack/bookstack/pulls/6253))
* Updated API endpoints to also include CSP headers. ([#6187](https://codeberg.org/bookstack/bookstack/issues/6187))
* Updated attachment delete permission check to consider page-deletion capabilities. ([#6222](https://codeberg.org/bookstack/bookstack/issues/6222))
* Updated changelog input dropdown to close less frequently. ([#6252](https://codeberg.org/bookstack/bookstack/issues/6252))
* Updated core framework to Laravel 13. ([#6240](https://codeberg.org/bookstack/bookstack/pulls/6240))
* Updated default editor for new instances to use the new WYSIWYG editor. ([#6260](https://codeberg.org/bookstack/bookstack/pulls/6260), [#6220](https://codeberg.org/bookstack/bookstack/issues/6220))
* Updated form checkboxes to use actual checkboxes for better accessibility. ([#6247](https://codeberg.org/bookstack/bookstack/pulls/6247), [#6216](https://codeberg.org/bookstack/bookstack/issues/6216))
* Updated image manager to hide upload options if lacking permission. Thanks to [@ps816](https://codeberg.org/bookstack/bookstack/pulls/6213). ([#6213](https://codeberg.org/bookstack/bookstack/pulls/6213))
* Updated LDAP services/classes to use an actual LDAP\Connection instead of a resource. ([#6203](https://codeberg.org/bookstack/bookstack/issues/6203))
* Updated new WYSIWYG editor with a range of fixes. ([#6274](https://codeberg.org/bookstack/bookstack/pulls/6274))
* Updated revision system to align the IDs seen in the user interface. ([#6258](https://codeberg.org/bookstack/bookstack/pulls/6258), [#2373](https://codeberg.org/bookstack/bookstack/issues/2373))
* Updated various image permission checks to consider page-edit capabilities. ([#6221](https://codeberg.org/bookstack/bookstack/issues/6221))
* Updated WYSIWYG editor with better accessibility of modals, focus and button labels. ([#6209](https://codeberg.org/bookstack/bookstack/issues/6209))
* Updated translations with latest Crowdin changes. ([#6282](https://codeberg.org/bookstack/bookstack/pulls/6282))
* Fixed 500 error when accessing drafts/users via non-numeric IDs. ([#6272](https://codeberg.org/bookstack/bookstack/issues/6272))
* Fixed double path when using SAML2 auth when hosted on a sub-path. ([#6256](https://codeberg.org/bookstack/bookstack/issues/6256))

### v26.09.3 - 2026-11-11
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.09.3

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-09-3/)

This is a security release to address a range of vulnerabilities:

- Images & drawings could be unexpectedly accessed and modified when attached to inaccessible draft/trashed pages.
- Page editor personal draft content could be made visible to other users in certain scenarios.
- On book/chapter conversion, content could be wrongly permanently deleted when in the recycle bin.
- Attachment endpoints could indicate existence of non-accessible pages.

Updating is advised if any of the above scenarios are a concern to your use-case.

A big thanks to the following researchers for responsibly reporting vulnerabilities which were addressed in this release:

- CayCon (Reporter), [VulnCheck](https://www.vulncheck.com/) (Coordinator)
- Tanna Zu ([GitHub](https://github.com/226xiang))
- Dickson Wu (SEAL & CertiK)
- Zeng Yu
- Efe Çam
- dracaryxxd

### Full List of Changes

* Updated application PHP package versions
* Updated attachment validation, and page fetching, to avoid responses which indicate page existence.
* Updated image fetching to fully check access via page access, considering draft and trashed status.
* Updated revision diffing to filter on revision type.
* Updated chapter/book conversion to properly handle child items which are in the recycle bin.

### v26.09.2 - 2026-10-20
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.09.2

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-09-2/)

This is a security release to address the following vulnerabilities:

- Comments of deleted pages could remain visible to API users while the page remained in the recycle bin.
- Attachments of pages could be modified by others (that have attachment update/delete permissions), while that page remained in draft status. 

This update also includes various security improvements, which can be found listed below.

Updating is generally advised, but more so if either of the above two scenarios is a concern for your instance.

A big thanks to the following researchers for responsibly reporting vulnerabilities and security considerations, which were addressed in this release:

- Huzaifa Dal ([GitHub](https://github.com/HuzaifaDal), [LinkedIn](https://www.linkedin.com/in/muhammad-huzaifa-dal-574a1529b/))
- Nicol (cqliuke)
- Semilore Osofisan (of Seneca Polytechnic, reporting as part of their WAS705 application security project)
- VG
- Xora ([Website](https://getxora.ai))

### Full List of Changes

- Updated user password change to also drop any remember-me cookies to limit existing session use.
- Updated ZIP import validation to check total uncompressed sizes to help limit denial of service attacks.
- Updated SAML2 routes to prevent nuisance cross-site requests causing logouts.
- Updated PHP package versions.
- Fixed comments incorrectly showing in the API when their related pages are in the recycle bin.
- Fixed the permissions checked for attachment actions to consider draft status of the related page.

### v26.09.1 - 2026-09-29
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.09.1

### Links

- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)

### Full List of Changes

This release contains the following fixes and changes:

* Updated audit log to use the configured display timezone. Thanks to [@assyrus-favolo](https://codeberg.org/bookstack/bookstack/pulls/6170). ([#6170](https://codeberg.org/bookstack/bookstack/pulls/6170))
* Updated translations with latest changes from Crowdin. ([#6229](https://codeberg.org/bookstack/bookstack/pulls/6229))
* Updated ZIP import handling to verify the actual uncompressed size before extraction.
* Updated PHP package versions.
* Fixed page permissions not being regenerated on chapter promotion. ([#6226](https://codeberg.org/bookstack/bookstack/issues/6226))
* Fixed API attachment list endpoint showing attachments for pages in the recycle bin. ([#6194](https://codeberg.org/bookstack/bookstack/issues/6194))

Thanks to ma4ter ([GitHub](https://github.com/ma4ter)) for responsibly reporting the ZIP import scenario.

### v26.09 - 2026-09-24
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.09

### Links

- [Release video overview](https://foss.video/w/mWLchtjSFUDUbPBaDEmjdN)
- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)
- [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-09/)

### Upgrade Notices

- **Config** - An `APP_KEY` value now ***must*** be set. It should be already set in the vast majority of cases, we just no longer fall back to a default value where unset, and instead error. If you get an error upon access after upgrading, ensure a key is set. You can [find guidance here](https://www.bookstackapp.com/docs/admin/security/#the-application-key-value).

### Full List of Changes

* Added interface layout system for UI customization, with theme system support. ([#6179](https://codeberg.org/bookstack/bookstack/pulls/6179))
* Added API endpoints for searching within a specific book or chapter. Thanks to [@enableservices](https://codeberg.org/bookstack/bookstack/pulls/6182). ([#6182](https://codeberg.org/bookstack/bookstack/pulls/6182))
* Added a page scroll progress indicator. ([#6176](https://codeberg.org/bookstack/bookstack/pulls/6176), [#5932](https://codeberg.org/bookstack/bookstack/issues/5932))
* Added ability to easily download API docs as JSON or HTML. ([#6198](https://codeberg.org/bookstack/bookstack/pulls/6198))
* Updated translations with the latest Crowdin changes. ([#6225](https://codeberg.org/bookstack/bookstack/pulls/6225))
* Updated app logo with better accessibility text. ([#6171](https://codeberg.org/bookstack/bookstack/issues/6171))
* Updated codebase static analysis to PHPStan Level 5. ([#6143](https://codeberg.org/bookstack/bookstack/pulls/6143), [#6089](https://codeberg.org/bookstack/bookstack/issues/6089))
* Updated config to remove default APP_KEY value. ([#6210](https://codeberg.org/bookstack/bookstack/issues/6210))
* Updated new WYSIWYG editor with a range of fixes and improvements. ([#6207](https://codeberg.org/bookstack/bookstack/pulls/6207))
* Updated page create/update endpoints to allow a changelog message. ([#6162](https://codeberg.org/bookstack/bookstack/issues/6162))
* Updated user password changes to require their existing password. ([#6181](https://codeberg.org/bookstack/bookstack/issues/6181))
* Fixed incorrect LDAP group result handling scenario. ([#6088](https://codeberg.org/bookstack/bookstack/issues/6088))
* Fixed lack of label text connected to checkboxes for screen readers. Thanks to [@MHameed](https://codeberg.org/bookstack/bookstack/pulls/6173). ([#6173](https://codeberg.org/bookstack/bookstack/pulls/6173))
* Fixed markdown table alignment being removed by page content filtering. ([#6167](https://codeberg.org/bookstack/bookstack/issues/6167))
* Fixed page content popup being caught in text selection range. ([#6214](https://codeberg.org/bookstack/bookstack/issues/6214))
* Fixed unexpected error when using an invalid page ID with the API. ([#6136](https://codeberg.org/bookstack/bookstack/issues/6136))

### v26.05.5 - 2026-09-14
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.05.5

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-05-5/)

This is a security release which addresses a vulnerability related to social login accounts, to prevent accounts from different services being potentially mis-matched.

Upgrading is strongly advised if the instance has ever used more than one third-party/social login option (including previously used options which are no longer active).

Thanks to Google and Ada Logics for the discovery and responsible disclosure of this issue.

### Full List of Changes

- Updated social logins to scope social account queries to social system.
- Updated PHP package versions.

### v26.05.4 - 2026-08-24
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.05.4

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-05-4/)

This is a security release to address a range of vulnerabilities:

- Users could update attachments on pages they did not have permission to update.
- Request endpoints for drawings could be misused to create cross-site-scripting scenarios.
- Draft page endpoints could be misused to alter non-draft pages without needing edit permission for those pages.
- Draft pages created by other users could appear in certain search result lists.
- ZIP imports with certain content could lead to a remote-code-execution scenario.
- Page visibility rules may not be updated in certain recycle-bin-related scenarios.

Updating is generally advised, but strongly so where untrusted users have general access to the instance.

If untrusted users do have access, especially edit level access, it's advised to double check image upload folders to ensure there's no unexpected non-image content.
On a typical Linux-based system installation, this could be done using the find command from the BookStack installation folder like so:

```bash
# Check the general "public" server space
find ./public/uploads -type f ! \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" -o -iname "*.gif" -o -iname "*.webp" -o -iname "*.avif" -o -iname ".gitignore" -o -iname ".htaccess" \)

# Check the internal image storage space
find ./storage/uploads/images -type f ! \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" -o -iname "*.gif" -o -iname "*.webp" -o -iname "*.avif" \)
```

A big thanks to the following researchers for responsibly reporting vulnerabilities which were addressed in this release:

- ByteMe.Red ([Website](https://byteme.red/))
- Emanuele Cervelli ([GitHub](https://github.com/M4nu02))
- SVO ([Website](https://svo.com.br/))
- Ahmed Ibrahim ([GitHub](http://github.com/skeletonsec), [Website](https://skeletonsec.com/))
- Submersion.ai Security Research Team ([Website](http://submersion.ai/))

### Full List of Changes

* Updated image serving with additional MIME-based content type check.
* Updated PHP package versions.
* Updated translations with the latest Crowdin changes.
* Fixed issue where anchor links would be removed or be made invalid. ([#6178](https://codeberg.org/bookstack/bookstack/issues/6178))
* Fixed issue where sftp links would be removed from content. ([#6186](https://codeberg.org/bookstack/bookstack/issues/6186))
* Fixed lack of content validation when storing base64 drawing content.
* Fixed lack of permission check on draft endpoints.
* Fixed lacking content validation checks on book covers during ZIP imports.
* Fixed missing update permission check on attachment API.
* Fixed scenario where joint permission table would not be updated for chapter pages which are in the recycle bin.
* Fixed search queries not filtering out drafts from other users.

### v26.05.3 - 2026-07-29
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.05.3

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-05-3/)

This is a security release to address a range of vulnerabilities:

- External Authentication Use (OIDC/SAML2/LDAP) could potentially mismatch external authentication system users to BookStack users upon login, where unique IDs are very similar (same ID text but different casing, or accented characters).
- The login form could be abused to use timing to gain information about if a user exists in the system. This was already limited by request rate-limits, but could still have assisted targeted scenarios.
- Certain editor content could be used to load interactive content over file links when exported, which could then pose a risk after being exported in Windows environments which use NTLM.
- API errors could include debug details by default, and therefore potentially expose some system details like file paths.
- With our default PDF rendering option, certain content could be used to access/check for files on the BookStack host beyond the scope of what we'd expect.

Upgrading is generally advised, but more so for instances using OIDC, SAML2 or LDAP authentication.

Thanks to Tanner Marks ([GitHub](https://github.com/TannerMar)), Gurmandeep Deol ([LinkedIn](https://www.linkedin.com/in/gurmandeep-deol/)) and whale120 ([Blog](https://blog.whale-tw.com/), [X](https://x.com/whale120_tw), Working with DEVCORE Internship Program) for responsibly reporting issues addressed in this release.

**Additional Update Notices**

- **SAML2/OIDC/LDAP Auth** - Due to stricter use of IDs in this release, to match users across BookStack and authentication platforms, it's possible that users with mis-matching values are no longer able to login. In these cases, ensure that the "External Authentication ID" for the user exactly matches the ID which would be coming from the authentication system.

### Full List of Changes

* Updated PHP package versions.
* Updated translations with the latest Crowdin changes.
* Updated login with fake hash and random delay on failed login.
* Updated allow list content filter to force the use of schemes.
* Updated allow list content filter with smarter srcset attribute parsing.
* Updated user external authentication ID queries, and database column collation, to ensure an exact match.
* Updated API exception handler to follow a more controlled error message approach.
* Fixed image delete API endpoint to avoid an error scenario.

### v26.05.2 - 2026-07-02
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.05.2

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-05-2/)

This is a security release to address some edge case vulnerabilities related to URL filtering, redirect handling, and permission checking, while also updating dependencies to help prevent known potential vulnerabilities in those being exploited.

Upgrading is advised for instances with public access enabled, or for instances where untrusted users are able to edit content.

Thanks to Gurmandeep Deol ([LinkedIn](https://www.linkedin.com/in/gurmandeep-deol/)) and MFK25 for responsibly reporting issues addressed in this release.

### Full List of Changes

* Added Serbian language to language_select array. Thanks to [@PolarniMeda](https://codeberg.org/bookstack/bookstack/pulls/6153). ([#6153](https://codeberg.org/bookstack/bookstack/pulls/6153))
* Updated PHP package versions.
* Updated translations with the latest crowdin changes.
* Updated content allow-filtering to consider protocols used in srcset attributes.
* Updated URL filtering with a more thorough centralized utility class.
* Updated comment delete action to also check comment visibility permissions.
* Updated referring URL use with stronger source validation.
* Updated translations with latest crowdin changes. ([#6166](https://codeberg.org/bookstack/bookstack/pulls/6166))

### v26.05.1 - 2026-06-09
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.05.1

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-05-1/)

This is a security release to address the following vulnerabilities:

- Attachment requests could be manipulated to leak details/links/metadata (not content) of attachments which the user did not have permission to view.
- The `file://` protocol could be abused in some Windows-specific scenarios to auto-run requests with credential information when viewing exports.
  - This protocol is now filtered from interactive content.
- The search system could be abused to cause errors and fill logs.

Upgrade is advised for instances with public viewing enabled, or where untrusted users have authenticated access.

Thanks to Stephen O. / Sakusen ([Codeberg](https://codeberg.org/Sakusen), [Website](https://sakusen.dev/)), Gurmandeep Deol ([LinkedIn](https://www.linkedin.com/in/gurmandeep-deol/)), Rafael Castilho ([X account](https://x.com/castilho101)) and Gabriel Duarte Guerra ([GitHub](https://github.com/GabriWar)) for responsibly reporting these issues.

### Full List of Changes

* Updated PHP package versions.
* Updated translations with the latest Crowdin changes.
* Updated content allow-filtering to only allow the `file://` protocol on anchor hrefs, instead of in all dynamic content.
* Updated attachment update handling to validate permissions before request content.
* Fixed numeric handling issue in tag search when using non-standard numbers.

### v26.05 - 2026-05-28
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.05

### Links

- [Release video overview](https://foss.video/w/gy87ixrPn61DpWGWbCVTp7)
- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)
- [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-05/)

### Upgrade Notices

- **Folder Permissions** - Due to some changes in how fonts are used for exports, after updating you may need to ensure that the `storage/fonts` folder (and all folders within that) are accessible & writable by the web-server. If you start seeing errors on PDF export after updating, it's likely this issue. [See this page](https://www.bookstackapp.com/docs/admin/filesystem-permissions/) for guidance on setting permissions.
- **Revision Access** - Revision access & visibility is now controlled separately to pages. In some cases, after upgrading, users may no longer be able to access revisions by default (for example, where users had access to view page content but had no role-level view permissions).

### Full List of Changes

* Added page contents view to page editor. ([#6131](https://codeberg.org/bookstack/bookstack/pulls/6131), [#4218](https://codeberg.org/bookstack/bookstack/issues/4218))
* Added API endpoints for browsing tags. ([#6095](https://codeberg.org/bookstack/bookstack/pulls/6095), [#5835](https://codeberg.org/bookstack/bookstack/issues/5835))
* Added custom font load handling for default PDF renderer. ([#6109](https://codeberg.org/bookstack/bookstack/pulls/6109), [#148](https://codeberg.org/bookstack/bookstack/issues/148), [#719](https://codeberg.org/bookstack/bookstack/issues/719), [#5770](https://codeberg.org/bookstack/bookstack/issues/5770))
* Added in-UI option to reset user multi-factor authentication methods. Thanks to [@clauvaldez](https://codeberg.org/bookstack/bookstack/pulls/6056). ([#6056](https://codeberg.org/bookstack/bookstack/pulls/6056))
* Added hints to sort rule selection alongside empty lists. ([#5967](https://codeberg.org/bookstack/bookstack/issues/5967))
* Added specific permission for revision viewing. ([#6108](https://codeberg.org/bookstack/bookstack/pulls/6108), [#4526](https://codeberg.org/bookstack/bookstack/issues/4526))
* Added new image and CSS CSP controls. Thanks to [@Zhey-on](https://codeberg.org/bookstack/bookstack/pulls/6071). ([#6071](https://codeberg.org/bookstack/bookstack/pulls/6071), [#6033](https://codeberg.org/bookstack/bookstack/issues/6033))
* Added Thai language support. ([#6105](https://codeberg.org/bookstack/bookstack/issues/6105))
* Updated codebase to meet PHPStan Level 4. ([#6085](https://codeberg.org/bookstack/bookstack/pulls/6085))
* Updated comment/description WYSIWYG editor to support inline code. ([#6100](https://codeberg.org/bookstack/bookstack/pulls/6100), [#6003](https://codeberg.org/bookstack/bookstack/issues/6003))
* Updated HTML to plain text conversion handling. ([#6083](https://codeberg.org/bookstack/bookstack/pulls/6083))
* Updated image upload handling to validate referenced page. ([#6126](https://codeberg.org/bookstack/bookstack/issues/6126))
* Updated JavaScript packages. ([#6090](https://codeberg.org/bookstack/bookstack/pulls/6090))
* Updated module install command with usability improvements. ([#6094](https://codeberg.org/bookstack/bookstack/pulls/6094), [#6066](https://codeberg.org/bookstack/bookstack/issues/6066))
* Updated new WYSIWYG editor with a range of fixes. ([#6119](https://codeberg.org/bookstack/bookstack/pulls/6119), [#5631](https://codeberg.org/bookstack/bookstack/issues/5631))
* Updated translations with latest Crowdin changes. ([#6084](https://codeberg.org/bookstack/bookstack/pulls/6084))
* Fixed misaligned link attachment validation rules. ([#6093](https://codeberg.org/bookstack/bookstack/issues/6093))
* Fixed non-ascii character issues in headers on PDF exports. Thanks to [@alexwoo-awso](https://codeberg.org/bookstack/bookstack/pulls/6069). ([#6069](https://codeberg.org/bookstack/bookstack/pulls/6069), [#6107](https://codeberg.org/bookstack/bookstack/issues/6107))

### v26.03.5 - 2026-05-21
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.03.5

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-03-5/)

This is a security release to address a brute-force based vulnerability related to multi-factor authentication, and to update project libraries to help avoid potential vulnerabilities that have been reported in those.

Upgrade is generally advised, but strongly so where multi-factor authentication is used & considered as a critical layer of defense.

Thanks to Stephen O. / Sakusen ([Codeberg](https://codeberg.org/Sakusen), [Website](https://sakusen.dev/))  for responsibly reporting these issues.

### Full List of Changes

* Updated PHP package versions.
* Updated MFA verification routes with rate limiting.

### v26.03.4 - 2026-04-30
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.03.4

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-03-4/)

This is a security release to improve attachment related permission checks, and URL validation for webhooks.

Upgrade is advised if you allow untrusted users to delete attachments, or if untrusted users have permission to create webhooks on instances which make use of the `ALLOWED_SSR_HOSTS` BookStack env file option.

Thanks to 404_pkj ([GitHub](https://github.com/404-pkj)) and naruhodoowl ([GitHub](https://github.com/kilhsrito-crypto)) for responsibly reporting these issues.

### Full List of Changes

* Updated PHP package versions.
* Updated attachment actions to align page access check.
* Updated URL validation in webhooks to help prevent escaping workarounds.
* Fixed issue where exact search term negation would lead to no results. ([#6121](https://codeberg.org/bookstack/bookstack/issues/6121))

### v26.03.3 - 2026-04-05
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.03.3

### Links

- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)

### Full List of Changes

This release contains the following fixes and changes:

* Updated translations with latest Crowdin changes. ([#6067](https://github.com/BookStackApp/BookStack/pull/6067)) 
* Updated PHP dependency versions.

### v26.03.2 - 2026-03-23
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.03.2

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-03-2/)

This is a security release to address a vulnerability where the registration form could be manipulated to gain access to additional roles.

Upgrade is **very strongly** advised if your instance has user registration enabled.

Thanks to Kwonyong Lee ([LinkedIn](https://www.linkedin.com/in/kwonyong-lee-854bb0372)) for responsibly reporting this issue.
Also thanks to Boustani OSAMA ([LinkedIn](https://www.linkedin.com/in/boustani-osama-cy/)) for also reporting this before public announcement.

### Full List of Changes

* Updated user creation to only use validated input from registration.
* Updated PHP package versions.
* Updated translations with latest Crowdin changes. ([#6064](https://github.com/BookStackApp/BookStack/pull/6064))
* Updated PHP_CodeSniffer repository link. Thanks to [@rodrigoprimo](https://github.com/BookStackApp/BookStack/pull/6060). ([#6060](https://github.com/BookStackApp/BookStack/pull/6060))
* Updated WYSIWYG editors to have consistent collapsible block double click behavior. ([#6059](https://github.com/BookStackApp/BookStack/issues/6059))

### v26.03.1 - 2026-03-17
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.03.1

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-03-1/)

This is a security release to address a vulnerability where page content, which should be hidden by permissions, could be visible during certain markdown exports. 

We strongly advise that you update your instance if you use permissions to control page visibility.

Thanks to Ghufran Raza Khan ([GitHub Profile](https://github.com/Ghufran2), [LinkedIn Profile](https://www.linkedin.com/in/ghufrankhan0000)) for responsibly reporting this issue.
Also thanks to Alex Dan ([GitHub Profile](https://github.com/windbreaker555)) for also reporting this before public announcement. 

### Full List of Changes

* Updated queries used for pages in markdown exports.
* Updated handling of filenames for file serving.
* Updated PHP package versions.

### v26.03 - 2026-03-15
Source: https://github.com/BookStackApp/BookStack/releases/tag/v26.03

### Links

- [Release video overview](https://foss.video/w/pb8WBgLhvoN78jVNrFR7Lk)
- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)
- [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v26-03/)

### Upgrade Notices

- **Email/SMTP** - The way BookStack sends messages has changed slightly (Specifically, the SMTP HELO domain). This isn't expected to be a breaking change but testing of emails (Using the test send action in Settings > Maintenance) is advised after updating to be sure there's no impact.
- **Theme System** - Within a theme directory, the `modules/` folder is now dedicated to theme modules. If you happened to already have a folder of this name in your theme, it's advised to use a different folder name instead.

### Full List of Changes

**Released in v26.03**

* Added new module system to the theme system. ([#5998](https://github.com/BookStackApp/BookStack/pull/5998))
* Added logical theme events for page content render and pre-save. ([#6049](https://github.com/BookStackApp/BookStack/issues/6049))
* Added logical theme event and class to allow inserting custom views before/after others. ([#5998](https://github.com/BookStackApp/BookStack/pull/5998))
* Added logical theme event to allow customising the OIDC authentication URL. ([#6014](https://github.com/BookStackApp/BookStack/issues/6014))
* Updated book delete to return to the parent shelf in a shelf context. ([#6029](https://github.com/BookStackApp/BookStack/issues/6029))
* Updated book read API endpoint to provide parent shelf information. ([#6006](https://github.com/BookStackApp/BookStack/issues/6006))
* Updated cursor to pointer for drawio diagrams. Thanks to [@lublak](https://github.com/BookStackApp/BookStack/pull/5864). ([#5864](https://github.com/BookStackApp/BookStack/pull/5864))
* Updated description for per-page display limits. ([#6005](https://github.com/BookStackApp/BookStack/issues/6005))
* Updated emails to use the domain from the APP_URL in the SMTP HELO. ([#5990](https://github.com/BookStackApp/BookStack/issues/5990))
* Updated translations with latest Crowdin changes. ([#6007](https://github.com/BookStackApp/BookStack/pull/6007))
* Fixed empty extra space showing for descriptions when the input is left empty. ([#5724](https://github.com/BookStackApp/BookStack/issues/5724))

### v25.12.9 - 2026-03-12
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.12.9

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v25-12-9/)

BookStack v25.12.9 has been released.

This is a security release to address a vulnerability where style code in page content could be used to manipulate the page beyond the expected content area in some revision views, opening up risk of potential phishing and/or tracking by bad page editors.

We advise that you update your instance if you allow untrusted users to create or edit pages.

Thanks to Alex Dan ([@windbreaker555](https://github.com/windbreaker555) on GitHub) for their responsible discovery and reporting of this issue. 

### Full List of Changes

* Updated page revision diffs to use content filtering.
* Updated preference change redirect with stronger origin checks.
* Updated application PHP dependencies.

### v25.12.8 - 2026-02-27
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.12.8

### Links

- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)

### Full List of Changes

This release contains the following fixes and changes:

* Fixed content filtering removing link target attribute, which would impact "New Window" links. ([#6034](https://github.com/BookStackApp/BookStack/issues/6034))
* Fixed content filtering to not remove user references in comments.
* Updated PHP package versions.

### v25.12.7 - 2026-02-19
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.12.7

This release specifically addresses a scenario, introduced in v25.12.4, where loading the editor of a page, last updated/created by a different user with blank content, would result in an error.

### Links

- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)

### Full List of Changes

This release contains the following fixes and changes:

* Updated page document handling to handle empty content instead of throwing an error. ([#6026](https://github.com/BookStackApp/BookStack/issues/6026))

### v25.12.6 - 2026-02-18
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.12.6

This release specifically addresses issues introduced in v25.12.4, where drawings could become non-editable in certain scenarios due to content filtering rules.

### Links

- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)

### Full List of Changes

This release contains the following fixes and changes:

* Updated content filter to allow required drawio diagram attributes. ([#6026](https://github.com/BookStackApp/BookStack/issues/6026))

### v25.12.5 - 2026-02-17
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.12.5

This release specifically addresses folder permission issues (often showing as an error when attempting to access content) which could occur from changes introduced in v25.12.4.

### Links

- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)

### Full List of Changes

This release contains the following fixes and changes:

* Updated filter caching folder handling to avoid server filesystem permission issues. ([#6023](https://github.com/BookStackApp/BookStack/issues/6023))

### v25.12.4 - 2026-02-17
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.12.4

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v25-12-4/)

BookStack v25.12.4 has been released.

This is a security release to address a vulnerability where style code in page content could be used to manipulate the page beyond the expected content area, opening up risk of potential phishing and/or tracking by bad page editors.

We advise that you update your instance if you allow untrusted users to create or edit pages.

Thanks to SeongYun Moon ([@Moonster8282 on GitHub](https://github.com/Moonster8282)) for their responsible discovery and reporting of this issue. 

**Additional Update Notices**

- **Page Content** - As of this release, extra layers of filtering have been applied to page content. While we have tried to ensure this has minimal impact on content, it's possible this will lead to extra elements being filtered. 
- **Option Change** - The `ALLOW_CONTENT_SCRIPTS` env option is now considered deprecated. It's advised to use the `APP_CONTENT_FILTERING` option, [as documented here](https://www.bookstackapp.com/docs/admin/security/#page-content-filtering), instead if needed.

If you experience issues with your page content being over-filtered feel free to [raise an issue](https://github.com/BookStackApp/BookStack/issues) on GitHub where we can check if the behaviour is intentional or something which needs to be patched.

You can use the new page [content filtering option](https://www.bookstackapp.com/docs/admin/security/#page-content-filtering), with a value of `jhf` which should match the prior version filtering, but this will remove a layer of content filtering security so is not recommend.

### Full List of Changes

* Added new option for more granular page filter control.
* Updated page content filtering to detect extra cases, and to apply a more aggressive allow-list style filter.
* Updated application PHP dependencies.

### v25.12.3 - 2026-01-29
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.12.3

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v25-12-3/)

BookStack v25.12.3 has been released.

This is a security release to address a vulnerability where form elements in page content could be used to trick more privileged users into making API requests.

We strongly advise that you update your instance if you allow untrusted users to create or edit pages.

Thanks to Joud Zakharia of [zentrust partners GmbH](https://zentrust.partners/) for the discovery of this vulnerability, and thanks to Sven Faßbender of [zentrust partners GmbH](https://zentrust.partners/) for their responsible disclosure and great communication of this issue.

**Additional Update Notices**

- **Page Content** - As of this release, most types of form content are now removed from page content on render. If you applied customizations which made use of in-page form content, you may now need to find alternative methods.

### Full List of Changes

* Updated application PHP dependencies.
* Updated session-based API authentication to only be active for GET requests.
* Updated page content filtering to remove many common form elements & attributes.
* Updated translations with latest Crowdin changes. ([#5997](https://github.com/BookStackApp/BookStack/pull/5997))

### v25.12.2 - 2026-01-24
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.12.2

### Links

- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)

### Full List of Changes

This release contains the following fixes and changes:

* Updated translations with latest Crowdin changes. ([#5970](https://github.com/BookStackApp/BookStack/pull/5970)) 
* Updated PHP dependency versions.

### v25.12.1 - 2025-12-30
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.12.1

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v25-12-1/)

BookStack v25.12.1 has been released.

This is a security release which adds limits to search operations, and adds size checks to ZIP import files before they are extracted.
These changes help prevent potential abuse to host disk space usage and/or service availability.

We recommended to update your instance if untrusted users have ZIP import permissions, or if untrusted users can perform searches.

Thanks to Jeong Woo Lee ([@eclipse07077-ljw](https://github.com/eclipse07077-ljw)) and Gabriel Rodrigues (aka TEXUGO) for reporting these vulnerabilities.


### Full List of Changes

* Updated application PHP dependencies.
* Add some additional resource-based limits. ([#5968](https://github.com/BookStackApp/BookStack/pull/5968))
* Updated translations with latest Crowdin changes. ([#5962](https://github.com/BookStackApp/BookStack/pull/5962))

### v25.12 - 2025-12-24
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.12

### Links

- [Release video overview](https://foss.video/w/oMKaSN5i1niJtH1CdChqyh)
- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)
- [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v25-12/)

### Full List of Changes

* Added user mentions for comments. ([#5944](https://github.com/BookStackApp/BookStack/pull/5944), [#560](https://github.com/BookStackApp/BookStack/issues/560))
* Added slug history tracking system. ([#5913](https://github.com/BookStackApp/BookStack/pull/5913), [#5411](https://github.com/BookStackApp/BookStack/issues/5411))
* Added initial developer API for the new WYSIWYG editor. ([#5928](https://github.com/BookStackApp/BookStack/pull/5928), [#5763](https://github.com/BookStackApp/BookStack/issues/5763))
* Added internal reference handling on content copying. ([#5917](https://github.com/BookStackApp/BookStack/pull/5917), [#3239](https://github.com/BookStackApp/BookStack/issues/3239))
* Added settings to control the number of books/shelves that will be displayed per page. Thanks to [@Xenoamor](https://github.com/BookStackApp/BookStack/pull/5606). ([#5606](https://github.com/BookStackApp/BookStack/pull/5606), [#2343](https://github.com/BookStackApp/BookStack/issues/2343))
* Updated translations with latest Crowdin changes. ([#5933](https://github.com/BookStackApp/BookStack/pull/5933))
* Updated new WYSIWYG editor with a range of fixes. ([#5939](https://github.com/BookStackApp/BookStack/pull/5939))
* Updated BookStack system CLI to v0.4. ([#5956](https://github.com/BookStackApp/BookStack/pull/5956))
* Updated CSS dark/light mode handling so all CSS variables exist by default. ([#5923](https://github.com/BookStackApp/BookStack/pull/5923))
* Updated "Microsoft URL Rewrite Module for IIS" download link. Thanks to [@gerundt](https://github.com/BookStackApp/BookStack/pull/5952). ([#5952](https://github.com/BookStackApp/BookStack/pull/5952))
* Updated image thumbnail generation to more reliably log issues on error. ([#5869](https://github.com/BookStackApp/BookStack/issues/5869))
* Updated database to add index to views table to make view-based queries more efficient. ([#5948](https://github.com/BookStackApp/BookStack/issues/5948))
* Updated application database requirements. ([#5882](https://github.com/BookStackApp/BookStack/issues/5882))
* Fixed search pagination not using APP_URL value, and breaking for sub-path usage. ([#5951](https://github.com/BookStackApp/BookStack/issues/5951))
* Fixed search pagination overflowing view on smaller screen sizes. ([#5920](https://github.com/BookStackApp/BookStack/issues/5920))

### v25.11.6 - 2025-12-09
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.11.6

### Security Release

* [Update Instructions](https://www.bookstackapp.com/docs/admin/updates)
* [Update details on blog](https://www.bookstackapp.com/blog/bookstack-release-v25-11-6/)

BookStack v25.11.6 has been released.

This is a security release to address a vulnerability in our dependencies related to XML
handling, which could allow users to replay SAML authentication requests with specially crafted & manipulated requests.

It's strongly advised to update if you're using SAML authentication for BookStack.

### Full List of Changes

* Updated application PHP dependencies.

### v25.11.5 - 2025-12-03
Source: https://github.com/BookStackApp/BookStack/releases/tag/v25.11.5

### Links

- [Update instructions](https://www.bookstackapp.com/docs/admin/updates)

### Full List of Changes

This release contains the following fixes and changes:

* Updated OIDC state handling to prevent other requests causing the process to fail, which was occurring in Chromium based browsers. ([#5929](https://github.com/BookStackApp/BookStack/issues/5929))
* Updated session history handling to prevent redirects to common asset locations. ([#5925](https://github.com/BookStackApp/BookStack/issues/5925))
* Updated PHP dependency versions.

## https://www.bookstackapp.com/docs/admin/updates/

Source: https://www.bookstackapp.com/docs/admin/updates/

Updating BookStack &middot; BookStack

    -
    -
    -

    -
    -
    -
    -

    -

          -

    -

      Admin Documentation

          - All Documentation

##### Setup

    - Installation

    - Security

    - Subdirectory Setup

    - Multiple Instances

    - Content Storage Format

##### Maintenance

    - Updates

    - Commands

    - Backup & Restore

    - Debugging

    - System CLI

    - Filesystem Permissions

##### Authentication

    - OpenID Connect

    - SAML 2.0

    - LDAP

    - Third Party & Social

##### Configuration

    - Email & Webhooks

    - Visual Customisation

    - Language & Locale

    - File Uploads

    - Caching & Sessions

    - PDF Rendering

    - UTF8mb4/Emoji Support

    - Hacking BookStack

    - Other Configuration

          - &laquo; All Documentation

## Updating BookStack

      BookStack is updated regularly. We try our best to keep the platform and upgrade path as stable as possible. The latest release can be found on Codeberg here and detailed information on releases is posted on the BookStack blog here.

Before updating you should back up the database and any file uploads to prevent potential data loss.

Backup and restore documentation can be found here.

Updating is currently done via Git version control. To update BookStack you can run the three following commands in the root directory of the application:

1
2
3

git pull origin release
composer install --no-dev
php artisan migrate

This first command will update the repository that was created in the installation. The second will install the PHP dependencies using composer. The third will then update the database with any required changes.

Optional more efficient upgrade commands (In Beta)
Instead of using Composer during the upgrade, which relies on downloading many different files from various sources including GitHub, we now provide a more efficient alternative which downloads all files in one go from a BookStack-based domain. More details of this can be found in our blogpost here.

This is in Beta testing, and you must already be using BookStack v25.02.1 or greater.

1
2
3

git pull origin release
./bookstack-system-cli download-vendor
php artisan migrate

If you use this option, any feedback (whether positive or negative) is much appreciated via this Codeberg thread as this will help assess changes to make this the default install/upgrade method.

In addition, Clearing the system caches is also recommended:

1
2
3

php artisan cache:clear
php artisan config:clear
php artisan view:clear

Check the below Version Specific Instructions list for the version you are updating to for any additional instructions.

When running update commands, your command line user will need permission to handle the required files and folders in the BookStack installation folder. You can find more details about required filesystem permissions here.

### Version Specific Instructions

The below lists things you may need to be aware of when upgrading to a newer version of BookStack.
This is primarily a list of breaking changes & security notices.
Details of updates can be found on our blog or via
the Codeberg releases page.

##### Updating to v26.12.1 or higher

Security - v26.12.1 addresses a range of vulnerabilities:

- SAML2 autoload requests were found to not be verifying peers in HTTPS/TLS certificates.

- When using SAML2/LDAP/OIDC, with a custom ID attribute, an empty ID from the identity provider could mismatch users on login.

- Captured session-specific SAML2 authentication requests could be reused against different sessions, due to weak session-based id validation.

- Drawing uploads could be manipulated to upload non-drawing content.

- On public instances, where given API access permission, guest accounts could manage API tokens. These would remain active even if app public access was disabled.

- Where a user had permission to manage content permissions, copying shelf permissions to books could be used to expose books previously hidden to them.

SAML2 Auth - Metadata fetching (autoloading) and authentication response verification have become stricter in this release. These should hopefully not break existing well configured environments, but test SAML2 authentication after updating to be sure.

Shelf Permissions Copying - The action to copy shelf permissions, to child books, within the UI is now scoped to just the books the user has visibility of. This does not impact the equivalent command-line action at all.

##### Updating to v26.12 or higher

Requirements - PHP - The minimum supported version of PHP has changed from 8.2 to 8.3. If your system is using a version of PHP <= 8.2, you can find guidance to update your PHP version here.

Webhooks - Any summary fields in webhook data will now instead be named changelog.

Revisions - URLs - Default URLs for revision preview/changes have changed to use /revision/<page_local_number> in the URL path instead of /revisions/<revision_database_id>. Old paths are still supported to prevent breaking existing links.

Revisions - Restore - On restore, revisions will now have a changelog message which uses their page-local number, instead of their database ID. Existing revision changelog messages will not be altered, and can therefore show their database ID.

Revisions - Numbers - The page-local number/counter for revisions has now been made unique. In the rare case old duplicate numbers existed for the same page, those duplicates may now use a higher revision number than later revisions.

Page Editor - New BookStack instances will now use the new WYSIWYG editor by default (can be changed in app settings after install if desired).

##### Updating to v26.09.3 or higher

Security - v26.09.3 addresses a range of vulnerabilities:

- Images & drawings could be unexpectedly accessed and modified when attached to inaccessible draft/trashed pages.

- Page editor personal draft content could be made visible to other users in certain scenarios.

- On book/chapter conversion, content could be wrongly permanently deleted when in the recycle bin.

- Attachment endpoints could indicate existence of non-accessible pages.

##### Updating to v26.09.2 or higher

Security - v26.09.2 addresses a couple of vulnerabilities:

- Comments of deleted pages could remain visible to API users while the page remained in the recycle bin.

- Attachments of pages could be modified by others (that have attachment update/delete permissions), while that page remained in draft status.

##### Updating to v26.09 or higher

Config - An APP_KEY value now must be set. It should be already set in the vast majority of cases, we just no longer fall back to a default value where unset, and instead error. If you get an error upon access after upgrading, ensure a key is set. You can find guidance here.

##### Updating to v26.05.5 or higher

Security - v26.05.5 addresses a vulnerability related to social login accounts, to prevent accounts from different services being potentially mis-matched.

##### Updating to v26.05.4 or higher

Security - v26.05.4 addresses a range of vulnerabilities:

- Users could update attachments on pages they did not have permission to update.

- Request endpoints for drawings could be misused to create cross-site-scripting scenarios.

- Draft page endpoints could be misused to alter non-draft pages without needing edit permission for those pages.

- Draft pages created by other users could appear in certain search result lists.

- ZIP imports with certain content could lead to a remote-code-execution scenario.

- Page visibility rules may not be updated in certain recycle-bin-related scenarios.

If untrusted users do have access, especially edit level access, it&rsquo;s advised to double check image upload folders to ensure there&rsquo;s no unexpected non-image content.
On a typical Linux-based system installation, this could be done using the find command from the BookStack installation folder like so:

1
2
3
4
5

# Check the general &#34;public&#34; server space
find ./public/uploads -type f ! \( -iname &#34;*.jpg&#34; -o -iname &#34;*.jpeg&#34; -o -iname &#34;*.png&#34; -o -iname &#34;*.gif&#34; -o -iname &#34;*.webp&#34; -o -iname &#34;*.avif&#34; -o -iname &#34;.gitignore&#34; -o -iname &#34;.htaccess&#34; \)

# Check the internal image storage space
find ./storage/uploads/images -type f ! \( -iname &#34;*.jpg&#34; -o -iname &#34;*.jpeg&#34; -o -iname &#34;*.png&#34; -o -iname &#34;*.gif&#34; -o -iname &#34;*.webp&#34; -o -iname &#34;*.avif&#34; -o -iname &#34;.gitignore&#34; -o -iname &#34;.htaccess&#34; \)

##### Updating to v26.05.3 or higher

SAML2/OIDC/LDAP Authentication - Due to stricter use of IDs in this release, to match users across BookStack and authentication platforms, it&rsquo;s possible that users with mis-matching values are no longer able to login. In these cases, ensure that the &ldquo;External Authentication ID&rdquo; for the user exactly matches the ID which would be coming from the authentication system.

Security - v26.05.3 addresses a range of vulnerabilities:

- External Authentication Use (OIDC/SAML2/LDAP) could potentially mismatch external authentication system users to BookStack users upon login, where unique IDs are very similar (same ID text but different casing, or accented characters).

- The login form could be abused to use timing to gain information about if a user exists in the system. This was already limited by request rate-limits, but could still have assisted targeted scenarios.

- Certain editor content could be used to load interactive content over file links when exported, which could then pose a risk after being exported in Windows environments which use NTLM.

- API errors could include debug details by default, and therefore potentially expose some system details like file paths.

- With our default PDF rendering option, certain content could be used to access/check for files on the BookStack host beyond the scope of what we&rsquo;d expect.

##### Updating to v26.05.2 or higher

Security - v26.05.2 addresses some edge case vulnerabilities related to URL filtering, redirect handling, and permission checking, while also updating dependencies to help prevent known potential vulnerabilities in those being exploited.

##### Updating to v26.05.1 or higher

Security - v26.05.1 addresses a number of vulnerabilities:

- Attachment requests could be manipulated to leak details/links/metadata (not content) of attachments which the user did not have permission to view.

- The file:// protocol could be abused in some Windows-specific scenarios to auto-run requests with credential information when viewing exports.

- This protocol is now filtered from interactive content.

- The search system could be abused to cause errors and fill logs.

##### Updating to v26.05 or higher

Folder Permissions - Due to some changes in how fonts are used for exports, after updating you may need to ensure that the storage/fonts folder (and all folders within that) are accessible & writable by the web-server. If you start seeing errors on PDF export after updating, it&rsquo;s likely this issue. See this page for guidance on setting permissions.

Revision Access - Revision access & visibility is now controlled separately to pages. In some cases, after upgrading, users may no longer be able to access revisions by default (for example, where users had access to view page content but had no role-level view permissions).

##### Updating to v26.03.5 or higher

Security - v26.03.5 addresses a brute-force based vulnerability related to multi-factor authentication, and updates project libraries to help avoid potential vulnerabilities that have been reported in those.

##### Updating to v26.03.4 or higher

Security - v26.03.4 addresses a vulnerability where users with attachment delete permission could delete attachments for pages they didn&rsquo;t have view access to, and a vulnerability in how URLs are filtered using the ALLOWED_SSR_HOSTS option when sending webhooks.

##### Updating to v26.03.2 or higher

Security - v26.03.2 addresses a vulnerability where the registration form could be manipulated to gain access to additional roles.

##### Updating to v26.03.1 or higher

Security - v26.03.1 addresses a vulnerability where page content, which should be hidden by permissions, could be visible during certain markdown exports.

##### Updating to v26.03 or higher

Email/SMTP - The way BookStack sends messages has changed slightly (Specifically, the SMTP HELO domain). This isn&rsquo;t expected to be a breaking change but testing of emails (Using the test send
action in Settings > Maintenance) is advised after updating to be sure there&rsquo;s no impact.

Theme System - Within a theme directory, the modules/ folder is now dedicated to theme modules. If you happened to already have a folder of this name in your theme, it&rsquo;s advised to use a different folder name instead.

##### Updating to v25.12.9 or higher

Security - v25.12.9  addresses a vulnerability where style code in page content could be used to manipulate the page beyond the expected content area in some revision views, opening up risk of potential phishing and/or tracking by bad page editors.

##### Updating to v25.12.4 or higher

Security - v25.12.4  addresses a vulnerability where style code in page content could be used to manipulate the page beyond the expected content area, opening up risk of potential phishing and/or tracking by bad page editors.

Page Content - As of this release, extra layers of filtering have been applied to page content. While we have tried to ensure this has minimal impact on content, it&rsquo;s possible this will lead to extra elements being filtered.

Env Option Change - The ALLOW_CONTENT_SCRIPTS env option is now considered deprecated. It&rsquo;s advised to use the APP_CONTENT_FILTERING option, as documented here, instead if needed.

Please refer to the v25.12.4 blog post for further guidance.

##### Updating to v25.12.3 or higher

Security - v25.12.3 addresses a vulnerability where form elements in page content could be used to trick more privileged users into making API requests.

Page Content - Most types of form content are now removed from page content on render. If you applied customizations which made use of in-page form content, you may now need to find alternative methods.

##### Updating to v25.12.1 or higher

Security - Imports & Search - v25.12.1 adds limits to search operations, and adds size checks to ZIP import files before they are extracted. These changes help prevent potential abuse against host disk space usage and/or service availability.

##### Updating to v25.12 or higher

Database Requirements - The minimum database version has changed from MySQL 5.7 to 8.0, and MariaDB 10.2 to 10.6. BookStack may still work on older versions, but we won&rsquo;t specifically test nor provide support for them. Those older versions are out-of-support themselves so it&rsquo;s best to update where possible.

Permissions/Access - Anyone with comment-create or comment-update permissions will be technically able to search/list users in the system. The role edit view has been updated to note this. This is to support mention functionality.

Default User Preferences - Comment mention notification preferences have been added and are enabled by default, so any users with the &ldquo;Receive & manage notifications&rdquo; role permission will be opted-in to comment mention notifications by default. This can be disabled by users in their user preferences.

##### Updating to v25.11.6 or higher

Security - SAML - v25.11.6 addresses a vulnerability in our dependencies related to XML
handling, which could allow users to replay SAML authentication requests with specially crafted & manipulated requests.

##### Updating to v25.11 or higher

Large Database Changes - Significant changes have been made to the database structure. It&rsquo;s essential you have good backups for your instance before updating, and that you allow extra time for the database to migrate during the update process. On large instances this could be in the range of minutes rather than seconds.

Caching - The APP_NAME env option is now not used for the cache key. This option was never documented at all, but if you used this to prevent cache collisions please instead use the CACHE_PREFIX option.

##### Updating to v25.02 or higher

PHP Version Requirement Change - The minimum supported PHP version has changed from PHP 8.1 to PHP 8.2 in this release. Please see our &ldquo;Updating PHP & Composer&rdquo; documentation page for guidance on updating PHP where needed.

Sorting - Basic sort order changes for chapters and pages will no longer affect the &ldquo;updated&rdquo; time for these items. Wider changes during sorting (moving to a new parent) will still increment the &ldquo;updated&rdquo; time.

Theme System - A public/ folder within an active theme folder will now be exposed for public access. If for some reason you already have such a folder that you don&rsquo;t want exposed, rename it before upgrading.

##### Updating to v24.12 or higher

Requirements Change - The PHP &ldquo;zip&rdquo; extension is now a requirement for BookStack. If you installed via our Ubuntu scripts, this should already be installed.

##### Updating to v24.10.2 or higher

Security - Environment - v24.10.2 addresses a vulnerability in our dependencies where specifically formatted requests could be used to manipulate application configuration in environments where a certain PHP option (register_argc_argv) is enabled.

##### Updating to v24.05.4 or higher

Security - LDAP - v24.05.4 address an issue found in LDAP group syncing which could mean in certain scenarios a user could be matched to extra roles incorrectly.

Security - API - v24.05.4 address an issue where pages in &ldquo;book-show&rdquo; API responses would not have permissions applied properly.

##### Updating to v24.05.1 or higher

Security - v24.05.1 adds extra rate-limiting to some forms that are accessible without authentication, while also implementing changes to prevent methods that could be used to indicate if specific user emails exist in the system.

##### Updating to v24.05 or higher

PHP Version Requirement Change - The minimum supported PHP version has changed from PHP 8.0.2 to PHP 8.1 in this release. Please see our &ldquo;Updating PHP & Composer&rdquo; documentation page for guidance on updating PHP.

Composer Version Requirement Change - The minimum supported composer version has changed from v2.0 to v2.2 in this release. Please see our &ldquo;Updating PHP & Composer&rdquo; documentation page for guidance on updating Composer.

Page Content - Text links in page content will now be underlined by default for accessibility. Refer to the release blogpost for an simple customization to override & revert this if desired.

PDF Exports - The WKHTMLTOPDF option is now considered deprecated, with the alternative being the newly added EXPORT_PDF_COMMAND which is detailed in our documentation here. The WKHTMLTOPDF option will though remain supported for a number of feature releases though to avoid unexpected breaking changes.

OIDC Authentication - The OIDC &ldquo;userinfo&rdquo; endpoint may now be called in very rare scenarios where not all expected claims were being properly provided in the user ID Token, which could alter the details used for new users on access, and the groups obtained for user group/role sync, but only in edge case scenarios where functionality was not matching configuration before the update.

LDAP Authentication - The LDAP_USER_FILTER BookStack option now uses {user} as a placeholder instead of ${user} by default. The older ${user} placeholder format is still supported but you may want to use the new format instead. This should not cause any issues on existing instances, unless {user} was used as a literal part of your user filter which would be very unlikely.

##### Updating to v24.02 or higher

Comments - The ability to use markdown content in comments has been removed in this release, replaced by a WYSIWYG editor. Markdown in comments was a fairly hidden feature though so was not commonly utilised. Existing markdown comments will remain although formatting may be lost if old markdown comments are edited.

Commands - The &ldquo;Regenerate Comment Content&rdquo; command has been removed in this release since this action is now redundant.

OIDC Authentication - Proof Key for Code Exchange (PKCE) support has been added to BookStack OIDC authentication. This should not affect existing OIDC use but you may want to enforce PKCE to be required for BookStack on your authentication system, if supported, for extra security.

##### Updating to v23.12.3 or higher

Security - v23.12.3 addresses a vulnerability in PDF generation that could be exploited, by users with the ability to create/edit/update page content, to perform blind server-side-request forgery.

##### Updating to v23.12 or higher

Page Includes - The way page include content is fetched & merged has changed significantly in this release, which in some cases may alter how included content appears on the page.

##### Updating to v23.10.3 or higher

Security - v23.10.3 addresses a vulnerability relating to image handling which could be exploited, by users with the ability to create/edit/update page content, to perform server-side requests or read the contents of files on the server system. Additionally, this update addresses a lack of permission check in some image creation actions.

##### Updating to v23.10 or higher

User Detail/Preference Changes - Many of the URLs, paths and interfaces for user-self management have changed in this release. You may need to update any documentation or user guidance you may have surrounding users updating their own details or preferences.

##### Updating to v23.08 or higher

Security - Webhooks - In scenarios where admin users are not trusted, webhooks could potentially be used maliciously. This update adds a control for such functionality. Please read our documentation for the new ALLOWED_SSR_HOSTS option if this may be a concern for your instance.

##### Updating to v23.06.2 or higher

Shelf Create Permissions - If you upgraded specifically to v23.06 or v23.06.1, then create permissions for bookshelves would have been removed upon upgrade. If you made use of these via the &ldquo;Copy Permissions to Books&rdquo; action, or CLI command, then you will need to re-apply these permissions where required. If you jumped right over v23.06 and v23.06.1, then no permissions were removed.

##### Updating to v23.06.1 or higher

Email Configuration (TLS) - Due to issues experienced in v23.06, MAIL_ENCRYPTION=ssl or MAIL_ENCRYPTION=tls will now simply ensure that TLS or STARTTLS are used, rather than forcing full TLS to be used. Our email documentation has been updated to reflect this.

##### Updating to v23.06 or higher

Email Configuration - If you&rsquo;ve configured mail with MAIL_ENCRYPTION=ssl it&rsquo;s advised to test sending (via the button in &ldquo;Settings > Maintenance&rdquo;) after updating to v23.06 since support for SSL has been dropped for email sending, but we instead now force TLS to be required when this option is set.  - Note - this was amended further in v23.06.1 (see above)

Font Customization - The technique for customizing fonts has changed to be simpler, less fragile and more flexible. If customizing fonts it&rsquo;s advised to update to the new method as shown in our updated documentation on changing fonts.

Guest User Account - Previously custom roles could be given to the &ldquo;Guest&rdquo; user account but permissions for those roles would not fully apply. That&rsquo;s been changed in v23.06 so additional role permissions fully apply but, as a precaution to prevent unexpected additional grant of permissions upon upgrade, any additional roles assigned to the &ldquo;Guest&rdquo; user will be removed upon update migration. If needed, simply re-assign any desired custom guest user roles after updating.

##### Updating to v23.05 or higher

Page Include Tags - Nesting is now allowed for include tags, up to 3 levels of depth. You may now see more content loaded for pages which previously had unparsed nested include tags.

SAML2 - Single LogOut (SLO) requests will now include a &ldquo;session_index&rdquo; for the current user. This technically brings BookStack&rsquo;s implementation closer to the spec, and is not expected to cause issues, but if using SLO it may be wise to check your identity provider behavior remains the same as before during logout.

Custom Code Block Themes - Due to a change of library, the method of defining custom codeblock themes has significantly changed, and &ldquo;window.CodeTheme&rdquo; code is no longer used. Refer to our &ldquo;Changing Code Block Themes&rdquo; documentation for further information.

Editor Event - editor-markdown::setup - This event no longer contains &ldquo;codeMirrorInstance&rdquo; in the event data. It instead has a &ldquo;cmEditorView&rdquo; property. See the event docs for more details.

Editor Event - editor-markdown-cm::pre-init - This event has been renamed to &ldquo;editor-markdown-cm6::pre-init&rdquo; and no longer contains &ldquo;config&rdquo; in the event data. It instead has a &ldquo;editorViewConfig&rdquo; property. See the event docs for more details.

Upload Timeouts - The use of &ldquo;window.uploadTimeout&rdquo; has been removed as a way to control upload timeouts. This would previously only be used in certain cases. Instead, if required, timeouts can usually be enforced at the web-server level.

##### Updating to v23.02 or higher

PHP Version Requirement Change - The minimum required version of PHP has changed from 7.4 to 8.0.2. This should not be a concern for those that are using common containers. Installations via our Ubuntu 22.04 install script are already using PHP 8.1 and therefore they don&rsquo;t need to be upgraded at this time.

For installs that have used our Ubuntu 18.04 and Ubuntu 20.04 install scripts, PHP can generally be upgraded to 8.2 using the below commands:

Warning: If you run other applications on this machine, PHP applications in particular, then those may also be affected by these changes.

1
2
3
4
5
6
7
8

sudo apt update
sudo apt install software-properties-common
sudo add-apt-repository ppa:ondrej/php
sudo apt update
sudo apt install -y php8.2 php8.2-curl php8.2-mbstring php8.2-ldap php8.2-xml php8.2-zip php8.2-gd php8.2-mysql libapache2-mod-php8.2
sudo a2dismod php7.2 php7.4 php7.3 php8.0 php8.1
sudo a2enmod php8.2
sudo systemctl restart apache2

You may also need to update composer to be compatible with PHP 8.2.

Logical Theme System Event Change - The commonmark_environment_configure event argument and return type has changed. Please see the event definition to understand the new types.

##### Updating to v23.01.1 or higher

Security - v23.01.1 patches a vulnerability in PDF generation that could be used to make server-side requests or run potential other PHP code.

##### Updating to v23.01 or higher

Permission Changes - There have been changes to the permission system which can affect how permissions apply and therefore could lead to changes in provided abilities upon update. This is only really relevant to complex permission scenarios that have only been possible since BookStack v22.10. Please see the Permission System Changes section of the v23.01 blogpost for more details on this.

Database Upgrade Time - Changes to the permission system have required permissions to be regenerated upon update. Due to this, the php artisan migrate upgrade step may take extra time to run, especially where there&rsquo;s a lot of content and/or roles in the system.

##### Updating to v22.10 or higher

Permission Management Changes - The interface and logic for managing shelf, book, chapter & page permissions has changed significantly in this release. The following should be noted:

- Content permissions that were not active (where the &ldquo;Enable Custom Permissions&rdquo; checkbox was unchecked) will be removed upon upgrade to v22.10.

- Content permission role entries, that had no permissions provided, will not be reflected/shown as a row in the permissions interface immediately upon upgrade. Instead such cases will be reflected via the &ldquo;Everyone Else&rdquo; permission entry being active, in a non-inheriting state, with no permissions set.

- There should be no functional change to active permissions upon upgrade. Care has been taken to ensure existing permissions are migrated so that access control remains the same as pre-upgrade.

##### Updating to v22.09 or higher

Revision Visibility - This update fixes a permission disparity with revisions. Revision content has always been accessible to those with page-view permissions, but the links to the revisions list previously required page-edit permission to show. This has been aligned, which may mean page revision links may now show to those that did not previously see them.

Revision Limit Change - The default, per-page, revision limit has been doubled from 50 to 100, to account for new system-content updates that may occur. If desired, you can configure this to a custom value.

Reference Index - New features have been added to track links between content in BookStack, which uses an internal reference index. Upon upgrade from an older BookStack version, this index will need to be rebuilt. This can be done with the &ldquo;Regenerate References&rdquo; command or via the &ldquo;Regenerate References&rdquo; maintenance action within BookStack.

##### Updating to v22.07.3 or higher

Security - v22.07.3 added a &ldquo;Content Security&rdquo; section to the API docs and BookStack documentation with security considerations for using BookStack content externally. Read this new section if you are using BookStack user content externally.

##### Updating to v22.06 or higher

SAML/LDAP Group Mapping - Within the &ldquo;External Authentication Ids&rdquo; field for a BookStack role, a backslash followed by a comma (\,) will now cause the comma to be treated as a literal comma within the mapping name, instead of acting as a value separator to define multiple mappings.

##### Updating to v22.04 or higher

Database Changes - This release makes some significant changes to data within the database which may cause the update to take a little longer than usual to run. Please give the update extra time to complete.

REST API Page Create/Update Changes - Create & update page requests now have the potential to change the current editor type for that page, depending on the content type sent in the request, if the API user has permission to change the page editor.

URL Handling - The way we handle URLs has changed this release to hopefully address some issues in specific scenarios. These changes have been tested and should not affect existing working environments but there&rsquo;s an increased risk this release for setups with more complex URL handling.

##### Updating to v22.03 or higher

Webhook Data Changes - Properties found at the related_item -> created_by/updated_by/owned_by path of the webhook data will now be an object instead of an ID integer. If you were using these ids you&rsquo;d now need to access them within the relevant objects. (For example related_item.created_by.id).

##### Updating to v22.02.3 or higher

Security - v22.02.3 adds controls to limit external/iframe content on BookStack pages to prevent potential malicious sources being used. See the added &ldquo;Iframe Source Control&rdquo; section on our security page for more detail regarding the added controls.

##### Updating to v22.02 or higher

PHP Version Requirement Change - The minimum required version of PHP has changed from 7.3 to 7.4. This should not be a concern for those that are using common containers or for those that have installed using our install scripts.

##### Updating to v21.12.3 or higher

Composer Version Requirement Change - Composer v2.0 or greater is now required to install or update BookStack. See the &ldquo;Updating Composer&rdquo; section of this page below.

##### Updating to v21.12.1 or higher

Security - v21.12.1 better enforces permissions on book-sort & chapter-move operations to address scenarios where content could be moved to non-permissible locations.

##### Updating to v21.11.3 or higher

Security - v21.11.3 helps prevent potential discovery and harvesting of user details including name and email address.

##### Updating to v21.11.2 or higher

Security - v21.11.2 addresses a couple of vulnerabilities relating to API access
and page draft related content visibility. If the &ldquo;Public&rdquo; role was provided API access then the API could
be accessed, in certain scenarios, by non-authenticated users even if the &ldquo;Allow public access&rdquo; setting was disabled.
In some specific scenarios, content related to page drafts (Such as attachments) could be visible to non-owners
(Whom would have permission to view the page if saved  as a non-draft at that point).

##### Updating to v21.11 or higher

API Changes - As of v21.11 any dates in API responses will be formatted as per ISO-8601, with 2019-12-02T20:01:00.283041Z reflecting an example of this format. You may need to review any of your scripts that utilise dates from API responses.

Upload Limit - System file upload limits are now configured using a FILE_UPLOAD_SIZE_LIMIT option in your
.env file. This value is specified as an integer and represents the max upload size in MegaBytes. This defaults to 50. This replaces the old window.uploadLimit HTML head option that could be set.

Search Index Changes - Changes to search indexing and scoring were made in this release.
It&rsquo;s recommended to run php artisan bookstack:regenerate-search to ensure a consistent search experience and take
advantage of these changes.

Logout Endpoints - Logout endpoints have now changed to be CSRF protected POST endpoints instead of GET endpoints. If you were using these for any external purposes you may now need to implement an alternative workflow.

##### Updating to v21.10.3 or higher

Security - v21.10.3 looks to address a couple of vulnerabilities within the attachment and image
serving mechanisms. The attachment vulnerability could result in users uploading content to be served
in a way that can be utilized for phishing. The image serving vulnerability could result in unintended
file access within your BookStack storage folder.

##### Updating to v21.10.1/v21.10.2 or higher

Security - Both v21.10.1 and v21.10.2 were released to address a vulnerability
which would allow malicious users, who have permission to update or create pages, to upload
content that could then be utilized for phishing or other general malicious intent.

##### Updating to v21.08.5 or higher

Security - v21.08.5 fixes a vulnerability which would allow malicious users, who have
permission to update or create pages, to load content from files stored within
the storage/ or public/ directories (Such as application logs) via the
page HTML export system. In addition, this release adds stricter cache-control headers to http
responses while logged in to prevent back navigation to authorized resources after logout.

##### Updating to v21.08.2 or higher

Security - v21.08.2 fixes a couple of XSS security vulnerability scenarios that could be achieved by malicious users that had permission to edit pages.
In addition, v21.08.2 introduces more CSP rules to help prevent any future XSS vulnerabilities from taking affect.
If you&rsquo;ve performed some more advanced customizations on your instance, they may need to be altered to work with the built-in CSP system.

##### Updating to v21.08 or higher

Config & Administration - The introduction of multi-factor authentication brings the first use of encryption in the platform.
This uses the APP_KEY value in your .env file. Ensure you have this stored safely since it would be required if you ever
restore/migrate your instance to another system.

Security/Exports - During this release cycle it was highlighted that server-side request forgery could be achieved via the
PDF export system. External fetching in the default PDF renderer has been disabled by default. The WKHTMLtoPDF renderer will now
not be used if active. Either of these changes can be overridden by setting ALLOW_UNTRUSTED_SERVER_FETCHING=true in your .env file.
This should only be used were only trusted users can create and export content. To support this we&rsquo;ve added permissions that allow disabling of exports per role.

Security/Authentication - A slight change was made in relation to how email addresses are confirmed. Email confirmations are now primarily checked at point-of-login rather
than being checked on every request. Enabling email confirmation, or email domain restrictions, may no longer take action on unconfirmed users right away in the future.

##### Updating to v21.04 or higher

Requirements Change - The minimum required PHP version has changed from 7.2 to 7.3. If you originally updated using the Ubuntu 18.04 installation script, the below commands should help you to upgrade to PHP8:

1
2
3
4
5
6

sudo add-apt-repository ppa:ondrej/php
sudo apt update
sudo apt install -y php8.0 php8.0-fpm php8.0-curl php8.0-mbstring php8.0-ldap php8.0-xml php8.0-zip php8.0-gd php8.0-mysql libapache2-mod-php8.0
sudo a2dismod php7.2
sudo a2enmod php8.0
systemctl restart apache2

User Reference Changes - References to users in URLs of profile pages, and within search filters, has been changed to be name (Slugified) based instead of ID based. Old links or saved search filters may no longer work as expected.

##### Updating to v0.31.0 or higher

Requirements Change - The minimum required PHP version has changed from 7.2 to 7.2.5. Additionally, the Tidy PHP extension is no longer required.

GitLab Authentication - The read_user scope will now be passed and is required on the &ldquo;Application&rdquo; setup within GitLab. Not having this scope may lead to errors when users attempt to authenticate via GitLab.

Security & IFrame Usage - By default BookStack will set headers to prevent usage within an iframe. You can set trusted iframe hosts through the ALLOWED_IFRAME_HOSTS option in your .env file. See the security page for more information on this option.

##### Updating to v0.30.6, v0.30.7 or higher

Security - v0.30.6 and v0.30.7 both address issues where page content could be visible to those without permission. If a chapter was visible to a user, but all of its pages were made not visible, then the details of these pages could be visible. Within the BookStack interface, the names of the pages and preview content could be seen. If the parent book was exported then this would include the content of the pages that had been restricted. If using BookStack v0.30.6, then all non-visible page content could be visible in plaintext exports. Please see the blog release pages for more details: v0.30.6, v0.30.7.

##### Updating to v0.30.5 or higher

Security - v0.30.5 fixes an potential vulnerability where a user with edit permissions could perform server-side requests using the export system. Additionally it was found that, if using standard email/password authentication, the system host URL could be manipulated on the forgot password form which could allow for email phishing attempts. Ensure you have set the APP_URL option in your .env file to help prevent this. Please see the blog release page for more details.

##### Updating to v0.30.4 or higher

Security - v0.30.4 fixes a couple of XSS vulnerabilities that could be exploited by untrusted users via page content and page link attachments. Please see the blog release page for more details.

##### Updating to v0.30 or higher

Security - Possible Privilege Escalation. During the v0.30 release cycle
it was advised that current privilege escalation situations are not made clear when applying role permissions.
Any user with a &ldquo;Manage app settings&rdquo;, &ldquo;Manage users&rdquo; or &ldquo;Manage roles & role permissions&rdquo; system permission
assigned to one of their roles could technically alter their own permissions to gain wider access.
A clear advisory of these cases has been added in the UI in v0.30
but admins are advised to review which users have these permissions with the above in mind.

LDAP & SAML Group Matching - During the v0.30 release cycle it was found that
BookStack roles would be matched to LDAP/SAML groups based upon the role display name, which is expected,
but only those roles with a matching &ldquo;name&rdquo; value would be considered. This &ldquo;name&rdquo; field was redundant,
and has now been removed, but it would store a cleaned version the first-set name of the role.
All roles will now be considered before being matched on name which may mean that roles which did not sync before,
that would have been expected to based on their name, may now start to sync.

##### Updating to v0.29.3 or higher

Security - v0.29.3 fixes an issue where the names of restricted/private books could seen by those without permission, if added to a shelf. This issue was introduced in BookStack v0.28.0.

##### Updating to v0.29.2 or higher

Security - v0.29.2 fixes a XSS security vulnerability in the comment system, that was introduced in BookStack v0.18. Upon updating the command php artisan bookstack:regenerate-comment-content should be ran to regenerate comment content to ensure that it is safe.

##### Updating to v0.28 or higher

Requirements Change - Minimum PHP version has increased from 7.0.5 to 7.2.

If you installed BookStack on Ubuntu 16.04 using the install script, You should be able to upgrade your PHP version to 7.4 by running the following commands:

1
2
3
4
5

sudo add-apt-repository -y ppa:ondrej/php
sudo apt update
sudo apt install -y php7.4 php7.4-fpm php7.4-curl php7.4-mbstring php7.4-ldap php7.4-tidy php7.4-xml php7.4-zip php7.4-gd php7.4-mysql
sudo sed -i.bak 's/php7\.0-fpm/php7.4-fpm/' /etc/nginx/sites-available/bookstack
sudo systemctl restart nginx.service

##### Updating to v0.26 or higher

Internet Explorer Support - IE11 Support has now been dropped. Please use a modern browser.

Translations - Since many interfaces and lines of text have been updated, It may take a little while for some translations to catch-up. Expect to see more English text than usual if you&rsquo;re using a non-English language option.

Images - Due to changes how images are handled, as detailed below, some types of images may become inaccessible. Old logo images will be deleted when changed. Unused Book/Shelf cover images & User profile images will be become inaccessible after the update so you may want to delete them before upgrade.

Security - On previous versions of BookStack it was possible for users to insert JavaScript via the Markdown editor using on* html attributes. These will now be removed on page render unless you have set ALLOW_CONTENT_SCRIPTS=true. If untrusted users has access to your BookStack you may want to scan for <<space_char>>on in the HTML column of the pages table to identify any malicious intent.

##### Updating to v0.25.3 or higher

Security - On previous versions of BookStack it was possible to upload PHP files via the image upload endpoints. If you have a BookStack instance where untrusted users could upload image files, and you were using the default file storage option, It would have been possible for the user to access anything that the PHP process could. This would likely include, at minimum, any credentials stored in the .env file.

##### Updating to v0.25.2 or higher

Configuration Change - The .env option REDIS_CLUSTER has now been removed. If more than one redis server is provided they will automatically be clustered by BookStack.

##### Updating to v0.25 or higher

Security - During the release cycle for Version v0.25 it was found that page content includes could leak their content as preview text to users that don’t have permission to view the included content. It’s recommended to re-save any pages that included other page content that’s restricted to ensure included text is not shown in page preview text.

Requirements Change - Minimum required version of PHP has changed from 7.0.0 to 7.0.5.

Configuration Change - The .env option GRAVATAR_URL=false has been replaced by AVATAR_URL=false.

##### Updating to v0.24 or higher

Version v0.24 changes the way the homepage option is stored. After updating, You may need to re-configure this setting.

If updating from a much older BookStack version (Pre v0.20) you may need to update the permission and search indexes. You can do this by running the following commands from your BookStack install folder:

1
2

php artisan bookstack:regenerate-search
php artisan bookstack:regenerate-permissions

##### Updating to v0.19 or higher

Version v0.19 needs the following requirement change:

- Minimum required version of PHP has changed from 5.6.4 to 7.0.0.

##### Updating to v0.18 or higher

Version v0.18 introduced a commenting system. After updating you should check the permissions for all roles if you&rsquo;d like to enable comments for your users.

##### Updating to v0.13 or higher

The v0.13 release contained some new features and updates which change the requirements of BookStack.

- Minimum required version of PHP has changed from 5.5.9 to 5.6.4.
Upgrade your PHP version if below 5.6.4.

- PHP-Tidy extension is now required.

- On Ubuntu 16.04 this can be installed via sudo apt install php7.0-tidy.

- On Ubuntu 14.04 (Using the default PHP option) this can be installed via sudo apt-get install php5-tidy.

- Page attachments will be stored in the storage/uploads folder (Unless you use Amazon S3). This folder will be created on update. Ensure your webserver has write permissions for this folder.

          Edit this Page