import messages from '~/montage.json'

export const servicePaths = {
    fenster: 'windows-and-doors', terrasse: 'terrassenueberdachung',
    moebel: 'furniture-assembly', prana: 'prana', tueren: 'tueren',
    boden: 'bodenverlegung', haus: 'housekeeping-service', extra: 'weitere-leistungen',
}
export function useMontage() {
    const { locale } = useI18n()
    const localePath = useLocalePath()
    const text = computed(() => messages[locale.value] || messages.de)
    const anfrage = service => localePath('/contact') + '?leistung=' + encodeURIComponent(service)
    const keyOf = slug => Object.keys(servicePaths).find(k => servicePaths[k] === slug) || 'extra'
    return { text, locale, localePath, anfrage, keyOf }
}
