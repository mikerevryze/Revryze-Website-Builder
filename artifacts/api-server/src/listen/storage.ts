import { Storage } from "@google-cloud/storage";

// Use Replit's workload identity. No persistent credentials or public bucket URLs.
const storage = new Storage({
  projectId: "",
  credentials: {
    audience: "replit",
    subject_token_type: "access_token",
    token_url: "http://127.0.0.1:1106/token",
    type: "external_account",
    credential_source: {
      url: "http://127.0.0.1:1106/credential",
      format: { type: "json", subject_token_field_name: "access_token" },
    },
    universe_domain: "googleapis.com",
  },
});

export function getRecordingFile(filename: string) {
  const directory = process.env.PRIVATE_OBJECT_DIR;
  if (!directory) throw new Error("Call recording storage is not configured");
  const [bucket, ...prefix] = directory.replace(/^\/+/, "").split("/");
  return storage.bucket(bucket).file([...prefix, "listen", filename].join("/"));
}
