package fr.croquebonbons.app;

import com.sun.net.httpserver.HttpServer;
import java.io.*;
import java.net.InetSocketAddress;
import java.nio.file.*;
import java.security.MessageDigest;
import java.util.*;

/** java -ea : vérifie l'installation, la reprise après échec et le retour arrière. */
public class UpdatesTest {
  static Map<String, String> site = new HashMap<>();
  static String sha(String s) throws Exception { return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(s.getBytes("UTF-8"))); }
  static void publish(int code, int shell, String js) throws Exception {
    site.clear(); site.put("index.html", "index " + code); site.put("fonts/a.bin", js);
    site.put("files.txt", code + " " + shell + "\n" + sha("index " + code) + "  index.html\n" + sha(js) + "  fonts/a.bin\n");
  }
  static String read(Updates u, String p) throws Exception { InputStream in = u.open(p); return in == null ? "apk" : new String(in.readAllBytes(), "UTF-8"); }
  static void eq(Object a, Object b) { if (!a.equals(b)) throw new AssertionError(a + " au lieu de " + b); }
  public static void main(String[] a) throws Exception {
    HttpServer s = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
    s.createContext("/", x -> { String b = site.get(x.getRequestURI().getPath().substring(1)); byte[] d = b == null ? new byte[0] : b.getBytes("UTF-8"); x.sendResponseHeaders(b == null ? 404 : 200, d.length == 0 ? -1 : d.length); if (d.length > 0) x.getResponseBody().write(d); x.close(); });
    s.start();
    String url = "http://127.0.0.1:" + s.getAddress().getPort() + "/";
    File root = new File(Files.createTempDirectory("maj").toFile(), "www");
    Updates u = new Updates(root, url, 5);
    u.pick(); eq(read(u, "index.html"), "apk"); eq(u.install(), "fail"); // site muet
    publish(5, 5, "x"); eq(u.install(), "none");
    publish(6, 6, "x"); eq(u.install(), "apk");
    publish(6, 5, "x"); site.put("fonts/a.bin", "altéré"); eq(u.install(), "fail"); u.pick(); eq(read(u, "index.html"), "apk");
    publish(6, 5, "six"); eq(u.install(), "ready"); eq(read(u, "index.html"), "apk"); // pas de mélange en cours de partie
    u.pick(); eq(read(u, "index.html"), "index 6"); eq(read(u, "fonts/a.bin"), "six"); u.confirm();
    try { u.open("../6.tries"); throw new AssertionError("chemin accepté"); } catch (IOException ok) { }
    publish(7, 5, "sept"); eq(u.install(), "ready"); // version 7 qui ne démarre jamais : trois essais, puis retour à la 6
    for (int k = 0; k < 3; k++) { u = new Updates(root, url, 5); u.pick(); eq(read(u, "index.html"), "index 7"); }
    u = new Updates(root, url, 5); u.pick(); eq(read(u, "index.html"), "index 6"); eq(u.install(), "bad"); u.confirm();
    publish(8, 5, "huit"); eq(u.install(), "ready"); u.pick(); eq(read(u, "index.html"), "index 8"); u.confirm(); // la correction passe
    eq(Arrays.asList(root.list()), Arrays.asList("8"));
    u = new Updates(root, url, 9); u.pick(); eq(read(u, "index.html"), "apk"); u.confirm(); eq(root.list().length, 0); // APK plus récent
    publish(10, 9, "x"); site.put("files.txt", "10 9\n" + sha("x") + "  ../../dehors\n"); eq(u.install(), "fail");
    System.out.println("Updates : ok"); s.stop(0);
  }
}
