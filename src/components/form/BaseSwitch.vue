<template>
    <div class="mb-4">
        <label v-if="label" class="block mb-1 font-medium text-gray-700">
            {{ label }}
        </label>

        <div class="flex items-center space-x-3">
            <button
                type="button"
                @click="toggle"
                @blur="meta.touched = true"
                class="relative inline-flex items-center h-7 w-12 rounded-full transition-all duration-200 focus:outline-none border-2"
                :class="[value ? 'bg-green-500' : 'bg-gray-300',errorMessage ? 'border-red-500' : 'border-transparent']"
            >
                <span
                    class="inline-block w-5 h-5 transform bg-white rounded-full transition-all duration-200"
                    :class="value ? 'translate-x-5' : 'translate-x-0.5'"
                />
            </button>

            <span v-if="help" class="text-sm text-gray-600">{{ help }}</span>
        </div>

        <p v-if="errorMessage" class="text-sm text-red-600 mt-1">
            {{ errorMessage }}
        </p>
    </div>
</template>

<script setup>
import {useField} from 'vee-validate'

const props = defineProps({
    name: {type: String, required: true},
    label: String,
    help: String,
})

const {value, errorMessage, meta} = useField(props.name)

function toggle() {
    value.value = !value.value
    meta.touched = true
}
</script>
