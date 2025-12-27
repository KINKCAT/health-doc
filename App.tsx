import React, { useState } from "react";
import { AppView } from "./types";
import { RoleSelection } from "./views/RoleSelection";
import { PatientOnboarding } from "./views/patient/PatientOnboarding";
import { PatientDashboard } from "./views/patient/PatientDashboard";
import { PatientReports } from "./views/patient/PatientReports";
import { ReportDetail } from "./views/patient/ReportDetail";
import { PatientMedications } from "./views/patient/PatientMedications";
import { MedicationDetail } from "./views/patient/MedicationDetail";
import { FindDoctor } from "./views/patient/FindDoctor";
import { DoctorProfile } from "./views/patient/DoctorProfile";
import { DoctorDashboard } from "./views/doctor/DoctorDashboard";
import { PatientRecord } from "./views/doctor/PatientRecord";
import { ConsultationNotes } from "./views/doctor/ConsultationNotes";
import { PatientQueue } from "./views/doctor/PatientQueue";
import { DoctorPatientOverview } from "./views/doctor/DoctorPatientOverview";
import { DoctorPatientReports } from "./views/doctor/DoctorPatientReports";
import { DoctorReportDetail } from "./views/doctor/DoctorReportDetail";
import { DoctorPatientMedications } from "./views/doctor/DoctorPatientMedications";
import { DoctorPatientTrends } from "./views/doctor/DoctorPatientTrends";
import { DoctorAISummary } from "./views/doctor/DoctorAISummary";
import { BottomNav } from "./components/Navigation";

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(
    AppView.ROLE_SELECTION
  );
  const [history, setHistory] = useState<AppView[]>([]);

  const navigateTo = (view: AppView) => {
    setHistory((prev) => [...prev, currentView]);
    setCurrentView(view);
    // Scroll to top on navigation
    window.scrollTo(0, 0);
  };

  const goBack = () => {
    if (history.length > 0) {
      const prevView = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      setCurrentView(prevView);
    } else {
      setCurrentView(AppView.ROLE_SELECTION);
    }
  };

  // Determine current role based on view to show correct BottomNav
  const isPatientView = [
    AppView.PATIENT_DASHBOARD,
    AppView.PATIENT_MEDICATIONS,
    AppView.MEDICATION_DETAIL,
    AppView.PATIENT_REPORTS,
    AppView.PATIENT_REPORT_DETAIL,
    AppView.FIND_DOCTOR,
    AppView.DOCTOR_PROFILE,
  ].includes(currentView);

  const isDoctorView = [
    AppView.DOCTOR_DASHBOARD,
    AppView.DOCTOR_PATIENT_QUEUE,
  ].includes(currentView);

  const renderView = () => {
    switch (currentView) {
      case AppView.ROLE_SELECTION:
        return <RoleSelection navigateTo={navigateTo} />;

      // Patient Views
      case AppView.PATIENT_ONBOARDING:
        return <PatientOnboarding navigateTo={navigateTo} />;
      case AppView.PATIENT_DASHBOARD:
        return <PatientDashboard navigateTo={navigateTo} />;
      case AppView.PATIENT_REPORTS:
        return <PatientReports navigateTo={navigateTo} />;
      case AppView.PATIENT_REPORT_DETAIL:
        return <ReportDetail navigateTo={navigateTo} goBack={goBack} />;
      case AppView.PATIENT_MEDICATIONS:
        return <PatientMedications navigateTo={navigateTo} goBack={goBack} />;
      case AppView.MEDICATION_DETAIL:
        return <MedicationDetail navigateTo={navigateTo} goBack={goBack} />;
      case AppView.FIND_DOCTOR:
        return <FindDoctor navigateTo={navigateTo} goBack={goBack} />;
      case AppView.DOCTOR_PROFILE:
        return <DoctorProfile navigateTo={navigateTo} goBack={goBack} />;

      // Doctor Views
      case AppView.DOCTOR_DASHBOARD:
        return <DoctorDashboard navigateTo={navigateTo} />;
      case AppView.DOCTOR_PATIENT_QUEUE:
        return <PatientQueue navigateTo={navigateTo} goBack={goBack} />;
      case AppView.DOCTOR_PATIENT_RECORD:
        return <PatientRecord navigateTo={navigateTo} goBack={goBack} />;
      case AppView.DOCTOR_PATIENT_OVERVIEW:
        return (
          <DoctorPatientOverview navigateTo={navigateTo} goBack={goBack} />
        );
      case AppView.DOCTOR_PATIENT_REPORTS:
        return <DoctorPatientReports navigateTo={navigateTo} goBack={goBack} />;
      case AppView.DOCTOR_REPORT_DETAIL:
        return <DoctorReportDetail navigateTo={navigateTo} goBack={goBack} />;
      case AppView.DOCTOR_PATIENT_MEDICATIONS:
        return (
          <DoctorPatientMedications navigateTo={navigateTo} goBack={goBack} />
        );
      case AppView.DOCTOR_PATIENT_TRENDS:
        return <DoctorPatientTrends navigateTo={navigateTo} goBack={goBack} />;
      case AppView.DOCTOR_AI_SUMMARY:
        return <DoctorAISummary navigateTo={navigateTo} goBack={goBack} />;
      case AppView.CONSULTATION_NOTES:
        return <ConsultationNotes navigateTo={navigateTo} goBack={goBack} />;

      default:
        return <RoleSelection navigateTo={navigateTo} />;
    }
  };

  return (
    <>
      {renderView()}

      {isPatientView && (
        <BottomNav
          activeView={currentView}
          navigateTo={navigateTo}
          role="patient"
        />
      )}

      {isDoctorView && (
        <BottomNav
          activeView={currentView}
          navigateTo={navigateTo}
          role="doctor"
        />
      )}
    </>
  );
};

export default App;
