# Privacy in Vale v1

The production extension requests the `favicon` and `search` permissions and no host permissions. It requires no account and has no analytics, content scripts or background worker. Code, bundled and device fonts, graphics and logos work offline.

Vale uses localStorage in the extension origin for your optional name, clock and theme preferences, shortcut names and URLs, tasks and notes. Values are plain text. Avoid storing passwords, private tokens or sensitive links. Tabs of the same installation share updates. Simultaneous edits can overwrite one another.

Following a shortcut opens the destination website, which receives a normal browser request and applies its own privacy practices. For shortcuts without a bundled logo, Vale looks up the site icon through Chrome’s local favicon endpoint. It passes only the HTTPS origin, excluding the path, query and fragment. Vale sends no shortcut information to external icon providers. If Chrome has no icon, Vale displays the selected fallback.

Edit or delete entries in the dashboard. Clearing the extension’s local storage resets Vale and removes saved content. Completed tasks are hidden after local midnight and pruned on the next task edit. Copy important text elsewhere before uninstalling.

## Web search

Submitting the Home search bar passes the query to Chrome’s default search engine in the current tab. Vale does not save queries or send suggestions as you type. Chrome and your search provider may keep history according to their settings. Shortcut search stays local.

## Data use

Vale does not send your dashboard content to the developer, sell it, share it for advertising or use it for profiling. The optional name personalizes greetings. Shortcut search matches names and hosts on this device without keeping a query history. Local data remains until edited, removed, cleared or uninstalled, subject to the task rollover described above. For support, use the developer contact on the extension listing.

## Website and support

GitHub hosts this site and processes requests under the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). The website has no Vale analytics or tracking cookies. For general questions, use [Vale support](https://github.com/hb-codes11/Project-Vale/issues). Issues are public. Please keep personal information out of reports.
