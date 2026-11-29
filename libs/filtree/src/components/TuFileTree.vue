<script setup lang="ts">
    import TuButtonGroup from '@ui-shad/components/TuButtonGroup.vue';
    import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@ui-shad/components/accordion';
    import Button from '@ui-shad/components/button/Button.vue';
    import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@ui-shad/components/dropdown-menu';
    import { ChevronDown, ChevronUp, Ellipsis, Workflow } from 'lucide-vue-next'
    import { FileTree, FileTreeProps, TreeItem, TreeState } from '../utils/types';
    import { ref, watch } from 'vue';
    import FileTreeContainer from './FileTreeContainer.vue';
    import TuTreeItem from './TuTreeItem.vue';
    import _ from "lodash"
    const isOpen = defineModel<boolean>("open", { default: false })
    const props = defineProps<FileTreeProps>();
    const _tree = ref<FileTree>(null)
    const val = ref("0")
    const state = ref<TreeState>({
        createNewItem: async (isFolder, items, item) => {
            onMouseup(_tree.value.items);
            if (item) {
                item.open = true;
                item.active = false;
            }
            const parentId = !item ? undefined : Array.isArray(item.children) ? item.id : item.parentId;
            const _items = item?.children || items;
            const newItem = await state.value.onCreateNewItem({
                id: "",
                label: isFolder ? 'New folder' : 'New file', children: isFolder ? [] : undefined, parentId,
                type: isFolder ? 'folder' : 'file', treeId: _tree.value.id
            })
            newItem.active = true;
            newItem.open = true
            _items.push(newItem)
            /* setTimeout(() => {
                _items[_items.length - 1].editable = true;
                _items[_items.length - 1].active = true;
            }, 300) */
        },
        duplicateItem: async (isFolder, items, item) => {
            onMouseup(_tree.value.items)
            if (item) {
                item.active = false;
            }
            const _items = item?.children || items;
            console.log("[dup] len:", _items.length)
            const newItem: TreeItem = state.value.onDuplicateItem ? await state.value.onDuplicateItem(item.id) :
                { ...item, id: `${Number(item.id) + 1}` }
            newItem.active = true
            newItem.editable = true
            _items.push(newItem)
            setTimeout(() => {
                _items[_items.length - 1].editable = true;
                _items[_items.length - 1].active = true;
            }, 200)


        },

        async onCreateNewItem(_item) {
            if (props.onCreateNewItem) {
                return await props.onCreateNewItem(_item);
            }
            return { ..._item, id: `${_tree.value.items.length + 1}` };
        },
        async onRenameItem(_id, value) {
            if (props.onRenameItem) {
                return await props.onRenameItem(_id, value);
            }
            return value;
        },
        async onDeleteItem(item, i) {
            _tree.value.items = _tree.value.items.filter(el => el.id != item.id)
            if (props.onDeleteItem) {
                return await props.onDeleteItem(item, i);
            }
            return true;
        }, async onClearTree(_id) {
            if (props.onClearTree) {
                return await props.onClearTree(_id);
            }
            return true;
        },
        onItemOpen: function (_open: boolean, it): void {
            return props.onItemOpen?.(_open, it)
        },
        onItemActive: function (active: boolean, it): void {
            return props.onItemActive?.(active, it)
        },
        onDuplicateItem: props.onDuplicateItem ? async (id) => {
            return props.onDuplicateItem(id)
        } : undefined
    })

    const onMouseup = (items: TreeItem[]) => {
        for (let item of items) {
            item.active = false;
            if (item.children) {
                onMouseup(item.children)
            }
        }
    }

    const toggleTree = () => {
        val.value = val.value == '0' ? '1' : '0'
    }

    watch(() => props.tree, $tree => {
        _tree.value = _.toPlainObject($tree)
    }, { immediate: true })
</script>

<template>
    <div class="w-full">
        <Accordion type="single" collapsible class="border-0" v-model:model-value="val">
            <AccordionItem value="1" class="border-0">
                <div class="bg-secondary py-0 rounded-md hover:no-underline w-full">
                    <TuButtonGroup class="w-full">
                        <Button @click="toggleTree" size="xs" icon="i-tabler-desk" variant="secondary" color="neutral"
                            class="flex-1 rounded-none justify-start">
                            <Workflow />
                            {{ _tree.label }}
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger @click="e => e.preventDefault()">
                                <Button variant="secondary" size="xs" class="rounded-none">
                                    <Ellipsis />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem @click="() => {
                                    isOpen = true
                                    state.createNewItem(false, _tree.items)
                                }">New HTTP request</DropdownMenuItem>
                                <DropdownMenuItem @click="() => {
                                    isOpen = true
                                    state.createNewItem(true, _tree.items)
                                }">New Folder</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem @click="async () => {
                                    try {
                                        if (state.onClearTree) {
                                            await state.onClearTree(_tree.id)

                                        } else {
                                            _tree.items = []
                                        }
                                    } catch (_) { }
                                }">Clear workspace</DropdownMenuItem>
                            </DropdownMenuContent>

                        </DropdownMenu>
                        <Button @click="toggleTree" variant="secondary" size="xs" class="rounded-none pl-0">
                            <ChevronDown v-if="val == '0'" />
                            <ChevronUp v-else />
                        </Button>
                    </TuButtonGroup>

                </div>
                <AccordionContent class="mt-2">
                    <h4 class="text-center my-0 py-0 text-xs" v-if="!_tree?.items.length">Empty</h4>
                    <FileTreeContainer v-else>
                        <TuTreeItem v-if="_tree" :parent-id="_tree.id as string" :state="state"
                            @mouseup="() => onMouseup(_tree.items)" :item="item" v-for="(item, i) of _tree.items"
                            :index="i" :key="i" :items="_tree.items" />
                    </FileTreeContainer>
                </AccordionContent>
            </AccordionItem>

        </Accordion>
    </div>
</template>