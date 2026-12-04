import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Request, Response } from "express";
import {
  getCloudinaryConfig,
  getUploadedAsset,
  serveUploadedAssetFallback
} from "../middleware/upload.js";

function createMockRes() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let body: Buffer | undefined;

  const res = {
    status(code: number) {
      statusCode = code;
      return this;
    },
    setHeader(name: string, value: string) {
      headers[name] = value;
      return this;
    },
    end(chunk?: Buffer | string) {
      if (chunk !== undefined) {
        body = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      }
      return this;
    }
  } as unknown as Response;

  return {
    res,
    get statusCode() {
      return statusCode;
    },
    headers,
    get body() {
      return body;
    }
  };
}

describe("Upload Persistence & Fallback Serving", () => {
  it("getCloudinaryConfig parses CLOUDINARY_URL when explicit vars are not set", () => {
    const origName = process.env.CLOUDINARY_CLOUD_NAME;
    const origKey = process.env.CLOUDINARY_API_KEY;
    const origSecret = process.env.CLOUDINARY_API_SECRET;
    const origUrl = process.env.CLOUDINARY_URL;

    try {
      delete process.env.CLOUDINARY_CLOUD_NAME;
      delete process.env.CLOUDINARY_API_KEY;
      delete process.env.CLOUDINARY_API_SECRET;
      process.env.CLOUDINARY_URL = "cloudinary://my_key:my_secret@my_cloud";

      const cfg = getCloudinaryConfig();
      assert.deepStrictEqual(cfg, {
        cloudName: "my_cloud",
        apiKey: "my_key",
        apiSecret: "my_secret"
      });
    } finally {
      if (origName === undefined) delete process.env.CLOUDINARY_CLOUD_NAME;
      else process.env.CLOUDINARY_CLOUD_NAME = origName;
      if (origKey === undefined) delete process.env.CLOUDINARY_API_KEY;
      else process.env.CLOUDINARY_API_KEY = origKey;
      if (origSecret === undefined) delete process.env.CLOUDINARY_API_SECRET;
      else process.env.CLOUDINARY_API_SECRET = origSecret;
      if (origUrl === undefined) delete process.env.CLOUDINARY_URL;
      else process.env.CLOUDINARY_URL = origUrl;
    }
  });

  it("getUploadedAsset rejects unsafe filenames with path traversal", async () => {
    assert.strictEqual(await getUploadedAsset("../secret.mp4"), null);
    assert.strictEqual(await getUploadedAsset("dir/file.mp4"), null);
    assert.strictEqual(await getUploadedAsset(""), null);
  });

  it("serveUploadedAssetFallback serves full asset with video headers", async () => {
    const sample = Buffer.from("0123456789");
    const mock = createMockRes();
    let nextCalled = false;

    const req = {
      params: { filename: "video.mp4" },
      headers: {},
      method: "GET"
    } as unknown as Request;

    await serveUploadedAssetFallback(
      req,
      mock.res,
      () => {
        nextCalled = true;
      },
      async () => ({
        mimeType: "video/mp4",
        data: sample,
        sizeBytes: sample.length
      })
    );

    assert.strictEqual(nextCalled, false);
    assert.strictEqual(mock.statusCode, 200);
    assert.strictEqual(mock.headers["Content-Type"], "video/mp4");
    assert.strictEqual(mock.headers["Accept-Ranges"], "bytes");
    assert.strictEqual(mock.headers["Content-Length"], "10");
    assert.deepStrictEqual(mock.body, sample);
  });

  it("serveUploadedAssetFallback handles byte-range requests (206 Partial Content)", async () => {
    const sample = Buffer.from("0123456789");
    const mock = createMockRes();

    const req = {
      params: { filename: "video.mp4" },
      headers: { range: "bytes=2-5" },
      method: "GET"
    } as unknown as Request;

    await serveUploadedAssetFallback(
      req,
      mock.res,
      () => {},
      async () => ({
        mimeType: "video/mp4",
        data: sample,
        sizeBytes: sample.length
      })
    );

    assert.strictEqual(mock.statusCode, 206);
    assert.strictEqual(mock.headers["Content-Range"], "bytes 2-5/10");
    assert.strictEqual(mock.headers["Content-Length"], "4");
    assert.strictEqual(mock.body?.toString(), "2345");
  });

  it("serveUploadedAssetFallback returns 416 for unsatisfiable range and calls next when missing", async () => {
    const sample = Buffer.from("0123456789");
    const mock416 = createMockRes();

    await serveUploadedAssetFallback(
      {
        params: { filename: "video.mp4" },
        headers: { range: "bytes=50-60" },
        method: "GET"
      } as unknown as Request,
      mock416.res,
      () => {},
      async () => ({
        mimeType: "video/mp4",
        data: sample,
        sizeBytes: sample.length
      })
    );

    assert.strictEqual(mock416.statusCode, 416);
    assert.strictEqual(mock416.headers["Content-Range"], "bytes */10");

    let nextCalled = false;
    await serveUploadedAssetFallback(
      {
        params: { filename: "missing.mp4" },
        headers: {},
        method: "GET"
      } as unknown as Request,
      createMockRes().res,
      () => {
        nextCalled = true;
      },
      async () => null
    );
    assert.strictEqual(nextCalled, true);
  });
});
