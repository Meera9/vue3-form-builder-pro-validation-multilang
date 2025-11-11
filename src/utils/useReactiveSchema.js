import { ref, watch } from 'vue'
import { i18n } from '@/i18n'

export function useReactiveSchema(schemaFn) {
    const schema = ref(schemaFn()) // initial schema
    watch(() => i18n.global.locale.value, () => {
        schema.value = schemaFn() // rebuild schema automatically when language changes
    })
    return schema
}
