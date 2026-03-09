// Copyright (c) 2026, Bhavathariniya and contributors
// For license information, please see license.txt

frappe.ui.form.on("Client Side Scripting", {

	// refresh(frm) {
    //     // frappe.msgprint("Welcome to Client Side Scripting Doctype");
    //     frappe.throw("This is an Error Message");
        
	// }

    // onload(frm){
    //     frappe.msgprint("This is onload event")
    // }

    // validate: function(frm){
    //     frappe.throw("This is validate event")
    // }

    // before_save:function(frm){
    //     frappe.throw("This is before save event")
    // }

    // after_save(frm){
    //     frappe.throw("This is after save event")
    // }

    // enable: function(frm){
    //     frappe.msgprint("this is enable field event triggered")
    // },

    // age(frm){
    //     frappe.msgprint("this is age field event triggered")
    // }

    // family_members_on_form_rendered(frm){
    //     frappe.msgprint("This is family members fields on form render event triggered")
    // }

    // before_submit(frm){
    //     frappe.throw("This is before submit event")
    // }

    // on_submit(frm){
    //     frappe.msgprint("This is submit event 'on_submit' triggered")
    // }

    // before_cancel(frm){
    //     frappe.throw("This is before cancel event")
    // }

    after_cancel(frm){
        frappe.msgprint("This is after cancel event triggered")
    }

});
