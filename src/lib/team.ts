/** The four people behind HelpingHand. The Team page and the footer's Contact list both read this.
    The homepage (index.html) carries a hand-built copy of the footer: change both together.

    Names and roles as on the team poster; emails as Lingbo gave them on 2026-11-18. `bio` and
    `photo` (a path under public/) are filled in as each person sends theirs; until then the
    Team page shows initials and says so.

    `made` is one line on what the person made, on the Team page since 2026-11-29. Each is taken
    from what docs/README.md records as that person's work and from nothing else: Billy's
    Lesson 1 ("Lesson 1 is Billy's"; its title is his), Golam's homepage and its scroll-driven
    hand, Clarence's finger simulator for Lesson 1 (his pull request 5, which is not the
    Simulator on this site: the team built that one afterwards), and Lingbo's CAD of the hand
    and this branch, "the whole new site". Nobody on the team has confirmed the four lines
    yet: they are Lingbo's to check with the others. A bio is still each person's own to send.
    Since 2026-11-30 the line is body text (17 px, black) on its own row under the name and the
    address, where it has the whole 513 px of the row at 1440 px wide: the longest, Lingbo's,
    is about 390 px. Keep a new line under that, or it breaks in two. */
export type Member = { name: string; role: string; email: string; made?: string; bio?: string; photo?: string };

export const team: Member[] = [
  { name: 'Billy Jin', role: 'Programming Lead', email: 'billyjin@gmail.com', made: 'Wrote Lesson 1, Build a Finger.' },
  { name: 'Golam Khan', role: 'Design Lead', email: 'gkhan@gmail.com', made: 'Built the homepage and its moving hand.' },
  { name: 'Clarence Li', role: 'Circuitry Lead', email: 'clarenceli@gmail.com', made: 'Built the team’s first finger simulator.' },
  { name: 'Lingbo Zhang', role: 'Project Manager', email: 'lingbo.zhang@gmail.com', made: 'Designed the hand and built the rest of this site.' },
];

/** Where "Request a kit" goes: all four people, so no one's address stands alone. A mailto link
    lists them with commas, as the standard says. Classic Outlook may need its "commas separate
    recipients" setting to split the list. */
export const CONTACT_EMAILS = team.map((m) => m.email).join(',');
