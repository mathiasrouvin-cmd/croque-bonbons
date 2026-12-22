package fr.croquebonbons.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.AssetManager;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.util.Collections;

/** Affiche le jeu : fichiers de l'APK (assets/www), ou version plus récente téléchargée depuis le site (voir Updates). */
public class MainActivity extends Activity {
  static final String HOST = "appassets.androidplatform.net"; // domaine réservé par Google à cet usage
  static final String SITE = "https://mathiasrouvin-cmd.github.io/croque-bonbons/";
  private WebView web;

  @Override protected void onCreate(Bundle state) {
    super.onCreate(state);
    web = new WebView(this);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setAllowFileAccess(false);
    s.setTextZoom(100);
    s.setMediaPlaybackRequiresUserGesture(false);
    // Permet un serveur maison en http:// sur le réseau local, si le joueur saisit lui-même son adresse.
    s.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
    web.setWebViewClient(new Client(this, new Updates(new File(getFilesDir(), "www"), SITE, version())));
    setContentView(web);
    open(getIntent());
  }

  private int version() {
    try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; } catch (PackageManager.NameNotFoundException e) { return Integer.MAX_VALUE; }
  }

  /** Démarrage normal, ou retour de la connexion Google (croquebonbons://auth?code=…). */
  private void open(Intent i) {
    Uri u = i == null ? null : i.getData();
    String q = u != null && "croquebonbons".equals(u.getScheme()) ? u.getEncodedQuery() : null;
    web.loadUrl("https://" + HOST + "/" + (q == null ? "" : "?" + q));
  }

  @Override protected void onNewIntent(Intent i) {
    super.onNewIntent(i);
    if (i.getData() != null) open(i);
  }

  // Classe nommée : le d8 de build-tools 34 échoue sur les classes anonymes compilées par le JDK 21.
  private static final class Client extends WebViewClient {
    private final MainActivity app;
    private final AssetManager assets;
    private final Updates updates;
    Client(MainActivity app, Updates updates) { this.app = app; this.assets = app.getAssets(); this.updates = updates; }
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl();
      if (!HOST.equals(u.getHost())) return null;
      String p = u.getPath() == null || u.getPath().equals("/") ? "/index.html" : u.getPath();
      // Adresses réservées, appelées par update.js et native.js. Cette méthode tourne hors du fil d'affichage.
      if (p.equals("/__update")) return text(updates.install());
      if (p.equals("/__ok")) { updates.confirm(); return text("ok"); }
      if (p.equals("/__shell")) return text(String.valueOf(app.version()));
      if (p.equals("/__notify")) return text(Reminder.set(app, u));
      if (p.equals("/__share")) { app.runOnUiThread(new Share(app, u.getQueryParameter("text"))); return text("ok"); }
      if (r.isForMainFrame() && p.equals("/index.html")) updates.pick();
      try {
        InputStream in = updates.open(p.substring(1));
        return new WebResourceResponse(type(p), "utf-8", 200, "OK", Collections.singletonMap("Cache-Control", "no-store"), in != null ? in : assets.open("www" + p));
      } catch (IOException e) {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
      }
    }
    private static WebResourceResponse text(String s) {
      return new WebResourceResponse("text/plain", "utf-8", 200, "OK", Collections.singletonMap("Cache-Control", "no-store"), new ByteArrayInputStream(s.getBytes()));
    }
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl();
      if (HOST.equals(u.getHost())) return false;
      // Google refuse la connexion dans une WebView : on passe par le navigateur.
      if ("https".equals(u.getScheme())) {
        try { v.getContext().startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { /* aucun navigateur */ }
      }
      if ("mailto".equals(u.getScheme())) {
        try { v.getContext().startActivity(new Intent(Intent.ACTION_SENDTO, u)); } catch (ActivityNotFoundException e) { /* aucune messagerie */ }
      }
      return true;
    }
  }

  private static final class Share implements Runnable {
    private final Activity app;
    private final String text;
    Share(Activity app, String text) { this.app = app; this.text = text; }
    @Override public void run() {
      try { app.startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text), null)); } catch (ActivityNotFoundException e) { /* rien pour partager */ }
    }
  }

  static String type(String p) {
    if (p.endsWith(".html")) return "text/html";
    if (p.endsWith(".js")) return "text/javascript";
    if (p.endsWith(".css")) return "text/css";
    if (p.endsWith(".png")) return "image/png";
    if (p.endsWith(".woff2")) return "font/woff2";
    return "application/octet-stream";
  }

  @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); Reminder.seen(this); }
  @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
