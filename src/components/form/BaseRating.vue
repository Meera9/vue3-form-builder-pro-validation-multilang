<template>
    <div class="mb-4">
        <div class="items-center space-x-1">
            <label v-if="label" class="block mb-1 font-medium text-gray-700">
                {{ label }}
            </label>
            <button
                type="button"
                v-for="star in max"
                :key="star"
                @click="setRating(star)"
                @mouseover="hover = star"
                @mouseleave="hover = 0"
                @blur="meta.touched = true"
                class="focus:outline-none"
            >
                <component
                    v-if="starIcon"
                    :is="starIcon"
                    :class="['w-6 h-6 transition-colors duration-200',isActive(star) ? activeColor : inactiveColor]"
                />
                <svg
                    v-else
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    class="w-6 h-6 text-gray-300"
                >
                    <path
                        d="M12 .587l3.668 7.568L24 9.75l-6 5.853L19.334 24 12 19.897 4.666 24 6 15.603 0 9.75l8.332-1.595z"
                    />
                </svg>
            </button>
        </div>
        <p v-if="errorMessage" class="text-sm text-red-600 mt-1">
            {{ errorMessage }}
        </p>
    </div>
</template>
<script setup>
import {ref} from 'vue'
import {useField} from 'vee-validate'
import {Star} from 'lucide-vue-next'

const props = defineProps({
    name: {type: String, required: true},
    label: String,
    help: String,
    max: {type: Number, default: 5},
    activeColor: {type: String, default: 'text-yellow-400'},
    inactiveColor: {type: String, default: 'text-gray-300'},
    starIcon: {type: [String, Object, Function], default: () => Star},
})

const {value, errorMessage, meta} = useField(props.name)
const hover = ref(0)

function setRating(star) {
    value.value = star
    meta.touched = true
}

function isActive(star) {
    return hover.value >= star || value.value >= star
}
</script>
