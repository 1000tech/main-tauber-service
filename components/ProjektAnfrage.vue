<script setup>
import { servicePaths } from '~/composables/useMontage'

const route = useRoute()
const { text, localePath } = useMontage()
const { data: site } = await useSiteTexts()
const keys = Object.keys(servicePaths)
const service = ref('fenster')
const purchase = ref('supply')
const fields = reactive({ name: '', email: '', phone: '', zip: '', when: '', description: '' })
const busy = ref(false)
const status = ref('')
const select = value => {
    service.value = keys.includes(value) ? value : 'fenster'
    purchase.value = 'supply'
    status.value = ''
}
// Resolve the query in the browser as well, including on prerendered pages.
onMounted(() => select(route.query.leistung))
watch(() => route.query.leistung, select)
const offerChoice = computed(() => ['fenster','terrasse','tueren'].includes(service.value))
const label = key => text.value[key + 'Full'] || text.value[key]
async function submit() {
    if (busy.value) return
    if (!fields.description.trim() || !fields.name.trim()) { status.value = 'invalid'; return }
    busy.value = true
    status.value = ''
    const t = text.value
    const lines = [
        t.service + ' – ' + label(service.value),
        offerChoice.value ? t.umfang + ' – ' + t[purchase.value] : (service.value === 'prana' ? t.umfang + ' – ' + t.supply : ''),
        t.plz + ' – ' + fields.zip,
        fields.when.trim() && t.time + ' – ' + fields.when.trim(),
        fields.description.trim(),
    ]
    try {
        const response = await $fetch('/api/contact', {
            method:'POST', retry:0,
            body:{ name:fields.name.trim(), email:fields.email.trim(), phone:fields.phone.trim(), message:lines.filter(Boolean).join('\n') },
        })
        if (!response?.success) throw new Error('contact')
        status.value = 'ok'
        Object.keys(fields).forEach(k => { fields[k] = '' })
    } catch {
        status.value = 'failure'
    } finally { busy.value = false }
}
</script>
<template>
    <form id="anfrage" method="post" @submit.prevent="submit" @input="status = ''">
        <h3>{{ text.form }}</h3>
        <fieldset :disabled="busy" style="border:0;min-width:0;margin:0;padding:0">
            <label for="work">{{ text.service }}</label>
            <select id="work" v-model="service" @change="purchase='supply'">
                <option v-for="k in keys" :key="k" :value="k">{{ label(k) }}</option>
            </select>
            <div v-if="offerChoice">
                <label for="scope">{{ text.umfang }}</label>
                <select id="scope" v-model="purchase">
                    <option v-for="k in ['supply','mount','unsure']" :key="k" :value="k">{{ text[k] }}</option>
                </select>
            </div>
            <p v-else-if="service === 'prana'" class="help">{{ text.supply }}</p>
            <div class="fields">
                <div><label for="postal">{{ text.plz }} *</label>
                    <input id="postal" v-model="fields.zip" autocomplete="postal-code" placeholder="97877" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" :title="text.zipHint" required>
                </div>
                <div><label for="when">{{ text.time }}</label>
                    <input id="when" v-model="fields.when" maxlength="70" :placeholder="text.flex">
                </div>
            </div>
            <label for="description">{{ text.description }} *</label>
            <textarea id="description" v-model="fields.description" rows="3" maxlength="1600" required :placeholder="text[service + 'Placeholder']" />
            <label for="name">{{ site?.contact_name }} *</label>
            <input id="name" v-model="fields.name" autocomplete="name" maxlength="100" required pattern=".*\S.*">
            <label for="email">{{ site?.contact_email }} *</label>
            <input id="email" v-model="fields.email" autocomplete="email" type="email" maxlength="254" required>
            <label for="phone">{{ text.return }}</label>
            <input id="phone" v-model="fields.phone" autocomplete="tel" type="tel" maxlength="35" :placeholder="text.optional">
            <p class="help" id="notice">{{ text.noticeBasic }} <NuxtLink :to="localePath('/datenschutz')" target="_blank" rel="noopener">{{ text.legalLabel }}</NuxtLink></p>
            <button type="submit" class="btn primary" :disabled="busy" aria-describedby="notice">{{ busy ? site?.contact_sending : site?.contact_submit }}</button>
        </fieldset>
        <p v-if="status==='ok'" role="status" class="notice">{{ site?.contact_success }}</p>
        <p v-if="status==='invalid'" role="alert" class="notice">{{ text.required }}</p>
        <p v-if="status==='failure'" role="alert" class="notice">{{ site?.contact_error }} · <a href="mailto:d.mtk@gmx.de">d.mtk@gmx.de</a> · <a href="tel:+4917647899067">0176 4789 9067</a></p>
    </form>
</template>
