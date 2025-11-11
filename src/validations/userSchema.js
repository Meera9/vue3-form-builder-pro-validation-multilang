import * as yup from 'yup'
import {i18n} from '@/i18n'   // import your i18n instance

export function useUserSchema() {
    const t = i18n.global.t

    return yup.object({
        name: yup
          .string().trim().required(t('validation.required', {field: t('form.name')})),
        email: yup
          .string()
          .email(t('validation.valid', {field: t('form.email')})).required(t('validation.required', {field: t('form.email')})),
        phone: yup
          .string().trim()
          .required(t('validation.required', {field: t('form.phone')})),
        dob: yup
          .date()
          .required(t('validation.required', {field: t('form.dob')})),
        age: yup
          .number()
          .nullable()
          .min(0, t('validation.extra.positive'))
          .required(t('validation.required', {field: t('form.age')})),
        gender: yup
          .string().trim()
          .required(t('validation.required', {field: t('form.gender')})),
        country: yup
          .string().trim()
          .required(t('validation.required', {field: t('form.country')})),
        skills: yup
          .array()
          .min(1,
            t('validation.min_selection', {
                field: t('form.rating'),
                count: 1
            })
          )
          .required(t('validation.required', {field: t('form.skills')})),
        bio: yup
          .string().trim()
          .nullable()
          .min(10, t('validation.digits', {field: t('form.bio'), digits: 10})),
        color: yup
          .string().trim()
          .required(t('validation.required', {field: t('form.color')})),
        terms: yup
          .boolean()
          .oneOf([true], t('validation.extra.terms')),
        newsletter: yup.boolean(),
        profile: yup
          .mixed().required(t('validation.required', {field: t('form.upload_profile')})),
        documents: yup
          .mixed()
          .required(t('validation.required', {field: t('form.upload_documents')})),
        experience: yup
          .number()
          .required(t('validation.required', {field: t('form.experience')})),
        rating: yup
          .number()
          .required(t('validation.extra.rating')).min(1, t('validation.min_selection', {
              field: t('form.rating'),
              count: 1
          })),
    })
}
