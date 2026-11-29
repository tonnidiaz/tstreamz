import { HttpOpts, TreeItem } from "@/utils/types";
import { buildFiletree } from "@ftree/utils/funcs";
import { FileTree, FlatTreeItem } from "@ftree/utils/types";
import { defineStore } from "pinia";
import {types as addon} from "../../wailsjs/go/models"

export const useWorkspaceStore = defineStore("wp", {
    state: () => ({
        fileTrees: [] as addon.FileTree[],
        content: null as addon.TreeItemContent | null,
        item: null as TreeItem,
        isSending: false,
        response: {} as {
            [k: string]: {
                data?: string;
                config?: {
                    status: number;
                    duration: number;
                    size: number;
                    time: string;
                    headers: HttpOpts;
                };
            };
        },
        parsedResp: "",
        file: null,
    }),

    getters: {
        // parsed
        workspaces(): FileTree[] {
            return this.fileTrees.map((tree) => ({
                ...tree,
                items: buildFiletree(tree.items as FlatTreeItem[]),
            }));
        },
    },
});
