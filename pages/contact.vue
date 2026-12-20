<script setup>
const { text } = useMontage()
const { data: site } = await useSiteTexts()
useSeoMeta({ title: () => site.value?.contact_title, description: () => site.value?.contact_subtitle })
</script>
<template>
    <section id="kontakt" class="contact-page">
        <div class="dmtk-wrap contact">
            <div>
                <p class="label">{{ text.kontakt }}</p>
                <h1 style="font-size:clamp(2rem,4vw,3.8rem)">{{ text.contactTitle }}</h1>
                <p>{{ site?.contact_subtitle }}</p>
                <div class="person"><strong>Anatoli Meiser</strong><span>D.M-T-K · Wertheim</span></div>
                <a class="phone" href="tel:+4917647899067">0176 4789 9067</a>
                <a class="email" href="mailto:d.mtk@gmx.de">d.mtk@gmx.de</a>
            </div>
            <ProjektAnfrage />
        </div>
    </section>
</template>
