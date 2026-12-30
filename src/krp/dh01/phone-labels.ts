import type { PhoneLabels } from '../../shell/apps/PhoneApp'
import type { AppLocale } from '../../ui-locale'

/**
 * Service-phone chrome overrides for DH-01. Keeps the OpenCase phone
 * mechanism intact while replacing the default carrier and case date.
 */
export function dh01PhoneLabels(locale: AppLocale): Partial<PhoneLabels> {
  if (locale === 'ru') {
    return {
      title: 'Служебный iPhone КРП',
      eyebrow: 'Защищённая линия',
      carrier: 'КРП',
      secureLine: 'КРП · защищённая линия',
      networkConnected: 'Подключено к защищённой сети КРП',
      homeDate: '6 ноября, четверг',
      resultFallback: 'Разговор завершён. Новые сведения добавлены в материалы дела.',
    }
  }
  if (locale === 'en') {
    return {
      title: 'KRP service iPhone',
      eyebrow: 'Secure line',
      carrier: 'KRP',
      secureLine: 'KRP · secure line',
      networkConnected: 'Connected to the KRP secure network',
      homeDate: 'Thursday, November 6',
      resultFallback: 'Call completed. New information was added to the case materials.',
    }
  }
  return {
    title: 'KRP hizmet iPhone',
    eyebrow: 'Güvenli hat',
    carrier: 'KRP',
    secureLine: 'KRP · güvenli hat',
    networkConnected: 'KRP güvenli ağına bağlı',
    homeDate: '6 Kasım, Perşembe',
    resultFallback: 'Görüşme tamamlandı. Yeni bilgiler vaka materyallerine işlendi.',
  }
}
