package utils

type FileTree struct {
	Id    string     `json:"id"`
	Label string     `json:"label"`
	Items []TreeItem `json:"items"`
}

type TreeItem struct {
	id      string
	tree_id string
	label   string
}
