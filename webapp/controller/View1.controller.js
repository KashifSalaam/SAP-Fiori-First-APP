sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("com.kashif.myfirstapp.controller.View1", {

        onInit: function () {

            // Employee Table Model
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
                    },
                    {
                        id: 5,
                        name: "Priya",
                        role: "Business Analyst",
                        department: "Management",
                        salary: 60000
                    },
                    {
                        id: 6,
                        name: "Priya",
                        role: "Business Analyst",
                        department: "Management",
                        salary: 60600
                    },
                    {
                        id: 7,
                        name: "Priya",
                        role: "Business Analyst",
                        department: "Management",
                        salary: 39000
                    }
                ]
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "employeeModel");


            // Employee Record Model
            var emprecord = {
                empname: "kashifqureshi",
                country: "india"
            };

            var json2 = new JSONModel();
            json2.setData(emprecord);

            this.getView().setModel(json2, "emp");


            // Property Binding
            this.byId("id1").bindProperty(
                "text",
                "emp>/empname"
            );

            this.byId("id2").bindProperty(
                "value",
                "emp>/country"
            );


            // Element Binding
            this.byId("SimpleFormChange354")
                .bindElement("emp>/");
        },


        // Salary > 50000 => Error
        salaryState: function (salary) {

            if (salary > 50000) {
                return "Error";
            }

            return "Success";
        },


        // Salary > 50000 => Error Icon
        salaryIcon: function (salary) {

            if (salary > 50000) {
                return "sap-icon://error";
            }

            return "sap-icon://accept";
        },


        onEmployeePress: function (oEvent) {
            

            var oItem = oEvent.getSource();

            var oContext =
                oItem.getBindingContext("employeeModel");

            var oEmployee = oContext.getObject();

            MessageToast.show(
                "Selected Employee: " + oEmployee.name
            );

     

        },
        _gotoView2: function(){
            this.oRouter=this.getOwnerComponent().getRouter().navTo('RouteView2')
        }
        


      
    });
});