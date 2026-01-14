export const ROUTES = {
  home: "/",
  category: (name: string) => `/category/${name}`,
  post: (slug: string) => `/${slug}`,
  api: {
    posts: "/api/posts",
    nowPlaying: "/api/now-playing",
    polls: "/api/polls",
    vote: "/api/polls/vote",
  },
} as const;

export default ROUTES;