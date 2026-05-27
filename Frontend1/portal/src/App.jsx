


import React,{useEffect,useContext,useState} from 'react';

import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import AdminDashboard from './pages/Admin/AdminDashboard';
import TeacherDashboard from './pages/Teacher/TeacherDashboard'; 
import ParentDashboard from './pages/Parent/ParentDashboard'; 
import { AdminLayout, TeacherLayout, ParentLayout } from './components/Layout/RoleBasedLayout';
import StudentsList from './pages/Students/StudentsList';
import AddStudent from './pages/Students/AddStudents';
import ImportStudents from './pages/Students/ImportStudent';
import Whitelist from './pages/Admin/whitelist';
import { ProtectedRoute, RoleRoute } from "./components/ProtectedRoutes";
import StudentsPage from './pages/Students/StudentsPage';
import EditStudent from './pages/Students/EditStudent';
import StudentDetails from './pages/Students/StudentDetails';
import Classes from './pages/ClassesPage';
import RegisterStudent from './pages/Students/RegisterStudent';
import ClassDetailPage  from './pages/ClassDetailPage';
import SubjectsPage from './pages/SubjectPage';
import TeachersPage from './pages/Teacher/TeachersPage';
import ParentsPage from './pages/Parent/ParentPage';
import AdminAttendance from './pages/attendance/adminAttendance';
import AdminFeesDashboard from './pages/Fees/AdminFeesDashboard';
import AttendanceMarking from './pages/Teacher/AttendanceMarking';
import TeacherGradingDashboard from './pages/Teacher/TeacherGrading';
import TeacherGrading from './pages/Teacher/TeacherGrading';
import TeacherClasses from './pages/Teacher/TeacherClasses';
import TeacherStudentReport from './pages/Teacher/TeacherStudentReport';
import StudentAttendanceHistory from './pages/Teacher/StudentAttendanceHistory';
import ParentAttendance from './pages/attendance/ParentAttendance';
import ParentFees from './pages/Parent/ParentFees';
import ParentStudentReport from './pages/Parent/ParentStudentReport';
import AdminNotifications from './pages/Admin/AdminNotifications';
import AdminMyAnnouncements from './pages/Admin/AdminMyAnnouncements';
import AnnouncementDetail from './pages/Admin/AnnoucementDetail';
import NotificationCenter from './pages/Parent/NotificationCenter';
import AnnouncementDetails from './pages/Parent/AnnouncementDetails';
import TeacherNotificationCenter from './pages/Teacher/TeacherNotificationCenter';
import TeacherAnnouncementDetails from './pages/Teacher/TeacherAnnouncementDetails';
import AdminSemesters from './pages/Admin/AdminSemesters';
import FeeDetailsPage from './pages/Fees/FeesDetailsPage'
import { requestNotificationPermission } from"../src/services/notificationService";
import { AuthContext } from "../src/pages/Auth/AuthContext";

import ForgotPassword from './pages/Auth/ForgotPasswordOTP';
import ResetPassword from './pages/Auth/VerifyOtpReset';
import HelpCenter from './pages/helpCenter';
import AdminHelpCenter from './pages/Admin/adminHepCenter';
import ParentDetailPage from './pages/Parent/ParentDetailPage';
import { ThemeProvider } from "styled-components";
import { lightTheme, darkTheme } from './styles/Themes'

import AdminStudentReport from './pages/Admin/AdminStudentReport';
 
// Add this route inside the Admin <Route path="/admin"> block,
// alongside the existing students/:studentId/reports route:
 



import { ToastProvider } from './components/Global/Toast';
import { ThemeContextProvider } from './context/ThemeContext';



    

// import { AuthContext } from "./context/AuthContext";

const PlaceholderPage = ({ role, section }) => (
  <div>
    <h1>{role} - {section} Management</h1>
    <p>This is the placeholder page for {role}'s {section} section.</p>
  </div> 
); 

