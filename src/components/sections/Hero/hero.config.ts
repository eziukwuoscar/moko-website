export const hero = {
  badge: 'Proactive security for the AI era',
  headline: 'Stay ahead of risk',
  continuation: 'as you',
  states: [
    {
      word: 'build.',
      message: 'Identify security risks introduced as you ship new features.',
    },
    {
      word: 'scale.',
      message: 'Stay ahead of the risks that grow with your business.',
    },
    {
      word: 'deploy.',
      message: 'Catch security risks before changes reach production.',
    },
    {
      word: 'integrate.',
      message: 'Uncover hidden risks introduced by new tools and connections.',
    },
    {
      word: 'automate.',
      message: 'Understand the risks introduced by AI agents and workflows.',
    },
  ],
  form: {
    label: 'Work email',
    placeholder: 'Your work email',
    submit: 'Get a demo',
    sending: 'Sending…',
    unavailable: 'Demo requests are unavailable. No email is collected.',
    feedback: {
      missing: 'Enter your work email.',
      invalid: 'Enter a valid email address.',
      disconnected: 'Your email was not sent. Demo requests are unavailable.',
      rateLimited: 'Too many requests. Please try again later.',
      failed: 'We couldn’t confirm your request. Please try again.',
    },
    success: 'Thanks for your interest in Moko. Our team will be in touch.',
    schedule: 'Schedule a meeting',
  },
  preview: 'Moko dashboard preview',
} as const
