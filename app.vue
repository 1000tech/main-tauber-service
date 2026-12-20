<script setup>
const { text, locale, localePath } = useMontage()
const { data: menu } = await useMenu()
const { data: site } = await useSiteTexts()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()
const open = ref(false)
const language = ref(null)
function closeMenus() {
    open.value = false
    if (language.value) language.value.open = false
}
watch(() => route.fullPath, closeMenus)
const translated = code => {
    const path = switchLocalePath(code) || localePath('/', code)
    if (!route.path.endsWith('/contact') || !route.query.leistung) return path
    return path.split('?')[0] + '?leistung=' + encodeURIComponent(route.query.leistung)
}
useHead({ htmlAttrs: { lang: locale }, link: [{ rel: 'icon', href: '/montage/favicon.png' }] })
</script>
<template>
    <div @keydown.esc="closeMenus">
        <a class="skip" href="#inhalt">{{ text.skip }}</a>
        <header><div class="dmtk-wrap bar">
            <NuxtLink class="brand" :aria-label="'D.M-T-K UG · ' + text.navHome" :to="localePath('/')" @click="closeMenus">
                <img class="original-logo" src="/montage/logo.png" width="120" height="120" alt="D.M-T-K UG – Fachgerecht, zuverlässig, fair">
            </NuxtLink>
            <nav id="nav" :class="{ show: open }" :aria-label="text.nav">
                <NuxtLink v-for="it in menu?.items" :key="it.path" :to="localePath(it.path)" @click="closeMenus">
                    {{ it.label }}
                </NuxtLink>
            </nav>
            <div class="tools">
                <details ref="language" class="lang" @toggle="language?.open && (open = false)">
                    <summary :aria-label="text.sprache"><svg class="ic ic-globe" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/></svg>{{ locale.toUpperCase() }}</summary>
                    <div><NuxtLink v-for="(label, code) in {de:'Deutsch',en:'English',ru:'Русский'}"
                        :key="code" :to="translated(code)" :lang="code" @click="closeMenus">{{ label }}</NuxtLink></div>
                </details>
                <a class="phone desktop" href="tel:+4917647899067" aria-label="0176 4789 9067"><svg class="ic ic-phone" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 3.2 10 8a1.4 1.4 0 0 1-.2 1.6l-1.6 1.7a15 15 0 0 0 4.7 4.6l1.6-1.6a1.4 1.4 0 0 1 1.6-.3l4.6 2.4a1.5 1.5 0 0 1 .8 1.5l-.4 2.6c-.1.9-.9 1.4-1.8 1.4C10.8 21.3 2.8 13.3 2.1 4.8 2 4 2.7 3.2 3.5 3l2.5-.5c.6-.1 1.1.1 1.5.7Z"/></svg><span>0176 4789 9067</span></a>
                <button id="menu" :aria-label="text.nav" aria-controls="nav" :aria-expanded="open"
                    @click="open = !open; language.open = false"><svg class="ic ic-menu" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg><svg class="ic ic-close" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m5 5 14 14m0-14L5 19"/></svg></button>
            </div>
        </div></header>
        <main id="inhalt" @click="closeMenus"><NuxtPage /></main>
        <footer><div class="dmtk-wrap">
            <NuxtLink :to="localePath('/')" class="brand" :aria-label="'D.M-T-K UG · ' + text.navHome"><img class="original-logo" src="/montage/logo.png" width="120" height="120" alt="D.M-T-K UG – Fachgerecht, zuverlässig, fair"></NuxtLink>
            <p>Anatoli Meiser · Wertheim</p>
            <NuxtLink :to="localePath('/contact')">{{ text.kontakt }}</NuxtLink>
            <NuxtLink :to="localePath('/impressum')">{{ site?.footer_impressum }}</NuxtLink>
            <NuxtLink :to="localePath('/datenschutz')">{{ text.legalLabel }}</NuxtLink>
        </div></footer>
    </div>
</template>
