package db

import (
	"fmt"
	"log"
	"os"

	"github.com/syndtr/goleveldb/leveldb"
	"github.com/syndtr/goleveldb/leveldb/util"
)

type DbPrefs struct {
	Trees            []byte
	TreeItems        []byte
	TreeItemContents []byte
}

var Prefs DbPrefs
var DB *leveldb.DB

func InitDb(path string) {
	err := os.MkdirAll(path, 0755)
	if err != nil {
		log.Fatal(err)
	}
	log.Printf("\nINIT DB AT %s...", path)
	db, err := leveldb.OpenFile(path, nil)
	if err != nil {
		log.Fatal(err)
	}
	DB = db
	Prefs.Trees = []byte("trees:")
	Prefs.TreeItems = []byte("tree_items:")
	Prefs.TreeItemContents = []byte("tree_item_contents:")
	log.Println("DB INITIALIZED")
}

func CountPrefs(pref []byte) int {
	total := 0
	iter := DB.NewIterator(util.BytesPrefix(pref), nil)
	for iter.Next() {
		total += 1
	}
	return total
}

func GenId(pref []byte) string {
	return fmt.Sprint(CountPrefs(pref) + 1)
}
