// Cloudflare Pages advanced mode worker.
// Redirects the apex domain to www and serves the static assets for everything else.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === "acticosgroup.com") {
      url.hostname = "www.acticosgroup.com";
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
