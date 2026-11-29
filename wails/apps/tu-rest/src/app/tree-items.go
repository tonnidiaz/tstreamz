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

func (a *App) CreateTreeItem(item types.TreeItem) (*types.TreeItem, error) {
	pref := db.Prefs.TreeItems

	item.Id = db.GenId(pref)
	log.Println("[create_item] new id: ", item.Id)
	item_b, _ := json.Marshal(item)

	err := db.DB.Put(fmt.Append(pref, item.Id), item_b, nil)
	return &item, err
}

func (a *App) FetchTreeItems(tree_id string) []types.TreeItem {
	data := make([]types.TreeItem, 0)
	iter := db.DB.NewIterator(util.BytesPrefix(db.Prefs.TreeItems), nil)
	defer iter.Release()
	for iter.Next() {
		item := utils.UnMarshal[types.TreeItem](iter.Value())
		if item.TreeId != tree_id {
			continue
		}
		data = append(data, item)
	}
	return data
}

func (a *App) RenameTreeItem(id, label string) (string, error) {
	_error := func(err error) (string, error) {
		return "", err
	}
	pref := db.Prefs.TreeItems
	item, err := a.GetTreeItem(id)
	if err != nil {
		return _error(err)
	}
	item.Label = label
	b, err := json.Marshal(item)
	if err != nil {
		return _error(err)
	}
	err = db.DB.Put(fmt.Append(pref, id), b, nil)
	if err != nil {
		return _error(err)
	}

	content_id := item.ContentId
	// update content label as well
	if content_id != "" {
		content, err := a.GetTreeItemContent(content_id)
		if err == nil {
			content.Name = label
			a.UpdateTreeItemContent(content)
		}
	}
	return label, nil
}

func (a *App) GetTreeItem(id string) (*types.TreeItem, error) {
	pref := db.Prefs.TreeItems
	b, err := db.DB.Get(fmt.Append(pref, id), nil)
	if err != nil {
		return nil, err
	}

	it := utils.UnMarshal[types.TreeItem](b)
	return &it, err
}

func (a *App) SetItemContentId(id, content_id string) (string, error) {
	pref := db.Prefs.TreeItems
	item, err := a.GetTreeItem(id)
	if err != nil {
		return "", err
	}

	item.ContentId = content_id
	b, err := json.Marshal(item)
	if err != nil {
		return "", err
	}
	err = db.DB.Put(fmt.Append(pref, id), b, nil)
	return content_id, err
}

func (a *App) DeleteTreeItems(ids []string) error {
	pref := db.Prefs.TreeItems
	all := make([]types.TreeItem, 0)

	iter := db.DB.NewIterator(util.BytesPrefix(pref), nil)
	for iter.Next() {
		all = append(all, utils.UnMarshal[types.TreeItem](iter.Value()))
	}
	if ids != nil {
		for _, id := range ids {
			err := db.DB.Delete(fmt.Append(pref, id), nil)
			if err != nil {
				log.Println("Failed to remove item: ", err)
			} else {
				for _, child := range all {
					if child.ParentId == id {
						db.DB.Delete(fmt.Append(pref, child.Id), nil)
					}
				}
			}
		}
	} else {
		for _, item := range all {
			err := db.DB.Delete(fmt.Append(pref, item.Id), nil)
			if err != nil {
				log.Println("Failed to remove item: ", err)
			}
		}
	}
	return nil
}

func (a *App) UpdateTreeItem(item *types.TreeItem) error {
	item_b, err := json.Marshal(item)
	if err != nil {
		return err
	}
	pref := db.Prefs.TreeItems
	err = db.DB.Put(fmt.Append(pref, item.Id), item_b, nil)
	return err
}

func (a *App) DupTreeItem(id string) (*types.TreeItem, error) {
	tag := "[dup_item] "
	pref := db.Prefs.TreeItems
	// get reference item

	ref_it, err := a.GetTreeItem(id)
	if err != nil {
		return nil, err
	}
	ref_content_id := ref_it.ContentId
	new_it := *ref_it
	new_it.Id = db.GenId(pref)
	new_it.Label = fmt.Sprintf("%s copy", ref_it.Label)
	log.Println(tag, "content_id: ", ref_content_id)
	// duplicate content
	if ref_content_id != "" {
		c_pref := db.Prefs.TreeItemContents
		content, err := a.GetTreeItemContent(ref_content_id)
		if err != nil {
			log.Println(tag, "Failed to get ref content. ", err)
		} else {
			content.Id = db.GenId(c_pref)
			content.Name = new_it.Label
			// save content
			err := a.UpdateTreeItemContent(content)
			if err != nil {
				log.Println(tag, "Failed to save content copy. ", err)
				new_it.ContentId = ""
			} else {
				new_it.ContentId = content.Id
			}
		}
	}

	err = a.UpdateTreeItem(&new_it)
	return &new_it, err
}
