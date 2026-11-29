package utils

import "encoding/json"

func UnMarshal[T any](raw []byte) T {
	var r T
	json.Unmarshal(raw, &r)
	return r
}
