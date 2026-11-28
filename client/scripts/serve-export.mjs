import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out/", import.meta.url));
const port = Number(process.env.PORT ?? 4173);
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".mp4": "video/mp4",
};

const redirectRules = await readFile(resolve(root, "_redirects"), "utf8");
const redirects = new Map(
  redirectRules.trim().split("\n").map((line) => {
    const [from, to, status] = line.trim().split(/\s+/);
    return [from, { to, status: Number(status) }];
  }),
);
const notFound = await readFile(resolve(root, "404.html"));

createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  try {
    const url = new URL(request.url, "http://localhost");
    const path = decodeURIComponent(url.pathname);
    const redirect = redirects.get(path);
    if (redirect) {
      response.writeHead(redirect.status, { Location: redirect.to + url.search }).end();
      return;
    }

    let file = resolve(root, `.${path}`);
    const offset = relative(root, file);
    if (offset === ".." || offset.startsWith(`..${sep}`)) {
      response.writeHead(404).end();
      return;
    }
    if ((await stat(file)).isDirectory()) {
      if (!path.endsWith("/")) {
        response.writeHead(308, { Location: url.pathname + "/" + url.search }).end();
        return;
      }
      file = resolve(file, "index.html");
    }

    const { size } = await stat(file);
    const type = contentTypes[extname(file)] ?? "application/octet-stream";
    const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? "");
    let start = 0;
    let end = size - 1;
    const headers = { "Content-Type": type, "Accept-Ranges": "bytes" };

    if (range) {
      start = Number(range[1]);
      end = range[2] ? Math.min(Number(range[2]), end) : end;
      if (start > end) {
        response.writeHead(416, { "Content-Range": `bytes */${size}` }).end();
        return;
      }
      headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
    }

    headers["Content-Length"] = end - start + 1;
    response.writeHead(range ? 206 : 200, headers);
    if (request.method === "HEAD" || size === 0) response.end();
    else createReadStream(file, { start, end }).on("error", (error) => response.destroy(error)).pipe(response);
  } catch {
    response.writeHead(404, { "Content-Type": contentTypes[".html"] });
    response.end(request.method === "HEAD" ? undefined : notFound);
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Movimente-se em http://127.0.0.1:${port}`);
});
