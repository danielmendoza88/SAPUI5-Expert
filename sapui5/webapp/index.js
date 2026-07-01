// @ts-nocheck
sap.ui.define([
    "sap/ui/core/ComponentContainer",
],
    /**
    * @param {typeof sap.ui.ComponentContainer} ComponentContainer
    */
    function (ComponentContainer) {

        new ComponentContainer({
            name: "sap.btp.sapui5",
            settings: {
                id: "SAPUI5"
            },
            async: true
        }).placeAt("content");
    }
);