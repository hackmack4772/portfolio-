# Portfolio administration

The dashboard is loaded only from `/admin`. Firebase Authentication proves identity; an explicit `admin: true` custom claim grants access. Firestore and Storage rules enforce authorization independently of the UI. Public content lives in `content/about`, `content/contact`, `skills`, and `hackmack/user_projects/projectsData`. Admin-only colour settings are stored at `settings/colors`. See root README for owner provisioning, emulator tests and deployment sequencing.
