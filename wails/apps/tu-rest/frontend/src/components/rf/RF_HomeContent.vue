<script setup lang="ts">
    import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@ui-shad/components/resizable';
    import { Form } from '@ui-shad/components/form';
    import TuButtonGroup from '@ui-shad/components/TuButtonGroup.vue';
    import { Button } from '@ui-shad/components/button';
    import { Input } from '@ui-shad/components/input';
    import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-shad/components/select';
    import { BrushCleaning, Clock, Copy } from 'lucide-vue-next';
    import { Tabs, TabsContent, TabsList, TabsTrigger } from '@ui-shad/components/tabs';
    import { computed, ref, toRaw, watch } from 'vue';
    import { HttpOpts, TreeItem } from '@/utils/types';
    import { types } from '../../../wailsjs/go/models'
    import * as addon from '../../../wailsjs/go/app/App'
    import { METHODS } from '@/utils/consts';
    import HomeTab from '../home/HomeTab.vue';
    import { isValidURL, searchParamsToEntries } from '@/utils/funcs';
    import _ from 'lodash'
    import TuCodeMirror from '../TuCodeMirror.vue';
    import { Progress } from '@ui-shad/components/progress';

    const fileTrees = ref("[{\"id\":\"1\",\"label\":\"New workspace\",\"items\":[{\"id\":\"1\",\"treeId\":\"1\",\"parentId\":null,\"contentId\":\"1\",\"label\":\"New file bozo\",\"type\":\"file\",\"prefix\":null},{\"id\":\"2\",\"treeId\":\"1\",\"parentId\":null,\"contentId\":\"2\",\"label\":\"New file bozo Copy\",\"type\":\"file\",\"prefix\":null}]},{\"id\":\"2\",\"label\":\"Wp2\",\"items\":[]}]")
    const nochanges = ref(true);
    const updatedUrl = computed(() => content.value.url);
    const id = 'rf-panels'
    const item = ref<TreeItem>({
        id: '1',
        treeId: '1',
        parentId: '',
        contentId: '1',
        label: 'Item 1',
        type: 'file',
        prefix: ''
    });

    const content = ref<types.TreeItemContent>({
        name: item.value.label,
        id: '1',
        url: 'http://localhost:8000',
        method: 'GET',
        params: [],
        headers: [],
        body: '',
        selected: {}
    })

    const contentName = ref(content.value.name);
    const tab = ref("body")

    const response = ref<{
        data?: string;
        config?: {
            status: number;
            duration: number;
            size: number;
            headers: HttpOpts;
        };
    }>({})

    const parsedResp = ref(""), isSending = ref(false);
    let axiosAbortCtrl: AbortController | undefined;

    async function saveContent(_content: types.TreeItemContent) {
        try {

            await addon.UpdateTreeItemContent(_content);
            nochanges.value = true
        } catch (err) {
            console.log(err)
        }
    }



    watch([() => content.value.params, () => content.value.selected.params], ([paramz, selectedParams]) => {
        const params = paramz.filter((el, i) => (el.length == 2 || el[1]) && selectedParams[i])
        const paramsStr = new URLSearchParams(params).toString();
        const url = isValidURL(content.value.url);
        let newUrl = paramsStr ? `?${paramsStr}` : '';
        if (url) {
            const urlParams = searchParamsToEntries(url.searchParams);
            if (_.isEqual(toRaw(params), urlParams)) {
                return;
            }
            newUrl = `${url.origin}${url.pathname}${newUrl}`;
        }
        content.value.url = newUrl
    }, { deep: true })

    watch([() => content.value.url, content.value.params], ([url]) => {
        const _url = isValidURL(url);
        if (_url) {
            const urlParams = searchParamsToEntries(_url.searchParams);
            const params = toRaw(content.value.params);
            const cond1 = _.isEqual(params, urlParams), cond2 = url == updatedUrl.value;

            if (cond1 && cond2) return;
            console.log('Updating params...')
            content.value.params = urlParams;
        }
    })

    watch(content, (_c) => {
        nochanges.value = false;
        saveContent(_c)
    }, { deep: true, immediate: false })

    watch(() => content.value.name, _name => {
        contentName.value = _name

    })

    watch(response, resp => {
        if (response) {
            const response = resp?.data
            const res = typeof response == 'object' ? JSON.stringify(response) : response;
            parsedResp.value = res
        }

    }, { deep: true, immediate: true })
