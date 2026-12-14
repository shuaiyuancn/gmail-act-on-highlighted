// ==UserScript==
// @name         Gmail: act on highlighted row
// @namespace    https://github.com/shuaiyuancn/gmail-act-on-highlighted
// @version      1.0.0
// @description  Archive (e) or delete (#) the highlighted email in Gmail's list without pressing x first.
// @author       shuaiyuancn
// @license      MIT
// @match        https://mail.google.com/mail/*
// @run-at       document-start
// @noframes
// @grant        none
// @homepageURL  https://github.com/shuaiyuancn/gmail-act-on-highlighted
// @supportURL   https://github.com/shuaiyuancn/gmail-act-on-highlighted/issues
// @updateURL    https://raw.githubusercontent.com/shuaiyuancn/gmail-act-on-highlighted/main/gmail-act-on-highlighted.user.js
// @downloadURL  https://raw.githubusercontent.com/shuaiyuancn/gmail-act-on-highlighted/main/gmail-act-on-highlighted.user.js
// ==/UserScript==

(() => {
  'use strict';

  // Gmail shortcuts that should work on the highlighted row.
  const KEYS = new Set(['e', '#']);

  const ROW = 'tr.zA';
  const CHECKED = `${ROW} [role="checkbox"][aria-checked="true"]`;

  const isVisible = (el) => el.getClientRects().length > 0;

  const hasSelection = () =>
    [...document.querySelectorAll(CHECKED)].some(isVisible);

  // Gmail gives keyboard focus to the row that j/k lands on. Requiring focus
  // keeps the script out of text fields, menus and open conversations.
  const highlightedRow = () => {
    const el = document.activeElement;
    return el && el.matches(ROW) && isVisible(el) ? el : null;
  };

  const select = (row) => {
    const checkbox = row.querySelector('[role="checkbox"]');
    if (!checkbox) return;
    for (const type of ['mousedown', 'mouseup', 'click']) {
      checkbox.dispatchEvent(
        new MouseEvent(type, { bubbles: true, cancelable: true, view: window }),
      );
    }
  };

  // Runs in the capture phase on window, before Gmail sees the key. The event
  // is left alone, so Gmail then applies its own shortcut to the selected row.
  window.addEventListener(
    'keydown',
    (event) => {
      if (!event.isTrusted || !KEYS.has(event.key)) return;
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      // Holding the key down must not work through the whole inbox.
      if (event.repeat) return;

      const row = highlightedRow();
      if (row && !hasSelection()) select(row);
    },
    true,
  );
})();
