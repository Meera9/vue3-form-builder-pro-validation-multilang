<template>
    <div class="mb-4">
        <label v-if="label" :for="name"
               class="block mb-1 font-medium text-gray-700">{{ label }}</label>
        <div
            :class="['flex flex-col items-start p-3 border rounded-md cursor-pointer bg-gray-50',errorMessage ? 'border-red-500' : 'border-gray-300']"
        >
            <input
                ref="fileInput"
                type="file"
                :id="name"
                :name="name"
                :multiple="multiple"
                :accept="accept"
                class="hidden"
                @change="onFileChange"
            />
            <button
                type="button"
                class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                @click="fileInput.click()"
            >
                {{ multiple ? $t("form.selectFiles") : $t("form.chooseFile") }}
            </button>

            <ul v-if="fileNames.length" class="mt-2 text-sm text-gray-700 list-disc pl-5">
                <li v-for="(file, index) in fileNames" :key="index">
                    {{ file }}
                </li>
            </ul>
        </div>

        <p v-if="errorMessage" class="text-sm text-red-600 mt-1">
            {{ errorMessage }}
        </p>
        <p v-else-if="help" class="text-sm text-gray-600 mt-1">
            {{ help }}
        </p>
    </div>
</template>

<script setup>
import {ref} from 'vue'
import {useField} from 'vee-validate'
import {useI18n} from "vue-i18n";

const props = defineProps({
    name: {type: String, required: true},
    label: String,
    multiple: {type: Boolean, default: false},
    accept: {type: String, default: ''},
    maxSizeMB: {type: Number, default: 5}, // optional max size per file (in MB)
    help: String,
})

const fileInput = ref(null)
const fileNames = ref([])

const {value, errorMessage, meta, setValue, setTouched} = useField(props.name)
const {t} = useI18n()

function onFileChange(e) {
    const files = Array.from(e.target.files || [])
    fileNames.value = files.map((f) => f.name)
    setTouched(true)

    const invalidFiles = files.filter((file) => {
        const ext = file.name.split('.').pop().toLowerCase()
        const allowedExts = props.accept
            ? props.accept.replace(/\./g, '').split(',').map((x) => x.trim().toLowerCase())
            : []
        const isInvalidExt = allowedExts.length && !allowedExts.includes(ext)
        const isInvalidSize = file.size > props.maxSizeMB * 1024 * 1024
        return isInvalidExt || isInvalidSize
    })

    if ( invalidFiles.length ) {
        // build validation message manually
        const messages = invalidFiles.map((f) => {
            const ext = f.name.split('.').pop()
            if ( props.accept && !props.accept.includes(ext) ) {
                return `${f.name}: ${t('form.invalidType')}`
            }
            if ( f.size > props.maxSizeMB * 1024 * 1024 ) {
                return `${f.name}: ${t('form.fileTooLarge')} (${t('form.max')} ${props.maxSizeMB}${t('form.mb')})`
            }
            return ''
        })
        errorMessage.value = messages.join(', ')
        setValue(null)
    } else {
        // ✅ Pass validated files to Vee-Validate
        setValue(props.multiple ? files : files[0])
        errorMessage.value = ''
    }
}
</script>
