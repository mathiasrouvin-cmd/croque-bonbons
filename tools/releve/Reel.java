package fr.croquebonbons.app;
import java.io.*;
public class Reel { public static void main(String[] a) throws Exception { Updates u = new Updates(new File(a[0], "www" + System.nanoTime()), MainSite.S, 5); System.out.println("install : " + u.install()); u.pick(); System.out.println(new String(u.open("version.json").readAllBytes(), "UTF-8")); u.confirm(); } }
class MainSite { static final String S = "https://mathiasrouvin-cmd.github.io/croque-bonbons/"; }
