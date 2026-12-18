import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { GlobalLoading } from "./components/GlobalLoading.jsx";

/**
 * Route-level code splitting: only the active portal chunk loads.
 * Keeps initial JS small on weak networks / mobile hotspot.
 */
const Index = lazy(() => import("./routes/index.jsx"));
const LoginStudent = lazy(() => import("./routes/login.student.jsx"));
const LoginParent = lazy(() => import("./routes/login.parent.jsx"));
const LoginAdmin = lazy(() => import("./routes/login.admin.jsx"));
const LoginSystemAdmin = lazy(() => import("./routes/login.system-admin.jsx"));
const LoginTg = lazy(() => import("./routes/login.tg.jsx"));
const LoginPlacementCoordinator = lazy(() => import("./routes/login.placement-coordinator.jsx"));
const LoginPlacementHead = lazy(() => import("./routes/login.placement-head.jsx"));

const ParentLayout = lazy(() => import("./routes/parent.jsx"));
const ParentIndex = lazy(() => import("./routes/parent.index.jsx"));
const ParentChild = lazy(() => import("./routes/parent.child.jsx"));
const ParentNotices = lazy(() => import("./routes/parent.notices.jsx"));

const PlacementCoordinatorLayout = lazy(() => import("./routes/placement-coordinator.jsx"));
const PcIndex = lazy(() => import("./routes/placement-coordinator.index.jsx"));
const PcProfiles = lazy(() => import("./routes/placement-coordinator.profiles.jsx"));
const PcQueue = lazy(() => import("./routes/placement-coordinator.queue.jsx"));
const PcReminders = lazy(() => import("./routes/placement-coordinator.reminders.jsx"));
const PcAnalytics = lazy(() => import("./routes/placement-coordinator.analytics.jsx"));

const PlacementHeadLayout = lazy(() => import("./routes/placement-head.jsx"));
const PhIndex = lazy(() => import("./routes/placement-head.index.jsx"));
const PhProfiles = lazy(() => import("./routes/placement-head.profiles.jsx"));
const PhReady = lazy(() => import("./routes/placement-head.ready.jsx"));
const PhAnalytics = lazy(() => import("./routes/placement-head.analytics.jsx"));
const PhMock = lazy(() => import("./routes/placement-head.mock.jsx"));
const PhFreeze = lazy(() => import("./routes/placement-head.freeze.jsx"));

const SysadminLayout = lazy(() => import("./routes/sysadmin.jsx"));
const SysadminIndex = lazy(() => import("./routes/sysadmin.index.jsx"));
const SysadminContacts = lazy(() => import("./routes/sysadmin.contacts.jsx"));
const SysadminBackground = lazy(() => import("./routes/sysadmin.background.jsx"));
const SysadminPlacementFeatures = lazy(() => import("./routes/sysadmin.placement-features.jsx"));
const SysadminTg = lazy(() => import("./routes/sysadmin.tg.jsx"));
const SysadminTgAssign = lazy(() => import("./routes/sysadmin.tg-assign.jsx"));
const SysadminDanger = lazy(() => import("./routes/sysadmin.danger.jsx"));

const StudentLayout = lazy(() => import("./routes/student.jsx"));
const StudentIndex = lazy(() => import("./routes/student.index.jsx"));
const StudentProfile = lazy(() => import("./routes/student.profile.jsx"));
const StudentAttendance = lazy(() => import("./routes/student.attendance.jsx"));
const StudentMarks = lazy(() => import("./routes/student.marks.jsx"));
const StudentAssignments = lazy(() => import("./routes/student.assignments.jsx"));
const StudentTimetable = lazy(() => import("./routes/student.timetable.jsx"));
const StudentFeedback = lazy(() => import("./routes/student.feedback.jsx"));
const StudentAI = lazy(() => import("./routes/student.ai-insights.jsx"));
const StudentNotifications = lazy(() => import("./routes/student.notifications.jsx"));
const StudentSettings = lazy(() => import("./routes/student.settings.jsx"));
const StudentPlacement = lazy(() => import("./routes/student.placement.jsx"));

const AdminLayout = lazy(() => import("./routes/admin.jsx"));
const AdminIndex = lazy(() => import("./routes/admin.index.jsx"));
const AdminStudents = lazy(() => import("./routes/admin.students.jsx"));
const AdminStudentDetail = lazy(() => import("./routes/admin.students.$prn.jsx"));
const AdminLearners = lazy(() => import("./routes/admin.learners.jsx"));
const AdminIntelligence = lazy(() => import("./routes/admin.intelligence.jsx"));
const AdminInterventions = lazy(() => import("./routes/admin.interventions.jsx"));
const AdminObe = lazy(() => import("./routes/admin.obe.jsx"));
const AdminModelHealth = lazy(() => import("./routes/admin.model-health.jsx"));
const AdminAdvanced = lazy(() => import("./routes/admin.advanced.jsx"));
const AdminAgents = lazy(() => import("./routes/admin.agents.jsx"));
const AdminParentBot = lazy(() => import("./routes/admin.parent-bot.jsx"));
const AdminAttendance = lazy(() => import("./routes/admin.attendance.jsx"));
const AdminBunkAnalysis = lazy(() => import("./routes/admin.bunk-analysis.jsx"));
const AdminMarks = lazy(() => import("./routes/admin.marks.jsx"));
const AdminAssignments = lazy(() => import("./routes/admin.assignments.jsx"));
const AdminFeedback = lazy(() => import("./routes/admin.feedback.jsx"));
const AdminAnalytics = lazy(() => import("./routes/admin.analytics.jsx"));
const AdminReports = lazy(() => import("./routes/admin.reports.jsx"));
const AdminTeachers = lazy(() => import("./routes/admin.teachers.jsx"));
const AdminUploadData = lazy(() => import("./routes/admin.upload-data.jsx"));
const AdminCombineData = lazy(() => import("./routes/admin.combine-data.jsx"));
const AdminSettings = lazy(() => import("./routes/admin.settings.jsx"));
const AdminAnnouncements = lazy(() => import("./routes/admin.announcements.jsx"));
const AdminTimetable = lazy(() => import("./routes/admin.timetable.jsx"));

