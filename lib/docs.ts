export const docsConfig = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs/getting-started" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Environment Variables", href: "/docs/environment-variables" },
    ]
  },
  {
    title: "Server-Side APIs",
    items: [
      { title: "withSupaAuth", href: "/docs/with-supa-auth" },
      { title: "createAction", href: "/docs/create-action" },
      { title: "routeWrapper", href: "/docs/route-wrapper" },
    ]
  },
  {
    title: "Client-Side Hooks",
    items: [
      { title: "<SupaProvider>", href: "/docs/supa-provider" },
      { title: "useSupaUser", href: "/docs/use-supa-user" },
      { title: "useSupaSession", href: "/docs/use-supa-session" },
      { title: "useSupaUpload", href: "/docs/use-supa-upload" },
      { title: "useSupaRealtime", href: "/docs/use-supa-realtime" },
    ]
  },
  {
    title: "Extras",
    items: [
      { title: "Error Handling", href: "/docs/error-handling" },
      { title: "Changelog", href: "/changelog" },
    ]
  }
];

export const flattenedDocs = docsConfig.flatMap(group => group.items);
