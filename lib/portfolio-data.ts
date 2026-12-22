export const portfolioData = {
  name: "Adam Stott",
  title: "Senior Software Engineer",
  description:
    "I am a Senior Software Engineer specialising in backend data integration and AI. I have extensive experience with AWS and Kubernetes. I also enjoy frontend and Android development. Take a look at my latest projects below.",
  avatar: "/profile-picture.png",
  avatarFallback: "AS",
  location: "Manchester, UK",
  socials: [
    { label: "GitHub", href: "https://github.com/adam-stott-dev", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/adamstott0", icon: "linkedin" },
    { label: "Email", href: "mailto:adamstott@pm.me", icon: "mail" },
  ],
  skills: [
    "Java",
    "TypeScript",
    "AWS",
    "AI/ML",
    "Agentic AI",
    "Kubernetes",
    "Docker",
    "Data Integration",
    "Python",
    "React",
    "Serverless",
    "PostgreSQL",
    "Data Engineering",
    "ETL",
    "Graph Analytics",
    "Kotlin",
    "Android",
    "Terraform",
  ],
  projects: [
    {
      title: "Scare Scale",
      description:
        "A community horror film site where viewers score films from 1 to 10 for gore, creepiness, jumpscares, suspense and psychological horror, with ranked lists by subgenre, streaming service and film series.",
      tags: ["TypeScript", "PostgreSQL", "Supabase", "Vercel", "AWS", "Lambda", "Java", "Serverless"],
      screenshot: "/screenshots/scarescale.png",
      live: "https://scarescale.com/",
      liveLabel: "Visit Site",
    },
    {
      title: "Website Framework",
      description:
        "A framework for starting new websites in minutes: Astro pages on S3 behind Cloudflare, a typed Lambda API, Terraform for every environment and deploys from GitHub Actions. Hosting is pay as you go, so an idle site costs pennies.",
      tags: ["TypeScript", "Astro", "AWS", "Lambda", "Terraform", "Cloudflare", "GitHub Actions"],
      screenshot: "/screenshots/website-framework.png",
      href: "https://github.com/adam-stott-dev/website-framework",
      live: "https://adam-stott-dev.github.io/website-framework/",
      liveLabel: "Documentation",
    },
    {
      title: "Commute Planner",
      description:
        "Finds the quickest way into work across Greater Manchester by comparing Metrolink park and ride with driving, ranked on live traffic, tram timetables and cost. Includes a documented public REST API.",
      tags: ["Next.js", "React", "Supabase", "PostgreSQL", "REST API", "GTFS", "Vercel"],
      screenshot: "/screenshots/commute-planner.png",
      href: "https://github.com/adam-stott-dev/commute-planner",
      live: "https://commuter.galactic-cloud.uk/docs",
      liveLabel: "API Docs",
    },
    {
      title: "TV Spotlight",
      description:
        "A voice-first search popup for Android TV, like Spotlight on a Mac. It finds installed apps and films and TV from TMDB, shows which of your streaming apps has each title, and opens it there.",
      tags: ["Kotlin", "Android TV", "Voice Search", "TMDB API", "GitHub Actions"],
      screenshot: "/screenshots/tv-spotlight.png",
      href: "https://github.com/adam-stott-dev/TV-Spotlight",
    },
    {
      title: "Eufy TV Doorbell",
      description:
        "An open source Android TV app that shows a Eufy doorbell's live video over whatever is on screen when someone rings or motion is detected. Video streams over the home network, with no extra hardware.",
      tags: ["Kotlin", "Android TV", "Node.js", "P2P Video", "GitHub Actions"],
      screenshot: "/screenshots/eufy-tv-doorbell.png",
      href: "https://github.com/adam-stott-dev/eufy-tv-doorbell",
      live: "https://adam-stott-dev.github.io/eufy-tv-doorbell/",
      liveLabel: "Visit Site",
    },
    {
      title: "Android App Auto Update",
      description:
        "An open source Kotlin library, published on Maven Central, that keeps sideloaded Android apps up to date from GitHub, GitLab or Gitea releases, verifying the signing key and checksum before each install.",
      tags: ["Kotlin", "Android", "Android TV", "Maven Central", "Open Source"],
      screenshot: "/screenshots/android-app-auto-update.png",
      href: "https://github.com/adam-stott-dev/android-app-auto-update",
      live: "https://adam-stott-dev.github.io/android-app-auto-update/",
      liveLabel: "Documentation",
    },
  ],
}
