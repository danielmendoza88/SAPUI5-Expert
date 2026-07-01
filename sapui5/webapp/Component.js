sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/btp/sapui5/model/Models",
    "sap/ui/model/resource/ResourceModel"
],
    /**
     * @param {typeof sap.ui.core.UIComponent} UIComponent
     * @param {typeof sap.btp.sapui5.model.Models} Models
     * @param {typeof sap.ui.model.resource.ResourceModel} ResourceModel
     */
    function (UIComponent, Models, ResourceModel) {
        return UIComponent.extend("sap.btp.sapui5.Component", {

            metadata: {
                manifest : "json",
            },
            
            init: function () {
                // call the init function of the parent
                UIComponent.prototype.init.apply(this, arguments);

                // set data model on view
                this.setModel(Models.createDeviceModel());

                // set i18n model on view
                var i18nModel = new sap.ui.model.resource.ResourceModel({ bundleName: "sap.btp.sapui5.i18n.i18n" });
                this.setModel(i18nModel, "i18n");
            }
        });
    });

