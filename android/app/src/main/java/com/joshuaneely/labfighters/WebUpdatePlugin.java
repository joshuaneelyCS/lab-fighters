package com.joshuaneely.labfighters;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Logger;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.plugin.WebView;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * The game's updates without a new build, exactly as on the iPhone (ios/App/App/WebUpdatePlugin.swift; js/app/native.js asks,
 * WebUpdateCore.java checks): the same signed files from the same address, only ever the game's own (HTML, JavaScript, CSS,
 * pictures, sounds), never native code.
 *
 * A downloaded copy lives in no_backup/game/<version>, where Capacitor itself loads a saved copy from at launch (Bridge.loadWebView,
 * its "serverBasePath" setting). Capacitor forgets it when a new build is installed, so a new build always starts with the game
 * inside it.
 *
 * Switching is a trial: the new copy has to call ready() within TRIAL ms, or the app goes back to the last copy that did (or the
 * built-in one) and never tries that version again. So does a trial that the app closed during.
 *
 * newer() and install() are Android's alone. An iPhone gets a new build from TestFlight by itself; here the game asks whether
 * there is one, and a tap opens the one address it is at. Android installs it over this one only if it has the same owner's signature.
 */
@CapacitorPlugin(name = "WebUpdate")
public class WebUpdatePlugin extends Plugin {

    /** the newest build of the app itself (tools/app/ship-android.mjs, .github/workflows/android-app.yml): what it is, and the app */
    static final String APP_BASE = "https://github.com/joshuaneelyCS/lab-fighters/releases/download/android-app/";
    private static final long TRIAL = 20000;
    private static final String GOOD = "lf.web.good";     // the copy that last started fine (none: the built-in game)
    private static final String TRYING = "lf.web.trial";  // the copy being tried
    private static final String NEXT = "lf.web.next";     // downloaded, waiting for a menu to switch on
    private static final String BAD = "lf.web.bad";       // versions that didn't start, with commas between: never tried again
    private static final String BUILD = "lf.web.build";   // the app build these belong to

    private final AtomicBoolean checking = new AtomicBoolean();
    private final ExecutorService work = Executors.newSingleThreadExecutor();
    private final Handler main = new Handler(Looper.getMainLooper());
    private Runnable watchdog;
    private SharedPreferences prefs, capacitor;
    private File copies;

    // where updates come from and whose signature counts. Release builds: only WebUpdateCore's. A debug build (the emulator test,
    // tests/web-update-emulator.test.mjs) may be started with a local server and a test key.
    private String base = WebUpdateCore.BASE, key = WebUpdateCore.PUBLIC_KEY, appBase = APP_BASE;

    // runs while the app starts, before Capacitor picks which copy to load
    @Override
    public void load() {
        Context c = getContext();
        prefs = c.getSharedPreferences("lf.web", Context.MODE_PRIVATE);
        capacitor = c.getSharedPreferences(WebView.WEBVIEW_PREFS_NAME, Context.MODE_PRIVATE);
        copies = new File(c.getNoBackupFilesDir(), "game");
        if (BuildConfig.DEBUG) {
            Intent i = getActivity().getIntent();
            if (i.hasExtra("LF_UPDATE_BASE")) base = appBase = i.getStringExtra("LF_UPDATE_BASE");
            if (i.hasExtra("LF_UPDATE_KEY")) key = i.getStringExtra("LF_UPDATE_KEY");
        }
        String build = String.valueOf(BuildConfig.VERSION_CODE);
        if (!build.equals(prefs.getString(BUILD, ""))) {
            // a new build: its own game first (Capacitor forgets the saved copy too); old downloads go
            prefs.edit().clear().putString(BUILD, build).commit();
            WebUpdateCore.delete(copies);
            return;
        }
        String t = prefs.getString(TRYING, null);
        if (t != null) {   // closed or crashed before the copy said it started
            Logger.info("WebUpdate", t + " never started, back to " + prefs.getString(GOOD, "the built-in game"));
            markBad(t);
            persist(prefs.getString(GOOD, null));
        }
        String cur = running();
        if (!cur.isEmpty() && !hasCopy(cur)) persist(null);   // a saved copy that's gone: the built-in game
    }

