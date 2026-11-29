<script setup lang="ts">
    import { useWorkspaceStore } from '@/stores/workspace';
    import { Tabs, TabsContent, TabsList, TabsTrigger } from '@ui-shad/components/tabs';
    import { storeToRefs } from 'pinia';
    import TuCodeMirror from '../TuCodeMirror.vue';

    const wpStore = useWorkspaceStore();
    const { content } = storeToRefs(wpStore)


</script>
<template>

    <Tabs default-value="raw" class="flex flex-col h-full">
        <TabsList class="w-full var-link justify-start">
            <TabsTrigger value="raw">Raw</TabsTrigger>
            <TabsTrigger value="file">File</TabsTrigger>
        </TabsList>
        <TabsContent class="text-sm flex-1 overflow-hidden" value="raw">
            <TuCodeMirror v-model="content.body" basic />
        </TabsContent>
    </Tabs>
</template>