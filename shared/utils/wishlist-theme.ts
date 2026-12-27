export const wishlistEmojis = ['🎁', '🎂', '🎄', '🎉', '💍', '👶', '🏠', '🎓', '✈️', '❤️', '🎮', '📚'] as const // массив не изменится
export const wishlistColors = ['rose', 'amber', 'emerald', 'sky', 'violet', 'slate'] as const // эти цвета в NUXT UI

export type WishlistEmoji = (typeof wishlistEmojis)[number]
export type WishlistColor = (typeof wishlistColors)[number]
