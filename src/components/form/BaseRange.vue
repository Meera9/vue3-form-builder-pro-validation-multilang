<template>
    <div class="mb-4">
        <label v-if="label" class="block mb-1 font-medium text-gray-700">
            {{ label }}
        </label>

        <div class="flex items-center space-x-3">
            <span class="text-sm text-gray-600">{{ min }}</span>

            <input
                type="range"
                :min="min"
                :max="max"
                :step="step"
                :name="name"
                v-model="value"
                @blur="meta.touched = true"
                class="w-full accent-blue-500 appearance-none cursor-pointer"
                :class="errorMessage ? 'ring-2 ring-red-500 rounded-lg' : ''"
            />

            <span class="text-sm text-gray-600">{{ max }}</span>
            <span class="ml-2 text-sm font-medium text-gray-700 w-10 text-right">
        {{ value }}
      </span>
        </div>

        <!-- Validation Error -->
        <p v-if="errorMessage" class="text-sm text-red-600 mt-1">
            {{ errorMessage }}
        </p>

        <!-- Help Text -->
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
    help: String,
    min: {type: Number, default: 0},
    max: {type: Number, default: 100},
    step: {type: Number, default: 1},
})

const {value, errorMessage, meta} = useField(props.name)
</script>
