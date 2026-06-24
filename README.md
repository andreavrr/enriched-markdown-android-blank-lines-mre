# enriched-markdown: Android input drops blank lines between paragraphs

Minimal reproducible example: on **Android**, an `EnrichedMarkdownTextInput` loaded with a value that
contains blank lines between paragraphs drops them. Every run of blank lines collapses, and the
paragraphs render run together. **iOS keeps every blank line** (it builds the text from the source
buffer; Android rebuilds it from the parsed AST and emits no separator between paragraphs).

The `defaultValue` here is plain text, no markdown features, just standard blank lines:

```
First paragraph.\n\n\n\nSecond paragraph, three blank lines above.\n\nThird paragraph, one blank line above.
```

## Environment

- Expo SDK 56, `expo-router`, React Native 0.85.3, New Architecture enabled
- `react-native-enriched-markdown` 0.6.0 (unpatched)
- Android is where the bug reproduces; iOS is the control (blank lines preserved)

## Run

```sh
npm install

# Android: where the bug reproduces
npx expo run:android

# iOS: control, no bug
npx expo run:ios
```

This is a native module, so a dev build is required (`expo run:*`). Expo Go will not work.

## Steps to reproduce (Android)

1. On **Home**, tap **Open editor**.
2. The editor loads three paragraphs: three blank lines before the second, one blank line before the
   third.
3. **Bug:** the paragraphs render run together with no blank lines, e.g. `First paragraph.Second
   paragraph...` and `...above.Third paragraph...`.
4. Tap **Show stored markdown**: the markdown the editor holds has lost the `\n\n`, confirming the
   blank lines are dropped at parse time, not just unpainted.

On iOS the same value shows a large gap (three blank lines) then a small gap (one blank line), and
the stored markdown keeps the newlines.

## Root cause

The Android input parser rebuilds the plain text from the md4c AST in
`InputParser.parseToPlainTextAndRanges` (`walkNode`). It appends `Text` and `LineBreak` nodes but
emits **no separator between `Paragraph` nodes**, so a blank line (`\n\n`, a paragraph break in
CommonMark) is lost and the paragraphs concatenate. md4c also collapses any run of blank lines into a
single paragraph break, so even a single `\n\n` is dropped.

iOS does not hit this because its input parser derives the plain text from the original source buffer
(removing only the syntax markers), so blank lines, which are content rather than syntax, survive.

## Fix

Re-emit the source blank lines between paragraphs during the walk. The original number of newlines is
read from the source (md4c collapses them in the AST, but the source string is still available in
`parseToPlainTextAndRanges`) and replayed at each paragraph break, so the rendered text matches the
source like it already does on iOS. Mention/style offsets stay consistent because they are built live
during the same walk.
