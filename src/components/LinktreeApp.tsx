import { useEffect, useMemo, useState } from 'react'
import LinktreeButton, {
  LINKTREE_ICON_LABELS,
  LINKTREE_ICON_OPTIONS,
  type LinktreeIcon,
} from './LinktreeButton'
import LinktreeProfileAvatar from './LinktreeProfileAvatar'

const STORAGE_KEY = 'linktree-app-data-v1'

interface ProfileData {
  avatarUrl: string
  name: string
  bio: string
}

interface LinkItem {
  id: string
  url: string
  title: string
  label: string
  icon: LinktreeIcon
}

const defaultProfile: ProfileData = {
  avatarUrl:
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  name: 'Arianna Fox',
  bio: 'Creator, traveler, and storyteller. Follow for weekly videos, behind-the-scenes moments, and daily updates.',
}

const defaultLinks: LinkItem[] = [
  {
    id: 'instagram-link',
    url: 'https://www.instagram.com/',
    title: 'Instagram',
    label: '@arianna.creates',
    icon: 'instagram',
  },
  {
    id: 'facebook-link',
    url: 'https://www.facebook.com/',
    title: 'Facebook',
    label: 'Arianna Fox Official',
    icon: 'facebook',
  },
  {
    id: 'youtube-link',
    url: 'https://www.youtube.com/',
    title: 'YouTube',
    label: 'Weekly Vlog Episodes',
    icon: 'youtube',
  },
  {
    id: 'tiktok-link',
    url: 'https://www.tiktok.com/',
    title: 'TikTok',
    label: '@arianna.on.air',
    icon: 'tiktok',
  },
  {
    id: 'x-link',
    url: 'https://x.com/',
    title: 'X / Twitter',
    label: '@ariannafox',
    icon: 'x',
  },
]

const linktreeIconSet = new Set<LinktreeIcon>(LINKTREE_ICON_OPTIONS)

function isLinktreeIcon(value: unknown): value is LinktreeIcon {
  return typeof value === 'string' && linktreeIconSet.has(value as LinktreeIcon)
}

