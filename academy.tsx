import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandHeader } from '../../src/components/BrandHeader';
import { Card } from '../../src/components/Card';
import { CopyrightFooter } from '../../src/components/CopyrightFooter';
import { BRAND } from '../../src/constants/brand';
import { useApp } from '../../src/context/AppContext';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../src/theme/tokens';

export default function AcademyScreen() {
  const router = useRouter();
  const { chapters, progress } = useApp();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <BrandHeader
          titleAr={BRAND.academyName}
          subtitleAr={`الكتاب الأصلي للأستاذ ${BRAND.authorAr} (${BRAND.author})`}
        />

        <Card highlighted>
          <Text style={styles.cardTitle}>حقوق الملكية الفكرية والوصول المعتمد</Text>
          <Text style={styles.cardBody}>
            هذا القسم مخصص لكتاب الأستاذ محمود سنان الأصلي. الوصول محصور بالطلاب المسجلين عبر صلاحيات الخادم، ولا تُعرض روابط تحميل ملفات PDF الأصلية للطلاب.
          </Text>
        </Card>

        {chapters.map((chapter) => {
          const completedInChapter = chapter.lessons.filter((l) =>
            progress.completedLessonIds.includes(l.id)
          ).length;

          return (
            <Pressable
              key={chapter.id}
              onPress={() => router.push(`/academy/${chapter.id}`)}
            >
              <Card>
                <View style={styles.rowBetween}>
                  <Text
                    style={[
                      styles.statusTag,
                      chapter.pdfUploadedByOwner ? styles.published : styles.awaiting,
                    ]}
                  >
                    {chapter.pdfUploadedByOwner ? 'منشور من PDF' : 'بانتظار رفع PDF'}
                  </Text>
                  <Text style={styles.chapterNum}>الفصل {chapter.number}</Text>
                </View>
                <Text style={styles.cardTitle}>{chapter.titleAr}</Text>
                <Text style={styles.enTitle}>{chapter.titleEn}</Text>
                <Text style={styles.cardBody}>{chapter.introductionAr}</Text>
                <Text style={styles.metaText}>
                  الدروس المكتملة: {completedInChapter} / {chapter.lessons.length}
                </Text>
              </Card>
            </Pressable>
          );
        })}

        <CopyrightFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bgPrimary },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxl },
  rowBetween: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  chapterNum: { ...TYPOGRAPHY.caption, color: COLORS.electricCyan, fontWeight: '700' },
  statusTag: {
    ...TYPOGRAPHY.micro,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  published: { backgroundColor: COLORS.bullishSoft, color: COLORS.bullish },
  awaiting: { backgroundColor: COLORS.warningSoft, color: COLORS.warning },
  cardTitle: { ...TYPOGRAPHY.h3, color: COLORS.textPrimary, textAlign: 'right' },
  enTitle: {
    ...TYPOGRAPHY.micro,
    color: COLORS.silver,
    textAlign: 'right',
    marginBottom: SPACING.xs,
  },
  cardBody: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, textAlign: 'right' },
  metaText: {
    ...TYPOGRAPHY.micro,
    color: COLORS.electricCyan,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
});
