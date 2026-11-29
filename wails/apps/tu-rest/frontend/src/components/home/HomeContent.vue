<script setup lang="ts">
    import { METHODS } from '@/utils/consts';
    import { isValidURL, searchParamsToEntries } from '@/utils/funcs';
    import _ from 'lodash';
    import { storeToRefs } from 'pinia';
    import { computed, ref, toRaw, watch } from 'vue';
    import axios, { AxiosError, AxiosRequestConfig } from 'axios';
    import { useWorkspaceStore } from '@/stores/workspace';

    import { types } from '../../../wailsjs/go/models'
    import * as addon from '../../../wailsjs/go/app/App'
    import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@ui-shad/components/resizable';
    import { Form } from '@ui-shad/components/form';
    import TuButtonGroup from '@ui-shad/components/TuButtonGroup.vue';
    import { Button } from '@ui-shad/components/button';
    import { Input } from '@ui-shad/components/input';
    import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-shad/components/select';
    import { BrushCleaning, Clock, Copy } from 'lucide-vue-next';
    import { Tabs, TabsContent, TabsList, TabsTrigger } from '@ui-shad/components/tabs';
    import HomeTab from './HomeTab.vue';
    import HomeBodyTab from './HomeBodyTab.vue';
    import { Progress } from '@ui-shad/components/progress';
    import TuCodeMirror from '../TuCodeMirror.vue';
    const wpStore = useWorkspaceStore()
    const { content, item, isSending, parsedResp } = storeToRefs(wpStore);
    const nochanges = ref(true);
    const updatedUrl = computed(() => content.value.url);

    const response = computed({
        get: () => wpStore.response[content.value.id], set(val) {
            wpStore.response[content.value.id] = val
        }
    })

    const tab = ref("params")

    const id = "home__panel"
    const contentName = ref(content.value.name);

    let axiosAbortCtrl: AbortController | undefined;

    const onSubmit = async (e) => {
        const t1 = Date.now();
        const _content = content.value;
        isSending.value = true;
        try {
            axiosAbortCtrl = new AbortController();
            e.preventDefault();
            const headers = Object.fromEntries(_content.headers.filter((el, i) => {
                return el[0] && _content.selected["headers"][`${i}`]
            }));
            response.value = null;

            const data = _content.method == "GET" || !_content.body
                ? undefined
                : JSON.parse(_content.body)

            const config: AxiosRequestConfig = {
                url: _content.url,
                headers: { ...headers, 'Content-Type': 'application/json' },
                data,
                method: _content.method,
                signal: axiosAbortCtrl.signal
            }
            console.log(config);
            const res = await axios.request(config);
            let elapsed = Date.now() - t1;
            response.value = {
                data: res.data, config: {
                    status: res.status,
                    duration: elapsed,
                    size: Number(res.headers["content-length"]) / 1024,
                    time: new Date().toLocaleTimeString(),
                    headers: Object.entries(res.headers),
                }
            };

            alert(`Request sent at: ${new Date().toLocaleTimeString()}`)
        } catch (err) {
            const duration = Date.now() - t1;
            console.log("Failed to send req:", err);
            let msg: any = { message: "Failed to send request." };
            let status = 500;
            let size = 0;
            let headers = [];

            if (axios.isCancel(err)) {
                msg = "Request canceled!";
            } else if (axios.isAxiosError(err)) {
                let _err = err as AxiosError;
                msg = _err.response?.data || _err.message;
                status = _err.status || status;
                size = Number(_err.config?.headers["content-length"] || 0);
                headers = Object.entries(_err.response?.headers || {}) || []
            }

            response.value = {
                data: msg, config: {
                    status,
                    duration,
                    size,
                    time: new Date().toLocaleTimeString(),
                    headers,
                }
            }
        } finally {
            isSending.value = false
        }
    };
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

    watch(() => content.value.id, (id) => {
        if (!response.value) {
            wpStore.response[id] = {}
        }
    })

</script>

<template>

    <div class="flex-1 flex flex-col gap-2 h-full overflow-hidden py-2">
        <div class="mx-4 rounded-md p-1 border-b-2 border-accent">
            <h1 class="font-bold">[ {{ item.label }} ]</h1>
        </div>

        <ResizablePanelGroup :id="id" :auto-save-id="id" direction="vertical">
            <ResizablePanel class="overflow-hidden px-4 h-full">
                <div class="flex flex-col min-w-0 gap-2 5 max-h-full h-full">
                    <div class="">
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
                        <form @submit="onSubmit" class="flex w-full gap-2">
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

                            <TabsContent v-if="tab != 'body'" :value="tab" class="overflow-y-auto h-full">
                                <HomeTab :k="tab as any" :store="wpStore.content" />
                            </TabsContent>
                            <TabsContent v-else value="body" class="overflow-hidden h-full">
                                <HomeBodyTab />
                                <div class="flex-col h-full hidden">
                                    <div class="h-[45px] bg-green-700"></div>
                                    <div class="overflow-y-auto flex-1">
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
                                                <span title="time" class="underline">
                                                    {{ response.config.time }}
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