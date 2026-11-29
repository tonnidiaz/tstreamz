import "@ui-shad/styles.css";
import "./styles/tw.css";
import "./styles/main.scss";

import { createApp } from "vue";
import App from "./App.vue";
import { createPinia } from "pinia";

const app = createApp(App);
app.use(createPinia())
app.mount("#app");
