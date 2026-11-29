<script setup lang="ts">
    import { onMounted, ref } from 'vue';
    import HomePage from './components/HomePage.vue';

    import TuSidebar from './components/TuSidebar.vue';
    import axios from "axios";
    import RF_HomeContent from './components/rf/RF_HomeContent.vue';
    import { GetDocumentsDirectory, GetExecutablePath } from 'wailsjs/go/app/App';
    declare global {
        interface Window {
            wails: any;
        }
    }
    const ready = ref(false)
    const test = !window.wails;
    const testCode = ref(`{"_total":4,"data":[{"id":{"$oid":"687f6931a2b5457c10d98d47"},"bot_id":{"$oid":"687d95268ec68489c92a7926"},"a":{"$oid":"687f6933a2b5457c10d98d48"},"b":{"$oid":"687f6933a2b5457c10d98d49"},"c":{"$oid":"687f6933a2b5457c10d98d4a"},"tri_pair":{"a":"USDT","b":"USDC","c":"AITECH","minPerc":null},"filled":true,"profit":4,"_id":{"$oid":"687f6931a2b5457c10d98d47"}},{"id":{"$oid":"687f6a92a2b5457c10d98d4b"},"bot_id":{"$oid":"687d95268ec68489c92a7926"},"a":{"$oid":"687f6a92a2b5457c10d98d4c"},"b":{"$oid":"687f6a92a2b5457c10d98d4d"},"c":{"$oid":"687f6a92a2b5457c10d98d4e"},"tri_pair":{"a":"USDT","b":"USDC","c":"1INCH","minPerc":null},"filled":true,"profit":4,"_id":{"$oid":"687f6a92a2b5457c10d98d4b"}},{"id":{"$oid":"687f6aa4a2b5457c10d98d4f"},"bot_id":{"$oid":"687d95268ec68489c92a7926"},"a":{"$oid":"687f6aa4a2b5457c10d98d50"},"b":{"$oid":"687f6aa4a2b5457c10d98d51"},"c":{"$oid":"687f6aa4a2b5457c10d98d52"},"tri_pair":{"a":"USDT","b":"USDC","c":"SUI","minPerc":null},"filled":true,"profit":4,"_id":{"$oid":"687f6aa4a2b5457c10d98d4f"}},{"id":{"$oid":"687f6cc728bb2dc636d70ab4"},"bot_id":{"$oid":"687d95268ec68489c92a7926"},"a":{"$oid":"687f6cc728bb2dc636d70ab5"},"b":{"$oid":"687f6cc728bb2dc636d70ab6"},"c":{"$oid":"687f6cc728bb2dc636d70ab7"},"tri_pair":{"a":"USDT","b":"USDC","c":"SUI","minPerc":null},"filled":true,"profit":4,"_id":{"$oid":"687f6cc728bb2dc636d70ab4"}}]}`)
    const _initDb = async () => {
        try {
            ready.value = true
        } catch (err) {
            console.log(err)
        }
    }

    const sendReq = () => {
        axios({
            url: "http://localhost:8080/users/create", method: "POST", data: { name: "diaz", pwd: 'toor' }, headers: {
                'Content-Type': 'application/json', // Important: Set the Content-Type header
            },
        }).then((r) => console.log(r.data)).catch(console.log)
    }

    onMounted(async () => {
        console.log({ exe: await GetExecutablePath(), docs: await GetDocumentsDirectory() })
        _initDb()
    });
</script>

<template>
    <main v-if="ready || test" class="h-full w-full max-h-full bg-default max-w-full">

        <div class="h-full max-h-full flex w-full overflow-hidden max-w-full">

            <TuSidebar />
            <div class="flex-1 h-full min-w-0 max-h-full">
                <RF_HomeContent v-if="test" />

                <HomePage v-else />
            </div>
        </div>
    </main>
</template>
