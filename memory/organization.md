# What the reviewer learned about the organization

One rule per line, with the PR it comes from. The reviewer updates this file, and you can edit it.

## Decided, so don't report

- When a fix makes the same small change in several places, one test that fails without it is enough. Don't ask for a test of each place when all of them work (ts-safeql/safeql#898).
- Don't ask for a test of input that is too rare for users to give, such as a column name with `é$1` in it, even when the fix handles it (ts-safeql/safeql#902).
- When the description says that a missing part comes in the next PR or is a separate step, don't report it. Check it in that PR (ts-safeql/safeql#914, ts-safeql/safeql#946, ts-safeql/safeql#958).
- Don't ask for a changeset or release note about a bug that was never released. Check first whether a published version has it (ts-safeql/safeql#931).

## Worth checking

- When an endpoint takes files or text, send them in every usual way: `curl --data-urlencode`, `curl -F` with an uploaded file, and JSON, each also with a byte order mark at the start of the file. A false "no problems" or a refused upload is worth a finding: both were fixed (ts-safeql/safeql#961).
- When code compares a header such as `Content-Type` or `Accept`, try it in other capitals (`Application/JSON`), as media types ignore case. This is worth a finding even though it is rare: another reviewer reported it and it was fixed (ts-safeql/safeql#961).
- When code takes rights away or sets a limit for input from a stranger, try to undo it from inside that input, in each form: `SET SESSION AUTHORIZATION postgres` and `set_config` gave superuser rights back where `RESET` and `SET ROLE` didn't. Also give normal input to both modes. Taking the limit out and saying plainly what isn't contained is a full fix (ts-safeql/safeql#958).
- When a PR promises a limit on memory, time or size, use it up in every way: memory outside the JavaScript heap, a long error as well as a long result, and a busy process whose server is killed. Then read the message that the person gets (ts-safeql/safeql#959).
- When code blocks something by replacing functions of an API, look for a lower-level function that still works, such as `net._createServerHandle`. Report a text that promises a full block: saying that it is best effort is a full fix (ts-safeql/safeql#959).
- When a test guards a list of what is allowed, such as a content security policy, take out each entry and add a foreign one in each form (a host without `https://`, `ws:`): a check for a part of the text or for forbidden patterns lets both through. This is worth a nitpick: it was fixed by comparing the whole list (ts-safeql/safeql#960).
- To try a security header, call another local server from the page and from its worker in Chrome, with and without the header. Give Vite's `preview` the changed header when it is created: set later, it reaches the page but not its scripts and worker (ts-safeql/safeql#960).
- After `close()` or `stop()`, call the object again while it still has something ready (ts-safeql/safeql#959).
- When a test depends on speed or on what is ready at that moment, run it several times, alone and on a slow machine, with and without the fix: it can fail by chance, or pass without the fix. Both were fixed (ts-safeql/safeql#959).
- When the promise is `null`, a test must compare the result itself: `find(x)?.type` gives `undefined` for both `null` and `undefined`, so it hides a wrong one. The same goes for `proof` (ts-safeql/safeql#938).
- When a guide describes how a tool behaves, compare each sentence with the tool's code. When it gives a limit and a way past it, read them together for each kind of PR, such as one from a fork: it must be clear what to do once the limit is reached (ts-safeql/safeql#933).
- When a change makes one check run in place of another, the release note and the description must say that the old one stops. "Now also runs" hides it. Try an input that only the old check reported, on both versions (ts-safeql/safeql#937).
- When a check gets stricter, the release note must name every kind of code that gets a new error, not only the mistakes it was made for (ts-safeql/safeql#952).
- When a push gives an input another result than the main branch did, and nobody asked for that, keep the finding open. A similar input that already behaves so, or a new sentence in the docs, is no reason to withdraw it: the code was fixed after all (ts-safeql/safeql#952).
- Before a finding says that no test needs a condition and offers to remove it, look for an input that gets a wrong result without it. When there is one, ask for that test only: removing the condition brought a new bug (ts-safeql/safeql#943).
- When a title or description says that code is free of something, such as Node.js built-ins, follow its imports into the other packages too. Bundling it with `esbuild --platform=browser` lists what is left (ts-safeql/safeql#946).
- When a built-in is replaced by simpler code, such as `isDeepStrictEqual` by comparing `JSON.stringify`, compare the cost as well as the result: the old one can stop early when both sides are the same object, and JSON writes a shared part out again each time. Try a deeply nested value (ts-safeql/safeql#946).
- Don't drop an input as too rare when it makes the tool throw or lose a result, such as an unclosed `BEGIN`, a setting in a comment, a pasted line separator (U+2028) or a byte order mark: these were fixed (ts-safeql/safeql#951, ts-safeql/safeql#955, ts-safeql/safeql#961).
- When one tool shows what another reports, compare every field that is passed on: where counting starts for each kind of message, what counts as a line break or a character, and the severity. Report a mark that is one character off or a warning shown as an error, at least as a nitpick: others reported both and they were fixed (ts-safeql/safeql#955).
- A new or changed test that expects no error also passes when the code is skipped. Report it, also when it does guard against a crash: it was fixed by expecting a problem (ts-safeql/safeql#951).
- Code for a browser can work in a production build and fail in the dev server, for example on `process.env`. Run both (ts-safeql/safeql#951).
- When several runs of a check share their answers, try each setting that only one of the runs obeys. When calls share state, start three at once with different input (ts-safeql/safeql#951).
- When code puts its own marker or placeholder into a text and looks for it later, put the same marker in the user's text, also inside a quoted value, with a known and an unknown number: it must not crash or change the text. This is worth a finding even though it is rare: it was fixed with a random id (ts-safeql/safeql#949).
- When a page waits for a worker or a server, let that fail to load, then go on using the page: the error must stay, and its text must not say `undefined`. This is worth a finding even though it is rare (ts-safeql/safeql#954, ts-safeql/safeql#959).
- Report a new page whose own logic, such as skipping to the latest text or ignoring an old reply, has no test, also when it is a first small version: the logic was moved out of the page and tested (ts-safeql/safeql#954).
- When a page shows the same action in two places, such as a list and an editor, take each out in turn: a test of one doesn't guard the other. Also check that a mark or message goes away once the mistake is fixed (ts-safeql/safeql#955).
- When code waits for a pause in typing and runs one check at a time, let a reply arrive during the pause: it must not show an old result or start the next check early (ts-safeql/safeql#954).
- When styles name a web font, check that the page also loads it: ask Chrome which font it really used (`CSS.getPlatformFontsForNode`), because a missing one falls back to a system font without an error (ts-safeql/safeql#956).
- When a page must fit a phone, open its tooltips and popups at 375 pixels with a long name without spaces, and compare `scrollWidth` with `clientWidth`: the page itself can fit while the text in a popup is cut off. This is worth a nitpick: it was fixed (ts-safeql/safeql#956).
- When reading something back has a limit, such as the size of a shared link, go over it on the side that makes it: it must say so, and not report success for something that won't open. This is worth a finding even though it is rare: another reviewer reported it and it was fixed (ts-safeql/safeql#957).
- When a message goes away after a few seconds, do the action again just before that: the first timer must not remove the second message. This is worth a nitpick: it was fixed (ts-safeql/safeql#957).
