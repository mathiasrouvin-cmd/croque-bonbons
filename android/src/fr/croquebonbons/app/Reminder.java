package fr.croquebonbons.app;

import android.Manifest;
import android.app.Activity;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import java.util.Calendar;

/** Rappel quotidien du cadeau, vers 18 h, seulement si le jeu n'a pas été ouvert depuis le dernier cadeau. Réglé dans les Paramètres. */
public class Reminder extends BroadcastReceiver {
  private static final String CHANNEL = "cadeau";

  private static SharedPreferences prefs(Context c) { return c.getSharedPreferences("rappel", Context.MODE_PRIVATE); }
  private static NotificationManager manager(Context c) { return (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE); }
  private static long today() { return System.currentTimeMillis() / 86400000L; } // jour UTC, comme le cadeau

  static void seen(Context c) { prefs(c).edit().putLong("seen", today()).apply(); }

  /** Appelé par la page : ?state=1, ou ?on=0|1&title=…&text=…. Répond on, off, ask ou blocked. */
  static String set(Activity a, Uri u) {
    SharedPreferences p = prefs(a);
    if (u.getQueryParameter("state") == null) {
      boolean on = "1".equals(u.getQueryParameter("on"));
      p.edit().putBoolean("on", on).putString("title", u.getQueryParameter("title")).putString("text", u.getQueryParameter("text")).apply();
      schedule(a, on);
      if (on && Build.VERSION.SDK_INT >= 33 && a.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED && !p.getBoolean("asked", false)) {
        p.edit().putBoolean("asked", true).apply();
        a.runOnUiThread(new Ask(a));
        return "ask";
      }
    }
    if (!p.getBoolean("on", false)) return "off";
    return manager(a).areNotificationsEnabled() ? "on" : "blocked";
  }

  private static final class Ask implements Runnable {
    private final Activity a;
    Ask(Activity a) { this.a = a; }
    @Override public void run() { if (Build.VERSION.SDK_INT >= 33) a.requestPermissions(new String[] { Manifest.permission.POST_NOTIFICATIONS }, 1); }
  }

  private static void schedule(Context c, boolean on) {
    AlarmManager alarms = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
    PendingIntent i = PendingIntent.getBroadcast(c, 1, new Intent(c, Reminder.class), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    alarms.cancel(i);
    if (!on) return;
    Calendar t = Calendar.getInstance();
    t.set(Calendar.HOUR_OF_DAY, 18); t.set(Calendar.MINUTE, 0); t.set(Calendar.SECOND, 0);
    if (t.getTimeInMillis() <= System.currentTimeMillis()) t.add(Calendar.DAY_OF_YEAR, 1);
    alarms.setInexactRepeating(AlarmManager.RTC, t.getTimeInMillis(), AlarmManager.INTERVAL_DAY, i);
  }

  @Override public void onReceive(Context c, Intent i) {
    SharedPreferences p = prefs(c);
    if (!p.getBoolean("on", false)) return;
    if (Intent.ACTION_BOOT_COMPLETED.equals(i.getAction())) { schedule(c, true); return; } // les alarmes sont perdues au redémarrage
    if (p.getLong("seen", 0) >= today()) return;
    NotificationManager m = manager(c);
    Notification.Builder b;
    if (Build.VERSION.SDK_INT >= 26) {
      m.createNotificationChannel(new NotificationChannel(CHANNEL, "Cadeau du jour", NotificationManager.IMPORTANCE_DEFAULT));
      b = new Notification.Builder(c, CHANNEL);
    } else b = new Notification.Builder(c);
    PendingIntent open = PendingIntent.getActivity(c, 2, new Intent(c, MainActivity.class), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    m.notify(1, b.setSmallIcon(android.R.drawable.star_on).setColor(0xffd81e5b).setContentTitle(p.getString("title", "Croque-Bonbons")).setContentText(p.getString("text", "")).setContentIntent(open).setAutoCancel(true).build());
  }
}
