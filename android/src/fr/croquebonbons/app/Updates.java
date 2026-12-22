package fr.croquebonbons.app;

import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.StringReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;

/**
 * Mises à jour du jeu sans réinstaller l'APK : les fichiers web publiés sur le site sont copiés dans le stockage privé.
 * files.txt : « code shell » puis une ligne « sha256  chemin » par fichier. shell = plus vieil APK capable de les exécuter.
 * Sans dépendance Android, pour être testé sur un JDK ordinaire (tests/UpdatesTest.java).
 */
final class Updates {
  private static final int MAX_TRIES = 3, MAX_FILE = 8 << 20;
  private final File root;
  private final String site;
  private final int bundled;
  private volatile int current; // 0 = fichiers de l'APK

  Updates(File root, String site, int bundled) { this.root = root; this.site = site; this.bundled = bundled; }

  /** À chaque chargement de la page : choisit la version la plus récente qui démarre correctement. */
  synchronized void pick() {
    int best = 0;
    for (int c : installed()) if (c > bundled && c > best && tries(c) < MAX_TRIES) best = c;
    if (best > 0) try { write(triesFile(best), String.valueOf(tries(best) + 1).getBytes("UTF-8")); } catch (IOException e) { best = 0; }
    current = best;
  }

  /** Le jeu a démarré : la version est bonne, les plus anciennes peuvent partir. */
  synchronized void confirm() {
    if (current > 0) triesFile(current).delete();
    for (int c : installed()) if (c <= bundled || c < current) { delete(dir(c)); triesFile(c).delete(); }
  }

  /** Fichier de la version en cours, ou null s'il faut prendre celui de l'APK. */
  InputStream open(String path) throws IOException {
    int c = current;
    if (c == 0) return null;
    if (path.contains("..")) throw new IOException("chemin refusé");
    return new FileInputStream(new File(dir(c), path));
  }

  /** Télécharge la dernière version. ready : prête au prochain chargement ; apk : nouvel APK requis ; none, bad, fail : rien à faire. */
  synchronized String install() {
    try {
      BufferedReader list = new BufferedReader(new StringReader(new String(get("files.txt?t=" + System.currentTimeMillis()), "UTF-8")));
      String[] head = list.readLine().trim().split(" ");
      int code = Integer.parseInt(head[0]), shell = Integer.parseInt(head[1]);
      if (code <= Math.max(current, bundled)) return "none";
      if (shell > bundled) return "apk";
      if (dir(code).exists()) return tries(code) < MAX_TRIES ? "ready" : "bad";
      File tmp = new File(root, code + ".tmp");
      delete(tmp);
      boolean index = false;
      for (String l; (l = list.readLine()) != null;) {
        if (l.isEmpty()) continue;
        String hash = l.substring(0, 64), path = l.substring(66);
        if (path.startsWith("/") || path.contains("..")) throw new IOException("chemin refusé");
        byte[] data = get(path + "?v=" + code);
        if (!hash.equals(sha256(data))) throw new IOException("fichier altéré : " + path);
        write(new File(tmp, path), data);
        index |= path.equals("index.html");
      }
      if (!index || !tmp.renameTo(dir(code))) throw new IOException("version incomplète");
      return "ready";
    } catch (Exception e) {
      return "fail";
    }
  }

  private File dir(int code) { return new File(root, String.valueOf(code)); }
  private File triesFile(int code) { return new File(root, code + ".tries"); }
  private int[] installed() {
    String[] names = root.list();
    int[] out = new int[names == null ? 0 : names.length];
    for (int i = 0; i < out.length; i++) if (names[i].matches("\\d{1,9}")) out[i] = Integer.parseInt(names[i]);
    return out;
  }
  private int tries(int code) {
    File f = triesFile(code);
    if (!f.exists()) return 0;
    try (InputStream in = new FileInputStream(f)) { return Integer.parseInt(new String(all(in), "UTF-8")); } catch (Exception e) { return MAX_TRIES; }
  }
  private byte[] get(String path) throws IOException {
    HttpURLConnection c = (HttpURLConnection) new URL(site + path).openConnection();
    c.setConnectTimeout(10000); c.setReadTimeout(15000); c.setUseCaches(false);
    try {
      if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
      try (InputStream in = c.getInputStream()) { return all(in); }
    } finally { c.disconnect(); }
  }
  private static byte[] all(InputStream in) throws IOException {
    ByteArrayOutputStream out = new ByteArrayOutputStream();
    byte[] b = new byte[16384];
    for (int n; (n = in.read(b)) > 0;) { out.write(b, 0, n); if (out.size() > MAX_FILE) throw new IOException("fichier trop gros"); }
    return out.toByteArray();
  }
  private static void write(File f, byte[] data) throws IOException {
    f.getParentFile().mkdirs();
    try (FileOutputStream out = new FileOutputStream(f)) { out.write(data); out.getFD().sync(); }
  }
  private static String sha256(byte[] data) throws Exception {
    StringBuilder s = new StringBuilder();
    for (byte b : MessageDigest.getInstance("SHA-256").digest(data)) s.append(String.format("%02x", b));
    return s.toString();
  }
  private static void delete(File f) {
    File[] kids = f.listFiles();
    if (kids != null) for (File k : kids) delete(k);
    f.delete();
  }
}
