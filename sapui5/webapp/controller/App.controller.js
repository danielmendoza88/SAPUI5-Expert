// @ts-nocheck
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
],
    /**
    * @param {typeof sap.ui.core.mvc.Controller} Controller
    * @param {typeof sap.m.MessageToast} MessageToast
    * @param {typeof sap.ui.model.resource.ResourceModel} ResourceModel

    */
    function (Controller, MessageToast, Models) {
        "use strict";

        return Controller.extend("sap.btp.sapui5.controller.App", {

            onInit: function () {
            },

            onShowHello: function () {
                // read msg from i18n model
                var oBundle = this.getView().getModel("i18n").getResourceBundle();
                // read recipient name from model
                var sRecipient = this.getView().getModel().getProperty("/recipient/name");
                var sMsg = oBundle.getText("helloMsg", [sRecipient]);
                // show message
                MessageToast.show(sMsg);
            }
        });
    }
);