package app

import (
	"encoding/json"
	"fmt"
	"log"
	"tu-rest/src/db"
	"tu-rest/src/types"
	"tu-rest/src/utils"

	"github.com/syndtr/goleveldb/leveldb/util"
)

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

func (a *App) FetchTrees() []types.FileTree {
	data := make([]types.FileTree, 0)
	iter := db.DB.NewIterator(util.BytesPrefix(db.Prefs.Trees), nil)
	defer iter.Release()
	for iter.Next() {
		tree := utils.UnMarshal[types.FileTree](iter.Value())
		tree.Items = a.FetchTreeItems(tree.Id)
		data = append(data, tree)
	}
	return data
}

func (a *App) CreateTree(label string) (types.FileTree, error) {

	tree := types.FileTree{
		Id:    fmt.Sprint(db.CountPrefs(db.Prefs.Trees) + 1),
		Label: label, Items: make([]types.TreeItem, 0),
	}
	log.Println("[create_tree] new id: ", tree.Id)
	tree_b, _ := json.Marshal(tree)
	err := db.DB.Put(fmt.Append(db.Prefs.Trees, tree.Id), tree_b, nil)
	return tree, err
}
