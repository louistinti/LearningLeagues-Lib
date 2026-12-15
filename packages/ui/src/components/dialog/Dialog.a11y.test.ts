// jsdom has no showModal: the modal behaviour (inert page, Tab, Escape, real
// backdrop) belongs to a browser. This suite covers what the component decides.
// Run: node --test packages/ui/src/components/dialog/Dialog.a11y.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { mountComponent } from "../../../../../scripts/lib/a11y-mount.ts";

const DIR = "packages/ui/src/components/dialog";
const BOX = { left: 100, top: 100, right: 300, bottom: 300 };

async function openDialog(props: Record<string, unknown> = {}) {
  const calls = { close: 0 };
  const mounted = await mountComponent(
    DIR,
    "Dialog",
    { open: true, onClose: () => calls.close++, title: "Start again?", ...props },
    "Your answers will be erased.",
  );
  const { window, root } = mounted;
  root.getBoundingClientRect = () => BOX as DOMRect;
  const fire = async (type: string, target: Element, x: number, y: number) =>
    React.act(async () => {
      target.dispatchEvent(
        new window.MouseEvent(type, { bubbles: true, clientX: x, clientY: y, cancelable: true }),
      );
    });
  return { ...mounted, calls, fire };
}

test("an open dialog named by its title, with a named close button", async () => {
  const { window, root, calls, fire, unmount } = await openDialog({ closeLabel: "Fermer" });
  assert.equal(root.tagName, "DIALOG");
  assert.ok(root.hasAttribute("open"));
  const name = window.document.getElementById(root.getAttribute("aria-labelledby")!);
  assert.equal(name?.tagName, "H2");
  assert.equal(name?.textContent, "Start again?");
  const close = root.querySelector("button")!;
  assert.equal(close.getAttribute("aria-label"), "Fermer");
  await fire("click", close, 290, 110);
  assert.equal(calls.close, 1);
  await unmount();
});

test("closed, it renders nothing", async () => {
  await assert.rejects(
    mountComponent(DIR, "Dialog", { open: false, onClose: () => {}, title: "X" }, "Y"),
    /rendered nothing/,
  );
});

test("cancel and close events call onClose, and cancel keeps the parent in charge", async () => {
  const { window, root, calls, unmount } = await openDialog();
  const cancel = new window.Event("cancel", { cancelable: true });
  await React.act(async () => {
    root.dispatchEvent(cancel);
  });
  assert.equal(cancel.defaultPrevented, true);
  assert.equal(calls.close, 1);
  await React.act(async () => {
    root.dispatchEvent(new window.Event("close"));
  });
  assert.equal(calls.close, 2);
  await unmount();
});

test("a cancel bubbling from a file field inside does not close", async () => {
  const { window, root, calls, unmount } = await openDialog({
    footer: React.createElement("input", { type: "file", "aria-label": "Replay" }),
  });
  await React.act(async () => {
    root.querySelector("input")!.dispatchEvent(new window.Event("cancel", { bubbles: true }));
  });
  assert.equal(calls.close, 0);
  await unmount();
});

test("only a press that starts and ends on the backdrop closes", async () => {
  const { root, calls, fire, unmount } = await openDialog();
  // inside the frame
  await fire("mousedown", root, 150, 150);
  await fire("click", root, 150, 150);
  // starts inside, ends on the backdrop
  await fire("mousedown", root.querySelector(".ll-dialog-body")!, 150, 150);
  await fire("click", root, 20, 20);
  // starts on the backdrop, ends inside
  await fire("mousedown", root, 20, 20);
  await fire("click", root, 150, 150);
  assert.equal(calls.close, 0);
  await fire("mousedown", root, 20, 20);
  await fire("click", root, 20, 20);
  assert.equal(calls.close, 1);
  await unmount();
});
