export function useLogout() {
  const { clear } = useUserSession()

  return async () => {
    await clear() // удаляем куки сессии на сервере
    await navigateTo('/')
    clearNuxtData() // стирает данные из кэша
  }
}
