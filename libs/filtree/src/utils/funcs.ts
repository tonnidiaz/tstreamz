import { FlatTreeItem, TreeItem } from "./types";

export function buildFiletree(flatArray: FlatTreeItem[]) {

    // Store references to nodes by their IDs
    const nodeMap = {};

    // Store the root nodes of the tree
    const result: TreeItem[] = [];

    // Create a reference object
    flatArray.forEach(item => {
        nodeMap[item.id] = { ...item, children: item.type == 'folder' ? [] : undefined };
    });

    // Build the tree array
    flatArray.forEach(item => {
        const node = nodeMap[item.id];
        if (item.parentId) {
            // console.log(nodeMap[item.parentId])
            nodeMap[item.parentId]?.children.push(node);
        } else {
            result?.push(node);
        }
    });

    return result;
}

export function flatToTreeItem(item: FlatTreeItem): TreeItem{
    return { ...item, children: item.type == 'folder' ? [] : undefined };
}