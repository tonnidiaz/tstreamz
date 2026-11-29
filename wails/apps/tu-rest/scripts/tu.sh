#/!bin/sh
clear
action=$1
args=$2

echo -e "Running with [ $args ]\n"
test_file='"/home/tonni/Downloads/King of the Hill S01-S13 (1997-)/King of the Hill S01 (360p re-dvdrip)/King of the Hill S01E01 Pilot.mp4"'


function gen_deb(){
    echo -e "\nPackaging .deb bundle....\n"
    cd tools && nfpm pkg --packager deb --target ../build/bin
}

function build_wails_app(){
    echo -e "\nBuilding wails app...\n"
    # tsx tools/tool.ts
    wails build -nosyncgomod -devtools -nsis
}

if [ "$action" = "build" ]
then
    echo -e "Building app...\n"
    
    case $args in
        # case --deb-only
        "--deb-only")
        gen_deb
        ;;
        "--no-pkg")
        build_wails_app
        ;;
        # default
        *)
        build_wails_app
        gen_deb
        ;;
    esac

else
    echo -e "Running app...\n"
    echo -e "App args: $test_file\n"
    WAILS_NO_UPDATE_CHECK=true wails dev -nosyncgomod -s -loglevel Error -appargs "$test_file"
fi