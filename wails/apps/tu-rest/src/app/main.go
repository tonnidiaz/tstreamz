package app

import (
	"context"
	"log"
	"os"
	"path/filepath"
	"tu-rest/src/db"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

// App struct
type App struct {
	ctx  context.Context
	Name string
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) Startup(ctx context.Context) {
	a.ctx = ctx
	runtime.WindowSetAlwaysOnTop(a.ctx, a.Dev())
	var db_path = ".db/test"

	if !a.Dev() {
		db_path = filepath.Join(a.GetDocumentsDirectory(), "com.tu", a.Name, ".db/level")
	}
	db.InitDb(db_path)
}

func (a *App) Dev() bool {
	env := runtime.Environment(a.ctx)
	return env.BuildType == "dev"
}

// GetExecutablePath returns the path of the executable
func (a *App) GetExecutablePath() string {
	exePath, err := os.Executable()
	if err != nil {
		log.Fatal(err)
	}
	return exePath
}

// GetDocumentsDirectory attempts to get the documents directory
func (a *App) GetDocumentsDirectory() string {
	homeDir, err := os.UserHomeDir()
	if err != nil {
		log.Fatal(err)
	}
	documentsDir := filepath.Join(homeDir, "Documents")
	return documentsDir
}
