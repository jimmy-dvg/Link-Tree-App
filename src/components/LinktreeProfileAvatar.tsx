interface LinktreeProfileAvatarProps {
  avatarUrl: string
  name: string
  bio: string
}

function LinktreeProfileAvatar({
  avatarUrl,
  name,
  bio,
}: LinktreeProfileAvatarProps) {
  return (
    <header className="linktree-profile">
      <div className="linktree-profile__avatar-ring">
        <img
          className="linktree-profile__avatar"
          src={avatarUrl}
          alt={`${name} profile`}
        />
      </div>
      <h1 className="linktree-profile__name">{name}</h1>
      <p className="linktree-profile__bio">{bio}</p>
    </header>
  )
}

export default LinktreeProfileAvatar