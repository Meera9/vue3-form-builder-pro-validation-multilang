<template>
    <div class="mb-4">
        <label v-if="isLabel" class="block mb-1 font-medium text-gray-700">
            {{ label }}
        </label>

        <div :class="['flex items-center',errorMessage ? 'border-red-500' : '']"
        >
            <i v-if="prependIcon" :class="['mr-2', prependIcon]"></i>

            <input
                type="checkbox"
                :id="name"
                v-model="value"
                @blur="meta.touched = true"
                class="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                :class="{ 'ring-2 ring-red-500 border-red-500': errorMessage }"
            />

            <i v-if="appendIcon" :class="['ml-2', appendIcon]"></i>
            <label v-if="isText" :for="name" class="ml-2 text-gray-700 cursor-pointer">
                {{ label }}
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
    prependIcon: String,
    appendIcon: String,
    bordered: {type: Boolean, default: false},
    help: String,
    isText: {type: Boolean, default: false},
    isLabel: {type: Boolean, default: true},
})

const {value, errorMessage, meta} = useField(props.name)
</script>