const App = () => {

const [darkMode, setDarkMode] = useState(false);

  const { user, token } = useContext(AuthContext);

  useEffect(() => {
    if (user && token) {
      requestNotificationPermission(user);
    }
  }, [user, token]);





  return (


  <ToastProvider>
    <ThemeContextProvider>
      {/* <ThemeProvider theme={darkMode ? darkTheme : lightTheme}> */}

        <Routes>

          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/" element={<Navigate to="/login" replace />} />

     

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>

            {/* Admin Routes */}
            <Route element={<RoleRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminLayout />}>

                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="students" element={<StudentsPage />} />
                <Route path="semesters" element={<AdminSemesters />} />
                <Route path="students/add" element={<AddStudent />} />
                <Route path="students/edit/:id" element={<EditStudent />} />
                <Route path="students/view/:id" element={<StudentDetails />} />

                 <Route
  path="students/:studentId/academic-report"
  element={<AdminStudentReport />}
/>

                <Route path="/admin/parents/:parentId" element={<ParentDetailPage />} />

                <Route
                  path="teachers"
                  element={<PlaceholderPage role="Admin" section="Teachers" />}
                />

                <Route
                  path="attendance"
                  element={<PlaceholderPage role="Admin" section="Attendance" />}
                />

                <Route path="fees" element={<AdminFeesDashboard />} />
                <Route path="subjects" element={<SubjectsPage />} />
                <Route path="parents" element={<ParentsPage />} />
                <Route path="allteachers" element={<TeachersPage />} />
                <Route path="adminattendance" element={<AdminAttendance />} />

                <Route
                  path="attendance/history/:studentId"
                  element={<StudentAttendanceHistory />}
                />

                <Route
                  path="students/register"
                  element={<RegisterStudent />}
                />

                <Route
                  path="help-center"
                  element={<AdminHelpCenter />}
                />

                <Route
                  path="reports"
                  element={<PlaceholderPage role="Admin" section="Reports" />}
                />

                <Route
                  path="notifications"
                  element={<AdminMyAnnouncements />}
                />

                <Route
                  path="fees/:feeId"
                  element={<FeeDetailsPage />}
                />

                <Route
                  path="AdminNotifications"
                  element={<AdminNotifications />}
                />

                <Route
                  path="announcements/:id"
                  element={<AnnouncementDetail />}
                />

                <Route path="classes" element={<Classes />} />
                <Route path="classes/:id" element={<ClassDetailPage />} />

                <Route
                  path="Whitelist"
                  element={<Whitelist role="Admin" section="Whitelist" />}
                />

                <Route
                  path="*"
                  element={<Navigate to="dashboard" replace />}
                />

              </Route>

              {/* Admin standalone routes */}
              <Route path="/admin/students/add" element={<AddStudent />} />
              <Route path="/students/import" element={<ImportStudents />} />
            </Route>

            {/* Teacher Routes */}
            <Route element={<RoleRoute allowedRoles={['teacher']} />}>
              <Route path="/teacher" element={<TeacherLayout />}>

                <Route path="dashboard" element={<TeacherDashboard />} />
                <Route path="classes" element={<TeacherClasses />} />
                <Route path="attendance" element={<AttendanceMarking />} />
                <Route path="grades" element={<TeacherGrading />} />
                 <Route path="teacher/help-center" element={<HelpCenter />} />
                

                <Route
                  path="report/:classId/:studentId"
                  element={<TeacherStudentReport />}
                />

                <Route
                  path="attendance/history/:studentId"
                  element={<StudentAttendanceHistory />}
                />

                <Route
                  path="notifications"
                  element={<TeacherNotificationCenter />}
                />

                <Route
                  path="announcement/:id"
                  element={<TeacherAnnouncementDetails />}
                />

                <Route
                  path="*"
                  element={<Navigate to="dashboard" replace />}
                />

              </Route>
            </Route>

            {/* Parent Routes */}
            <Route element={<RoleRoute allowedRoles={['parent']} />}>
              <Route path="/parent" element={<ParentLayout />}>

                <Route
                  path="dashboard"
                  element={<ParentDashboard />}
                />

                 <Route path="parent/help-center" element={<HelpCenter />} />

                <Route
                  path="student/:studentId/attendance"
                  element={<ParentAttendance />}
                />

                <Route
                  path="student/:studentId/fees"
                  element={<ParentFees />}
                />

                <Route
                  path="student/:studentId/reports"
                  element={<ParentStudentReport />}
                />

                <Route
                  path="notifications"
                  element={<NotificationCenter />}
                />
                
               
                <Route
                  path="announcement/:id"
                  element={<AnnouncementDetails />}
                />

                <Route
                  path="*"
                  element={<Navigate to="dashboard" replace />}
                />

              </Route>
            </Route>

          </Route>

          {/* 404 */}
          <Route path="*" element={<h1>404 - Page Not Found</h1>} />

        </Routes>

      {/* </ThemeProvider> */}
    </ThemeContextProvider>
  </ToastProvider>

 
  );
};

export default App;




//    <ToastProvider>
     
//     <ThemeContextProvider>

//       {/* Public Routes */}
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />
//       <Route path="/forgot-password" element={<ForgotPassword />} />
//       <Route path="/reset-password" element={<ResetPassword />} />
//       <Route path="/" element={<Navigate to="/login" replace />} />

