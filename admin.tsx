import * as DocumentPicker from 'expo-document-picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandHeader } from '../src/components/BrandHeader';
import { Card } from '../src/components/Card';
import { CopyrightFooter } from '../src/components/CopyrightFooter';
import { useApp } from '../src/context/AppContext';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../src/theme/tokens';

export default function OwnerAdminScreen() {
  const router = useRouter();
  const {
    user,
    chapters,
    updateChapterContent,
    addAnnouncement,
    telegramUrl,
    setTelegramUrl,
    progress,
  } = useApp();

  const [selectedChapterId, setSelectedChapterId] = useState(chapters[0]?.id || 'ch-1');
  const [lessonText, setLessonText] = useState('');
  const [pickedPdfName, setPickedPdfName] = useState<string | null>(null);
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [newTelegram, setNewTelegram] = useState(telegramUrl);
  const [feedback, setFeedback] = useState('');

  if (user?.role !== 'OWNER_ADMIN') {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.deniedBox}>
          <Text style={styles.deniedTitle}>غير مصرح بالوصول</Text>
          <Text style={styles.deniedSub}>
            لوحة تحكم المالك مخصصة للأستاذ محمود سنان فقط ويتم التحقق منها عبر الخادم.
          </Text>
          <Pressable style={styles.primaryBtn} onPress={() => router.back()}>
            <Text style={styles.btnText}>العودة</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const handlePickPdf = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: 'application/pdf' });
    if (!res.canceled && res.assets[0]) {
      setPickedPdfName(res.assets[0].name);
    }
  };

  const handlePublishLesson = () => {
    const chapter = chapters.find((c) => c.id === selectedChapterId);
    const firstLesson = chapter?.lessons[0];
    if (!chapter || !firstLesson || !lessonText.trim()) return;
    updateChapterContent(chapter.id, firstLesson.id, lessonText.trim());
    setLessonText('');
    setFeedback(`تم تحديث محتوى ${chapter.titleAr} بنجاح.`);
  };

  const handlePublishAnnouncement = () => {
    if (!annTitle.trim() || !annBody.trim()) return;
    addAnnouncement(annTitle.trim(), annBody.trim());
    setAnnTitle('');
    setAnnBody('');
    setFeedback('تم نشر الإعلان التعليمي بنجاح.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← رجوع</Text>
        </Pressable>
        <BrandHeader
          titleAr="لوحة تحكم المالك"
          subtitleAr="إدارة الأكاديمية، المحتوى الأصلي، الإعلانات، والروابط الرسمية"
        />

        {feedback ? (
          <Card highlighted>
            <Text style={styles.feedbackText}>{feedback}</Text>
          </Card>
        ) : null}

        {/* Aggregate Progress */}
        <Card>
          <Text style={styles.cardTitle}>ملخص تقدم التعلم</Text>
          <Text style={styles.metaText}>
            الدروس المكتملة في الجلسة الحالية: {progress.completedLessonIds.length}
          </Text>
        </Card>

        {/* Upload Original PDF & Update Chapter Content */}
        <Card>
          <Text style={styles.cardTitle}>رفع ملفات PDF وتحديث الفصول</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 6 }}>
            {chapters.map((ch) => (
              <Pressable
                key={ch.id}
                style={[styles.pill, selectedChapterId === ch.id && styles.pillActive]}
                onPress={() => setSelectedChapterId(ch.id)}
              >
                <Text style={styles.pillText}>فصل {ch.number}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <Pressable style={styles.secondaryBtn} onPress={handlePickPdf}>
            <Text style={styles.secondaryBtnText}>
              {pickedPdfName ? `الملف المحدد: ${pickedPdfName}` : 'اختيار ملف PDF الأصلي للرفع'}
            </Text>
          </Pressable>

          <TextInput
            style={[styles.input, { minHeight: 90 }]}
            multiline
            placeholder="أدخل نص الدرس المعتمد من الكتاب الأصلي..."
            placeholderTextColor={COLORS.textMuted}
            value={lessonText}
            onChangeText={setLessonText}
          />
          <Pressable style={styles.primaryBtn} onPress={handlePublishLesson}>
            <Text style={styles.btnText}>نشر / تحديث الدرس</Text>
          </Pressable>
        </Card>

        {/* Publish Announcement */}
        <Card>
          <Text style={styles.cardTitle}>نشر إعلان تعليمي جديد</Text>
          <TextInput
            style={styles.input}
            placeholder="عنوان الإعلان"
            placeholderTextColor={COLORS.textMuted}
            value={annTitle}
            onChangeText={setAnnTitle}
          />
          <TextInput
            style={styles.input}
            placeholder="نص الإعلان"
            placeholderTextColor={COLORS.textMuted}
            value={annBody}
            onChangeText={setAnnBody}
          />
          <Pressable style={styles.primaryBtn} onPress={handlePublishAnnouncement}>
            <Text style={styles.btnText}>نشر الإعلان</Text>
          </Pressable>
        </Card>

        {/* Update Official Telegram Link */}
        <Card>
          <Text style={styles.cardTitle}>تحديث رابط تيليجرام الرسمي</Text>
          <TextInput
            style={styles.input}
            value={newTelegram}
            onChangeText={setNewTelegram}
          />
          <Pressable
            style={styles.secondaryBtn}
            onPress={() => {
              setTelegramUrl(newTelegram.trim());
              setFeedback('تم تحديث رابط تيليجرام الرسمي.');
            }}
          >
            <Text style={styles.secondaryBtnText}>حفظ الرابط الرسمي</Text>
          </Pressable>
        </Card>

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
  deniedBox: { flex: 1, justifyContent: 'center', padding: SPACING.xl, alignItems: 'center' },
  deniedTitle: { ...TYPOGRAPHY.h2, color: COLORS.bearish, marginBottom: SPACING.xs },
  deniedSub: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, textAlign: 'center', marginBottom: SPACING.lg },
  cardTitle: { ...TYPOGRAPHY.h3, color: COLORS.textPrimary, textAlign: 'right', marginBottom: 6 },
  metaText: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, textAlign: 'right' },
  feedbackText: { ...TYPOGRAPHY.caption, color: COLORS.bullish, textAlign: 'right' },
  pill: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    marginRight: SPACING.xs,
  },
  pillActive: { backgroundColor: COLORS.electricBlue, borderColor: COLORS.electricCyan },
  pillText: { ...TYPOGRAPHY.micro, color: COLORS.textPrimary },
  input: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  primaryBtn: {
    backgroundColor: COLORS.electricBlue,
    borderRadius: RADIUS.md,
    paddingVertical: 12,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    marginTop: SPACING.sm,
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
