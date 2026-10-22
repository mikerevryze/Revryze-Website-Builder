import { Router, type IRouter } from "express";
import { pipeline } from "node:stream";
import { recordings, audioFilenames } from "../listen/recordings";
import { getRecordingFile } from "../listen/storage";
import { parseAudioRange } from "../listen/range";
import { renderListenPage } from "../listen/renderListenPage";

const router: IRouter = Router();

router.use((_req, res, next) => {
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  next();
});

router.get("/audio/:filename", async (req, res) => {
  const filename = req.params.filename;
  if (!audioFilenames.has(filename)) {
    res.status(404).type("text/plain").send("Not found");
    return;
  }
  try {
    const file = getRecordingFile(filename);
    const [metadata] = await file.getMetadata();
    const size = Number(metadata.size);
    if (!Number.isSafeInteger(size) || size <= 0) {
      throw new Error("Invalid recording metadata");
    }
    res.set({
      "Content-Type": "audio/mpeg",
      "Accept-Ranges": "bytes",
      "Cache-Control": "private, max-age=3600",
      "Content-Disposition": `inline; filename="${filename}"`,
      "X-Content-Type-Options": "nosniff",
    });
    // Express dispatches HEAD through GET; always advertise the full object.
    if (req.method === "HEAD") {
      res.setHeader("Content-Length", size);
      res.end();
      return;
    }
    const range = req.headers.range
      ? parseAudioRange(req.headers.range, size)
      : undefined;
    if (range === null) {
      res.status(416).setHeader("Content-Range", `bytes */${size}`);
      res.end();
      return;
    }
    if (range) {
      res.status(206);
      res.setHeader("Content-Range", `bytes ${range.start}-${range.end}/${size}`);
      res.setHeader("Content-Length", range.end - range.start + 1);
    } else {
      res.setHeader("Content-Length", size);
    }
    const stream = file.createReadStream(range ? { ...range } : {});
    res.on("close", () => stream.destroy());
    pipeline(stream, res, (error) => {
      if (error && !res.destroyed) {
        req.log.error({ err: error, filename }, "Recording stream failed");
        res.destroy(error);
      }
    });
  } catch (error) {
    req.log.error({ err: error, filename }, "Recording unavailable");
    res.status(503).type("text/plain").send("Recording temporarily unavailable");
  }
});

router.get("/:slug", (req, res) => {
  const slug = req.params.slug;
  if (!Object.hasOwn(recordings, slug)) {
    res.status(404).type("text/plain").send("Not found");
    return;
  }
  const recording = recordings[slug as keyof typeof recordings];
  res.setHeader("Cache-Control", "no-store");
  res.type("html").send(
    renderListenPage(recording.title, `/listen/audio/${recording.filename}`),
  );
});

// No index page, directory listing, or fallback to the marketing-site shell.
router.use((_req, res) => {
  res.status(404).type("text/plain").send("Not found");
});

export default router;
