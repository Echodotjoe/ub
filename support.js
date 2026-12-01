chrome.runtime.onInstalled.addListener(function (){
    chrome.contextMenus.create({
        title: "Open Ubuntu online free hosting provider by OnWorks",
        id: "UbuntuOnline",
        contexts: ["selection", "link", "editable", "image"]
    });
});

chrome.contextMenus.onClicked.addListener(function(info, tab){
    if (info.menuItemId === "UbuntuOnline") {
        UbuntuOnline();
    }
});

function UbuntuOnline() {         
  	
  		gourl =  "https://www.onworks.net/os-distributions/ubuntu-based";
    	window.open(gourl,'_blank');
	
}



