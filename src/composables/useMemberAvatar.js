// Generates a consistent, colored avatar URL for a member using ui-avatars.com
const AVATAR_BG = ['3b82f6', '10b981', 'f59e0b', 'ef4444', '8b5cf6', 'ec4899', '06b6d4', 'f97316']

export function getMemberAvatar(member) {
  if (!member) return 'https://ui-avatars.com/api/?name=?&background=94a3b8&color=fff&size=100'
  const bg = AVATAR_BG[member.id % AVATAR_BG.length]
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=${bg}&color=fff&size=100&bold=true`
}
