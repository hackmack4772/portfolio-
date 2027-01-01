// Public, simplified examples based on the projects listed in the portfolio.
const studies = [
  {
    path: "/api-access",
    match: /enterprise loyalty/i,
    headline: "Making access checks repeatable across ~90 APIs",
    challenge: "Permissions had to stay consistent across services as endpoints and roles changed.",
    outcome: "I built an automated authorization check that replaced repeated manual checks across roughly 90 APIs.",
    flow: [
      ["Request", "A test case pairs a user role with an operation, such as reading or editing a campaign."],
      ["Policy", "Each service checks whether the role permits that operation in the selected club."],
      ["Verify", "The check compares the response with the expected decision. An unexpected approval needs investigation just as much as an unexpected denial."]
    ]
  },
  {
    match: /syki.*(marketing|website|console)/i,
    headline: "Giving moderators direct control over the app",
    challenge: "The team needed to change what users see without waiting for a new release.",
    outcome: "I helped build an admin console where the team can moderate content and change feature flags without writing code.",
    flow: [
      ["Console", "A moderator selects a feature and changes its availability."],
      ["API", "The admin service saves the setting separately from the app release."],
      ["App", "The client reads the setting to decide whether to show the feature. This keeps routine changes out of the release cycle."]
    ]
  },
  {
    match: /sykii?.*(app|social)/i,
    headline: "Sending a message without exposing the sender",
    challenge: "The app needed to reach an intended contact while keeping the sender anonymous to the recipient.",
    outcome: "I built the React Native client and Node.js backend for account access, contact discovery and anonymous messaging.",
    flow: [
      ["Contacts", "The sender locates a contact and writes a message in the mobile app."],
      ["Service", "The service authenticates the session and handles delivery to the selected account."],
      ["Inbox", "The recipient sees the confession without the sender’s name. Account authentication and what the recipient sees are separate concerns."]
    ]
  },
  {
    path: "/live-streaming",
    match: /rive streaming/i,
    headline: "Playing a live broadcast in React",
    challenge: "The broadcast arrived as an RTMP stream that the web player needed in a browser-friendly format.",
    outcome: "I reduced streaming latency by 20% by converting RTMP to HLS on Nginx and playing the stream in React.",
    flow: [
      ["RTMP", "A broadcaster sends a continuous feed to the ingest server."],
      ["Nginx", "The server packages the feed as media segments and updates an HLS playlist."],
      ["Player", "The React player follows the playlist to load new segments as the broadcast continues."]
    ]
  }
];

export function findStudy(title) {
  return studies.find(study => study.match.test(title));
}