    @Override
    protected void handleOnDestroy() {
        work.shutdown();
    }

    private File folder(String v) {
        return new File(copies, v);
    }

    private boolean hasCopy(String v) {
        return WebUpdateCore.isVersion(v) && new File(folder(v), "index.html").isFile();
    }

    private String running() {
        String p = capacitor.getString(WebView.CAP_SERVER_PATH, "");
        return p.isEmpty() ? "" : new File(p).getName();
    }

    private void persist(String v) {
        capacitor.edit().putString(WebView.CAP_SERVER_PATH, v == null || v.isEmpty() ? "" : folder(v).getPath()).commit();
    }

    private List<String> bad() {
        String s = prefs.getString(BAD, "");
        return s.isEmpty() ? new ArrayList<>() : new ArrayList<>(Arrays.asList(s.split(",")));
    }

    /** the copy on trial didn't start: never again */
    private void markBad(String v) {
        List<String> b = bad();
        b.add(v);
        prefs.edit().putString(BAD, String.join(",", b.subList(Math.max(0, b.size() - 20), b.size()))).remove(TRYING).commit();
    }

    @PluginMethod
    public void info(PluginCall call) {
        String cur = running();
        call.resolve(
            new JSObject().put("runtime", WebUpdateCore.RUNTIME).put("running", cur.isEmpty() ? "built-in" : cur)
                .put("next", prefs.getString(NEXT, "")).put("bad", new JSArray(bad()))
        );
    }

    /**
     * Looks for a newer game than `current` (the running copy's time). Resolves {status}: "ready" (downloaded and checked:
     * apply({version}) switches to it), "none", "incompatible" (made for another runtime) or "failed" {error}.
     */
    @PluginMethod
    public void check(PluginCall call) {
        double current = call.getDouble("current", 0.0);
        if (!checking.compareAndSet(false, true)) {
            call.resolve(new JSObject().put("status", "busy"));
            return;
        }
        work.execute(() -> {
            JSObject r;
            try {
                r = look(current);
            } catch (Exception e) {
                r = new JSObject().put("status", "failed").put("error", String.valueOf(e.getMessage()));
            } finally {
                checking.set(false);
            }
            call.resolve(r);
        });
    }

    private JSObject look(double current) throws WebUpdateCore.Failure, IOException {
        byte[] env = text(base + WebUpdateCore.MANIFEST_NAME);
        if (env == null) return new JSObject().put("status", "none");
        WebUpdateCore.Manifest m = WebUpdateCore.verify(env, key);
        JSObject r = new JSObject().put("version", m.version);
        if (m.runtime != WebUpdateCore.RUNTIME) return r.put("status", "incompatible").put("runtime", m.runtime);
        if (m.time <= current || bad().contains(m.version) || m.version.equals(running())) return r.put("status", "none");
        if (!hasCopy(m.version)) {
            File pack = new File(copies, ".pack-" + m.version), part = new File(copies, ".part-" + m.version);
            WebUpdateCore.delete(part);
            WebUpdateCore.delete(folder(m.version));
            if (!copies.isDirectory() && !copies.mkdirs()) throw new IOException("can't make " + copies);
            try {
                download(base + m.file, pack, m.size);
                WebUpdateCore.check(pack, m);
                WebUpdateCore.unpack(pack, part);
                if (!part.renameTo(folder(m.version))) throw new IOException("can't move " + part);
            } finally {
                WebUpdateCore.delete(pack);
                WebUpdateCore.delete(part);
            }
        }
        prefs.edit().putString(NEXT, m.version).commit();
        return r.put("status", "ready");
    }

    /** Switches to a downloaded copy now (the page reloads into it). It must call ready() within the trial. */
    @PluginMethod
    public void apply(PluginCall call) {
        String v = call.getString("version");
        if (v == null || !hasCopy(v) || bad().contains(v)) {
            call.reject("no such copy");
            return;
        }
        prefs.edit().putString(TRYING, v).remove(NEXT).commit();
        persist(v);
        call.resolve();
        main.post(() -> {
            switchTo(v);
            if (watchdog != null) main.removeCallbacks(watchdog);
            watchdog = () -> giveUp(v);
            main.postDelayed(watchdog, TRIAL);
        });
    }

