<template>
    <div class="p-8">
        <!-- 🌍 Language Selector -->
        <div class="flex justify-end mb-4">
            <select
                v-model="locale"
                @change="changeLanguage"
                class="border rounded px-2 py-1 text-sm"
            >
                <option value="en">🇺🇸 English</option>
                <option value="he">🇮🇱 עברית</option>
            </select>
        </div>

        <form @submit.prevent="onSubmit" autocomplete="off" enctype="multipart/form-data">
            <div class="sm:col-span-3">
                <BaseInput
                    type="text"
                    name="name"
                    :label="$t('form.name')"
                    :placeholder="$t('form.placeholder.name')"
                />
            </div>

            <div class="sm:col-span-3">
                <BaseInput
                    name="email"
                    type="email"
                    :label="$t('form.email')"
                    :placeholder="$t('form.placeholder.email')"
                />
            </div>

            <div class="sm:col-span-3">
                <BaseInput
                    name="phone"
                    :label="$t('form.phone')"
                    type="tel"
                    :placeholder="$t('form.placeholder.number')"
                />
            </div>

            <div class="sm:col-span-3">
                <BaseDatePicker
                    name="dob"
                    :label="$t('form.dob')"
                />
            </div>

            <div class="sm:col-span-3">
                <BaseInput
                    type="number"
                    name="age"
                    :label="$t('form.age')"
                    :placeholder="$t('form.placeholder.age')"
                />
            </div>

            <div class="sm:col-span-3">
                <BaseSelect
                    name="country"
                    :label="$t('form.country')"
                    :placeholder="$t('form.placeholder.country')"
                    :options="countries"
                />
            </div>

            <div class="sm:col-span-3">
                <BaseSelect
                    name="skills"
                    :label="$t('form.skills')"
                    :placeholder="$t('form.placeholder.skills')"
                    :options="skills"
                    multiple
                />
            </div>

            <div class="col-span-full">
                <BaseRadio
                    :options="genders"
                    name="gender"
                    :label="$t('form.gender')"
                />
            </div>

            <div class="col-span-full">
                <BaseTextarea
                    name="bio"
                    :label="$t('form.bio')"
                    :placeholder="$t('form.placeholder.bio')"
                />
            </div>

            <div class="col-span-full">
                <BaseColorPicker
                    name="color"
                    :label="$t('form.color')"
                    :placeholder="$t('form.placeholder.color')"
                />
            </div>

            <div class="col-span-full">
                <BaseRange
                    name="experience"
                    :label="$t('form.experience')"
                    :min="0"
                    :max="20"
                    :step="1"
                />
            </div>

            <div class="col-span-full">
                <BaseRating
                    name="rating"
                    :label="$t('form.rating')"
                />
            </div>

            <div class="col-span-full">
                <BaseCheckbox
                    name="terms"
                    :label="$t('form.terms')"
                    :isText="true"
                    :isLabel="false"
                />
            </div>

            <div class="col-span-full">
                <BaseSwitch
                    name="newsletter"
                    :label="$t('form.newsletter')"
                />

                <BaseFileUpload
                    name="profile"
                    :label="$t('form.upload_profile')"
                    accept=".jpg,.png"
                    :max-size-m-b="2"
                />

                <BaseFileUpload
                    name="documents"
                    :label="$t('form.upload_documents')"
                    multiple
                    accept=".pdf,.docx"
                    :max-size-m-b="5"
                />
            </div>

            <button
                type="submit"
                class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-4"
            >
                {{ $t('buttons.submit') }}
            </button>
        </form>

        <pre class="mt-4 bg-gray-100 p-2 rounded">{{ form }}</pre>
    </div>
</template>

<script setup>
import {ref, watch} from 'vue'
import {useForm} from 'vee-validate'
import {
    BaseInput, BaseSelect, BaseCheckbox, BaseTextarea, BaseRadio,
    BaseFileUpload, BaseDatePicker, BaseSwitch, BaseColorPicker, BaseRange, BaseRating
} from '@/components'
import {useUserSchema} from "../validations";
import {useI18n} from 'vue-i18n'
import {useReactiveSchema} from "../utils/useReactiveSchema";

const {t, locale} = useI18n()

const form = ref({
    name: null,
    email: null,
    phone: null,
    dob: null,
    age: null,
    gender: null,
    country: null,
    bio: null,
    terms: false,
    newsletter: false,
    profile: null,
    skills: [],
    documents: undefined,
    experience: null,
    rating: 0
})

const genders = [
    {label: t('form.male'), value: 'male'},
    {label: t('form.female'), value: 'female'},
    {label: t('form.other'), value: 'other'}
]

const countries = [
    {label: t('form.india'), value: 'IN'},
    {label: t('form.usa'), value: 'US'},
    {label: t('form.uk'), value: 'UK'},
    {label: t('form.germany'), value: 'DE'}
]

const skills = [
    {label: t('form.vue'), value: 'IN'},
    {label: t('form.laravel'), value: 'UK'},
    {label: t('form.react'), value: 'US'},
]

const schema = useReactiveSchema(useUserSchema)

const {values, handleSubmit, resetForm, errors, validateField} = useForm({
    validationSchema: schema,
    initialValues: form.value,
})

watch(values, (v) => {
    form.value = {...v}
})

const onSubmit = handleSubmit((values) => {
    console.log('✅ Validated form:', values)
    alert('Form submitted successfully!')
})

function changeLanguage() {
    localStorage.setItem('app_language', locale.value)
}

//if required
// watch(
//     () => locale.value,
//     () => {
//         resetForm({
//             errors: {},
//             touched: {},
//         })
//     }
// )

</script>

<style scoped>
pre {
    font-size: 0.875rem;
}

select {
    direction: ltr;
}
</style>
