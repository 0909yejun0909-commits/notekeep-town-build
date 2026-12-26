// The game open in another tab saved something: `key` is what. Each tab keeps its coins, awards and town
// in memory, so without this the one that saved last would undo the other.
export function onOtherTab(cb: (key: string) => void): () => void {
  if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return () => undefined;
  const heard = (e: StorageEvent) => {
    if (e.key) cb(e.key);
  };
  window.addEventListener('storage', heard);
  return () => window.removeEventListener('storage', heard);
}
