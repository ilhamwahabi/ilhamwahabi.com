# Analytics for ilhamwahabi.com

## Questions to answer in PostHog

Use the [website project](https://us.posthog.com/project/424645/web) and start
with the first full day after deployment. The [existing dashboard](https://us.posthog.com/project/424645/dashboard/1586017)
includes older contact events.

- **Which pages lead to inquiries?** Build two same-session funnels starting
  with `$pageview`, followed by `contact_email_clicked` or
  `consultation_link_clicked`. Break down by session entry pathname or
  referring domain. Add `contact_section_viewed` as an intermediate step
  to see whether visitors reached the contact card.
- **Which articles do people reach the end of?** Start with a `$pageview` on
  the article URL and end with `blog_end_reached` for its slug. This includes
  readers who arrive directly from search. A visitor can scroll past the text.
- **Where do people discover projects?** Compare `project_link_opened` by
  `project_name` and `location` (`selected_work` or `projects_page`).
  Compare click rates against pageviews of the corresponding page.
- **How many consultation requests get approved?** Count unique booking IDs
  across `consultation_requested` and `consultation_confirmed` in a separate
  funnel with enough time for host approval. A booking can reach both steps.
  These counts cover the whole Cal.com event type, including other sources.
  They do not establish a visitor-level conversion rate from website clicks.

## Measurement details

Contact views and article ends fire when at least half the contact card or
bottom share area is visible, once per mount or article change. Email clicks
indicate intent. The site cannot verify that someone sent the message.

Historical `contact_meeting_booked` and `home_cta_clicked` with
`cta=book_paid_1_1` recorded link clicks. Exclude them from confirmed booking
counts. Avoid adding PostHog autocaptures to explicit click counts.

The browser uses PostHog's automatic pageviews and the Nitro `/ingest` proxy.
Development capture is opted out by default. Other events include
`home_cta_clicked`, `blog_post_clicked`, `blog_language_filter_applied`,
`blog_topic_filter_applied`, `rss_feed_clicked`, `talk_slides_opened`,
`project_github_clicked`, and `social_link_clicked`.

## Activate booking events

1. Keep `VITE_PUBLIC_POSTHOG_PROJECT_TOKEN` and `VITE_PUBLIC_POSTHOG_HOST`
   available at build time and in the server runtime. Set a random
   `CAL_WEBHOOK_SECRET` on the server only and deploy.
2. In [Cal.com webhooks](https://cal.com/help/webhooks), configure the
   `ilham-wahabi/1-1` event type with the same secret. Use the default payload
   and subscribe to Booking Requested and Booking Created at
   `https://www.ilhamwahabi.com/api/cal-webhook`.
3. Verify the next real request and approval in PostHog. Only a
   `BOOKING_CREATED` event with status `ACCEPTED` counts as confirmation.
   The endpoint ignores cancellations and reschedules. Confirmed counts
   measure approvals, regardless of later cancellation or attendance.
4. Check [booking source tags in Cal.com](https://cal.com/help/bookings/utm-tracking)
   for `utm_source=ilhamwahabi.com`, `utm_medium=referral` and
   `utm_campaign=consultation`.

The webhook verifies the signature over the raw body. It uses a hashed
booking UID as the PostHog distinct ID and a stable event UUID for retries.
It excludes names, emails, notes, and meeting links. No visitor ID is sent
to Cal.com. Without the secret, the endpoint returns 503 and browser
tracking remains independent.

Run `node --test tests/cal-webhook.test.mjs` with Node 22.18+ for local
tests using mock ingestion.
