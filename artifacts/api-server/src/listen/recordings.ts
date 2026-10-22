// Deliberate allowlist: no recording discovery or directory-listing endpoint.
export const recordings = {
  "swet-recovery-call": {
    title: "Swet Recovery Call",
    filename: "swet-call-to-share.mp3",
  },
  "rep-call-2": {
    title: "Rep Call 2",
    filename: "call-2.mp3",
  },
  "rep-call-3": {
    title: "Rep Call 3",
    filename: "call-3.mp3",
  },
} as const;

export const audioFilenames = new Set<string>(
  Object.values(recordings).map((recording) => recording.filename),
);
