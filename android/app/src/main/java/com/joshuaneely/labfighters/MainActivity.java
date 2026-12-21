package com.joshuaneely.labfighters;

import android.graphics.Rect;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;
import androidx.coordinatorlayout.widget.CoordinatorLayout;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;
import java.util.Collections;

/**
 * The Android app: the same game as the iPhone's, full screen, in Capacitor's shell. What the iPhone app does in App.swift
 * and CapacitorView.swift is here: the app's own plugins, no system bars, strokes that start at an edge draw instead of
 * leaving the game, and an upright screen whatever shape the window is.
 */
public class MainActivity extends BridgeActivity {

    /** width over height: the widest the game gets (Stage in ios/App/App/App.swift). In a wider window it stands in the middle. */
    private static final float WIDEST = 0.78f;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // the app's own plugins (not from npm). WebUpdatePlugin has to load before Capacitor picks which copy of the game to start
        registerPlugin(WebUpdatePlugin.class);
        registerPlugin(AccountPlugin.class);
        super.onCreate(savedInstanceState);
        if (bridge == null) return;   // no web view on this phone: Capacitor shows its own page about it

        WebView web = bridge.getWebView();
        web.getSettings().setTextZoom(100);   // the phone's text size would stretch the game's buttons and numbers, as it can't on an iPhone
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        // holding a finger down is for drawing and carrying cards: no buzz and no text selection, except where you type (to paste a code)
        web.setOnLongClickListener(v -> web.getHitTestResult().getType() != WebView.HitTestResult.EDIT_TEXT_TYPE);

        View root = (View) web.getParent();
        root.setBackgroundColor(0xFF000000);
        root.addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> v.post(() -> stage(web, v.getWidth(), v.getHeight())));

        // Android ends the page's own process when it needs the memory. The app would close with it: instead the game starts again,
        // as on an iPhone (and goes straight back into a match it was in)
        bridge.addWebViewListener(
            new WebViewListener() {
                @Override
                public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                    view.post(MainActivity.this::recreate);
                    return true;
                }
            }
        );
        hideBars();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();   // (the keyboard, and other apps' windows, bring the bars back)
    }

    /** no status or navigation bar; a swipe from the edge shows them for a moment, over the game */
    private void hideBars() {
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }

    /** phones are filled from edge to edge; in a wider window (a tablet, an unfolded phone) the game stands in the middle, black beside it */
    private void stage(WebView web, int w, int h) {
        if (w <= 0 || h <= 0) return;
        int full = getWindow().getDecorView().getHeight();   // (not the height left over a keyboard)
        int most = Math.round(Math.max(h, full) * WIDEST), width = w > most ? most : ViewGroup.LayoutParams.MATCH_PARENT;
        CoordinatorLayout.LayoutParams p = (CoordinatorLayout.LayoutParams) web.getLayoutParams();
        if (p.width != width) {
            p.width = width;
            p.gravity = Gravity.CENTER_HORIZONTAL;
            web.setLayoutParams(p);
        }
        // a stroke that starts at the left or right edge draws, and doesn't go "back"
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) web.setSystemGestureExclusionRects(Collections.singletonList(new Rect(0, 0, web.getWidth(), web.getHeight())));
    }
}
