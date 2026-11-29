<script setup lang="ts">
    import { useWorkspaceStore } from '@/stores/workspace';
    import TuFileTree from '@ftree/components/TuFileTree.vue';
    import { onMounted, ref } from 'vue';
    import { FileTree, FlatTreeItem, TreeItem } from '@ftree/utils/types';
    import { flatToTreeItem } from '@ftree/utils/funcs';
    import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@ui-shad/components/dropdown-menu';
    import { Ellipsis } from 'lucide-vue-next';
    import { testFileTrees, testTreeItems } from '@/utils/consts';
    import * as addon from '../../../wailsjs/go/app/App';
    import { types } from '../../../wailsjs/go/models'

    import { Button } from '@ui-shad/components/button';
    import Dialog from '@ui-shad/components/dialog/Dialog.vue';
    import { DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@ui-shad/components/dialog';
    const _newWorkspace = 'New workspace';
    const newWorkspace = ref(_newWorkspace);
    const newWorkspaceModalOpen = ref(false);
    const store = useWorkspaceStore();

    const win = window;

    const fetchFileTree = async () => {
        try {
            const trees = await addon.FetchTrees();
            console.log({ trees: JSON.stringify(trees) })
            store.fileTrees = trees;
        } catch (err) {
            console.log(err)
            store.fileTrees = testFileTrees.map(types.FileTree.createFrom)

        }
    }

    const createNewWorkspace = async (e: any) => {
        e.preventDefault();
        try {
            const r = await addon.CreateTree(newWorkspace.value);
            store.fileTrees.push(r);
            newWorkspaceModalOpen.value = false
        } catch (err) {
            console.log(err)
        }
    }

    const onItemActive = async (open: boolean, _it: TreeItem, i: number) => {
        // if (!open) return;

        try {
            const it = _it//store.fileTrees[i].items.find(el => el.id == _it.id);
            if (_it.type == 'folder' || !_it.active) return
            const res = it.contentId ?
                await addon.GetTreeItemContent(it.contentId) :
                await addon.CreateTreeItemContent();
            if (!it.contentId) {
                it.contentId = res.id;
                res.name = it.label;
                await addon.SetItemContentId(it.id, res.id)
                await addon.UpdateTreeItemContent(res)
            }
            store.item = it as any
            store.content = res
        }
        catch (err) {
            console.log(err)
        }

    }

    const createNewItem = async (_it: TreeItem, tree: FileTree, i: number) => {
        let item: types.TreeItem = { ..._it } as any
        item.treeId = tree.id
        item = await addon.CreateTreeItem(item);
        // store.fileTrees[i].items.push(item);
        return { ..._it, id: item.id }
    }

    const _onDuplicateItem = async (id: string) => {
        console.log(`[on_dup] ${id}`)
        const res = await addon.DupTreeItem(id);
        // store.fileTrees.find(el => el.id == tree.id).items.push(res as any)
        return flatToTreeItem(res as FlatTreeItem)
    }
    onMounted(() => {
        console.log('Mounted')
        if (!store.fileTrees.length)
            fetchFileTree()
    });



</script>

<template>
    <div class="flex flex-col max-h-full">
        <div class="flex justify-between items-center gap-2 mb-2">
            <h3 class="text-xs">Workspaces</h3>
            <Dialog @update:open="o => {
                if (!o) { newWorkspace = _newWorkspace }
            }" v-model:open="newWorkspaceModalOpen">
                <DropdownMenu>
                    <DropdownMenuTrigger class="bg-accent rounded-md px-1">
                        <Ellipsis />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>

                        <DropdownMenuItem @click="newWorkspaceModalOpen = true;">
                            <DialogTrigger>New workspace</DialogTrigger>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <!-- New workspace modal -->
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>New workspace</DialogTitle>
                    </DialogHeader>

                    <form id="new-wp-form" @submit="createNewWorkspace">
                        <input autofocus aria-selected placeholder="Workspace name..." class="w-full inp" required
                            v-model="newWorkspace" />
                    </form>
                    <DialogFooter>
                        <div class="flex gap-2 justify-end">
                            <DialogClose as-child><Button label="Cancel" size="sm" color="neutral"
                                    @click="newWorkspaceModalOpen = false" type="button">Cancel</Button></DialogClose>

                            <Button form="new-wp-form" size="sm" type="submit">Ok</Button>
                        </div>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
        <div class="flex-grow flex flex-col gap-1.5">

            <TuFileTree v-for="(tree, i) of store.workspaces" class="w-full" :tree="tree" :open="true"
                @item-active="(active, it) => onItemActive(active, it, i)"
                 @rename-item="async (item, val) => {
                    let res = await addon.RenameTreeItem(item.id, val);
                    if (store.content && store.content.id == item.contentId) {
                        store.content.name = val
                    }
                    return res
                }" @clear-tree="async id => {
                    const tree = store.fileTrees.find(el => el.id == id)
                    await addon.DeleteTreeItems(tree.items.map(el => el.id))
                    tree.items = []

                    return
                }" @delete-item="async (item) => {
                    await addon.DeleteTreeItems([item.id])
                    if (item.active && item.type == 'file') {
                        store.content = null
                    }
                    return true
                }" @create-new-item="async it => await createNewItem(it, tree, i)"
                @duplicate-item="_onDuplicateItem" />
        </div>

    </div>
</template>