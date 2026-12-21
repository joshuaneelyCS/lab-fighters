package com.joshuaneely.labfighters;

import com.google.crypto.tink.subtle.Ed25519Verify;
import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.Base64;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Set;
import java.util.zip.Inflater;
import java.util.zip.InflaterInputStream;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * The game's updates without a new build: what a signed update is, and how one is checked and unpacked. The same rules as the
 * iPhone's (ios/App/App/WebUpdateCore.swift), for the same two files on the same release, made by tools/app/pack.mjs. Nothing
 * of Android in here, so tests/web-update-android.test.mjs can run it on a Mac. WebUpdatePlugin.java downloads and switches.
 */
final class WebUpdateCore {

    /** where updates come from: fixed here, nothing at runtime can change it (tools/app/app.json "updates" must match) */
    static final String BASE = "https://github.com/joshuaneelyCS/lab-fighters/releases/download/app-web/";
    static final String MANIFEST_NAME = "update.json";
    /** the owner's public key (raw Ed25519, base64; tools/app/app.json "updateKey" must match) */
    static final String PUBLIC_KEY = "nX+vsVqreWZGMTC8Vzh8KdaFeNiHdwqBJxscm5nmGzw=";
    /**
     * which native code an update is made for: an update for another runtime is never installed. One number for both apps: raise it
     * here, in WebUpdateCore.swift and in tools/app/app.json ("runtime") together, when game code starts needing native code that
     * older builds don't have.
     */
    static final int RUNTIME = 1;
    static final int MAX_PACK = 96 * 1024 * 1024;
    /** the game's files once unpacked: several times what they are today */
    static final long MAX_GAME = 512L * 1024 * 1024;

    static final class Manifest {

        final String version, file, sha256;
        final double time;
        final int runtime, size;

        Manifest(JSONObject o) throws JSONException {
            if (o.getInt("v") != 1) throw new JSONException("v");
            version = o.getString("version");
            file = o.getString("file");
            sha256 = o.getString("sha256");
            time = o.getDouble("time");
            runtime = o.getInt("runtime");
            size = o.getInt("size");
        }
    }

    /** why an update was refused, in the same words as the iPhone's */
    static final class Failure extends Exception {

        Failure(String why) {
            super(why);
        }
    }

    private WebUpdateCore() {}

    /** update.json's manifest, if (and only if) it is signed with `key` */
    static Manifest verify(byte[] envelope, String key) throws Failure {
        byte[] bytes, sig, raw;
        try {
            JSONObject o = new JSONObject(new String(envelope, StandardCharsets.UTF_8));
            bytes = Base64.getDecoder().decode(o.getString("manifest"));
            sig = Base64.getDecoder().decode(o.getString("signature"));
            raw = Base64.getDecoder().decode(key);
        } catch (JSONException | IllegalArgumentException e) {
            throw new Failure("badEnvelope");
        }
        try {
            new Ed25519Verify(raw).verify(sig, bytes);
        } catch (GeneralSecurityException | IllegalArgumentException e) {
            throw new Failure("badSignature");
        }
        try {
            Manifest m = new Manifest(new JSONObject(new String(bytes, StandardCharsets.UTF_8)));
            boolean ok = isVersion(m.version) && m.time > 0 && m.size > 0 && m.size <= MAX_PACK && m.sha256.matches("[0-9a-f]{64}")
                && m.file.equals("web-" + m.version + ".lfpack");
            if (!ok) throw new Failure("badManifest");
            return m;
        } catch (JSONException e) {
            throw new Failure("badManifest");
        }
    }

    /** a version names a folder: short, lowercase letters, digits and dashes only */
    static boolean isVersion(String s) {
        return s != null && s.matches("[0-9a-z][0-9a-z-]{5,47}");
    }

    /** a file's place in the game: folders and names of letters, digits, dot, dash and underscore, none starting with a dot */
    static boolean isPath(String s) {
        return s.length() <= 240 && s.matches("[A-Za-z0-9_][A-Za-z0-9._-]*(/[A-Za-z0-9_][A-Za-z0-9._-]*)*");
    }

