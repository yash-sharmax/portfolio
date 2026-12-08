/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        // Apps are now hosted on yslabs.xyz — redirect the apps hub and everything under it.
        source: "/apps",
        destination: "https://www.yslabs.xyz/apps",
        permanent: true,
      },
      {
        source: "/apps/:path*",
        destination: "https://www.yslabs.xyz/apps/:path*",
        permanent: true,
      },
      {
        // Life Game moved to yslabs.xyz.
        source: "/lifegame",
        destination: "https://www.yslabs.xyz/lifegame",
        permanent: true,
      },
      {
        source: "/lifegame/:path*",
        destination: "https://www.yslabs.xyz/lifegame/:path*",
        permanent: true,
      },
      {
        // MathMitra moved to yslabs.xyz. The negative lookahead keeps
        // /MathMitra/api/* off the redirect (handled by the rewrite below).
        source: "/MathMitra",
        destination: "https://www.yslabs.xyz/MathMitra",
        permanent: true,
      },
      {
        source: "/MathMitra/:path((?!api/).*)",
        destination: "https://www.yslabs.xyz/MathMitra/:path",
        permanent: true,
      },
      {
        // MathMitra's old download page moved to yslabs.xyz — old links land on the new page.
        source: "/MathMitra-app",
        destination: "https://www.yslabs.xyz/apps/mathmitra",
        permanent: true,
      },
      {
        source: "/MathMitra-app/:path*",
        destination: "https://www.yslabs.xyz/apps/mathmitra",
        permanent: true,
      },
      {
        // Staff Manager moved to yslabs.xyz.
        source: "/staffmanager",
        destination: "https://www.yslabs.xyz/staffmanager",
        permanent: true,
      },
      {
        source: "/staffmanager/:path*",
        destination: "https://www.yslabs.xyz/staffmanager/:path*",
        permanent: true,
      },
      {
        // Only /resume.html exists, so /resume redirects to it instead of 404ing.
        source: "/resume",
        destination: "/resume.html",
        permanent: true,
      },
      {
        // MathMitra moved to /MathMitra — old links land on the new home, directly on yslabs.xyz.
        source: "/math-formula-sheet-m1",
        destination: "https://www.yslabs.xyz/MathMitra",
        permanent: true,
      },
      {
        // Old app sub-paths redirect too — except /api/*, which the
        // already-installed app versions still call (handled by rewrite).
        source: "/math-formula-sheet-m1/:path((?!api/).*)",
        destination: "https://www.yslabs.xyz/MathMitra",
        permanent: true,
      },
      {
        // Staff Manager (ex Work Ledger) moved from /workledger to
        // /staffmanager — old links land on the new path, directly on yslabs.xyz.
        source: "/workledger",
        destination: "https://www.yslabs.xyz/staffmanager",
        permanent: true,
      },
      {
        source: "/workledger/:path*",
        destination: "https://www.yslabs.xyz/staffmanager/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          // Legacy API path — the installed MathMitra app (v1.0.0) calls
          // this; keep it working silently, no redirect.
          source: "/math-formula-sheet-m1/api/:path*",
          destination:
            "https://maths-formula-sheet-nu.vercel.app/math-formula-sheet-m1/api/:path*",
        },
        {
          // The formula app's API stays on the Next.js backend.
          source: "/MathMitra/api/:path*",
          destination:
            "https://maths-formula-sheet-nu.vercel.app/math-formula-sheet-m1/api/:path*",
        },
        {
          // Everything else under /MathMitra is the Flutter web app.
          source: "/MathMitra",
          destination:
            "https://maths-formula-flutter.vercel.app/MathMitra",
        },
        {
          source: "/MathMitra/:path*",
          destination:
            "https://maths-formula-flutter.vercel.app/MathMitra/:path*",
        },
        {
          // Life Game Habit Tracker — a standalone Next.js app that
          // lives in the lifegame project (not in this portfolio);
          // only the routing passes through here. The app uses
          // basePath /lifegame, so the rewrite must keep the /lifegame
          // prefix on the destination too.
          source: "/lifegame",
          destination: "https://lifegame-psi.vercel.app/lifegame",
        },
        {
          source: "/lifegame/:path*",
          destination: "https://lifegame-psi.vercel.app/lifegame/:path*",
        },
        {
          // Staff Manager (ex Work Ledger) — a standalone Flutter web
          // app that lives in the workledger project (not in this
          // portfolio); only the routing passes through here. The app
          // uses base-href /staffmanager/, so the rewrite must keep
          // the /staffmanager prefix on the destination too.
          source: "/staffmanager",
          destination: "https://workledger-six.vercel.app/staffmanager",
        },
        {
          source: "/staffmanager/:path*",
          destination:
            "https://workledger-six.vercel.app/staffmanager/:path*",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};
module.exports = nextConfig;
