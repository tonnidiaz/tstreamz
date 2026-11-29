export type FlatTreeItem = {
    id: string;
    treeId: string;
    parentId: string | null;
    label: string;
    type: "folder" | "file";
    [k: string]: any
};

export type FileTree = { id: string; label: string; items: TreeItem[] };
export type TreeState = {
    
    item?: TreeItem;
    items?: TreeItem[];
    isRename?: boolean;
    renameModalOpen?: boolean;
    onItemOpen: (_open: boolean, item: TreeItem) => void;
    onItemActive: (active: boolean, item: TreeItem) => void;
    onRenameItem: (item: TreeItem, value: string) => Promise<string>;
    onCreateNewItem: (item: TreeItem) => Promise<TreeItem>;
    onDeleteItem: (it: TreeItem, i: number) => Promise<boolean>;
    onClearTree: (id: string) => Promise<any>;

    createNewItem(
        isFolder: boolean,
        items: TreeItem[],
        nodeItem?: TreeItem
    ): void;
    duplicateItem(
        isFolder: boolean,
        items: TreeItem[],
        nodeItem?: TreeItem
    ): void;
    onDuplicateItem?(id: string) : Promise<TreeItem>
};
export type TreeItem = {
    id: string;
    parentId?: string;
    treeId: string;
    label: string;
    open?: boolean;
    active?: boolean;
    children?: TreeItem[];
    editable?: boolean;
    type: "file" | "folder";
    [k: string]: any
};

export type FileTreeProps = {
    tree: FileTree;
    onCreateNewItem?: TreeState["onCreateNewItem"];
    onRenameItem?: TreeState["onRenameItem"];
    onDeleteItem?: TreeState["onDeleteItem"];
    onItemOpen?: TreeState['onItemOpen'];
    onItemActive?: TreeState['onItemActive'];
    onClearTree?: TreeState['onClearTree'];
    onDuplicateItem?: TreeState['onDuplicateItem'];
};