const TgLayout = lazy(() => import("./routes/tg.jsx"));
const TgIndex = lazy(() => import("./routes/tg.index.jsx"));
const TgStudents = lazy(() => import("./routes/tg.students.jsx"));
const TgAttendance = lazy(() => import("./routes/tg.attendance.jsx"));
const TgMarks = lazy(() => import("./routes/tg.marks.jsx"));
const TgStudentDetail = lazy(() => import("./routes/tg.students.$prn.jsx"));
const TgInterventions = lazy(() => import("./routes/tg.interventions.jsx"));
const TgAgent = lazy(() => import("./routes/tg.agent.jsx"));
const TgWhatIf = lazy(() => import("./routes/tg.whatif.jsx"));

function RouteFallback() {
  return (
    <div
      className="flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground"
      role="status"
      aria-live="polite"
    >
      Loading…
    </div>
  );
}

export default function App() {
  return (
    <>
      <GlobalLoading />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login/student" element={<LoginStudent />} />
          <Route path="/login/parent" element={<LoginParent />} />
          <Route path="/login/admin" element={<LoginAdmin />} />
          <Route path="/login/system-admin" element={<LoginSystemAdmin />} />
          <Route path="/login/tg" element={<LoginTg />} />
          <Route path="/login/placement-coordinator" element={<LoginPlacementCoordinator />} />
          <Route path="/login/placement-head" element={<LoginPlacementHead />} />

          <Route path="/sysadmin" element={<SysadminLayout />}>
            <Route index element={<SysadminIndex />} />
            <Route path="contacts" element={<SysadminContacts />} />
            <Route path="background" element={<SysadminBackground />} />
            <Route path="placement-features" element={<SysadminPlacementFeatures />} />
            <Route path="tg" element={<SysadminTg />} />
            <Route path="tg-assign" element={<SysadminTgAssign />} />
            <Route path="upload-data" element={<AdminUploadData />} />
            <Route path="combine-data" element={<AdminCombineData />} />
            <Route path="danger" element={<SysadminDanger />} />
          </Route>

          <Route path="/placement-coordinator" element={<PlacementCoordinatorLayout />}>
            <Route index element={<PcIndex />} />
            <Route path="profiles" element={<PcProfiles />} />
            <Route path="queue" element={<PcQueue />} />
            <Route path="reminders" element={<PcReminders />} />
            <Route path="analytics" element={<PcAnalytics />} />
          </Route>

          <Route path="/placement-head" element={<PlacementHeadLayout />}>
            <Route index element={<PhIndex />} />
            <Route path="profiles" element={<PhProfiles />} />
            <Route path="ready" element={<PhReady />} />
            <Route path="analytics" element={<PhAnalytics />} />
            <Route path="mock" element={<PhMock />} />
            <Route path="freeze" element={<PhFreeze />} />
          </Route>

          <Route path="/parent" element={<ParentLayout />}>
            <Route index element={<ParentIndex />} />
            <Route path="child/:prn" element={<ParentChild />} />
            <Route path="notices" element={<ParentNotices />} />
          </Route>

          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<StudentIndex />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="placement" element={<StudentPlacement />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="marks" element={<StudentMarks />} />
            <Route path="assignments" element={<StudentAssignments />} />
            <Route path="timetable" element={<StudentTimetable />} />
            <Route path="feedback" element={<StudentFeedback />} />
            <Route path="ai-insights" element={<StudentAI />} />
            <Route path="notifications" element={<StudentNotifications />} />
            <Route path="settings" element={<StudentSettings />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminIndex />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="students/:prn" element={<AdminStudentDetail />} />
            <Route path="learners" element={<AdminLearners />} />
            <Route path="intelligence" element={<AdminIntelligence />} />
            <Route path="interventions" element={<AdminInterventions />} />
            <Route path="obe" element={<AdminObe />} />
            <Route path="model-health" element={<AdminModelHealth />} />
            <Route path="advanced" element={<AdminAdvanced />} />
            <Route path="agents" element={<AdminAgents />} />
            <Route path="parent-bot" element={<AdminParentBot />} />
            <Route path="attendance" element={<AdminAttendance />} />
            <Route path="bunk-analysis" element={<AdminBunkAnalysis />} />
            <Route path="marks" element={<AdminMarks />} />
            <Route path="assignments" element={<AdminAssignments />} />
            <Route path="feedback" element={<AdminFeedback />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="teachers" element={<AdminTeachers />} />
            <Route path="announcements" element={<AdminAnnouncements />} />
            <Route path="timetable" element={<AdminTimetable />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route path="/tg" element={<TgLayout />}>
            <Route index element={<TgIndex />} />
            <Route path="students" element={<TgStudents />} />
            <Route path="students/:prn" element={<TgStudentDetail />} />
            <Route path="interventions" element={<TgInterventions />} />
            <Route path="agent" element={<TgAgent />} />
            <Route path="whatif" element={<TgWhatIf />} />
            <Route path="attendance" element={<TgAttendance />} />
            <Route path="marks" element={<TgMarks />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
