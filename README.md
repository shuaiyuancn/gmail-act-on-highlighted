# Gmail: act on highlighted row

A userscript that lets `e` (archive) and `#` (delete) work on the highlighted email in Gmail's list, so you don't have to press `x` first. It also makes `Home` jump to the first row.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser. In Chrome, open its details page under `chrome://extensions` and turn on "Allow User Scripts".
2. Open [gmail-act-on-highlighted.user.js](https://raw.githubusercontent.com/shuaiyuancn/gmail-act-on-highlighted/main/gmail-act-on-highlighted.user.js) and click Install.
3. In Gmail, turn on keyboard shortcuts under Settings > See all settings > General, then reload the page.

## Use

Move through the list with `j` and `k`, then press `e` or `#`. Press `z` to undo. Press `Home` to go back to the first row on the page.

If any emails are already checked, the shortcut applies to those, as it normally does in Gmail. Holding a key down acts on one email only.

## How it works

Gmail gives keyboard focus to the highlighted row. When you press one of the keys and nothing is checked, the script ticks that row's checkbox and lets Gmail handle the key. For `Home`, it ticks and unticks the first row's checkbox, which moves Gmail's highlight there. It makes no network requests.

To cover more shortcuts, add them to `KEYS` at the top of the script.

The script relies on Gmail's internal class name for list rows (`zA`), so a Gmail redesign could break it. If that happens, the shortcuts go back to needing `x` and `Home` stops moving the highlight.

## License

MIT
