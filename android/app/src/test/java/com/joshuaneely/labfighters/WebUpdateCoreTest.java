package com.joshuaneely.labfighters;

import java.io.File;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Assume;
import org.junit.Test;

/** What WebUpdateCore makes of each update tests/web-update-android.test.mjs made for it (which says what is right): nothing of its own to check. */
public class WebUpdateCoreTest {

    @Test
    public void cases() throws Exception {
        String at = System.getProperty("lf.cases");
        Assume.assumeNotNull(at);
        JSONArray in = new JSONArray(new String(Files.readAllBytes(new File(at).toPath()), StandardCharsets.UTF_8));
        JSONObject out = new JSONObject();
        for (int i = 0; i < in.length(); i++) {
            JSONObject c = in.getJSONObject(i);
            String said;
            try {
                WebUpdateCore.Manifest m = WebUpdateCore.verify(Files.readAllBytes(new File(c.getString("env")).toPath()), c.getString("key"));
                said = "ok " + m.version + " " + m.runtime + " " + m.file;
                if (c.has("pack")) {
                    WebUpdateCore.check(new File(c.getString("pack")), m);
                    WebUpdateCore.unpack(new File(c.getString("pack")), new File(c.getString("dir")));
                    said = "ok unpacked";
                }
            } catch (WebUpdateCore.Failure e) {
                said = "refused " + e.getMessage();
            }
            out.put(c.getString("name"), said);
        }
        Files.write(new File(at + ".out").toPath(), out.toString().getBytes(StandardCharsets.UTF_8));
    }
}
