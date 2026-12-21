package com.joshuaneely.labfighters;

import android.content.Context;
import android.content.SharedPreferences;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * The account's key, kept by the app (js/net/account.js; on the iPhone, AccountPlugin.swift and the Keychain). Android's own
 * backup carries this one file (res/xml/backup_rules.xml and data_extraction_rules.xml), and nothing else of the app's: with
 * Google's backup on, the game finds its account by itself after a reinstall or on a new phone. Without it, a code from the
 * phone that has the game brings it over, as ever.
 * There is no Sign in with Apple here: the game asks whether this plugin has "apple", and leaves the button out.
 */
@CapacitorPlugin(name = "Account")
public class AccountPlugin extends Plugin {

    private SharedPreferences prefs() {
        return getContext().getSharedPreferences("lf.account", Context.MODE_PRIVATE);
    }

    /** key() -> {key?}: the account's key, if this phone has one */
    @PluginMethod
    public void key(PluginCall call) {
        JSObject r = new JSObject();
        String k = prefs().getString("key", null);
        if (k != null) r.put("key", k);
        call.resolve(r);
    }

    /** keep({key}): the account this phone is in from now on */
    @PluginMethod
    public void keep(PluginCall call) {
        String k = call.getString("key");
        if (k == null || k.isEmpty()) {
            call.reject("No key");
            return;
        }
        prefs().edit().putString("key", k).apply();
        call.resolve();
    }

    /** forget(): signed out, or the account was deleted */
    @PluginMethod
    public void forget(PluginCall call) {
        prefs().edit().remove("key").apply();
        call.resolve();
    }
}
