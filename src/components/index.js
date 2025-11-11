import BaseInput from './form/BaseInput.vue'
import BaseTextarea from './form/BaseTextarea.vue'
import BaseSelect from './form/BaseSelect.vue'
import BaseCheckbox from './form/BaseCheckbox.vue'
import BaseRadio from './form/BaseRadio.vue'
import BaseSwitch from './form/BaseSwitch.vue'
import BaseFileUpload from './form/BaseFileUpload.vue'
import BaseDatePicker from './form/BaseDatePicker.vue'
import BaseRange from './form/BaseRange.vue'
import BaseColorPicker from './form/BaseColorPicker.vue'
import BaseRating from "./form/BaseRating.vue"

const components = {
    BaseInput,
    BaseTextarea,
    BaseSelect,
    BaseCheckbox,
    BaseRadio,
    BaseSwitch,
    BaseFileUpload,
    BaseDatePicker,
    BaseRange,
    BaseColorPicker,
    BaseRating
}

export default {
    install(app) {
        Object.entries(components).forEach(([name, comp]) => app.component(name, comp))
    }
}

export {
    BaseInput,
    BaseTextarea,
    BaseSelect,
    BaseCheckbox,
    BaseRadio,
    BaseSwitch,
    BaseFileUpload,
    BaseDatePicker,
    BaseRange,
    BaseColorPicker,
    BaseRating
}
