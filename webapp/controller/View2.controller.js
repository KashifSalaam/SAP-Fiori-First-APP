sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("com.kashif.myfirstapp.controller.View2", {

onInit: function(){
    sap.m.MessageToast.show('you are in view2');
}

        
    });
});