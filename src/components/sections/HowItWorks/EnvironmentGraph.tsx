import { Cloud, Database, Files, Folder, GitBranch, Link2, type LucideIcon } from 'lucide-react'
import styles from './HowItWorks.module.css'

type NodeProps = {
  className?: string
  icon: LucideIcon
  label: string
  hint: string
  affected?: boolean
}

function Resource({ icon: Icon, label, hint, affected, className = '' }: NodeProps) {
  return (
    <div className={`${styles.node} ${className}`} data-affected={affected || undefined}>
      <Icon size={21} strokeWidth={1.6} />
      <div>
        <span className="block font-medium">{label}</span>
        <span className={styles.hint}>{hint}</span>
      </div>
    </div>
  )
}

function Connection({ path, active = false }: { path: string; active?: boolean }) {
  return (
    <>
      <path className={styles.edge} d={path} />
      {active && <path className={styles.trace} d={path} pathLength="1" />}
    </>
  )
}

export function EnvironmentGraph({ index }: { index: number }) {
  const changed = index >= 1
  const exposed = index >= 2
  const access = exposed
    ? 'A public link now allows access to uploaded documents.'
    : changed
      ? 'Storage now permits public reads.'
      : 'File storage is private.'

  return (
    <div
      className={styles.graph}
      data-baseline={index === 0}
      role="img"
      aria-label={`The portal repository connects to the cloud app. The app uses a private database and file storage for uploaded documents. ${access}`}
    >
      <Resource icon={GitBranch} label="Repository" hint="Portal code" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <Connection path="M0 50 H100" />
      </svg>
      <Resource className={styles.app} icon={Cloud} label="Cloud app" hint="Portal service" />
      <svg className={styles.branch} viewBox="0 0 100 100" preserveAspectRatio="none">
        <Connection path="M74 0 V50 H20.5 V100" />
        <Connection path="M79.5 0 V100" active={changed} />
      </svg>
      <Resource className={styles.database} icon={Database} label="Database" hint="Private" />
      <Resource
        className={styles.storage}
        icon={Folder}
        label="File storage"
        hint={changed ? 'Public read' : 'Private'}
        affected={changed}
      />
      <svg
        className={`${styles.branch} ${styles.uploads}`}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <Connection path="M79.5 0 V100" active={changed} />
      </svg>
      <div className={exposed ? undefined : 'invisible'}>
        <Resource icon={Link2} label="Public link" hint="Can read" affected />
      </div>
      <svg className={styles.publicLink} viewBox="0 0 100 100" preserveAspectRatio="none">
        {exposed && <Connection path="M0 50 H100" active />}
      </svg>
      <Resource
        className={styles.documents}
        icon={Files}
        label="Documents"
        hint={exposed ? 'Exposed' : 'Portal uploads'}
        affected={exposed}
      />
    </div>
  )
}