function createLinkId() {
  if ('randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  return `link-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

function LinktreeApp() {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile)
  const [links, setLinks] = useState<LinkItem[]>(defaultLinks)
  const [hasLoadedSavedData, setHasLoadedSavedData] = useState(false)

  useEffect(() => {
    const storedData = localStorage.getItem(STORAGE_KEY)

    if (storedData) {
      try {
        const parsedData: unknown = JSON.parse(storedData)

        if (parsedData && typeof parsedData === 'object') {
          const data = parsedData as {
            profile?: Partial<ProfileData>
            links?: Array<Partial<LinkItem>>
          }

          if (data.profile) {
            setProfile((current) => ({
              avatarUrl:
                typeof data.profile?.avatarUrl === 'string'
                  ? data.profile.avatarUrl
                  : current.avatarUrl,
              name:
                typeof data.profile?.name === 'string'
                  ? data.profile.name
                  : current.name,
              bio:
                typeof data.profile?.bio === 'string'
                  ? data.profile.bio
                  : current.bio,
            }))
          }

          if (Array.isArray(data.links) && data.links.length > 0) {
            const restoredLinks: LinkItem[] = data.links.map((link, index) => ({
              id:
                typeof link.id === 'string' && link.id.trim().length > 0
                  ? link.id
                  : createLinkId(),
              url: typeof link.url === 'string' ? link.url : 'https://',
              title:
                typeof link.title === 'string' && link.title.trim().length > 0
                  ? link.title
                  : `Link ${index + 1}`,
              label: typeof link.label === 'string' ? link.label : 'Add link label',
              icon: isLinktreeIcon(link.icon) ? link.icon : 'instagram',
            }))

            setLinks(restoredLinks)
          }
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }

    setHasLoadedSavedData(true)
  }, [])

  useEffect(() => {
    if (!hasLoadedSavedData) {
      return
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, links }))
  }, [hasLoadedSavedData, links, profile])

  const iconOptions = useMemo(
    () =>
      LINKTREE_ICON_OPTIONS.map((icon) => ({
        value: icon,
        label: LINKTREE_ICON_LABELS[icon],
      })),
    [],
  )

  const handleProfileChange = (field: keyof ProfileData, value: string) => {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const handleLinkChange = (
    id: string,
    field: keyof Omit<LinkItem, 'id'>,
    value: string,
  ) => {
    setLinks((current) =>
      current.map((link) =>
        link.id === id
          ? {
              ...link,
              [field]: value,
            }
          : link,
      ),
    )
  }

  const addLink = () => {
    setLinks((current) => {
      const nextPosition = current.length + 1

      return [
        ...current,
        {
          id: createLinkId(),
          url: 'https://',
          title: `New Link ${nextPosition}`,
          label: 'Add link label',
          icon: 'instagram',
        },
      ]
    })
  }

  const removeLink = (id: string) => {
    setLinks((current) => current.filter((link) => link.id !== id))
  }

  const resetEditor = () => {
    setProfile(defaultProfile)
    setLinks(defaultLinks)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <main className="linktree-layout">
      <div className="linktree-shell">
        <section className="linktree-card" aria-label="Link Tree preview">
          <LinktreeProfileAvatar
            avatarUrl={profile.avatarUrl}
            name={profile.name}
            bio={profile.bio}
          />
          <div className="linktree-links">
            {links.map((link) => (
              <LinktreeButton
                key={link.id}
                url={link.url}
                title={link.title}
                label={link.label}
                icon={link.icon}
              />
            ))}
          </div>
        </section>

        <section className="linktree-editor" aria-label="Edit link tree">
          <form
            className="linktree-editor__form"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="linktree-editor__header">
              <h2 className="linktree-editor__title">Edit your Link Tree</h2>
              <p className="linktree-editor__subtitle">
                Changes are saved in your browser automatically.
              </p>
            </div>

            <div className="linktree-editor__group">
              <h3 className="linktree-editor__group-title">Profile</h3>
              <label className="linktree-field">
                <span>Name</span>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(event) =>
                    handleProfileChange('name', event.currentTarget.value)
                  }
                  placeholder="Your name"
                />
              </label>
              <label className="linktree-field">
                <span>Bio</span>
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={(event) =>
                    handleProfileChange('bio', event.currentTarget.value)
                  }
                  placeholder="Short bio"
                />
              </label>
              <label className="linktree-field">
                <span>Profile picture URL</span>
                <input
                  type="url"
                  value={profile.avatarUrl}
                  onChange={(event) =>
                    handleProfileChange('avatarUrl', event.currentTarget.value)
                  }
                  placeholder="https://example.com/avatar.jpg"
                />
              </label>
            </div>

            <div className="linktree-editor__group">
              <div className="linktree-editor__group-head">
                <h3 className="linktree-editor__group-title">Links</h3>
                <button
                  className="linktree-editor__button linktree-editor__button--primary"
                  type="button"
                  onClick={addLink}
                >
                  Add link
                </button>
              </div>

              <div className="linktree-editor__links">
                {links.map((link, index) => (
                  <article className="linktree-editor__link-card" key={link.id}>
                    <div className="linktree-editor__link-head">
                      <p>Link {index + 1}</p>
                      <button
                        className="linktree-editor__button linktree-editor__button--ghost"
                        type="button"
                        onClick={() => removeLink(link.id)}
                        disabled={links.length === 1}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="linktree-editor__link-grid">
                      <label className="linktree-field">
                        <span>Icon</span>
                        <select
                          value={link.icon}
                          onChange={(event) =>
                            handleLinkChange(
                              link.id,
                              'icon',
                              event.currentTarget.value as LinktreeIcon,
                            )
                          }
                        >
                          {iconOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="linktree-field">
                        <span>Title</span>
                        <input
                          type="text"
                          value={link.title}
                          onChange={(event) =>
                            handleLinkChange(
                              link.id,
                              'title',
                              event.currentTarget.value,
                            )
                          }
                          placeholder="Instagram"
                        />
                      </label>

                      <label className="linktree-field">
                        <span>Label</span>
                        <input
                          type="text"
                          value={link.label}
                          onChange={(event) =>
                            handleLinkChange(
                              link.id,
                              'label',
                              event.currentTarget.value,
                            )
                          }
                          placeholder="@yourhandle"
                        />
                      </label>

                      <label className="linktree-field linktree-field--full">
                        <span>URL</span>
                        <input
                          type="url"
                          value={link.url}
                          onChange={(event) =>
                            handleLinkChange(
                              link.id,
                              'url',
                              event.currentTarget.value,
                            )
                          }
                          placeholder="https://"
                        />
                      </label>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="linktree-editor__actions">
              <button
                className="linktree-editor__button linktree-editor__button--reset"
                type="button"
                onClick={resetEditor}
              >
                Reset to demo content
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  )
}

export default LinktreeApp