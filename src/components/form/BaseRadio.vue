<template>
    <div class="mb-4">
        <label v-if="label" class="block mb-1 font-medium text-gray-700">{{ label }}</label>
        <div class="flex flex-wrap gap-3">
            <label v-for="(opt,index) in options" :key="opt.value" class="flex items-center">
                <input
                    :class="['flex items-center', { 'border rounded-md px-2': bordered, 'border-red-500': errorMessage }]"
                    :id="index"
                    type="radio"
                    :name="name"
                    :value="opt.value"
                    v-model="value"
                    :checked="value === opt.value"
                    @blur="meta.touched = true"
                    class="relative size-4 appearance-none rounded-full border border-gray-300 bg-white before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-600 checked:bg-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden"
                />
                <span class="ml-2 text-gray-700 text-sm">{{ opt.label }}</span>
            </label>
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
    options: Array
})

const {value, errorMessage, meta} = useField(props.name)
</script>
