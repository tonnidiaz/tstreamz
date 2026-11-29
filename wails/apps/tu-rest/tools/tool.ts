import { readFileSync, writeFileSync } from "fs";

const genFileAssociations = (
    iconName: string,
    exts: string[],
    role = "Editor"
) => {
    console.log("\nGenerating file associations");
    const res = exts.map((ext) => ({
        ext: ext,
        name: `${ext.toUpperCase()} Files`,
        description: `${ext.toUpperCase()} files`,
        iconName,
        role,
    }));
    const wailsFilePath = "wails.json"

    const wailsFileContent = JSON.parse(readFileSync(wailsFilePath, {encoding: "utf-8"}))
    wailsFileContent.fileAssociations = res

    writeFileSync(wailsFilePath, JSON.stringify(wailsFileContent))
    console.log("Done generating file associations");
};

const main = () => {
    const exts = [
        
    ];
    genFileAssociations("tu-rest", exts,)
};

main()