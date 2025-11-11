# vue3-form-builder-pro-validation-multilang
Vue 3 Form Builder Boilerplate with Vee-Validate, Yup, and i18n — Reactive schema validation, multi-language error messages, and reusable form components built with Tailwind (easily switchable to Bootstrap or any UI).
=======
# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

## ✨ Why This Project?

This project was created to simplify form development in Vue 3 applications.  
It provides a fully modular, reusable, and multi-language validation system.

**Key Benefits:**
- 🧠 Reactive schema validation using Yup + Vee-Validate
- 🌍 Multi-language error handling via Vue i18n
- ⚙️ Reusable form components (Input, Select, Checkbox, Switch, etc.)
- 🎨 Built with TailwindCSS — easily switch to Bootstrap or your own style
- 🔄 Schema auto-refresh when changing language (no page reload)

| Feature                          | Description                                                                            |
| -------------------------------- | -------------------------------------------------------------------------------------- |
| 🧠 **Reactive Schema**           | Validation automatically refreshes when the language changes — no reload needed        |
| 🌍 **Multi-Language Validation** | Uses Vue i18n for instant translation of form labels and error messages                |
| ⚙️ **Vee-Validate + Yup**        | Powerful validation engine with minimal setup                                          |
| 🎨 **Design-Agnostic**           | Uses TailwindCSS but easily replaceable with Bootstrap, Vuetify, etc.                  |
| 🧩 **Reusable Components**       | Each field type (input, select, checkbox, etc.) is a separate, pluggable Vue component |
| 🧱 **Clean Architecture**        | Logic, validation, and UI are separated for scalability                                |
| 🔄 **Reactive Locale Support**   | Translations and validations sync instantly when locale changes                        |

---

## ⚙️ Tech Stack

- 🧩 **Vue 3 (Composition API)** — Reactive and modular component architecture  
- ✅ **Vee-Validate v4** — Form and field-level validation  
- 🧠 **Yup** — Schema-based validation rules  
- 🌍 **Vue i18n** — Multi-language support  
- 🎨 **TailwindCSS** — Utility-first styling framework  
- ⚡ **Vite** — Lightning-fast development and bundling  

---

## 📁 Project Structure

```bash
src/
├─ components/
│  ├─ BaseInput.vue
│  ├─ BaseSelect.vue
│  ├─ BaseCheckbox.vue
│  ├─ BaseSwitch.vue
│  ├─ BaseFileUpload.vue
│  ├─ BaseRange.vue
│  ├─ BaseRating.vue
│
├─ validation/
│  └─ userSchema.js
│
├─ utils/
│  ├─ useReactiveSchema.js
│  ├─ t.js
│
├─ i18n/
│  ├─ index.js
│  ├─ en.json
│  ├─ he.json
│
├─ views/
│  └─ ExampleForm.vue
│
├─ main.js
└─ App.vue
```

---

## 🎨 Tailwind or Bootstrap — Your Choice

Although built with **TailwindCSS**, this boilerplate is **design-agnostic**.  
You can easily replace class names and switch to **Bootstrap** or any other UI kit.

### 💡 Example

```vue
<!-- ✅ Tailwind -->
<BaseInput class="border rounded-md px-2 py-1" />

<!-- ✅ Bootstrap -->
<BaseInput class="form-control" />
<BaseSelect class="form-select" />
<button class="btn btn-primary">Submit</button>
```

---
## 🧩 Components Included

| Component             | Description                                      |
| --------------------- | ------------------------------------------------ |
| **BaseInput.vue**     | Text input with validation                       |
| **BaseSelect.vue**    | Dropdown selection                               |
| **BaseCheckbox.vue**  | Single or multiple checkbox input                |
| **BaseSwitch.vue**    | Toggle switch component                          |
| **BaseFileUpload.vue**| File uploader with extension/size validation     |
| **BaseRange.vue**     | Range slider with tooltip                        |
| **BaseRating.vue**    | Star rating component                            |

Each component supports:  
- 🔄 Dynamic validation  
- 🔗 `v-model` binding  
- 💬 Help text and error handling  
- 🎨 Fully customizable styling  

## 🧠 Validation Schema Example (Yup + i18n)

Here’s an example of how the validation schema integrates **Yup** with **Vue i18n** for fully translatable, reactive form validation messages.

```js
import * as yup from 'yup'
import { i18n } from '@/i18n'

export function useUserSchema() {
  const t = i18n.global.t
  return yup.object({
    name: yup
      .string()
      .trim()
      .required(t('validation.required', { field: t('form.name') })),
    email: yup
      .string()
      .email(t('validation.valid', { field: t('form.email') }))
      .required(t('validation.required', { field: t('form.email') })),
    phone: yup
      .string()
      .required(t('validation.required', { field: t('form.phone') })),
    terms: yup
      .boolean()
      .oneOf([true], t('validation.extra.terms'))
  })
}
```

## ⚙️ Reactive Schema

A simple yet powerful **Vue 3 Composition Hook** that reinitializes the **Yup schema** automatically whenever the active language changes — ensuring all validation messages stay in sync with the current locale.

```js
// 📂 src/utils/useReactiveSchema.js
import { ref, watch } from 'vue'
import { i18n } from '@/i18n'

export function useReactiveSchema(schemaFn) {
  const schema = ref(schemaFn())

  // Watch for locale changes and rebuild schema
  watch(() => i18n.global.locale.value, () => {
    schema.value = schemaFn()
  })

  return schema
}
```

## 🧱 Advantages

This boilerplate is built for flexibility, scalability, and multilingual support — whether you're creating a small form or a full enterprise-grade app.

- ✨ **Reactive validation** — validation updates instantly with no page reload  
- 🌍 **Fully multilingual** — built with `vue-i18n` for seamless language switching  
- 💡 **Extendable architecture** — easy to add new components, validations, or locales  
- 🎨 **Works with any CSS framework** — Tailwind, Bootstrap, Vuetify, or custom styles  
- 🧩 **100% reusable form components** — plug-and-play design for maximum reusability  

---

## 📈 SEO & Discovery

If you’re searching for:

> **"vee-validation vue3 multi-language reactive schema boilerplate"**

…you’re in the right place.  
This project is **SEO-optimized** for discoverability and tailored for developers seeking:

- 🧠 **Reactive schema validation**  
- 🌍 **Multi-language Vue 3 forms**  
- ⚙️ **Vee-Validate + Yup integration**  
- 🎨 **Tailwind or Bootstrap compatibility**  

Your next multilingual, reactive form project starts here 🚀


## 🧑‍💻 Author

**Developed by [Mirali Thanki](https://github.com/Meera9)**
Full-stack Developer | Laravel & Vue & ReactJs Expert | Squarespce
[LinkedIn Profile](https://www.linkedin.com/in/mirali-thanki-4487b3122/)

---

## 💖 Support My Work

If you found this gallery helpful and want to support my creative work, you can do so here:

- [💸 PayPal Me](https://paypal.me/meerathanki411)

---

## 🪪 License

MIT — free for personal and commercial use.

---

> ⚡ **Build faster with structure — this Vue 3 form boilerplate gives you ready-to-use validation, multilingual setup, and clean reusable components so you can focus on logic, not boilerplate.**

A fully dynamic and multilingual form boilerplate built with **Vue 3**, **Vee-Validate**, **Yup**, and **TailwindCSS** — featuring reactive schema validation, reusable components, and instant locale switching.
