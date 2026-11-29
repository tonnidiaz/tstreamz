export namespace types {
	
	export class TreeItem {
	    id: string;
	    treeId: string;
	    parentId?: string;
	    contentId?: string;
	    label: string;
	    type: string;
	    prefix: string;
	
	    static createFrom(source: any = {}) {
	        return new TreeItem(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.treeId = source["treeId"];
	        this.parentId = source["parentId"];
	        this.contentId = source["contentId"];
	        this.label = source["label"];
	        this.type = source["type"];
	        this.prefix = source["prefix"];
	    }
	}
	export class FileTree {
	    id: string;
	    label: string;
	    items: TreeItem[];
	
	    static createFrom(source: any = {}) {
	        return new FileTree(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.label = source["label"];
	        this.items = this.convertValues(source["items"], TreeItem);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class TreeItemContent {
	    id: string;
	    name: string;
	    url: string;
	    method: string;
	    body: string;
	    params: string[][];
	    headers: string[][];
	    selected: Record<string, any>;
	
	    static createFrom(source: any = {}) {
	        return new TreeItemContent(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.url = source["url"];
	        this.method = source["method"];
	        this.body = source["body"];
	        this.params = source["params"];
	        this.headers = source["headers"];
	        this.selected = source["selected"];
	    }
	}

}

