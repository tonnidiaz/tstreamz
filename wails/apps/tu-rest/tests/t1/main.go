package main

import (
	"encoding/json"
	"fmt"
	"log"
	"time"

	"github.com/syndtr/goleveldb/leveldb"
	"github.com/syndtr/goleveldb/leveldb/util"
)

type User struct {
	Name string
	Age  int
}

var Db *leveldb.DB

func main() {
	log.Println("Hello world")
	InitDb(".db/lvl.db")
	defer Db.Close()
	// db.InitDb(".db/test.db")
	// defer db.Tx.DB().Close()
	i := 0
	for {

		log.Println(i, "Getting users...")
		getUsers()
		// time.Sleep(200 * time.Millisecond)
		log.Println(i, "Adding user...")
		addUser(&User{Name: fmt.Sprint("Tonni-", i)})
		i += 1
	}

}

func getUsers() []User {
	data := make([]User, 0)
	prefix := []byte("user_")
	iter := Db.NewIterator(util.BytesPrefix(prefix), nil)
	defer iter.Release()
	for iter.Next() {
		u := UnMarshal[User](iter.Value())
		data = append(data, u)
	}

	log.Println("Total:", len(data))
	return data
}

func addUser(u *User) string {
	prefix := []byte("user_")
	ub, err := json.Marshal(u)
	if err != nil {
		log.Fatal("Failed to Marshal user. ", err)
	}
	err = Db.Put(fmt.Append(prefix, time.Now().UnixMilli()), ub, nil)
	if err != nil {
		log.Fatal("Failed to add user. ", err)
	}
	log.Println("User added!")
	return u.Name
}

func UnMarshal[T any](raw []byte) T {
	var r T
	if err := json.Unmarshal(raw, &r); err != nil {
		log.Fatal("Failed to unmarshal. ", err)
	}

	return r
}

func db2() {

}
func InitDb(path string) {
	log.Printf("\nINIT DB AT %s...", path)
	db, _ := leveldb.OpenFile(path, nil)
	Db = db
}
