/**
 * Voice Upload Proxy
 * Proxies multipart file uploads to KIE.ai's file-stream-upload endpoint,
 * injecting the server-side API key so the client never sees it.
 *
 * POST /api/voice/upload
 * Expects: multipart/form-data with field "file" (audio file)
 * Optional fields: uploadPath, fileName
 * Auth: requires session cookie (same as tRPC protected procedures)
 */
import type { Express, Request, Response } from "express";
import { sdk } from "./sdk";
const KIE_UPLOAD_URL = "https://kieai.redpandaai.co/api/file-stream-upload";

export function registerVoiceUploadProxy(app: Express) {
  app.post("/api/voice/upload", async (req: Request, res: Response) => {
    try {
      // Authenticate the request using the same session mechanism as tRPC
      const user = await sdk.authenticateRequest(req).catch(() => null);
      if (!user) {
        res.status(401).json({ error: "Unauthorized" });
        return;
      }

      // Get the API key — prefer user's personal key, fall back to platform key
      const apiKey = process.env.SUNO_API_KEY;
      if (!apiKey) {
        res.status(500).json({ error: "No API key configured" });
        return;
      }

      // We receive the raw body as a Buffer (express.raw middleware needed)
      // The client sends multipart/form-data directly
      const contentType = req.headers["content-type"] || "";
      if (!contentType.includes("multipart/form-data")) {
        res.status(400).json({ error: "Expected multipart/form-data" });
        return;
      }

      // Forward the raw request body to KIE.ai with the auth header injected
      // We pipe the raw body through fetch
      const bodyChunks: Buffer[] = [];
      req.on("data", (chunk: Buffer) => bodyChunks.push(chunk));
      await new Promise<void>((resolve) => req.on("end", resolve));
      const rawBody = Buffer.concat(bodyChunks);

      const upstream = await fetch(KIE_UPLOAD_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": contentType,
          "Content-Length": String(rawBody.length),
        },
        body: rawBody,
      });

      const data = await upstream.json();

      if (!upstream.ok || data.code !== 200) {
        res.status(upstream.status || 500).json({ error: data.msg || "Upload failed" });
        return;
      }

      // Return the uploaded file URL to the client
      res.json({
        url: data.data?.url || data.data?.fileUrl || data.data?.path,
        fileName: data.data?.fileName,
        code: 200,
      });
    } catch (err: any) {
      console.error("[VoiceUploadProxy] Error:", err);
      res.status(500).json({ error: err.message || "Internal server error" });
    }
  });
}
