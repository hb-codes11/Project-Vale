# Privacy in Vale v1

The production extension requests no extension or host permissions. It requires no account and has no analytics, content scripts or background worker. Code, fonts supplied by the device, graphics and logos work offline.

Vale uses localStorage in the extension origin for your optional name, clock and theme preferences, shortcut names and URLs, tasks and notes. Values are plain text. Avoid storing passwords, private tokens or sensitive links. Tabs of the same installation share updates. Simultaneous edits can overwrite one another.

Following a shortcut opens the destination website, which receives a normal browser request and applies its own privacy practices. Vale does not fetch remote favicons.

Edit or delete entries in the dashboard. Clearing the extension’s local storage resets Vale and removes saved content. Completed tasks are hidden after local midnight and pruned on the next task edit. Copy important text elsewhere before uninstalling.