    /** The running game started fine: a copy on trial becomes the good one, and older copies are deleted. */
    @PluginMethod
    public void ready(PluginCall call) {
        String cur = running(), t = prefs.getString(TRYING, null);
        if (t != null && t.equals(cur)) {
            prefs.edit().putString(GOOD, t).remove(TRYING).commit();
            main.post(() -> {
                if (watchdog != null) main.removeCallbacks(watchdog);
                watchdog = null;
            });
        }
        if (cur.isEmpty()) prefs.edit().remove(GOOD).commit();
        work.execute(() -> {   // (on the thread that downloads: never in the middle of one)
            String now = running(), next = prefs.getString(NEXT, "");
            File[] all = copies.listFiles();
            if (all != null) for (File f : all) if (!f.getName().equals(now) && !f.getName().equals(next) && !f.getName().equals(cur)) WebUpdateCore.delete(f);
        });
        call.resolve(new JSObject().put("running", cur.isEmpty() ? "built-in" : cur));
    }

    private void giveUp(String v) {
        if (!v.equals(prefs.getString(TRYING, null))) return;
        String good = prefs.getString(GOOD, null);
        Logger.info("WebUpdate", v + " didn't start in " + TRIAL / 1000 + " s, back to " + (good == null ? "the built-in game" : good));
        markBad(v);
        persist(good);
        switchTo(good);
    }

    private void switchTo(String v) {
        if (v != null && hasCopy(v)) bridge.setServerBasePath(folder(v).getPath());
        else bridge.setServerAssetPath("public");
    }

    // ---------- a newer build of the app itself ----------

    /** newer() -> {build, newest}: this build's number, and the newest one's (0: couldn't be told) */
    @PluginMethod
    public void newer(PluginCall call) {
        work.execute(() -> {
            int newest = 0;
            try {
                byte[] b = text(appBase + "app.json");
                if (b != null) newest = new JSONObject(new String(b, java.nio.charset.StandardCharsets.UTF_8)).getInt("build");
            } catch (IOException | JSONException e) {
                Logger.info("WebUpdate", "newest build: " + e.getMessage());
            }
            call.resolve(new JSObject().put("build", BuildConfig.VERSION_CODE).put("newest", newest));
        });
    }

    /** install(): the newest build, in the phone's browser, which downloads it and has Android install it over this one */
    @PluginMethod
    public void install(PluginCall call) {
        try {
            getActivity().startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(APP_BASE + "bad-chemistry.apk")));
            call.resolve();
        } catch (android.content.ActivityNotFoundException e) {
            call.reject("No browser");
        }
    }

    // ---------- the network ----------

    private HttpURLConnection open(String url) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setUseCaches(false);
        c.setConnectTimeout(20000);
        c.setReadTimeout(20000);
        return c;
    }

    /** a small file, whole; null if it isn't there */
    private byte[] text(String url) throws IOException {
        HttpURLConnection c = open(url);
        try {
            if (c.getResponseCode() != 200) return null;
            try (InputStream in = c.getInputStream(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
                byte[] b = new byte[8192];
                for (int n; (n = in.read(b)) > 0; ) {
                    out.write(b, 0, n);
                    if (out.size() > 1 << 20) throw new IOException("too big");
                }
                return out.toByteArray();
            }
        } finally {
            c.disconnect();
        }
    }

    /** a file of a known size, onto the phone; more than that is refused as it comes */
    private void download(String url, File to, int size) throws IOException, WebUpdateCore.Failure {
        HttpURLConnection c = open(url);
        try {
            if (c.getResponseCode() != 200) throw new WebUpdateCore.Failure("badSize");
            try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(to)) {
                byte[] b = new byte[1 << 16];
                long at = 0;
                for (int n; (n = in.read(b)) > 0; ) {
                    if ((at += n) > size) throw new WebUpdateCore.Failure("badSize");
                    out.write(b, 0, n);
                }
            }
        } finally {
            c.disconnect();
        }
    }
}
