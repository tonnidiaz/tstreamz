package db

import (
	"log"

	"go.etcd.io/bbolt"
)

type DbStruct struct {
	Users func(b *bbolt.Bucket)
}

var Db DbStruct

func InitDb(path string) {
	log.Printf("\nINIT DB AT %s...", path)
	/* db, err := bbolt.Open(path, 0600, nil)
	if err != nil {
		log.Fatal(err)
	}
	err = open_bucket(db, "users")

	if err != nil {
		log.Fatal(err)
	}
	log.Println("DB INITIALIZED") */
}

func open_bucket(db *bbolt.DB, name string, fn func(*bbolt.Bucket)) error {
	err := db.Update(func(tx *bbolt.Tx) error {
		b, err := tx.CreateBucketIfNotExists([]byte("users"))
		if err != nil {
			return err
		}
		fn(b)

		return nil
	})
	return err
}
