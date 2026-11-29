import type { FlatTreeItem } from "./types";

export const flatList: FlatTreeItem[] = [
    // Roots
    { treeId: "1",  id: "1", parentId: null, label: "Workspace", type: "folder" },
    { treeId: "1",  id: "2", parentId: null, label: "Shared", type: "folder" },

    // Workspace subtree
    { treeId: "1",  id: "3", parentId: "1", label: "Design", type: "folder" },
    { treeId: "1",  id: "4", parentId: "3", label: "Wireframes", type: "folder" },
    { treeId: "1",  id: "5", parentId: "4", label: "Homepage.sketch", type: "file" },
    { treeId: "1",  id: "6", parentId: "4", label: "LoginFlow.sketch", type: "file" },
    { treeId: "1",  id: "7", parentId: "3", label: "Assets", type: "folder" },
    { treeId: "1",  id: "8", parentId: "7", label: "logo.svg", type: "file" },
    { treeId: "1",  id: "9", parentId: "7", label: "banner.png", type: "file" },
    { treeId: "1",  id: "10", parentId: "1", label: "Docs", type: "folder" },
    { treeId: "1",  id: "11", parentId: "10", label: "Specifications.docx", type: "file" },
    { treeId: "1",  id: "12", parentId: "10", label: "Roadmap.md", type: "file" },

    // Deeper branch within Shared
    { treeId: "1",  id: "13", parentId: "2", label: "TeamPhotos", type: "folder" },
    { treeId: "1",  id: "14", parentId: "13", label: "Alice.jpg", type: "file" },
    { treeId: "1",  id: "15", parentId: "13", label: "Bob.jpg", type: "file" },
    { treeId: "1",  id: "16", parentId: "2", label: "Templates", type: "folder" },
    { treeId: "1",  id: "17", parentId: "16", label: "Proposal.docx", type: "file" },
    { treeId: "1",  id: "18", parentId: "16", label: "Report.docx", type: "file" },
    { treeId: "1",  id: "19", parentId: "16", label: "SubTemplates", type: "folder" },
    { treeId: "1",  id: "20", parentId: "19", label: "InvoiceTemplate.xlsx", type: "file" },
    {   treeId: "1",
        id: "21",
        parentId: "19",
        label: "PresentationTemplate.pptx",
        type: "file",
    },

    // Cross-link deeper nested levels
    { treeId: "1",  id: "22", parentId: "7", label: "Favicon.ico", type: "file" },
    { treeId: "1",  id: "23", parentId: "7", label: "banner-small.png", type: "file" },
    { treeId: "1",  id: "24", parentId: null, label: "index.html", type: "file" },
];


