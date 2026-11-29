<script setup lang="ts">
  
    import Input from '@ui-shad/components/input/Input.vue';
    import { computed, ref } from 'vue';
    import {types} from 'wailsjs/go/models'

    const props = defineProps<{ k: 'params' | 'headers'; index: number; dataLen: number; isVal: boolean; store: types.TreeItemContent }>();

    const items = computed({
        get() { return props.store[props.k] }, set(val) {
            props.store[props.k] = val;
        }
    })
    const item = computed({
        get() { return props.store[props.k][props.index] }, set(val) {
            props.store[props.k][props.index] = val;
        }
    })

    const fieldType = ref("text")
</script>
<template>
    <Input :type="fieldType" spellcheck="false" class="h-8 no-ring" :modelValue="item?.at(props.isVal ? 1 : 0)"
        @update:model-value="(val: any) => {
            if (isVal)
                item = [item?.at(0) || '', val];
            else {
                item = [val, item?.at(1) || ''];
                if ((!k && !item.at(1)) && index + 2 == dataLen) {
                    items.pop();
                } else if (k && items.length <= index) {
                    props.store.selected[k][items.length - 2] = true;
                    props.store.selected[k][items.length - 1] = true;
                }
            }

            items = items.filter(el=> el[0] || el[1])
        }">
    </Input>
</template>