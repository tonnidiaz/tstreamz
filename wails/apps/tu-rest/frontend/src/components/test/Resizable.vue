<script setup lang="ts">
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@ui-shad/components/resizable'
</script>

<template>
  <ResizablePanelGroup direction="horizontal"     class="min-h-[200px] max-w-md rounded-lg border"
  >
    <ResizablePanel >One</ResizablePanel>
    <ResizableHandle with-handle/>
    <ResizablePanel>Two</ResizablePanel>
  </ResizablePanelGroup>
</template>