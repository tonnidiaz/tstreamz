import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tsconfigPaths from "vite-tsconfig-paths";
import path from 'node:path'
import { fileURLToPath } from "node:url";
import { readFileSync, writeFileSync } from "node:fs";
import ts from "typescript";

console.log('\nvite.config\n')
const libToPath = (lib: string) => {
    let libDirname = path.dirname(import.meta.resolve(`${lib}/package.json`));
    libDirname = fileURLToPath(new URL(libDirname));
    libDirname = path.join(libDirname, "src", "**", "*");
    let ret = libDirname;
    ret = path.relative(import.meta.dirname, ret);
    return ret;
}; 
const extLibToPath = (lib: string) => {
    let libDirname = path.dirname(import.meta.resolve(`${lib}`));
    libDirname = fileURLToPath(new URL(libDirname));
    libDirname = path.join(libDirname, "**", "*");
    let ret = path.relative(import.meta.dirname, libDirname);
    return ret;
};

const include = [
    "wailsjs", "./wails.d.ts"
]
const exclude = [
    "node_modules",
    "src-tauri"
] 
const genAliases = () => {
    console.log('[gen-aliases]')
    const refFile = "tsconfig.ref.json";
    const saveFile = "tsconfig.json";
    const res = readFileSync(refFile, { encoding: "utf-8" });
    const config = ts.parseConfigFileTextToJson(refFile, res).config;
    if (!config.compilerOptions.paths) {
        config.compilerOptions.paths = {};
    }
    if (!config.include) config.include = [];
    if (!config.exclude) config.exclude = [];
    config.include.push(...include)
    config.exclude.push(...exclude)

    let alias: {[k: string]: string} = {
        '@ui-shad/*': libToPath("@libs/ui-shad"),
        '@ftree/*': libToPath("@libs/ftree"),
        'wailsjs/*': "./wailsjs/*",
    };
 
    // add alias to config aliases
    Object.entries(alias).forEach(([k, v]) => {
        config.compilerOptions.paths[k] = [v.replace("**/*", "*")];
        config.include.push(v);
    });
    alias = {};
    for (let [k, v] of Object.entries<string>(config.compilerOptions.paths)) {
        v = v[0].replace("/*", "");
        alias[k.replace("/*", "")] = fileURLToPath(new URL(v, import.meta.url));
    }

    console.log({ config: config.compilerOptions.paths });
    writeFileSync(saveFile, JSON.stringify(config, null, "    "));
    console.log({ alias });
    return alias;
};

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue()
        , tsconfigPaths({ ignoreConfigErrors: true })],

    // Vite options tailored for Tauri development and only applied in `tauri dev` or `tauri build`
    //
    // 1. prevent Vite from obscuring rust errors
    clearScreen: false,
    // 2. tauri expects a fixed port, fail if that port is not available
    server: {
    
        port: 1420,
        strictPort: true,
        watch: {
            // 3. tell Vite to ignore watching `src-tauri`
            ignored: ["**/src-tauri/**"],
        },
    },
    resolve: {
        alias: genAliases()
    }

});
