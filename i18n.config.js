import ru from './locales/ru.json'
import en from './locales/en.json'
import tj from './locales/en.json'

export default defineI18nConfig(() => ({
    legacy: false,
    locale: 'ru',
    messages: {
      tj: tj,
      ru: ru,
      en: en,
    }
  }));