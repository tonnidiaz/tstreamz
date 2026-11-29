<script setup lang="ts">
    import { File, Folder, FolderOpen } from 'lucide-vue-next';

    defineProps<{isFolder: boolean; open?: boolean}>()

</script>

<template>
    <span v-if="isFolder">
        <FolderOpen v-if="open" />
        <Folder v-else />
    </span>
    <File v-else />
</template>