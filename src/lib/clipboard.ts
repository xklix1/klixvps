/**
 * Copy text to clipboard - simple utility function
 * Returns a promise that resolves to boolean success
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}