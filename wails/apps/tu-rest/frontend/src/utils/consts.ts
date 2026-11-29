
export const METHODS = ["GET", "POST", "OPTIONS", "DELETE"] as const;
export const typeMap = {
    string: "text",
    number: "number",
    boolean: "checkbox",
    bigint: "number",
    symbol: "text",
    undefined: "text",
    object: "file",
    function: "hidden"
  };

  export const testTreeItems = [
    {
        label: 'app', children: [
            { label: 'home.tsx' },
            { label: 'about.tsx' },
            { label: 'contact.tsx' },
        ]
    },

    { label: 'index.ts' },
    { label: 'package.json.ts' },
    { label: 'java.c' },
    
    {
        label: 'romponents', children: [
            { label: 'comp-home.tsx' },
            { label: 'comp-about.tsx' },
            { label: 'comp-contact.tsx' },
        ]
    },
];

export const testFileTrees = [
    {
        "id": "1",
        "label": "TuTrader",
        "items": [
            {
                "id": "1",
                "treeId": "1",
                "parentId": null,
                "contentId": "1",
                "label": "GET bots",
                "type": "file",
                "prefix": null
            },
            {
                "id": "10",
                "treeId": "1",
                "parentId": null,
                "contentId": null,
                "label": "online",
                "type": "folder",
                "prefix": null
            },
            {
                "id": "11",
                "treeId": "1",
                "parentId": "10",
                "contentId": "10",
                "label": "POST auth/signup",
                "type": "file",
                "prefix": null
            },
            {
                "id": "12",
                "treeId": "1",
                "parentId": "10",
                "contentId": "11",
                "label": "POST bots/create",
                "type": "file",
                "prefix": null
            },
            {
                "id": "13",
                "treeId": "1",
                "parentId": "10",
                "contentId": "12",
                "label": "POST bots/create Copy",
                "type": "file",
                "prefix": null
            },
            {
                "id": "14",
                "treeId": "1",
                "parentId": null,
                "contentId": "13",
                "label": "GET /pairs",
                "type": "file",
                "prefix": null
            },
            {
                "id": "2",
                "treeId": "1",
                "parentId": null,
                "contentId": "2",
                "label": "GET bots Copy",
                "type": "file",
                "prefix": null
            },
            {
                "id": "3",
                "treeId": "1",
                "parentId": null,
                "contentId": "3",
                "label": "GET orders",
                "type": "file",
                "prefix": null
            },
            {
                "id": "5",
                "treeId": "1",
                "parentId": null,
                "contentId": "5",
                "label": "POST bots/create",
                "type": "file",
                "prefix": null
            },
            {
                "id": "6",
                "treeId": "1",
                "parentId": null,
                "contentId": "6",
                "label": "POST bots/update",
                "type": "file",
                "prefix": null
            },
            {
                "id": "7",
                "treeId": "1",
                "parentId": null,
                "contentId": "7",
                "label": "POST bots/tri_pair/update",
                "type": "file",
                "prefix": null
            },
            {
                "id": "8",
                "treeId": "1",
                "parentId": null,
                "contentId": "8",
                "label": "GET tri-orders",
                "type": "file",
                "prefix": null
            },
            {
                "id": "9",
                "treeId": "1",
                "parentId": null,
                "contentId": "9",
                "label": "POST auth/signup",
                "type": "file",
                "prefix": null
            }
        ]
    },
    {
        "id": "2",
        "label": "Vidld",
        "items": [
            {
                "id": "4",
                "treeId": "2",
                "parentId": null,
                "contentId": "4",
                "label": "GET dld: once-upon-a-time",
                "type": "file",
                "prefix": null
            }
        ]
    }
]