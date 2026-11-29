// Legal page content. One source for the React pages and the prerender script.
// TODO: confirm the registered company name and registration/PAN number.
export const LEGAL_ENTITY = 'Kritech Solution';
export const LEGAL_EMAIL = 'info@kritechsolution.com';
export const LEGAL_ADDRESS = 'Butwal-11, Kalikanagar, Rupandehi, Lumbini Province, Nepal';
export const LEGAL_UPDATED = '29 November 2026';

const CONTACT_LINE = `${LEGAL_ENTITY}, ${LEGAL_ADDRESS}. Email: ${LEGAL_EMAIL}. Phone/WhatsApp: +977-9867756460.`;

export const LEGAL_PAGES = {
  '/privacy-policy': {
    key: 'privacyPolicy',
    label: 'Privacy Policy',
    title: 'Privacy Policy | Kritech Solution',
    description: 'How Kritech Solution collects, uses, shares and protects personal data from clients, website visitors and job applicants.',
    intro: `This policy explains how ${LEGAL_ENTITY} ("Kritech", "we", "us") handles personal data when you visit kritechsolution.com, contact us, book a call, apply for a job or work with us as a client.`,
    sections: [
      ['Who we are', [
        `${LEGAL_ENTITY} is a software, web and digital marketing company based in Nepal. We are the controller of the personal data described in this policy.`,
        `Contact: ${CONTACT_LINE}`
      ]],
      ['Data we collect', [
        'Contact and enquiry data: name, email address, phone or WhatsApp number, company, the service you ask about and your message.',
        'Job application data: name, contact details, portfolio or CV links and anything you choose to tell us.',
        'Booking data: when you book a call through Calendly, Calendly collects your name, email, chosen time and any answers you give, and shares them with us.',
        'Usage data: pages viewed, referring site, device and browser type, approximate location from IP address, collected through analytics cookies where enabled.',
        'Client project data: files, credentials and business data you share with us so we can deliver contracted work.'
      ]],
      ['How we use data', [
        'To reply to enquiries, prepare proposals and schedule calls.',
        'To deliver, support and invoice the services you contract.',
        'To assess job applications.',
        'To measure and improve the website and our marketing.',
        'To meet legal, tax and accounting duties, and to protect our rights.'
      ]],
      ['Legal basis', [
        'We process data to take steps before or under a contract with you, for our legitimate interests in running and growing the business, with your consent where required (for example, analytics cookies), and to comply with law.',
        'Where the EU/UK GDPR, Singapore PDPA, UAE PDPL, Thailand PDPA or a similar law applies to you, we handle your data in line with that law.'
      ]],
      ['Sharing', [
        'We do not sell personal data.',
        'We share data only with providers that help us operate: hosting and email providers, Google Analytics, Calendly, WhatsApp/Meta for messages you send there, and payment or accounting tools.',
        'We may disclose data when the law requires it, or to protect our rights, users or the public.'
      ]],
      ['International transfers', [
        'We are based in Nepal and some providers store data in other countries. When data leaves your country, we rely on the provider\'s contractual and security safeguards.'
      ]],
      ['Retention', [
        'Enquiries with no resulting project: up to 24 months.',
        'Client and invoice records: as long as tax and accounting law requires, normally up to 7 years.',
        'Job applications: up to 12 months, unless you ask us to delete them sooner.',
        'Client project data: deleted or returned within 90 days after the project ends, unless the contract says otherwise.'
      ]],
      ['Security', [
        'We use access control, encrypted connections (HTTPS) and least-privilege access to client systems. No method is fully secure, but we act quickly on any incident and notify affected people where the law requires.'
      ]],
      ['Your rights', [
        'Depending on where you live, you can ask to access, correct, delete or export your data, object to or restrict processing, and withdraw consent.',
        `Email ${LEGAL_EMAIL}. We reply within 30 days. You may also complain to your local data protection authority.`
      ]],
      ['Children', [
        'Our services are for businesses. We do not knowingly collect data from children under 16.'
      ]],
      ['Changes', [
        'We may update this policy. The date at the top shows the latest version.'
      ]]
    ]
  },

  '/terms-of-service': {
    key: 'termsOfService',
    label: 'Terms of Service',
    title: 'Terms of Service | Kritech Solution',
    description: 'Terms for using the Kritech Solution website and for software, web, SEO, marketing and remote team services.',
    intro: `These terms apply to your use of kritechsolution.com and to services from ${LEGAL_ENTITY}. A signed proposal, statement of work or contract overrides these terms where they conflict.`,
    sections: [
      ['Using the website', [
        'You may use this website to learn about our services and contact us. Do not misuse it: no attempts to break security, scrape at scale, send spam or upload malicious code.',
        'Website content is general information, not professional advice or a binding offer.'
      ]],
      ['Proposals and scope', [
        'Each project starts with a written proposal or statement of work that sets scope, deliverables, timeline and fees.',
        'Work outside the agreed scope is a change request. We estimate it and start only after your written approval.'
      ]],
      ['Fees and payment', [
        'Prices on the website are starting points. The final price is the one in your proposal.',
        'Unless agreed otherwise, invoices are due within 7 days. Fixed-scope projects normally need an advance before work starts. Monthly retainers and dedicated teams are billed in advance.',
        'We may pause work on overdue accounts after written notice. Fees exclude taxes, third-party licences, ad spend, hosting and domain costs unless stated.'
      ]],
      ['Client responsibilities', [
        'You provide timely feedback, content, access and approvals. Delays on your side may move the timeline.',
        'You confirm that you have the rights to all material you give us.'
      ]],
      ['Intellectual property', [
        'After full payment, you own the custom code, designs and content we create specifically for you.',
        'We keep ownership of our pre-existing tools, libraries and know-how, and grant you a perpetual licence to use them inside your deliverables. Open-source components stay under their own licences.',
        'Unless you ask us not to in writing, we may name you as a client and show non-confidential work in our portfolio.'
      ]],
      ['Confidentiality', [
        'Each party keeps the other\'s non-public information confidential and uses it only for the project. We sign a separate NDA on request.'
      ]],
      ['Results', [
        'We work to professional standards, but we cannot guarantee search rankings, traffic, ad performance or revenue, because third parties such as Google and Meta control those platforms.'
      ]],
      ['Warranty and support', [
        'We fix defects in delivered work that you report within 30 days of delivery, at no charge. Support after that is under a maintenance plan or at our hourly rate.'
      ]],
      ['Limitation of liability', [
        'To the extent the law allows, our total liability under a project is limited to the fees you paid for that project in the 3 months before the claim. We are not liable for indirect or consequential loss, lost profit or lost data.'
      ]],
      ['Termination', [
        'Either party may end a project with 14 days\' written notice, or immediately if the other party seriously breaches these terms. You pay for work done up to the end date.'
      ]],
      ['Governing law', [
        'These terms are governed by the laws of Nepal. Both parties will first try to settle disputes in good faith. If that fails, the courts of Rupandehi, Nepal have jurisdiction, unless the contract names another forum.'
      ]],
      ['Contact', [CONTACT_LINE]]
    ]
  },

  '/cookie-policy': {
    key: 'cookiePolicy',
    label: 'Cookie Policy',
    title: 'Cookie Policy | Kritech Solution',
    description: 'Which cookies and similar technologies kritechsolution.com uses, why, and how to control them.',
    intro: 'Cookies are small files a website stores in your browser. This policy explains which ones kritechsolution.com uses and how you can control them.',
    sections: [
      ['Essential storage', [
        'The site uses browser storage to remember basic settings and keep admin sessions working. The site does not work properly without it, so it does not need consent.'
      ]],
      ['Analytics cookies', [
        'Where enabled, we use Google Analytics 4 to count visits and see which pages help visitors. It sets cookies such as _ga and _ga_<id>, which last up to 2 years. Google processes this data under its own privacy policy.'
      ]],
      ['Third-party services', [
        'When you open Calendly to book a call, or WhatsApp, Facebook or Instagram from our links, those services may set their own cookies under their own policies.'
      ]],
      ['Your choices', [
        'You can block or delete cookies in your browser settings. Blocking analytics cookies does not affect how the site works.',
        'You can also opt out of Google Analytics with Google\'s browser add-on at tools.google.com/dlpage/gaoptout.'
      ]],
      ['Contact', [CONTACT_LINE]]
    ]
  }
};
