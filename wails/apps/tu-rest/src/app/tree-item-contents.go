package app

import (
	"encoding/json"
	"fmt"
	"log"
	"tu-rest/src/db"
	"tu-rest/src/types"
	"tu-rest/src/utils"
)

func (a *App) CreateTreeItemContent() (*types.TreeItemContent, error) {
	pref := db.Prefs.TreeItemContents
	item := &types.TreeItemContent{
		Id:       db.GenId(pref),
		Name:     "",
		Url:      "",
		Method:   "",
		Params:   []types.P{},
		Headers:  []types.P{},
		Selected: map[string]map[string]bool{},
	}
	log.Println("[create_content] new id: ", item.Id)
	item_b, _ := json.Marshal(item)

	err := db.DB.Put(fmt.Append(pref, item.Id), item_b, nil)
	return item, err
}

func (a *App) UpdateTreeItemContent(item *types.TreeItemContent) error {
	item_b, err := json.Marshal(item)
	if err != nil {
		return err
	}
	pref := db.Prefs.TreeItemContents
	err = db.DB.Put(fmt.Append(pref, item.Id), item_b, nil)
	return err
}

func (a *App) GetTreeItemContent(id string) (*types.TreeItemContent, error) {
	pref := db.Prefs.TreeItemContents
	b, err := db.DB.Get(fmt.Append(pref, id), nil)
	if err != nil {
		return nil, err
	}

	it := utils.UnMarshal[types.TreeItemContent](b)
	return &it, err
}
