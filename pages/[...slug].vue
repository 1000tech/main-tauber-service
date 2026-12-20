<script setup>
const { text, keyOf, anfrage, localePath } = useMontage()
const { page, slug } = await usePageContent()
const legal = computed(() => ['impressum','datenschutz'].includes(slug.value))
const seoTitle = computed(() => page.value?.title ?? slug.value)
const seoDescription = computed(() => String(page.value?.hero_subtitle ?? ''))
useSeoMeta({title:seoTitle, ogTitle:seoTitle, description:seoDescription, ogDescription:seoDescription})
</script>
<template>
    <section v-if="page" class="dmtk-wrap" :class="legal ? 'legal' : 'service-detail'">
        <NuxtLink :to="localePath('/')">{{ text.navHome }}</NuxtLink>
        <h1>{{ page.title || slug }}</h1>
        <p v-if="page.hero_subtitle"><strong>{{ page.hero_subtitle }}</strong></p>
        <div v-if="slug==='prana'" class="produktbilder">
          <div class="prana-paar">
            <img src="/montage/prana-raum.png" :alt="text.pranaRaum" width="1187" height="852" loading="lazy">
            <img src="/montage/prana-m23.png" :alt="text.pranaModelle" width="1624" height="630" loading="lazy">
          </div>
          <small>{{ text.pranaQuelle }}</small>
        </div>
        <ContentRenderer :value="page" />
        <div v-if="slug==='prana'" class="prana-dateien">
            <a href="/montage/prana-dmtk.pdf" type="application/pdf" hreflang="de" target="_blank" rel="noopener">{{ text.pranaBlatt }}</a>
            <a href="/montage/prana-m23-original.pdf" type="application/pdf" hreflang="de" target="_blank" rel="noopener">{{ text.pranaFlyer }}</a>
          </div>
        <NuxtLink v-if="!legal" class="btn primary" :to="anfrage(keyOf(slug))">{{ text.individual }}</NuxtLink>
        <NuxtLink v-if="slug === 'windows-and-doors'" class="below" :to="localePath('/tueren')">{{ text.tueren }}</NuxtLink>
    </section>
    <Error404 v-else />
</template>
