export const phone = "+8801630989742";
// TODO: add embed url for video portfolio
export const videoUrl = "";

export const about = [
  "I am a Computer Science student from Dhaka, in my final semester, and I learn best by building. Most of what I know about real software came from getting things working, breaking them, and figuring out why.",
  "I enjoy full-stack work. On the frontend I use React.js, Tailwind CSS and currently learning Next.js. On the backend I use FastAPI, Express.js and NestJS with PostgreSQL and MongoDB. I care about clean structure, sensible data handling, and interfaces that are simple to use.",
  "I'm most interested in software that solves everyday problems in Bangladesh, the kind of tools that make ordinary work easier for ordinary people.",
  "I'm looking for a junior full-stack role where I can contribute, learn from experienced engineers, and keep shipping.",
  "Outside of code, I enjoy gaming and watching movies and series.",
];

export const education = {
  degree: "B.Sc. in Computer Science and Engineering",
  institution: "National University (Tejgaon College)",
  session: "2020-2021",
  status: "Final exam completed, result pending",
};

export const debugLog = [
  {
    problem: "The production database could no longer be reached",
    cause: "The free NeonDB project had used up its compute hours.",
  },
  {
    problem:
      "Deleting private NID images from Cloudinary needed more than the public ID",
    cause:
      "The files were uploaded as authenticated, so the destroy call must also say type=authenticated.",
  },
  {
    problem: "Password hashing was Nirbhor's main bottleneck under load",
    cause:
      "Argon2 is slow on purpose, and I was running it directly on the async event loop, so other requests had to wait. Moving it to asyncio.to_thread fixed it.",
  },
  {
    problem: "The Docker entrypoint script did not run correctly",
    cause:
      "The shebang line has to be the very first thing in the file. Not even a comment can come before it.",
  },
  {
    problem:
      "Shell scripts edited on Windows were a risk inside Linux containers",
    cause:
      "Windows line endings break shell scripts. A .gitattributes rule with eol=lf keeps them in Unix format.",
  },
  {
    problem: "EduTrack was slow on the first request",
    cause:
      "It looked like a connection pooling mistake. It was actually the NeonDB compute waking up from a cold start.",
  },
];

export const stories: { title: string; body: string; linkedin?: string }[] = [
  {
    title: "The security feature that slowed everyone down",
    body: `I built the backend for Nirbhor, a marketplace that connects people with local workers in Bangladesh. When I load tested it, the main bottleneck was not the geospatial search. It was password hashing.

Argon2 is deliberately expensive, which is what makes it good for passwords. But I was calling it straight from async code. While one password was being hashed, the event loop could not serve anyone else.

The fix was to move hashing into a worker thread with asyncio.to_thread. The lesson: writing async def does not make the work inside it non-blocking.`,
  },
  {
    title: "Error messages in two languages",
    body: `Nirbhor serves users in Bangla and English, so validation errors had to follow the user's language.

My first idea was to validate the request again, passing the language as context. It did nothing, because FastAPI had already validated the body before my route ran. My second idea was a custom dependency that did the validation itself. That broke the input forms in Swagger UI.

What worked was simpler than both. Validators raise plain English messages, and one global exception handler strips Pydantic's prefix and translates them. I stopped fighting the framework and translated at the exit.`,
  },
  {
    title: "When the bug is not in your code",
    body: `I wrote a weekly job that uses AI to summarise a worker's reviews. Its first real run failed.

The error was not about my prompt or my query. The API account simply had no credit. I moved the job to Gemini through Google AI Studio.

It reminded me that an external service is part of the system. It can run out, refuse or go down, and the rest of the app has to cope with that.`,
  },
  {
    title: "Looking past the backend",
    body: `Nirbhor was a three-person project. I owned the backend and database, and my teammates built the Flutter and web apps.

We had a list of broken things: automatic login, image uploads, availability settings, admin login restrictions and more. From the outside, several of them could easily be blamed on the API.

The causes turned out to be on the frontend side. Working through the list taught me to find where a request actually goes wrong before deciding whose bug it is.`,
  },
  { title: "", body: ``, linkedin: "" },
  { title: "", body: ``, linkedin: "" },
];

// Keys must match the project names exactly.
export const projectNotes: Record<
  string,
  { challenges: string[]; future: string[] }
> = {
  Nirbhor: {
    challenges: [
      "Designing for workers who may not have a smartphone, so hiring still happens over a normal phone call.",
      "Keeping slow Argon2 password hashing from blocking the async event loop.",
      "Showing validation errors in Bangla or English when FastAPI validates requests before the route runs.",
      "Making Alembic migrations work cleanly with PostGIS system tables and spatial indexes.",
      "Making sure only one provider can claim an urgent request.",
    ],
    future: [
      "Online payments through bKash and Nagad.",
      "OTP phone verification once SMS cost allows it.",
      "In-app chat between seekers and providers.",
      "Booking with a deposit to reduce no-shows.",
      "An earnings dashboard for providers.",
      "An approximate cost range on each provider profile, based on what seekers report paying.",
    ],
  },
  "EduTrack": {
    challenges: [
      "Controlling what admins, teachers and students can each see and do.",
      "Evolving the database schema safely through many Alembic migrations.",
      "Recording user actions in audit logs while masking sensitive data.",
      "Tracing a slow first request to a NeonDB cold start rather than a pooling problem."
],
    future: [
      "Add automated tests for login, permissions and marks.",
      "Share WebSocket notifications between server workers, for example with Redis pub/sub.",
      "Load pages lazily to shrink the first download."
],
  },
  "Trip Tailor BD": {
    challenges: [
      "Building separate dashboards for tourists, tour guides and admins.",
      "Connecting Firebase sign-in with JWT-protected API requests.",
      "Handling card payments with Stripe and linking them to bookings."
],
    future: [
      "Strengthen server-side authentication and role checks.",
      "Calculate and verify payment amounts on the server.",
      "Validate input and split the single server file into modules."
],
  },
  "EduVerse": {
    challenges: [
      "Modelling linked data: courses, faculty, enrolments, classes, attendance and grades.",
      "Giving admins, faculty and students different permissions.",
      "Keeping a large Express API organised by feature."
],
    future: [
      "Apply consistent permission checks to every route.",
      "Restrict CORS to the deployed frontend.",
      "Add request validation and automated tests."
],
  },
};
