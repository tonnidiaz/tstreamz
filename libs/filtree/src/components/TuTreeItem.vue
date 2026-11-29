<script setup lang="ts">
    import FileTreeContainer from './FileTreeContainer.vue';
    import { computed, ref, watch } from 'vue';
    import { TreeItem, TreeState } from '../utils/types';
    import TuButtonGroup from '@ui-shad/components/TuButtonGroup.vue';
    import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from '@ui-shad/components/context-menu';
    import { Button } from '@ui-shad/components/button';
    import { Form } from '@ui-shad/components/form';
    import TreeItemIcon from './TreeItemIcon.vue';


    const props = defineProps<{
        item: TreeItem; index: number;
        items: TreeItem[]; state: TreeState;
        onMouseup: () => void; parentId: string
    }>();

    const isFolder = computed(() => Array.isArray(props.item.children))
    const variant = computed(() => props.item.active ? 'link' : 'ghost')
    const color = computed(() => props.item.active ? 'primary' : 'neutral');
    const isEditing = computed(() => props.item.editable)

    // const isInitBlur = ref(true);
    const newName = ref(props.item.label);
    const inpRef = ref<HTMLInputElement>(null);
    const win = window;

    const stopEditing = async () => {
        console.log('[stop_edting]')
        try {
            if (newName.value) {
                const _newName = await props.state.onRenameItem(props.item, newName.value)
                props.item.label = _newName
            }
        } catch (err) {
            console.log(err)
        } finally {
            props.item.editable = false;

        }

    }

    const _duplicaTee = async () => {
        try {
            await props.state.duplicateItem(false, props.items, props.item);
        } catch (err) {
            console.log(err)
        } finally {
            setTimeout(() => { props.item.active = false }, 300)
        }
    }

    watch(() => props.item.label, item => {
        newName.value = item
    });

    watch(() => props.item.open, _open => {
        props.state.onItemOpen(_open, props.item);
    })
    watch(() => props.item.active, _active => {
        props.state.onItemActive(_active, props.item);
    }, { immediate: true })

    watch(inpRef, inp => {
        if (inp) {
            setTimeout(() => {
                inp.focus();
                inp.select();
            }, 200)

        }
    }, { immediate: true })

</script>

<template>
    <li class="">
        <TuButtonGroup class="w-full border-0">
            <ContextMenu class="w-full">
                <ContextMenuTrigger class="w-full h-full rounded-md">
                    <Button :color="color" :variant="variant" size="sm" @mousedown="(e: MouseEvent) => {
                        if (e.button == 0 && !isEditing) item.open = !item.open;

                    }" @mouseup="(e: MouseEvent) => {
                        if (e.button == 0 && !isEditing) {

                            if (!isFolder) {
                                onMouseup();
                                item.active = true;
                            }
                        }

                    }" class="btn flex-1 justify-start px-2 w-full">
                        <TreeItemIcon :is-folder="isFolder" :open="item.open" />
                        <span v-if="!isEditing" class="truncate">{{ item.label }}</span>
                        <Form v-else class="w-full" @submit="e => {
                            stopEditing()
                        }">
                            <input ref="inpRef" required v-model="newName" aria-selected @blur="() => {
                                stopEditing();
                                // isInitBlur = true
                            }" class="xs no-ring flex-1 inp input" variant="subtle" />
                        </Form>

                    </Button>
                </ContextMenuTrigger>
                <ContextMenuContent>
                    <ContextMenuItem @click="() => {
                        item.editable = true
                    }">Rename</ContextMenuItem>
                    <ContextMenuItem @click="_duplicaTee">Duplicate</ContextMenuItem>
                    <ContextMenuItem @click="() => {
                        props.state.createNewItem(false, props.items, props.item)
                    }">New file</ContextMenuItem>
                    <ContextMenuItem @click="() => {
                        props.state.createNewItem(true, props.items, props.item)
                    }">New folder</ContextMenuItem>

                    <ContextMenuSeparator />

                    <ContextMenuItem @click="async () => {
                        if (win.confirm(`Delete ${props.item.label}?`)) {
                            if (await props.state.onDeleteItem(props.item, props.index)) {
                                // props.items.splice(props.index, 1)
                            }
                        }
                    }">Delete</ContextMenuItem>
                </ContextMenuContent>
            </ContextMenu>
            <!-- <UDropdownMenu v-if="!isEditing" :items="ddItems">
                <UButton :color="color" :variant="variant" size="xs" icon="i-tabler-dots-vertical" />
            </UDropdownMenu> -->
        </TuButtonGroup>
        <FileTreeContainer v-if="item.open && item.children">
            <TuTreeItem :state="state" @mouseup="onMouseup" v-for="(ch, i) of item.children" :item="ch" :k="index + i"
                :index="i" :key="i" :items="item.children" :parent-id="item.id" />
        </FileTreeContainer>
    </li>
</template>
