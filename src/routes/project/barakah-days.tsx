import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { getSeoHead } from '#/lib/seo'

export const Route = createFileRoute('/project/barakah-days')({
  head: () => ({
    ...getSeoHead({
      title: 'Barakah Days',
      description:
        'Barakah Days reminds you of the Islamic days and seasons when good deeds are multiplied. Support and privacy policy.',
      url: '/project/barakah-days',
      keywords: 'barakah days,islamic calendar,hijri,ramadan,app,privacy policy,support',
    }),
  }),
  component: BarakahDays,
})

const EMAIL = 'hi@ilhamwahabi.com'

function Card({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="mx-auto mt-8 max-w-3xl lg:mt-10">
      <h2
        id={id}
        className="scroll-mt-8 text-left text-sm font-semibold uppercase tracking-[0.28em] text-sky-600"
      >
        <a href={`#${id}`}>{title}</a>
      </h2>
      <div className="mt-6 space-y-5 rounded-[2rem] border border-slate-200/90 bg-white/95 p-6 text-left text-base leading-7 text-slate-700 shadow-md shadow-slate-300/40 md:p-8 md:text-lg md:leading-8">
        {children}
      </div>
    </section>
  )
}

function Question({ q, children }: { q: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-semibold text-slate-950">{q}</h3>
      <p className="mt-1">{children}</p>
    </div>
  )
}

function BarakahDays() {
  return (
    <main className="py-10 lg:py-16">
      <section className="mx-auto max-w-3xl text-center">
        <img
          src="/projects/barakah-days-icon.png"
          alt="Barakah Days app icon"
          width={96}
          height={96}
          className="mx-auto rounded-[1.6rem] shadow-md shadow-slate-300/60"
        />
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.28em] text-sky-600">
          iPhone app
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
          Barakah Days
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 lg:text-lg lg:leading-8">
          Barakah Days shows and reminds you of the Islamic days and seasons when good deeds are
          multiplied, from Ramadan and the first ten days of Dhul Hijjah to the White Days, Mondays
          and Thursdays, and Fridays. Each day explains why it matters, with the Qur'an verse or
          hadith behind it and suggested deeds. Available in English, Indonesian, Arabic, Urdu,
          Bengali, Malay, Turkish and French.
        </p>
        <nav className="mt-6 flex justify-center gap-6 text-sm font-semibold text-sky-700">
          <a href="#support">Support</a>
          <a href="#privacy">Privacy policy</a>
        </nav>
      </section>

      <Card id="support" title="Support">
        <p>
          For questions, problems or suggestions, email{' '}
          <a href={`mailto:${EMAIL}`} className="font-semibold text-slate-950 underline underline-offset-4">
            {EMAIL}
          </a>
          . Please mention your iPhone model, iOS version and the app's language. I usually reply within a
          few days.
        </p>
        <Question q="The Hijri date is one day off for my country.">
          Barakah Days uses the Umm al-Qura calendar. If your country starts the month on a different day,
          open Settings in the app and adjust the Hijri date by up to two days either way.
        </Question>
        <Question q="I don't get reminders.">
          Check that notifications for Barakah Days are allowed in the iPhone's Settings, and that the day is
          turned on in the app's Settings. Days you turn off get no reminders.
        </Question>
        <Question q="How do I restore Barakah Days Pro on a new iPhone?">
          Sign in with the same Apple Account, open Settings in the app and tap Restore purchase. Pro is a
          one-time purchase, so there is nothing to renew or cancel.
        </Question>
        <Question q="Where do the translations come from?">
          Qur'an verses use published translations in each language. Hadith are translated directly from the
          Arabic shown in the app. If you notice a mistake in a translation, please email me.
        </Question>
      </Card>

      <Card id="privacy" title="Privacy policy">
        <p className="text-sm text-slate-500">Last updated 20 December 2026</p>
        <p>
          Barakah Days does not collect, store or share any personal data. There is no account, no sign-in,
          no advertising, no analytics and no tracking.
        </p>
        <Question q="Data on your iPhone">
          Your settings (language, reminder time, Hijri adjustment, the days you turn on or off and your
          personal deed lists) are saved only on your iPhone, so the app and its widgets can use them. They
          are never sent to me or anyone else, and deleting the app deletes them.
        </Question>
        <Question q="Reminders">
          Reminders are local notifications scheduled on your iPhone. No server is involved.
        </Question>
        <Question q="Purchases">
          Barakah Days Pro is bought through the App Store and handled entirely by Apple. I don't receive your
          name, email or payment details. Apple's privacy policy applies to the purchase.
        </Question>
        <Question q="Children">
          The app collects no data from anyone, including children.
        </Question>
        <Question q="Changes and contact">
          If this policy changes, the new version will be posted on this page with a new date. Questions about
          privacy can be sent to{' '}
          <a href={`mailto:${EMAIL}`} className="font-semibold text-slate-950 underline underline-offset-4">
            {EMAIL}
          </a>
          .
        </Question>
      </Card>
    </main>
  )
}
