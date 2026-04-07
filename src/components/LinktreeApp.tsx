import LinktreeButton, { type LinktreeIcon } from './LinktreeButton'
import LinktreeProfileAvatar from './LinktreeProfileAvatar'

interface LinkItem {
  url: string
  title: string
  label: string
  icon: LinktreeIcon
}

const profile = {
  avatarUrl:
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  name: 'Arianna Fox',
  bio: 'Creator, traveler, and storyteller. Follow for weekly videos, behind-the-scenes moments, and daily updates.',
}

const links: LinkItem[] = [
  {
    url: 'https://www.instagram.com/',
    title: 'Instagram',
    label: '@arianna.creates',
    icon: 'instagram',
  },
  {
    url: 'https://www.facebook.com/',
    title: 'Facebook',
    label: 'Arianna Fox Official',
    icon: 'facebook',
  },
  {
    url: 'https://www.youtube.com/',
    title: 'YouTube',
    label: 'Weekly Vlog Episodes',
    icon: 'youtube',
  },
  {
    url: 'https://www.tiktok.com/',
    title: 'TikTok',
    label: '@arianna.on.air',
    icon: 'tiktok',
  },
  {
    url: 'https://x.com/',
    title: 'X / Twitter',
    label: '@ariannafox',
    icon: 'x',
  },
]

function LinktreeApp() {
  return (
    <main className="linktree-layout">
      <section className="linktree-card" aria-label="Link Tree profile and links">
        <LinktreeProfileAvatar
          avatarUrl={profile.avatarUrl}
          name={profile.name}
          bio={profile.bio}
        />
        <div className="linktree-links">
          {links.map((link) => (
            <LinktreeButton
              key={link.title}
              url={link.url}
              title={link.title}
              label={link.label}
              icon={link.icon}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export default LinktreeApp