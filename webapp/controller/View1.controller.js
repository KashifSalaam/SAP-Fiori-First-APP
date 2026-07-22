sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("com.kashif.myfirstapp.controller.View1", {

        onInit: function () {

            var oData = {
                employees: [
                    {
                        id: 1,
                        name: "Kashif",
                        role: "Frontend Developer",
                        department: "Development",
                        salary: 45000
                    },
                    {
                        id: 2,
                        name: "Rahul",
                        role: "SAP Developer",
                        department: "SAP",
                        salary: 55000
                    },
                    {
                        id: 3,
                        name: "Aman",
                        role: "UI5 Developer",
                        department: "Development",
                        salary: 50000
                    },
                    {
                        id: 4,
                        name: "Priya",
                        role: "Business Analyst",
                        department: "Management",
                        salary: 60000
                    }
                ]
            };

            var oModel = new JSONModel(oData);

            this.getView().setModel(oModel, "employeeModel");
        },

        onEmployeePress: function (oEvent) {
            var oItem = oEvent.getSource();

            var oContext = oItem.getBindingContext("employeeModel");

            var oEmployee = oContext.getObject();

            MessageToast.show(
                "Selected Employee: " + oEmployee.name
            );
        }

    });
});