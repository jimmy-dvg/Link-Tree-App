import type { IconType } from 'react-icons'
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from 'react-icons/fa6'
import { SiTiktok } from 'react-icons/si'

export type LinktreeIcon = 'instagram' | 'facebook' | 'youtube' | 'tiktok' | 'x'

export const LINKTREE_ICON_OPTIONS: LinktreeIcon[] = [
  'instagram',
  'facebook',
  'youtube',
  'tiktok',
  'x',
]

export const LINKTREE_ICON_LABELS: Record<LinktreeIcon, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  x: 'X / Twitter',
}

interface LinktreeButtonProps {
  url: string
  label: string
  icon: LinktreeIcon
  title?: string
}

const iconMap: Record<LinktreeIcon, IconType> = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  youtube: FaYoutube,
  tiktok: SiTiktok,
  x: FaXTwitter,
}

const iconToneMap: Record<LinktreeIcon, string> = {
  instagram: 'linktree-button__icon--instagram',
  facebook: 'linktree-button__icon--facebook',
  youtube: 'linktree-button__icon--youtube',
  tiktok: 'linktree-button__icon--tiktok',
  x: 'linktree-button__icon--x',
}

function LinktreeButton({ url, title, label, icon }: LinktreeButtonProps) {
  const Icon = iconMap[icon]
  const linkTitle = title ?? label
  let linkLabel = label

  if (!title) {
    try {
      linkLabel = new URL(url).hostname.replace('www.', '')
    } catch {
      linkLabel = url
    }
  }

  return (
    <a className="linktree-button" href={url} target="_blank" rel="noreferrer">
      <span className={`linktree-button__icon ${iconToneMap[icon]}`} aria-hidden="true">
        <Icon />
      </span>
      <span className="linktree-button__text">
        <span className="linktree-button__title">{linkTitle}</span>
        <span className="linktree-button__label">{linkLabel}</span>
      </span>
      <span className="linktree-button__arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  )
}

export default LinktreeButton