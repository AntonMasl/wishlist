// declare module дописывает в уже существующий тип User поля (существует пустой в nuxt-auth-utils)
declare module '#auth-utils' {
  interface User {
    id: number
    login: string
    name: string
    avatarUrl: string
  }
}

export {}
