import { Link } from 'react-router-dom';
import { } from '../../components/site/SiteLayout';
import { usePageMeta } from '../../components/site/usePageMeta';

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

export function Privacy() {
  usePageMeta(
    'Privacy Policy — Zelo',
    'How Zelo collects, uses and protects information submitted through this website and the Zelo platform.',
    '/privacy',
  );
  return (
    <LegalShell eyebrow="Legal" title="Privacy Policy">
      <p>
        This policy explains what information Zelo collects through zelo.co.in, why, and the
        choices you have. It is written in plain language; if anything is unclear, contact us
        through the <Link to="/contact" style={{ color: 'var(--accent)' }}>enquiry form</Link>.
      </p>
      <h2>Information we collect</h2>
      <p>
        <strong>Enquiries.</strong> When you submit the contact form we collect your name, email
        address, optional company name, the service you are interested in, an optional budget
        range, and your message. We use this only to respond to your enquiry and discuss working
        together.
      </p>
      <p>
        <strong>Platform accounts.</strong> If you create an account on the Zelo learning
        platform, we store the account details and learning activity needed to provide the
        service (for example your roadmap, tasks, progress and streaks).
      </p>
      <p>
        <strong>Technical data.</strong> Like most websites, our hosting and analytics providers
        may process basic technical information such as pages visited, device/browser type and
        approximate location derived from IP address, in aggregate, to keep the site working and
        understand usage.
      </p>
      <h2>How we use it</h2>
      <p>
        To reply to enquiries, provide and improve the platform, maintain security, and comply
        with legal obligations. We do not sell personal information. We do not use enquiry
        details for unrelated marketing without your consent.
      </p>
      <h2>Sharing</h2>
      <p>
        We share information only with service providers who help us operate (for example hosting,
        database and analytics providers), under obligations to protect it, or where required by
        law.
      </p>
      <h2>Retention</h2>
      <p>
        Enquiry records are kept for as long as needed to handle the enquiry and any resulting
        business relationship, then deleted or anonymised. Account data is kept while your
        account is active.
      </p>
      <h2>Your choices</h2>
      <p>
        You may ask us to access, correct or delete personal information we hold about you, or
        withdraw consent for enquiry follow-up, by contacting us through the enquiry form. We
        will respond within a reasonable time, subject to legal requirements.
      </p>
      <h2>Security</h2>
      <p>
        We use reasonable technical and organisational measures — including encrypted transport
        (HTTPS), access controls and input validation — to protect information. No method of
        transmission or storage is completely secure, and we cannot guarantee absolute security.
      </p>
      <h2>Changes</h2>
      <p>
        We may update this policy as the business and site evolve. Material changes will be
        reflected here with a new effective date. This page should be reviewed against Zelo’s
        registered legal entity details before being relied upon as a formal legal document.
      </p>
    </LegalShell>
  );
}

export function Terms() {
  usePageMeta(
    'Terms of Use — Zelo',
    'Terms governing use of the Zelo website and learning platform.',
    '/terms',
  );
  return (
    <LegalShell eyebrow="Legal" title="Terms of Use">
      <p>
        By using zelo.co.in or the Zelo learning platform, you agree to these terms. If you do
        not agree, please do not use the site.
      </p>
      <h2>The website</h2>
      <p>
        This website describes Zelo’s services — AI automation, websites and apps, and Instagram
        &amp; Facebook advertising systems. Content is provided for general information and does
        not constitute a binding offer. Any engagement will be governed by a separate written
        agreement covering scope, fees and timelines.
      </p>
      <h2>No guaranteed outcomes</h2>
      <p>
        We design systems to improve lead response, follow-up and conversion, but business
        outcomes depend on many factors outside our control. Nothing on this site guarantees
        specific revenue, lead volumes or advertising results.
      </p>
      <h2>The learning platform</h2>
      <p>
        Platform accounts are for your personal use. You are responsible for keeping your login
        credentials secure and for activity under your account. Do not misuse the platform,
        attempt to access other users’ data, or interfere with its operation.
      </p>
      <h2>Intellectual property</h2>
      <p>
        Site content, branding and software belong to Zelo or its licensors and may not be copied
        or reused commercially without permission. Articles in our Insights section may be shared
        with attribution and a link back to the original.
      </p>
      <h2>Acceptable use</h2>
      <p>
        Do not submit unlawful, misleading or harmful content through our forms; do not attempt
        to disrupt, scrape at abusive volume, or gain unauthorised access to our systems.
      </p>
      <h2>Liability</h2>
      <p>
        The site and platform are provided “as is”. To the extent permitted by law, Zelo is not
        liable for indirect or consequential losses arising from use of the site. Nothing in
        these terms limits liability that cannot be limited by law.
      </p>
      <h2>Changes</h2>
      <p>
        We may update these terms as services evolve; continued use after changes means you accept
        the updated terms. This page should be reviewed against Zelo’s registered legal entity
        details and governing-law requirements before being relied upon as a formal legal
        document.
      </p>
    </LegalShell>
  );
}
