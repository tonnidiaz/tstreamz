<script setup lang="ts">
    import CodeMirror from 'vue-codemirror6';
    import { json } from "@codemirror/lang-json";
    import { oneDark } from '@codemirror/theme-one-dark'
    import { EditorView } from 'codemirror';
    import { WrapText } from 'lucide-vue-next';
    import { Button } from '@ui-shad/components/button'
    import { ref, watch } from 'vue';
    import { formatCode } from '@/utils/funcs';
    import { Checkbox } from '@ui-shad/components/checkbox';


    const model = defineModel({ default: "" });
    const autoFormat = ref(false);
    const myTheme = EditorView.theme({
        "&": {
            color: 'red',
            backgroundColor: '#1b2321 !important'
        },
        ".cm-content": {
            // caretColor: "#0e9",
            // caretColor: "#1b2321"
        },
        "&.cm-focused .cm-cursor": {
            borderLeftColor: "#0e9",
        },
        "&.cm-focused .cm-selectionBackground, ::selection": {
            backgroundColor: "#fff"
        },
        ".cm-gutters": {
            // backgroundColor: "#fff",
            color: "#ddd",
            border: "none"
        }
    }, { dark: true })

    let isAutoFormat = false;

    watch(model, async v => {
        if (isAutoFormat) {
            isAutoFormat = false
            return
        }
        if (autoFormat.value && v) {
            console.log("Formatting code")
            isAutoFormat = true
            model.value = await formatCode(v)

        }
    }, { immediate: true })
    defineOptions({ inheritAttrs: false })
</script>
<template>
    <div class="flex flex-col overflow-hidden h-full">
        <div class="p-2 bg-accent w-full flex gap-2 items-center">
            <Button size="xs" variant="outline" title="Format" @click="async () => {
                model = await formatCode(model)
            }">
                <WrapText />
            </Button>
            <label class="flex-center gap-1">
                <Checkbox v-model="autoFormat" />
                <span>Auto-format</span>
            </label>

        </div>
        <CodeMirror v-model="model" :extensions="[oneDark, myTheme]" basic class="flex-1 min-h-0 overflow-y-scroll" wrap
            dark :lang="json()" />
    </div>

</template>