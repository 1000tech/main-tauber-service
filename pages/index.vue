<script setup>
import { servicePaths } from '~/composables/useMontage'
const { text, locale, localePath, anfrage } = useMontage()
const { data: home } = await useAsyncData(
    () => 'montage-home-' + locale.value,
    () => queryContent('/' + locale.value + '/home').findOne(),
)
const paths = servicePaths
const item = key => home.value?.services?.find(s => s.path === '/' + paths[key])
const phone = computed(() => home.value?.contact_phone || '0176 4789 9067')
const phoneUrl = computed(() => 'tel:' + phone.value.replace(/[^+0-9]/g, '').replace(/^0/, '+49'))
const email = computed(() => home.value?.contact_email || 'd.mtk@gmx.de')
useSeoMeta({
    title: () => home.value?.title, description: () => text.value.meta,
    ogTitle: () => home.value?.title, ogDescription: () => text.value.meta,
    ogImage: 'https://dmtk.gmbh/montage/fenster.webp',
})
</script>
<template>
  <div>
    <section id="fenster" class="hero">
      <figure><img src="/montage/fenster.webp" fetchpriority="high" :alt="text.heroAlt"><figcaption>{{ text.aiphoto }}</figcaption></figure>
      <div class="dmtk-wrap content">
        <p class="location"><svg class="ic ic-place" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></svg>Wertheim &amp; Main-Tauber-Kreis</p>
        <h1 style="max-width: 10em">{{ home?.hero_title }}</h1>
        <p class="intro">{{ home?.hero_description }}</p>
        <div class="action">
          <NuxtLink class="btn primary" :to="anfrage('fenster')"><svg class="ic ic-doc" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3H4v18h15v-8M8 16l1-4L19 2l3 3-10 10-4 1Z"/></svg>{{ home?.hero_cta }}</NuxtLink>
          <NuxtLink class="btn ghost" :to="localePath('/windows-and-doors')">{{ text.moreWindow }}</NuxtLink>
        </div>
      </div>
    </section>
    <div id="ablauf" class="steps"><div class="dmtk-wrap">
      <div><svg class="ic ic-ruler" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 16.8 16.8 2 22 7.2 7.2 22zM14 5l2 2M11.5 7.6l1.4 1.5M9 10l2 2M6.5 12.6 8 14M4.2 15 6 17"/></svg><div><strong>{{ text.ruler }}</strong><span>{{ text.ruler2 }}</span></div></div>
      <div><svg class="ic ic-van" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17V5h12v12H9m-6 0H2m12-9h4l4 5v4h-1m-5 0h-2m4-8v4h4"/><circle cx="6" cy="17.5" r="2.4"/><circle cx="18.5" cy="17.5" r="2.4"/></svg><div><strong>{{ text.van }}</strong><span>{{ text.van2 }}</span></div></div>
      <div><svg class="ic ic-window" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" height="17" width="18" rx=".8"/><path d="M1 21h22M12 3v17M9.6 10v3m5-3v3M5.5 8l2.3-2.3M16.5 17l2-2"/></svg><div><strong>{{ text.window }}</strong><span>{{ text.window2 }}</span></div></div>
      <div><svg class="ic ic-trash" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M5 6l1 14q0 1 1 1h10q1 0 1-1l1-14M9 6V3h6v3m-5 4v7m4-7v7"/></svg><div><strong>{{ text.trash }}</strong><span>{{ text.trash2 }}</span></div></div>
    </div></div>
    <section v-for="key in ['terrasse','moebel','prana']" :id="key" :key="key" :class="key === 'prana' ? 'air' : 'feature'">
      <div class="dmtk-wrap duo">
        <figure v-if="key !== 'prana'">
          <img :src="'/montage/' + key + '.webp'" :alt="text[key+'Alt']" loading="lazy">
          <figcaption>{{ text.aiphoto }}</figcaption>
        </figure>
        <div v-else class="produktbilder">
          <div class="prana-paar">
            <img src="/montage/prana-raum.png" :alt="text.pranaRaum" width="1187" height="852" loading="lazy">
            <img src="/montage/prana-m23.png" :alt="text.pranaModelle" width="1624" height="630" loading="lazy">
          </div>
          <small>{{ text.pranaQuelle }}</small>
        </div>
        <div class="desc"><p class="label">{{ text[key+'Tag'] }}</p>
          <h2>{{ item(key)?.title || text[key+'Title'] }}</h2>
          <p>{{ item(key)?.description || text[key+'Intro'] }}</p><p v-if="key==='prana'">{{ text.pranaAusstattung }}</p>
          <p>{{ text[key+'Ask'] }}</p>
          <div class="action">
            <NuxtLink :class="key==='prana' ? 'btn light' : 'btn soft'" :to="anfrage(key)">{{ text[key+'Button'] }}</NuxtLink>
            <NuxtLink class="detail" :to="localePath('/'+paths[key])">{{ text.details[key] }}</NuxtLink>
          </div>
          <div v-if="key==='prana'" class="prana-dateien">
            <a href="/montage/prana-dmtk.pdf" type="application/pdf" hreflang="de" target="_blank" rel="noopener">{{ text.pranaBlatt }}</a>
            <a href="/montage/prana-m23-original.pdf" type="application/pdf" hreflang="de" target="_blank" rel="noopener">{{ text.pranaFlyer }}</a>
          </div>
        </div>
      </div>
    </section>
    <div class="dmtk-wrap lists">
      <section id="weitere">
        <h2>{{ home?.services_title }}</h2>
        <details v-for="key in ['tueren','boden','haus','extra']" :id="key" :key="key">
          <summary>{{ item(key)?.title || text[key] }}</summary>
          <div><p>{{ item(key)?.description || text[key+'Text'] }}</p>
            <NuxtLink class="btn inline" :to="anfrage(key)">{{ text.individual }}</NuxtLink>
            <NuxtLink class="btn inline" :to="localePath('/'+paths[key])">{{ text.details[key] }}</NuxtLink>
          </div>
        </details>
      </section>
      <section id="fragen"><h2>{{ text.faq }}</h2>
        <details v-for="n in 3" :key="n"><summary>{{ text['q'+n] }}</summary><div><p>{{ text['a'+n] }}</p></div></details>
      </section>
    </div>
    <section id="kontakt"><div class="dmtk-wrap contact">
      <div><p class="label">{{ text.kontakt }}</p><h2>{{ home?.contact_title }}</h2>
        <p>{{ home?.contact_description }}</p>
        <div class="person"><strong>Anatoli Meiser</strong><span>D.M-T-K · Wertheim</span></div>
        <a class="phone" :href="phoneUrl"><svg class="ic ic-phone" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 3.2 10 8a1.4 1.4 0 0 1-.2 1.6l-1.6 1.7a15 15 0 0 0 4.7 4.6l1.6-1.6a1.4 1.4 0 0 1 1.6-.3l4.6 2.4a1.5 1.5 0 0 1 .8 1.5l-.4 2.6c-.1.9-.9 1.4-1.8 1.4C10.8 21.3 2.8 13.3 2.1 4.8 2 4 2.7 3.2 3.5 3l2.5-.5c.6-.1 1.1.1 1.5.7Z"/></svg>{{ phone }}</a>
        <a class="email" :href="'mailto:'+email"><svg class="ic ic-mail" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3.3 6 8.7 7 8.7-7"/></svg>{{ email }}</a>
      </div>
      <ProjektAnfrage />
    </div></section>
  </div>
</template>
