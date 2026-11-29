<script setup lang="ts">
    import { types } from 'wailsjs/go/models'

    import { Checkbox } from '@ui-shad/components/checkbox';
    import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@ui-shad/components/table';
    import { computed,watch } from 'vue';
    import HomeTabField from './HomeTabField.vue';


    const props = defineProps<{
        k: 'params' | 'headers', store: types.TreeItemContent,
    }>();


    type Row = { key: string, value: any };

    const data = computed<Row[]>(() => [...props.store[props.k], ["", ""]].map(el => ({
        key: el.at(0) || "", value: el.at(1)
    })))

    const selectedCnt = computed(() => Object.values(props.store.selected[props.k]).filter(el => el).length)

    const onCheckUpdate = (v: boolean | "indeterminate") => {
        for (let key in props.store.selected[props.k]) {
            if (key == `${data.value.length - 1}`) continue
            props.store.selected[props.k][key] = v ? true : false
        }
    }

    watch([() => props.store.id, () => props.k], ([_, k]) => {
        const selected = props.store.selected;
        // console.log('Here..', {k, selected: selected[k]})
        if (!selected[k] || !Object.keys(selected).length) {
            // console.log('Here set..')
            props.store.selected[k] = { 0: true };
        }
    }, { immediate: true })

    watch(data, _data => {
        props.store.selected[props.k][_data.length - 1] = true
    }, { immediate: true })
</script>

<template>
    <div class="w-full flex-col my-3">
        <Table class="border rounded-md">
            <TableHeader>
                <TableRow>
                    <TableHead>
                        <Checkbox
                            :model-value="selectedCnt - 1 == data.length - 1 ? true : selectedCnt - 1 ? 'indeterminate' : false"
                            @update:model-value="onCheckUpdate" />
                    </TableHead>
                    <TableHead>Key</TableHead>
                    <TableHead>Value</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow v-for="(row, i) of data">
                    <TableCell>
                        <Checkbox :disabled="i == data.length - 1" v-model="store.selected[k][`${i}`]" />
                    </TableCell>
                    <TableCell>
                        <HomeTabField placeholder="key" :k="k" :index="i" :data-len="data.length" :store="store"
                            :is-val="false" />
                    </TableCell>
                    <TableCell>
                        <HomeTabField placeholder="value" :k="k" :index="i" :data-len="data.length" :store="store"
                            :is-val="true" />
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    </div>
</template>