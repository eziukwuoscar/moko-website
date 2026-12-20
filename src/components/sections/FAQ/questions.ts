export const questions = [
  {
    question: 'What access does Moko need?',
    answer: [
      'Moko only needs read-only access to the repositories, cloud infrastructure and databases you connect. Moko can review your setup without permission to edit your code, change settings or write to your database.',
    ],
  },
  {
    question: 'How does Moko build a context graph?',
    answer: [
      'Think of it as a map of your application. Moko uses settings and permissions to connect the dots. For example, your portal’s configuration identifies where it saves uploaded files. The storage policy shows who can read them. Together, those details help Moko explain which files a permission change could expose.',
    ],
  },
  {
    question: 'Can Moko help after we deploy?',
    answer: [
      'Yes. A new feature or integration can introduce risk before launch, and a settings change can create risk long after launch. If someone makes your file storage public through the cloud console, Moko can flag the exposure even when no one has deployed new code.',
    ],
  },
  {
    question: 'Does Moko fix issues for us?',
    answer: [
      'No. Moko helps you assess changes the way a security engineer would. It explains what changed, what could go wrong and how to address it. Your team gets a remediation plan with steps to make the change and check that it worked. You decide when to apply it.',
    ],
  },
  {
    question: 'How is Moko different from Wiz?',
    answer: [
      'Wiz is a comprehensive cloud security platform. Moko helps growing companies secure their infrastructure before they have a dedicated security team.',
      'When you add a feature, connect a new integration or change your infrastructure, Moko explains what changed, which risks you’ve introduced and how your team can address them.',
      'With read-only access and pay-as-you-go pricing, you can get started on your own terms.',
    ],
  },
  {
    question: 'How does pricing work?',
    answer: [
      'Moko is pay as you go. Add prepaid credits whenever you want. Your usage draws down your balance, and you choose when to top up.',
    ],
  },
]
