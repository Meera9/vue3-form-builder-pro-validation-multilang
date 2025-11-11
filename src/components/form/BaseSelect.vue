<template>
    <div class="mb-4">
        <label v-if="label" class="block mb-1 font-medium text-gray-700">
            {{ label }}
        </label>

        <div
            :class="[
        'flex items-center',
        { 'border rounded-md px-2': bordered, 'border-red-500': errorMessage }
      ]"
        >
            <slot name="prepend"></slot>
            <i v-if="prependIcon" :class="['mr-2', prependIcon]"></i>

            <select
                :name="name"
                :id="id ?? name"
                v-model="value"
                class="flex-1 py-2 outline-none bg-transparent w-full"
                @blur="meta.touched = true"
                :multiple="multiple"
            >
                <option v-if="!multiple && placeholder" value="">{{ placeholder }}</option>
                <option
                    v-for="opt in options"
                    :key="opt.value"
                    :value="opt.value"
                >
                    {{ opt.label }}
                </option>
            </select>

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
    id: String,
    placeholder: String,
    prependIcon: String,
    appendIcon: String,
    bordered: {type: Boolean, default: true},
    help: String,
    options: {
        type: Array,
        default: () => [],
    },
    multiple: {type: Boolean, default: false},
})

const {value, errorMessage, meta} = useField(props.name)
</script>
