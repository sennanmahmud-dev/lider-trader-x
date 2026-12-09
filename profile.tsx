import { useRouter } from 'expo-router';
import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandHeader } from '../../src/components/BrandHeader';
import { Card } from '../../src/components/Card';
import { CopyrightFooter } from '../../src/components/CopyrightFooter';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../src/theme/tokens';

export default function ProfileScreen() {
  const router = useRouter();
  const {
    user,
    logout,
    progress,
    watchlist,
    favoriteStrategies,
    telegramUrl,
  } = useApp();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <BrandHeader
          titleAr="الحساب والإعدادات"
          subtitleAr="إدارة الحساب، المفضلة، والأمان"
        />

        <Card highlighted>
          <Text style={styles.cardTitle}>{user?.name || 'زائر'}</Text>
          <Text style={styles.metaText}>{user?.email || 'غير مسجل الدخول'}</Text>
          <Text style={styles.roleBadge}>
            {user?.role === 'OWNER_ADMIN' ? 'صلاحية المالك (Owner Admin)' : 'حساب طالب (Student)'}
          </Text>

          <View style={styles.rowGap}>
            <Pressable
              style={[styles.secondaryBtn, { flex: 1 }]}
              onPress={() => router.push('/(auth)/login')}
            >
              <Text style={styles.secondaryBtnText}>تسجيل الدخول / تبديل الحساب</Text>
            </Pressable>
            {user ? (
              <Pressable
                style={[styles.dangerBtn, { flex: 1 }]}
                onPress={() => logout()}
              >
                <Text style={styles.btnText}>تسجيل الخروج</Text>
              </Pressable>
            ) : null}
          </View>
        </Card>

        <Card>
          <Text style={styles.cardTitle}>ملخص التعلم والمحفوظات</Text>
          <Text style={styles.metaText}>
            الدروس المكتملة: {progress.completedLessonIds.length}
          </Text>
          <Text style={styles.metaText}>
            الدروس المحفوظة: {progress.bookmarkedLessonIds.length}
          </Text>
          <Text style={styles.metaText}>
            الاستراتيجيات المفضلة: {favoriteStrategies.length}
          </Text>
          <Text style={styles.metaText}>
            قائمة المراقبة (Watchlist): {watchlist.join(' • ') || 'فارغة'}
          </Text>
        </Card>

        <Card>
          <Text style={styles.cardTitle}>أدوات سريعة</Text>
          <Pressable
            style={styles.secondaryBtn}
            onPress={() => router.push('/capital-management')}
          >
            <Text style={styles.secondaryBtnText}>إدارة رأس المال وحاسبة المخاطر</Text>
          </Pressable>
          <Pressable
            style={styles.secondaryBtn}
            onPress={() => Linking.openURL(telegramUrl)}
          >
            <Text style={styles.secondaryBtnText}>قناة LIDER الرسمية على تيليجرام</Text>
          </Pressable>
          {user?.role === 'OWNER_ADMIN' ? (
            <Pressable
              style={styles.primaryBtn}
              onPress={() => router.push('/admin')}
            >
              <Text style={styles.btnText}>فتح لوحة تحكم المالك (Mahmoud Sennan)</Text>
            </Pressable>
          ) : null}
        </Card>

        <CopyrightFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bgPrimary },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxl },
  cardTitle: { ...TYPOGRAPHY.h3, color: COLORS.textPrimary, textAlign: 'right' },
  metaText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textAlign: 'right',
    marginTop: 4,
  },
  roleBadge: {
    ...TYPOGRAPHY.micro,
    color: COLORS.electricCyan,
    textAlign: 'right',
    marginTop: SPACING.xs,
    fontWeight: '700',
  },
  rowGap: { flexDirection: 'row-reverse', gap: SPACING.sm, marginTop: SPACING.md },
  primaryBtn: {
    backgroundColor: COLORS.electricBlue,
    borderRadius: RADIUS.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  dangerBtn: {
    backgroundColor: COLORS.bearish,
    borderRadius: RADIUS.md,
    paddingVertical: 10,
    alignItems: 'center',
  },
  btnText: { ...TYPOGRAPHY.caption, color: '#FFFFFF', fontWeight: '700' },
  secondaryBtn: {
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: COLORS.borderActive,
    borderRadius: RADIUS.md,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  secondaryBtnText: { ...TYPOGRAPHY.caption, color: COLORS.electricCyan, fontWeight: '600' },
});