    static void check(File pack, Manifest m) throws Failure, IOException {
        if (pack.length() != m.size) throw new Failure("badSize");
        MessageDigest d;
        try {
            d = MessageDigest.getInstance("SHA-256");
        } catch (GeneralSecurityException e) {
            throw new IOException(e);
        }
        try (InputStream in = new FileInputStream(pack)) {
            byte[] b = new byte[1 << 16];
            for (int n; (n = in.read(b)) > 0; ) d.update(b, 0, n);
        }
        StringBuilder hex = new StringBuilder();
        for (byte x : d.digest()) hex.append(String.format("%02x", x));
        if (!hex.toString().equals(m.sha256)) throw new Failure("badChecksum");
    }

    /**
     * The pack is raw DEFLATE of: "LFPACK1\n", a JSON list [[path, bytes], ...] on one line, "\n", then every file's bytes one after
     * another. Writes the files into `dir` (made here), a piece at a time: the whole game at once is more memory than some phones give
     * an app. Refuses a pack that isn't exactly that, has a path outside the folder, or has no index.html, and then leaves no `dir`.
     */
    static void unpack(File pack, File dir) throws Failure, IOException {
        Inflater inf = new Inflater(true);
        boolean done = false;
        try (InputStream in = new BufferedInputStream(new InflaterInputStream(new FileInputStream(pack), inf, 1 << 16), 1 << 16)) {
            byte[] magic = "LFPACK1\n".getBytes(StandardCharsets.UTF_8), head = new byte[magic.length];
            if (!fill(in, head) || !Arrays.equals(head, magic)) throw new Failure("badPack(magic)");
            Map<String, Integer> files = list(in);
            if (!dir.mkdirs()) throw new IOException("can't make " + dir);
            byte[] b = new byte[1 << 16];
            for (Map.Entry<String, Integer> f : files.entrySet()) {
                File to = new File(dir, f.getKey()), up = to.getParentFile();
                if (up == null || !up.isDirectory() && !up.mkdirs()) throw new IOException("can't make " + up);
                try (OutputStream o = new FileOutputStream(to)) {
                    for (int left = f.getValue(); left > 0; ) {
                        int n = in.read(b, 0, Math.min(b.length, left));
                        if (n < 0) throw new Failure("badPack(short)");
                        o.write(b, 0, n);
                        left -= n;
                    }
                }
            }
            if (in.read() >= 0) throw new Failure("badPack(long)");
            done = true;
        } catch (java.util.zip.ZipException | java.io.EOFException e) {
            throw new Failure("badPack(inflate)");
        } finally {
            inf.end();
            if (!done) delete(dir);
        }
    }

    /** the pack's list of files, checked whole before anything is written */
    private static Map<String, Integer> list(InputStream in) throws Failure, IOException {
        ByteArrayOutputStream line = new ByteArrayOutputStream();
        for (int c; (c = in.read()) != '\n'; ) {
            if (c < 0 || line.size() > 4 << 20) throw new Failure("badPack(header)");
            line.write(c);
        }
        Map<String, Integer> files = new LinkedHashMap<>();
        Set<String> folders = new HashSet<>();
        long all = 0;
        try {
            JSONArray a = new JSONArray(new String(line.toByteArray(), StandardCharsets.UTF_8));
            for (int i = 0; i < a.length(); i++) {
                JSONArray e = a.getJSONArray(i);
                String p = e.getString(0);
                int n = e.getInt(1);
                if (e.length() != 2 || n < 0 || !isPath(p) || files.containsKey(p)) throw new Failure("badPack(entry)");
                files.put(p, n);
                all += n;
                for (int s = p.lastIndexOf('/'); s > 0; s = p.lastIndexOf('/', s - 1)) folders.add(p.substring(0, s));
            }
        } catch (JSONException e) {
            throw new Failure("badPack(header)");
        }
        for (String f : folders) if (files.containsKey(f)) throw new Failure("badPack(entry)");   // a name that is a file and a folder
        if (all > MAX_GAME) throw new Failure("badPack(size)");
        if (!files.containsKey("index.html")) throw new Failure("badPack(no index.html)");
        return files;
    }

    private static boolean fill(InputStream in, byte[] b) throws IOException {
        for (int at = 0, n; at < b.length; at += n) if ((n = in.read(b, at, b.length - at)) < 0) return false;
        return true;
    }

    static void delete(File f) {
        File[] in = f.listFiles();
        if (in != null) for (File x : in) delete(x);
        f.delete();
    }
}
