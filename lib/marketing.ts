export const featureCatalog = [
  {
    slug: "daily-ai-summaries",
    icon: "✧",
    name: "Daily AI summaries",
    headline: "Review the work visible in screenshots",
    description:
      "With AI enabled, admins get a daily summary of sampled screenshots from the Windows tracker.",
    steps: [
      "Enable AI for the employee.",
      "Track a project in the Windows app.",
      "Compare the summary with the original captures.",
    ],
    question: "Does the summary cover every task?",
    answer:
      "No. Calls, offline work and tasks between captures can be missing. Check with the employee if you need more detail.",
  },
  {
    slug: "time-tracking",
    icon: "◷",
    name: "Project timer",
    headline: "Track time in a browser or on Windows",
    description:
      "Choose a project and start the timer. When you stop, ClockMetric adds the session to your timesheet.",
    steps: [
      "Open Timer in your personal dashboard.",
      "Choose an active project and press Start.",
      "Press Stop before changing projects.",
    ],
    question: "Can admins track their own hours?",
    answer:
      "Yes. Working Admins can switch to My Dashboard to track time and back to Admin Dashboard to review the team.",
  },
  {
    slug: "screenshots",
    icon: "▧",
    name: "Automatic screenshots",
    headline: "Review a Windows session by hour",
    description:
      "During a running Windows timer, ClockMetric takes screenshots at random intervals. The browser timer records time only.",
    steps: [
      "Explain screenshot capture to your team.",
      "Start a project timer in the Windows app.",
      "Choose an employee and hour to review captures.",
    ],
    question: "What happens when the timer stops?",
    answer:
      "The tracker stops taking screenshots. Previously captured images remain available for review until removed.",
  },
  {
    slug: "keyboard-activity",
    icon: "⌁",
    name: "Keyboard and mouse activity",
    headline: "Review activity in 15-minute intervals",
    description:
      "The Windows tracker groups keyboard and mouse activity into 15-minute intervals while the timer runs.",
    steps: [
      "Start the Windows timer.",
      "Open Activities and select an employee.",
      "Expand an hour to review its intervals.",
    ],
    question: "Does a quiet interval mean someone stopped working?",
    answer:
      "No. Reading, planning or attending a meeting may involve very little keyboard or mouse activity.",
  },
  {
    slug: "projects",
    icon: "▤",
    name: "Project management",
    headline: "Assign people to projects",
    description:
      "Create projects, assign employees and disable finished projects to prevent new sessions.",
    steps: [
      "Create a project in the admin dashboard.",
      "Assign the people working on it.",
      "Open Reports to see hours by project.",
    ],
    question: "Can someone work on multiple projects?",
    answer:
      "Yes. Stop the current session and choose the next assigned project before starting again.",
  },
  {
    slug: "reports",
    icon: "▥",
    name: "Timesheets and reports",
    headline: "Compare project hours over time",
    description:
      "Review weekly timesheets by employee and compare project totals for the week, month or lifetime of a project.",
    steps: [
      "Open Team Timesheet and select an employee.",
      "Use Previous to review an earlier week.",
      "Open a project in Reports for a breakdown by employee.",
    ],
    question: "How are hours added?",
    answer:
      "The timer updates the timesheet automatically. Employees can review their own entries in My Timesheet.",
  },
  {
    slug: "admin-dashboard",
    icon: "▦",
    name: "Admin dashboard",
    headline: "Review your team’s week",
    description:
      "See who is tracking time, compare weekly hours and open individual timesheets from your browser.",
    steps: [
      "Sign in as an admin.",
      "Review the weekly hours chart.",
      "Open Team Timesheet for a closer look.",
    ],
    question: "Can I use the dashboard on a Mac?",
    answer:
      "Yes. The web dashboard works in a browser. Automatic screenshots and activity tracking require the Windows app.",
  },
  {
    slug: "leave-management",
    icon: "☼",
    name: "Leave requests",
    headline: "Review leave before planning the week",
    description:
      "Employees can request time off and admins can review the dates and approve or decline requests.",
    steps: [
      "Submit a request under Leave.",
      "Check the dates in Approvals.",
      "Review the updated status.",
    ],
    question: "Where can employees check their requests?",
    answer:
      "Open Leave in the personal dashboard to see the status of a request.",
  },
  {
    slug: "employee-management",
    icon: "♙",
    name: "Employee management",
    headline: "Manage roles and weekly targets",
    description:
      "Invite employees, set weekly hours and give Working Admins access to both personal and team dashboards.",
    steps: [
      "Invite an employee to your workspace.",
      "Set their weekly hours and assign a project.",
      "Review tracked hours against their target in Reports.",
    ],
    question: "Who can promote a Working Admin?",
    answer:
      "The workspace owner or a super admin can promote an employee. Their existing billing plan still applies.",
  },
  {
    slug: "desktop-tracker",
    icon: "▣",
    name: "Windows tracker",
    headline: "Record desktop sessions by project",
    description:
      "Use the Windows app for time tracking with automatic screenshots and keyboard and mouse activity.",
    steps: [
      "Install the Windows app and sign in.",
      "Select an assigned project and start tracking.",
      "Stop the timer when you finish.",
    ],
    question: "Can I track time without installing the app?",
    answer:
      "Yes. Use the browser timer for time tracking only. It does not record screenshots or keyboard and mouse activity.",
  },
] as const;
export type FeatureSlug = (typeof featureCatalog)[number]["slug"];
export const faqs = [
  [
    "Can I track time without screenshots?",
    "Yes. The browser timer records project time only. The Windows app captures screenshots and measures keyboard and mouse activity while the timer is running.",
  ],
  [
    "Can an admin also track time?",
    "Yes. A Working Admin can switch between My Dashboard for personal time tracking and Admin Dashboard for team reports.",
  ],
  [
    "What does the AI summary cover?",
    "It describes work visible in sampled Windows screenshots for people with AI enabled. It can miss tasks between captures and does not assess work quality.",
  ],
  [
    "How much does the trial cost?",
    "The first 14 days are free. Monthly pricing after the trial is A$10 per person without AI or A$13 with AI.",
  ],
  [
    "Can I review hours for one project?",
    "Yes. In Reports, choose Weekly, Monthly or Lifetime. Select the project to see each person’s hours.",
  ],
] as const;
