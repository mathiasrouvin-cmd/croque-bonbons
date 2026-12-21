package fr.croquebonbons.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.res.AssetManager;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;

/** Affiche le jeu embarqué dans assets/www ; seul le serveur de jeu passe par le réseau. */
public class MainActivity extends Activity {
  static final String HOST = "appassets.androidplatform.net"; // domaine réservé par Google à cet usage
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
    web.setWebViewClient(new Client(getAssets()));
    setContentView(web);
    open(getIntent());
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
    private final AssetManager assets;
    Client(AssetManager assets) { this.assets = assets; }
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl();
      if (!HOST.equals(u.getHost())) return null;
      String p = u.getPath() == null || u.getPath().equals("/") ? "/index.html" : u.getPath();
      try {
        return new WebResourceResponse(type(p), "utf-8", assets.open("www" + p));
      } catch (IOException e) {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
      }
    }
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl();
      if (HOST.equals(u.getHost())) return false;
      // Google refuse la connexion dans une WebView : on passe par le navigateur.
      if ("https".equals(u.getScheme())) {
        try { v.getContext().startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { /* aucun navigateur */ }
      }
      return true;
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
  @Override protected void onResume() { super.onResume(); web.onResume(); }
  @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
