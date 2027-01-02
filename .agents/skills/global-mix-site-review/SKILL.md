---
name: global-mix-site-review
description: Check Global Mix repository changes for public URL stability, site-specific asset paths, navigation, inquiry routing and travel template regressions. Use when adding or moving pages, changing contacts, or preparing a release.
---

Read README.md and inspect the changed pages plus their incoming links. Compare with the intended base branch, including pending changes that affect the same paths.

1. Check exact filename case, root entry points, aliases, anchors, social images, CSS URLs and JavaScript galleries. Keep standalone page assets grouped by owner. Check trip-template.html and build.js for generated travel changes.
2. From a checkout with new files staged, run `node scripts/check-links.js`. Check bare hash links, externally hosted images, dynamic controls and remote destinations separately. Report what was actually checked.
3. Test Network to Travel and back, narrow-screen navigation, keyboard focus, Escape, reduced motion and horizontal overflow. Check the original public address as well as any new route.
4. Compare visible addresses, mailto targets, hidden recipients and failure copy. Preserve owner-specific inboxes. Use the guide for general Network routing. A mailto link opens a draft. A success message alone cannot prove a signup was saved.
5. For an authorized live form test, use one unique synthetic marker per destination and verify the corresponding row. Check for delayed writes before retrying. Do not expose contact records or private sheet links in the repo.
6. Summarize failed and skipped checks separately. Check the base branch before attributing an existing build failure to the change.
