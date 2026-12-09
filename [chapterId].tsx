import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandHeader } from '../../src/components/BrandHeader';
import { Card } from '../../src/components/Card';
import { CopyrightFooter } from '../../src/components/CopyrightFooter';
import { useApp } from '../../src/context/AppContext';
import { COLORS, SPACING, TYPOGRAPHY } from '../../src/theme/tokens';

export default function ChapterDetailScreen() {
  const { chapterId } = useLocalSearchParams<{ chapterId: string }>();
  const router = useRouter();
  const { chapters, progress } = useApp();

  const chapter = chapters.find((c) => c.id === chapterId);
  if (!chapter) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.notFound}>الفصل غير موجود.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← رجوع للأكاديمية</Text>
        </Pressable>
        <BrandHeader
          titleAr={`الفصل ${chapter.number}: ${chapter.titleAr}`}
          subtitleAr={chapter.titleEn}
        />

        <Card highlighted>
          <Text style={styles.cardBody}>{chapter.introductionAr}</Text>
        </Card>

        {chapter.lessons.map((lesson) => {
          const done = progress.completedLessonIds.includes(lesson.id);
          return (
            <Pressable
              key={lesson.id}
              onPress={() => router.push(`/academy/lesson/${lesson.id}`)}
            >
              <Card>
                <Text style={styles.lessonMeta}>
                  الدرس {lesson.order} {done ? '• مكتمل ✓' : ''}
                </Text>
                <Text style={styles.cardTitle}>{lesson.titleAr}</Text>
                <Text style={styles.enTitle}>{lesson.titleEn}</Text>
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
  backBtn: { alignSelf: 'flex-end', marginBottom: SPACING.sm },
  backText: { ...TYPOGRAPHY.caption, color: COLORS.electricCyan },
  notFound: { ...TYPOGRAPHY.h3, color: COLORS.bearish, textAlign: 'center', marginTop: 40 },
  cardTitle: { ...TYPOGRAPHY.h3, color: COLORS.textPrimary, textAlign: 'right' },
  enTitle: { ...TYPOGRAPHY.micro, color: COLORS.silver, textAlign: 'right', marginTop: 2 },
  cardBody: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, textAlign: 'right' },
  lessonMeta: { ...TYPOGRAPHY.micro, color: COLORS.electricCyan, textAlign: 'right', marginBottom: 4 },
});
