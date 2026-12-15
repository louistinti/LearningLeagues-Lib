// Where a component's visual decisions live (promotion criterion 3). Either a
// Figma node, or the code itself when the contract says so in words:
// `"designSource": "code"` (design lead, 2026-12-15: « ok pour la promotion
// sans Figma »). A contract that says neither, or both, is not documented.
// Pure, locked by design-source.test.ts (gate 10).
export function designSourceProblem(contract: {
  designNode?: unknown;
  designSource?: unknown;
}): string | null {
  const { designNode: node, designSource: source } = contract;
  const hasNode = typeof node === "string" && node.length > 0;
  if (source !== undefined && source !== "code")
    return `designSource must be "code" when present, not ${JSON.stringify(source)}`;
  if (hasNode && source === "code")
    return "designNode and designSource: code contradict each other";
  if (!hasNode && source !== "code")
    return 'no designNode, and the contract does not declare "designSource": "code"';
  return null;
}
