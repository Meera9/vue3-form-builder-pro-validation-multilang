<template>
    <div class="mb-4">
        <label v-if="label" class="block mb-1 font-medium text-gray-700">
            {{ label }}
        </label>

        <div
            :class="[
        'flex items-center justify-between px-3 py-2 rounded-md',
        bordered ? 'border' : '',
        errorMessage ? 'border-red-500' : 'border-gray-300'
      ]"
        >
            <div
                class="w-8 h-8 rounded-md border border-gray-400 cursor-pointer"
                :style="{ backgroundColor: value }"
                @click="togglePicker"
            ></div>

            <input
                type="text"
                :name="name"
                :placeholder="placeholder"
                v-model="value"
                class="flex-1 ml-3 py-1 outline-none text-gray-800"
            />

            <input
                v-if="showPicker"
                ref="colorInput"
                type="color"
                v-model="value"
                class="absolute opacity-0 pointer-events-none"
            />
        </div>

        <p v-if="errorMessage" class="text-sm text-red-600 mt-1">{{ errorMessage }}</p>
        <p v-else-if="help" class="text-sm text-gray-600 mt-1">{{ help }}</p>
    </div>
</template>

<script setup>
import {ref, watch, computed} from 'vue'
import {useField} from 'vee-validate'

const props = defineProps({
    name: {type: String, required: true},
    label: String,
    placeholder: {type: String, default: '#000000'},
    prependIcon: String,
    appendIcon: String,
    type: {type: String, default: 'text'},
    bordered: {type: Boolean, default: true},
    help: String,
    options: Array
})

const showPicker = ref(false)
const colorInput = ref(null)

function togglePicker() {
    showPicker.value = true
    colorInput.value?.click()
}

const {value, errorMessage, meta} = useField(props.name)
</script>
