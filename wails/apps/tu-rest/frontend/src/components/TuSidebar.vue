<script setup lang="ts">
    import { Tabs, TabsContent, TabsList, TabsTrigger } from '@ui-shad/components/tabs';
    import { Files, Info, Settings, Users } from 'lucide-vue-next';
    import { ref, watch } from 'vue';
    import WorkspaceTab from './sidebar/WorkspaceTab.vue';

    const tabOpen = ref(false);
    const c = ref(true);

    function toggleCollapse() {
        tabOpen.value = !tabOpen.value
    }
    const currTab = ref('0')

    watch(currTab, (_) => {
        tabOpen.value = false;
        c.value = false
    })

</script>
<template>
    <KeepAlive>
        <Tabs orientation="vertical" default-value="files" class="flex h-full rounded-none max-w-fit">
            <TabsList class="w-14 flex flex-col justify-start h-full rounded-none gap-2 z-10">
                <TabsTrigger @click="() => {
                    toggleCollapse()
                }" value="files">
                    <Files />
                </TabsTrigger>
                <TabsTrigger @click="() => {
                    toggleCollapse()
                }" value="users">
                    <Users />
                </TabsTrigger>
                <TabsTrigger value="settings">
                    <Settings />
                </TabsTrigger>
                <TabsTrigger value="info">
                    <Info />
                </TabsTrigger>
            </TabsList>
            <TabsContent value="files" :class="`m-0 ${!tabOpen ? '-translate-x-[500%] absolute' : ''}`">
                <WorkspaceTab :class="`px-3 py-1 border-r border-accent h-full bg-accent/50 overflow-x-hidden`" />
            </TabsContent>
        </Tabs>
    </KeepAlive>
</template>