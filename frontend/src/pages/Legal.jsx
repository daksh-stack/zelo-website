import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/usePageMeta';
import { CONTACT_EMAIL } from '../data/siteData';

function LegalShell({ eyebrow, title, children }) {
  return (
    <>
      <section className="page-hero">
        <div className="site-wrap" style={{ maxWidth: 860 }}>
          <p className="site-eyebrow">{eyebrow}</p>
          <h1 style={{ fontSize: 'clamp(2rem, 4.4vw, 3.2rem)' }}>{title}</h1>
          <p className="site-lede" style={{ marginTop: 16 }}>Effective 18 December 2026.</p>
        </div>
      </section>
      <section className="site-section site-section--line" style={{ paddingTop: 24 }}>
        <div className="site-wrap" style={{ maxWidth: 860 }}>
          <div className="prose">{children}</div>
        </div>
      </section>
    </>
  );
}

const mail = <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--orange-hover)', fontWeight: 600 }}>{CONTACT_EMAIL}</a>;

export function Privacy() {
  usePageMeta(
    'Privacy Policy — ZeloAI',
    'How ZeloAI handles information when you contact us from this website.',
    '/privacy',
  );
  return (
    <LegalShell eyebrow="Legal" title="Privacy Policy">
      <p>
        This policy explains, in plain language, what happens to information connected with
        zelo.co.in. The short version: <strong>this is a frontend-only website. It does not
        send, receive or store enquiry submissions, and no database or analytics service is
        configured in this project.</strong> If that ever changes, this policy will be updated
        before the change goes live.
      </p>
      <h2>Enquiries — nothing is transmitted by this site</h2>
      <p>
        The <Link to="/contact" style={{ color: 'var(--orange-hover)', fontWeight: 600 }}>contact page</Link> helps
        you compose an enquiry in your browser. It only leaves your device if you choose to send
        it yourself — by pressing Send in your own email app (the page opens a prefilled email
        to {mail}), or by copying the text and pasting it into a message you send. Until you do
        that, we receive nothing and nothing is stored.
      </p>
      <p>
        If you do email us, we receive the details you include (for example your name, email
        address, company, preferred audit slot and message) in our mailbox. We use them only to
        reply to your enquiry, confirm or rearrange a call, and discuss working together. We do
        not sell personal information, and we do not add you to unrelated marketing without your
        consent.
      </p>
      <h2>Analytics, cookies and technical data</h2>
      <p>
        No analytics, advertising or tracking tools are configured in this website project, and
        the site sets no cookies of its own. Our hosting provider may process basic technical
        information (such as IP address and browser type) in server logs to deliver pages and
        keep the service secure, under its own privacy terms.
      </p>
      <h2>Retention</h2>
      <p>
        The only enquiry records we hold are emails actually received. We keep them for as long
        as needed to handle the enquiry and any resulting business relationship, then delete
        them. There is no website enquiry database to retain records in.
      </p>
      <h2>Your choices</h2>
      <p>
        To access, correct or delete personal information in emails you have sent us, or to
        withdraw consent for follow-up, email {mail} from the address you wrote from. (Please
        don’t use the contact form for this — it cannot transmit requests.) We will respond
        within a reasonable time, subject to legal requirements.
      </p>
      <h2>Security</h2>
      <p>
        The site is served over HTTPS. Email itself is not end-to-end encrypted, so please don’t
        include sensitive personal or financial details in an enquiry. No method of transmission
        or storage is completely secure.
      </p>
      <h2>Changes</h2>
      <p>
        We may update this policy as the business and site evolve — in particular if a backend,
        database or analytics is ever added. Material changes will be reflected here with a new
        effective date. This page should be reviewed against ZeloAI’s registered legal entity
        details before being relied upon as a formal legal document.
      </p>
    </LegalShell>
  );
}

export function Terms() {
  usePageMeta(
    'Terms of Use — ZeloAI',
    'Terms governing use of the ZeloAI website.',
    '/terms',
  );
  return (
    <LegalShell eyebrow="Legal" title="Terms of Use">
      <p>
        By using zelo.co.in, you agree to these terms. If you do
        not agree, please do not use the site.
      </p>
      <h2>The website</h2>
      <p>
        This website describes ZeloAI’s services — AI automation, websites and apps, and
        Instagram &amp; Facebook advertising systems. Content is provided for general
        information and does not constitute a binding offer. Any engagement will be governed by
        a separate written agreement covering scope, fees and timelines.
      </p>
      <h2>Audit requests are not confirmed bookings</h2>
      <p>
        The contact page lets you choose a <em>preferred</em> date and time and compose an email
        request. Nothing is booked until we reply by email confirming the slot. Please don’t
        rely on a preferred slot until you receive that confirmation.
      </p>
      <h2>Demo, calculator and figures are illustrative</h2>
      <p>
        The Live Demo agent, the ROI calculator, hero illustrations and similar visuals are
        simulations. Their outputs are illustrative estimates based on the inputs and
        assumptions shown — not guarantees, quotes or promises of results. Case-study figures
        are presented as published for those engagements; your results will differ depending on
        your market, offer, budget and operations.
      </p>
      <h2>No guaranteed outcomes</h2>
      <p>
        We design systems to improve lead response, follow-up and conversion, but business
        outcomes depend on many factors outside our control. Nothing on this site guarantees
        specific revenue, lead volumes or advertising results.
      </p>
      <h2>Intellectual property</h2>
      <p>
        Site content, branding and software belong to ZeloAI or its licensors and may not be
        copied or reused commercially without permission. Articles in our Insights section may
        be shared with attribution and a link back to the original.
      </p>
      <h2>Acceptable use</h2>
      <p>
        Do not send unlawful, misleading or harmful content to us; do not attempt to disrupt,
        scrape at abusive volume, or gain unauthorised access to our systems.
      </p>
      <h2>Liability</h2>
      <p>
        The site is provided “as is”. To the extent permitted by law, ZeloAI is not
        liable for indirect or consequential losses arising from use of the site. Nothing in
        these terms limits liability that cannot be limited by law.
      </p>
      <h2>Changes</h2>
      <p>
        We may update these terms as services evolve; continued use after changes means you
        accept the updated terms. This page should be reviewed against ZeloAI’s registered
        legal entity details and governing-law requirements before being relied upon as a
        formal legal document.
      </p>
    </LegalShell>
  );
}
