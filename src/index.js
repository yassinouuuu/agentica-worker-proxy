export default {
  async fetch(request) {
    const u = new URL(request.url);
    const target = 'https://agentica.yallagoaltv.com' + u.pathname + u.search;
    return fetch(target, request);
  }
}
