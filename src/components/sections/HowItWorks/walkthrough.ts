export const steps = [
  {
    title: 'Connect your environment',
    description:
      'Give Moko read-only access to your repositories, cloud infrastructure and databases.',
    result: 'Map the production environment',
    detail:
      'The portal uses a database for customer records and cloud storage for uploaded documents. Moko reads the configuration without changing it.',
  },
  {
    title: 'Monitor for changes',
    description:
      'Moko’s context graph maps how your systems connect. When something changes, Moko traces what else it could affect.',
    result: '09:17 · Storage policy changed',
    detail:
      'Someone enabled public read access in the cloud console. The graph connects the changed storage policy to the portal’s uploaded files. No deployment occurred.',
  },
  {
    title: 'Understand the risk',
    description:
      'See which resources are exposed, who can access them and why the risk matters to your business.',
    result: 'High · Customer documents exposed',
    detail:
      'Anyone with a file link could read a document without signing in. The database remains private. Whether anyone downloaded a file is unknown.',
  },
  {
    title: 'Get remediation guidance',
    description:
      'Moko explains what to change and how to verify it. Your team stays in control of every fix.',
    result: 'Remediation guidance · Open',
    actions: [
      'Remove public read access from cloud storage.',
      'Restrict reads to the portal service.',
      'Test that anonymous access fails and authorized downloads still work.',
    ],
  },
] as const

export const lastStep = steps.length - 1
export const stepDuration = 8000

type Playback = { index: number; playing: boolean }
type Action = { type: 'select'; index: number } | { type: 'next' | 'toggle' | 'tick' | 'pause' }

export function playback(state: Playback, action: Action): Playback {
  const { index, playing } = state
  switch (action.type) {
    case 'select':
      return { index: action.index, playing: false }
    case 'next':
      return { index: (index + 1) % steps.length, playing: false }
    case 'pause':
      return { index, playing: false }
    case 'toggle':
      return { index: index === lastStep ? 0 : index, playing: !playing }
    case 'tick':
      if (!playing || index === lastStep) return state
      return { index: index + 1, playing: index + 1 < lastStep }
  }
}
