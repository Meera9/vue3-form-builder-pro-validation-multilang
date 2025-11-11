<template>
    <div class="mb-4">
        <label v-if="label" class="block mb-1 font-medium text-gray-700">{{ label }}</label>
        <div :class="['flex items-center', { 'border rounded-md px-2': bordered, 'border-red-500': errorMessage }]">
            <textarea
                :name="name"
                :rows="rows"
                :placeholder="placeholder"
                v-model="value"
                class="w-full py-2 outline-none bg-transparent resize-none"
            ></textarea>
        </div>
        <p v-if="errorMessage" class="text-sm text-red-600 mt-1">{{ errorMessage }}</p>
        <p v-else-if="help" class="text-sm text-gray-600 mt-1">{{ help }}</p>
    </div>
</template>

<script setup>
import {useField} from 'vee-validate'

const props = defineProps({
    name: {type: String, required: true},
    label: String,
    placeholder: String,
    prependIcon: String,
    appendIcon: String,
    type: {type: String, default: 'text'},
    bordered: {type: Boolean, default: true},
    help: String,
    options: Array,
    rows: {type: Number, default: 3}
})

const {value, errorMessage, meta} = useField(props.name)
</script>
