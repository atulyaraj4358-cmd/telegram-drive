package com.atulya.mydrive;

import android.app.Activity;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.text.InputType;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.view.inputmethod.EditorInfo;
import android.webkit.CookieManager;
import android.webkit.GeolocationPermissions;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebStorage;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

/** Ghost: private browser. No history, cache, cookies or form data survive; screenshots are blocked. */
public class PrivateActivity extends Activity {
    private WebView web;
    private EditText bar;
    private ProgressBar prog;

    private int dp(int v) {
        return (int) (v * getResources().getDisplayMetrics().density + 0.5f);
    }

    private TextView btn(String t) {
        TextView b = new TextView(this);
        b.setText(t);
        b.setTextColor(Color.WHITE);
        b.setTextSize(18);
        b.setGravity(Gravity.CENTER);
        b.setPadding(dp(12), dp(8), dp(12), dp(8));
        return b;
    }

    @Override
    protected void onCreate(Bundle s) {
        super.onCreate(s);
        if (Build.VERSION.SDK_INT >= 28) {
            try { WebView.setDataDirectorySuffix("private"); } catch (Exception ignored) { }
        }
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE);
        getWindow().setStatusBarColor(0xFF161622);
        getWindow().setNavigationBarColor(0xFF0B0B12);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(0xFF0B0B12);

        LinearLayout top = new LinearLayout(this);
        top.setOrientation(LinearLayout.HORIZONTAL);
        top.setGravity(Gravity.CENTER_VERTICAL);
        top.setBackgroundColor(0xFF161622);
        top.setPadding(dp(6), dp(6), dp(6), dp(6));

        TextView close = btn("\u2715");
        close.setOnClickListener(v -> finish());

        bar = new EditText(this);
        bar.setHint("Search privately or enter a URL");
        bar.setHintTextColor(0xFF8A8AA0);
        bar.setTextColor(Color.WHITE);
        bar.setSingleLine(true);
        bar.setTextSize(15);
        bar.setBackgroundColor(0xFF23233A);
        bar.setPadding(dp(14), dp(8), dp(14), dp(8));
        bar.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        bar.setImeOptions(EditorInfo.IME_ACTION_GO | EditorInfo.IME_FLAG_NO_PERSONALIZED_LEARNING);
        bar.setOnEditorActionListener((tv, a, e) -> { go(); return true; });
        LinearLayout.LayoutParams bp = new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f);
        bp.setMargins(dp(4), 0, dp(4), 0);

        TextView goB = btn("\u279C");
        goB.setOnClickListener(v -> go());
        TextView wipeB = btn("\uD83D\uDDD1");
        wipeB.setOnClickListener(v -> {
            wipe();
            web.loadUrl("about:blank");
            showWelcome();
            Toast.makeText(this, "Private data cleared", Toast.LENGTH_SHORT).show();
        });

        top.addView(close);
        top.addView(bar, bp);
        top.addView(goB);
        top.addView(wipeB);

        prog = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        prog.setMax(100);
        prog.setVisibility(View.GONE);

        web = new WebView(this);
        web.setBackgroundColor(0xFF0B0B12);

        root.addView(top, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        root.addView(prog, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(3)));
        root.addView(web, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        setContentView(root);

        WebSettings ws = web.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setCacheMode(WebSettings.LOAD_NO_CACHE);
        ws.setSaveFormData(false);
        ws.setGeolocationEnabled(false);
        ws.setAllowFileAccess(false);
        ws.setAllowContentAccess(false);
        ws.setSupportMultipleWindows(false);

        CookieManager cm = CookieManager.getInstance();
        cm.setAcceptCookie(true);
        cm.setAcceptThirdPartyCookies(web, false);

        web.setDownloadListener((url, ua, cd, mime, len) ->
                Toast.makeText(this, "Downloads are disabled in Ghost", Toast.LENGTH_SHORT).show());

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                String sc = r.getUrl().getScheme();
                return !("http".equals(sc) || "https".equals(sc));
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                if (url != null && url.startsWith("http") && !bar.hasFocus()) bar.setText(url);
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView v, int p) {
                prog.setProgress(p);
                prog.setVisibility(p >= 100 ? View.GONE : View.VISIBLE);
            }

            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback cb) {
                cb.invoke(origin, false, false);
            }
        });

        String u = getIntent() == null ? null : getIntent().getStringExtra("url");
        if (u != null && (u.startsWith("https://") || u.startsWith("http://"))) {
            bar.setText(u);
            web.loadUrl(u);
        } else {
            showWelcome();
        }
    }

    private void showWelcome() {
        String html = "<html><body style='background:#0b0b12;color:#8a8aa0;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;text-align:center'>"
                + "<div><div style='font-size:64px'>\uD83D\uDC7B</div><h2 style='color:#fff;margin:8px 0'>Ghost</h2>"
                + "<p>Nothing is saved.<br>History, cookies and cache are wiped when you close this window.</p></div></body></html>";
        web.loadDataWithBaseURL(null, html, "text/html", "utf-8", null);
    }

    private void go() {
        String v = bar.getText().toString().trim();
        if (v.isEmpty()) return;
        String l = v.toLowerCase();
        String u;
        if (l.startsWith("http://") || l.startsWith("https://")) u = v;
        else if (!l.contains(" ") && l.contains(".")) u = "https://" + v;
        else u = "https://duckduckgo.com/?q=" + Uri.encode(v);
        web.loadUrl(u);
        bar.clearFocus();
    }

    private void wipe() {
        try {
            web.stopLoading();
            web.clearHistory();
            web.clearCache(true);
            web.clearFormData();
            WebStorage.getInstance().deleteAllData();
            CookieManager cm = CookieManager.getInstance();
            cm.removeAllCookies(null);
            cm.flush();
        } catch (Exception ignored) { }
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else finish();
    }

    @Override
    protected void onDestroy() {
        wipe();
        try { web.destroy(); } catch (Exception ignored) { }
        super.onDestroy();
        // this activity runs in its own process: end it so nothing stays in memory
        android.os.Process.killProcess(android.os.Process.myPid());
    }
}