//       <Route path="/help-center" element={<HelpCenter />} />

//       {/* Protected Routes */}
//       <Route element={<ProtectedRoute />}>
//         {/* Admin Routes */}
//         <Route element={<RoleRoute allowedRoles={['admin']} />}>
//           <Route path="/admin" element={<AdminLayout />}>
//             <Route path="dashboard" element={<AdminDashboard />} />
//             <Route path="students" element={<StudentsPage/>} />
// <Route path="semesters" element={<AdminSemesters />} />

//             <Route path="students/add" element={<AddStudent/>} />
//             <Route path="students/edit/:id" element={<EditStudent/>} />
//              <Route path="students/view/:id" element={<StudentDetails/>} />
//             <Route path="teachers" element={<PlaceholderPage role="Admin" section="Teachers" />} />
//             <Route path="attendance" element={<PlaceholderPage role="Admin" section="Attendance" />} />
//             <Route path="fees" element={<AdminFeesDashboard/>} />
//             <Route path="subjects" element={<SubjectsPage />} />
//             <Route path='parents' element ={<ParentsPage/>}/>
//             <Route path="allteachers" element={<TeachersPage/>} />
//             <Route path="adminattendance" element={<AdminAttendance/>} />
//              <Route path='/admin/attendance/history/:studentId' element={<StudentAttendanceHistory />} />
//              <Route path="students/register" element={<RegisterStudent/>}/>

//                <Route path="/admin/help-center" element={<AdminHelpCenter />} />


        
            
//             <Route path="reports" element={<PlaceholderPage role="Admin" section="Reports" />} />
//             <Route path="notifications" element={<AdminMyAnnouncements />} />
//             <Route
//   path="/admin/fees/:feeId"
//   element={<FeeDetailsPage />}
// />

//             <Route path="/admin/AdminNotifications" element={<AdminNotifications />} />
//             <Route path="/admin/announcements/:id" element={<AnnouncementDetail />} />

//             <Route path="classes" element={<Classes/>} />
//              <Route path="classes/:id" element={<ClassDetailPage/>} />
            
//             <Route path='Whitelist' element={<Whitelist role="Admin" section="Whitelist" />} />
//             <Route path="*" element={<Navigate to="dashboard" replace />} />
//           </Route>
 
//           {/* Admin student management */}
//           <Route path="/admin/students/add" element={<AddStudent />} />
//           <Route path="/students/import" element={<ImportStudents />} />
//         </Route>

//         {/* Teacher Routes */}
//         <Route element={<RoleRoute allowedRoles={['teacher']} />}>
//           <Route path="/teacher" element={<TeacherLayout />}>
//             <Route path="dashboard" element={<TeacherDashboard />} />
//             <Route path="classes" element={<TeacherClasses/>} />
//             <Route path="attendance" element={<AttendanceMarking/>} />
//             <Route path="grades" element={<TeacherGrading/>} />
//             <Route path="/teacher/report/:classId/:studentId" element={<TeacherStudentReport/>} />
//              <Route path="/teacher/attendance/history/:studentId"   element={<StudentAttendanceHistory />} />
  


//             {/* <Route path="notifications" element={<PlaceholderPage role="Teacher" section="Notifications" />} /> */}
//             <Route path="notifications" element={<TeacherNotificationCenter />} />
// <Route path="announcement/:id" element={<TeacherAnnouncementDetails />} />
//             <Route path="*" element={<Navigate to="dashboard" replace />} />
//           </Route>
//         </Route>



//         {/* Parent Routes */}
//         <Route element={<RoleRoute allowedRoles={['parent']} />}>
//           <Route path="/parent" element={<ParentLayout />}>
//             <Route path="dashboard" element={<ParentDashboard />} />
//             {/* <Route path="attendance" element={<ParentAttendance/>} /> */}
//             <Route path="/parent/student/:studentId/attendance" element={<ParentAttendance />} />


//             {/* <Route path="fees" element={<PlaceholderPage role="Parent" section="Fees" />} /> */}
//             <Route path="student/:studentId/fees" element={<ParentFees/>} />
//             <Route path="student/:studentId/reports" element={<ParentStudentReport/>} />
//             <Route path="notifications" element={<NotificationCenter />} />
//                 <Route path="/parent/announcement/:id" element={<AnnouncementDetails />} />
            
//             <Route path="*" element={<Navigate to="dashboard" replace />} />
//           </Route>
//         </Route>
//       </Route>

//       {/* 404 */}
//       <Route path="*" element={<h1>404 - Page Not Found</h1>} />

//     </Routes>);
//     </ThemeContextProvider>
//     </ToastProvider>