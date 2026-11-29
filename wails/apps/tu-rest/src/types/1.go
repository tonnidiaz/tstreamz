package types

type FileTree struct {
	Id    string     `json:"id"`
	Label string     `json:"label"`
	Items []TreeItem `json:"items"`
}

type TreeItem struct {
	Id        string `json:"id"`
	TreeId    string `json:"treeId"`
	ParentId  string `json:"parentId,omitempty"`
	ContentId string `json:"contentId,omitempty"`
	Label     string `json:"label"`
	Type      string `json:"type"`
	Prefix    string `json:"prefix"`
}
type P = [2]string
type TreeItemContent struct {
	Id       string                     `json:"id"`
	Name     string                     `json:"name"`
	Url      string                     `json:"url"`
	Method   string                     `json:"method"`
	Body     string                     `json:"body"`
	Params   []P                        `json:"params"`
	Headers  []P                        `json:"headers"`
	Selected map[string]map[string]bool `json:"selected"`
}