</script>
<template>

    <div class="flex-1 flex flex-col gap-2 h-full overflow-hidden py-2">
        <div class="mx-4 rounded-md p-1 border-b-2 border-accent">
            <h1 class="font-bold">[ {{ item.label }} ]</h1>
            <input class="inp" placeholder="username..."/>
        </div>

        <ResizablePanelGroup :id="id" :auto-save-id="id" direction="vertical">
            <ResizablePanel class="overflow-hidden px-4 h-full">
                <div class="flex flex-col min-w-0 gap-2 5 max-h-full h-full">
                    <div class="hidden">
                        <Form class="w-full">
                            <TuButtonGroup class="w-full hidden">
                                <Input variant="none" v-model="contentName" placeholder="Request name..."
                                    class="flex-1 border-b" />
                                <Button @click="() => {
                                    item.label = contentName;
                                    content.name = contentName;
                                }" :disabled="!contentName || item.label == contentName" type="button" color="neutral"
                                    size="xs">Save</Button>
                            </TuButtonGroup>
                        </Form>
                        <form class="flex w-full gap-2">
                            <TuButtonGroup class="w-full">
                                <Select v-model="content.method">
                                    <SelectTrigger class="w-fit">
                                        <SelectValue placeholder="Method"></SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem v-for="m of METHODS" :value="m">{{ m }}</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Input variant="outline" spellcheck="false" required v-model="content.url"
                                    placeholder="e.g. https://tunedstreamz.com" type="url"
                                    class="flex-1 sm font-mono text-sm" />
                                <Button type="submit" class="w-13 flex-center" size="xs">Send</Button>
                            </TuButtonGroup>

                        </form>
                    </div>

                    <Tabs v-model="tab" class="flex flex-col flex-1 overflow-hidden">
                        <TabsList class="var-link w-full justify-start">
                            <TabsTrigger value="params">Params</TabsTrigger>
                            <TabsTrigger value="body">Body</TabsTrigger>
                            <TabsTrigger value="headers">Headers</TabsTrigger>
                        </TabsList>
                        <div class="overflow-hidden flex-1 min-h-0">
                            <TabsContent v-if="tab != 'body'" :value="tab">
                                <HomeTab :k="tab as any" :store="content" />
                            </TabsContent>
                            <TabsContent v-else value="body" class="h-full">
                                <!-- <HomeBodyTab /> -->
                                <div class="flex flex-col h-full">
                                    <div class="h-[45px] bg-green-700"></div>
                                    <div class="overflow-y-auto">
                                        <ul>
                                            <li v-for="(_, i) in Array(100).fill(0)" class="h-[50px] my-1 bg-red-900">
                                                <h2>Item {{ i + 1 }}</h2>
                                            </li>
                                        </ul>
                                    </div>

                                </div>

                            </TabsContent>
                        </div>

                    </Tabs>
                </div>
            </ResizablePanel>
            <ResizableHandle with-handle />
            <ResizablePanel class=" relative h-full w-full p-1 rounded-md flex flex-col overflow-y-hidden">


                <Tabs default-value="response" class="w-full h-full">
                    <TabsList class="justify-start">
                        <TabsTrigger value="response">Response</TabsTrigger>
                        <TabsTrigger value="headers">Headers</TabsTrigger>
                    </TabsList>
                    <div class="rounded-sm relative h-full flex flex-col max-h-full">
                        <TabsContent value="response" class="h-full">
                            <div class="h-full flex flex-col">
                                <div v-if="parsedResp"
                                    class="w-full flex gap-2 mb-1 py-1 bg-elevated border-b rounded-md items-center">
                                    <Button size="xs" variant="outline">
                                        <Copy />
                                    </Button>
                                    <Button size="xs" variant="outline"></Button>
                                    <Button size="xs" variant="outline" @click="response.data = ''">
                                        <BrushCleaning />
                                    </Button>

                                    <div v-if="response?.data && response.config">
                                        <div>
                                            <div
                                                :class='`flex gap-3 items-center flex-1 font-mono text-xs font-bold ${response.config.status != 200 ? "text-red-500" : "text-green-500"}`'>
                                                <span title="status">
                                                    {{ response.config.status }}
                                                </span>
                                                <span title="duration" class="flex items-start gap-1">
                                                    <Clock :size="15" />
                                                    {{ response.config.duration }}ms
                                                </span>
                                                <span title="size">
                                                    {{ response.config.size.toFixed(3) }}kb
                                                </span>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                <div class="flex-1 min-h-0 overflow-y-scroll">
                                    <div v-if="!response" class="w-full h-full flex-center gap-2 flex-col opacity-70">
                                        <div v-if="isSending" class="flex-center gap-2 flex-col ">
                                            <Progress class="h-1 progress-indeterminate" :model-value="10">
                                            </Progress>
                                            <Button @click="() => { axiosAbortCtrl.abort() }" size="xs"
                                                variant="outline">
                                                Cancel request
                                            </Button>
                                        </div>
                                        <p v-else class="font-semibold">Nothing to show</p>
                                    </div>
                                    <TuCodeMirror v-else readonly v-model="parsedResp" />
                                </div>
                            </div>

                        </TabsContent>

                    </div>

                </Tabs>
            </ResizablePanel>
        </ResizablePanelGroup>
    </div>

</template>