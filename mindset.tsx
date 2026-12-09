import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandHeader } from '../../src/components/BrandHeader';
import { Card } from '../../src/components/Card';
import { CopyrightFooter } from '../../src/components/CopyrightFooter';
import { BRAND } from '../../src/constants/brand';
import { useApp } from '../../src/context/AppContext';
import { MINDSET_CORE_TOPICS } from '../../src/data/mindsetTopics';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../src/theme/tokens';
import { EmotionTag } from '../../src/types/mindset';
import { evaluateDiscipline } from '../../src/utils/mindsetScore';

const EMOTIONS: { id: EmotionTag; label: string }[] = [
  { id: 'CALM', label: 'هادئ' },
  { id: 'DISCIPLINED', label: 'منضبط' },
  { id: 'FEAR', label: 'خوف' },
  { id: 'GREED', label: 'طمع' },
  { id: 'ANGER', label: 'غضب' },
  { id: 'IMPATIENCE', label: 'نفاد صبر' },
];

export default function MindsetScreen() {
  const router = useRouter();
  const { readinessLogs, addReadinessLog, emotionLogs, addEmotionLog } = useApp();

  const [sleepGood, setSleepGood] = useState(true);
  const [planPrepared, setPlanPrepared] = useState(true);
  const [chasingLosses, setChasingLosses] = useState(false);

  const [selectedEmotion, setSelectedEmotion] = useState<EmotionTag>('CALM');
  const [followedPlan, setFollowedPlan] = useState(true);
  const [ruleViolated, setRuleViolated] = useState(false);
  const [emotionNote, setEmotionNote] = useState('');

  const report = useMemo(
    () => evaluateDiscipline(emotionLogs, readinessLogs[0]),
    [emotionLogs, readinessLogs]
  );

  const handleSaveReadiness = () => {
    const ready = sleepGood && planPrepared && !chasingLosses;
    addReadinessLog({
      id: `ready-${Date.now()}`,
      dateIso: new Date().toISOString(),
      sleepQuality: sleepGood ? 5 : 2,
      emotionalCalmness: chasingLosses ? 1 : 4,
      planPrepared,
      chasingLossesUrge: chasingLosses,
      readyToTrade: ready,
      warningMessageAr: ready
        ? undefined
        : 'ينصح بالتوقف وعدم فتح صفقات الآن لحماية انضباطك ورأس مالك.',
    });
  };

  const handleSaveEmotion = () => {
    addEmotionLog({
      id: `emo-${Date.now()}`,
      createdAtIso: new Date().toISOString(),
      phase: 'BEFORE_TRADE',
      emotion: selectedEmotion,
      intensity: 3,
      followedPlan,
      ruleViolated,
      noteAr: emotionNote.trim() || 'تسجيل شعوري دوري',
    });
    setEmotionNote('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <BrandHeader
          titleAr={BRAND.mindsetName}
          subtitleAr="نظام التدريب النفسي والانضباط السلوكي للمتداول"
        />

        {/* Personal Discipline Score */}
        <Card highlighted>
          <View style={styles.rowBetween}>
            <Text style={styles.scoreNum}>{report.personalDisciplineScore} / 100</Text>
            <Text style={styles.cardTitle}>مؤشر الانضباط الشخصي</Text>
          </View>
          <Text style={styles.metaText}>
            مخالفات القواعد المسجلة: {report.ruleViolationCount}
          </Text>
          {report.revengeTradingAlert ? (
            <View style={styles.alertBox}>
              <Text style={styles.alertText}>
                تحذير التداول الانتقامي: تم رصد مؤشرات غضب أو رغبة في تعويض الخسائر. توقف عن التداول فوراً!
              </Text>
            </View>
          ) : null}
          <Text style={styles.disclaimerText}>{report.disclaimerAr}</Text>
        </Card>

        {/* Daily Readiness Assessment */}
        <Card>
          <Text style={styles.cardTitle}>تقييم الجاهزية النفسية اليومي</Text>
          <View style={styles.switchRow}>
            <Switch value={sleepGood} onValueChange={setSleepGood} />
            <Text style={styles.switchLabel}>نوم كافٍ وتركيز ذهني جيد</Text>
          </View>
          <View style={styles.switchRow}>
            <Switch value={planPrepared} onValueChange={setPlanPrepared} />
            <Text style={styles.switchLabel}>خطة التداول اليومية مكتوبة ومحددة</Text>
          </View>
          <View style={styles.switchRow}>
            <Switch value={chasingLosses} onValueChange={setChasingLosses} />
            <Text style={styles.switchLabel}>أشعر برغبة في تعويض خسارة سابقة</Text>
          </View>
          <Pressable style={styles.primaryBtn} onPress={handleSaveReadiness}>
            <Text style={styles.btnText}>حفظ تقييم الجاهزية</Text>
          </Pressable>
        </Card>

        {/* Emotion Journal */}
        <Card>
          <Text style={styles.cardTitle}>مفكرة الخوف والطمع والمشاعر</Text>
          <View style={styles.wrapRow}>
            {EMOTIONS.map((em) => (
              <Pressable
                key={em.id}
                style={[styles.pill, selectedEmotion === em.id && styles.pillActive]}
                onPress={() => setSelectedEmotion(em.id)}
              >
                <Text style={styles.pillText}>{em.label}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.switchRow}>
            <Switch value={followedPlan} onValueChange={setFollowedPlan} />
            <Text style={styles.switchLabel}>التزمت بخطة التداول</Text>
          </View>
          <View style={styles.switchRow}>
            <Switch value={ruleViolated} onValueChange={setRuleViolated} />
            <Text style={styles.switchLabel}>حدثت مخالفة لإحدى القواعد</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="ملاحظة تأملية..."
            placeholderTextColor={COLORS.textMuted}
            value={emotionNote}
            onChangeText={setEmotionNote}
          />
          <Pressable style={styles.secondaryBtn} onPress={handleSaveEmotion}>
            <Text style={styles.secondaryBtnText}>تسجيل الحالة الشعورية</Text>
          </Pressable>
        </Card>

        {/* Link to Capital Management */}
        <Pressable
          style={styles.primaryBtn}
          onPress={() => router.push('/capital-management')}
        >
          <Text style={styles.btnText}>فتح حاسبة إدارة رأس المال والمخاطر</Text>
        </Pressable>

        {/* 5 Core Topics from Original Book */}
        <Text style={[styles.cardTitle, { marginTop: SPACING.lg }]}>
          المحاور الخمسة الأساسية (من الكتاب الأصلي)
        </Text>
        {MINDSET_CORE_TOPICS.map((topic) => (
          <Card key={topic.id}>
            <Text style={styles.topicTag}>محتوى الكتاب الأصلي</Text>
            <Text style={styles.cardTitle}>
              {topic.order}. {topic.titleAr}
            </Text>
            <Text style={styles.metaText}>{topic.bookSummaryNoticeAr}</Text>
            <Text style={styles.subHeader}>تمارين تطبيقية إضافية:</Text>
            {topic.practicalExercisesAr.map((ex, i) => (
              <Text key={i} style={styles.bulletText}>
                • {ex}
              </Text>
            ))}
          </Card>
        ))}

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
  },
  scoreNum: { ...TYPOGRAPHY.h2, color: COLORS.electricCyan },
  cardTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.xs,
  },
  metaText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textAlign: 'right',
  },
  disclaimerText: {
    ...TYPOGRAPHY.micro,
    color: COLORS.textMuted,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  alertBox: {
    backgroundColor: COLORS.bearishSoft,
    padding: SPACING.sm,
    borderRadius: RADIUS.sm,
    marginTop: SPACING.sm,
  },
  alertText: { ...TYPOGRAPHY.caption, color: COLORS.bearish, textAlign: 'right' },
  switchRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
  },
  switchLabel: { ...TYPOGRAPHY.caption, color: COLORS.textPrimary },
  wrapRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  pill: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  pillActive: {
    backgroundColor: COLORS.electricBlue,
    borderColor: COLORS.electricCyan,
  },
  pillText: { ...TYPOGRAPHY.micro, color: COLORS.textPrimary },
  input: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  primaryBtn: {
    backgroundColor: COLORS.electricBlue,
    borderRadius: RADIUS.md,
    paddingVertical: 12,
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
  topicTag: {
    ...TYPOGRAPHY.micro,
    color: COLORS.electricCyan,
    textAlign: 'right',
    marginBottom: 4,
  },
  subHeader: {
    ...TYPOGRAPHY.caption,
    color: COLORS.silver,
    fontWeight: '700',
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  bulletText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textAlign: 'right',
    marginTop: 2,
  },
});
