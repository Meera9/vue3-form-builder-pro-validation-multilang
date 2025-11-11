<template>
    <div class="mb-4">
        <label v-if="label" class="block mb-1 font-medium text-gray-700">
            {{ label }}
        </label>
        <div :class="['flex items-center', { 'border rounded-md px-2': bordered, 'border-red-500': errorMessage }]">
            <slot name="prepend"></slot>
            <i v-if="prependIcon" :class="['mr-2', prependIcon]"></i>
            <input
                :id="id??name"
                :name="name"
                :type="type"
                :placeholder="placeholder"
                v-model="value"
                class="flex-1 py-2 outline-none bg-transparent"
            />
            <slot name="append"></slot>
            <i v-if="appendIcon" :class="['ml-2', appendIcon]"></i>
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
    id: {type: String, default: null}
})

const {value, errorMessage, meta} = useField(props.name)
</script>
