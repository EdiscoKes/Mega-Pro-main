// // routes/lessonNotes.routes.js
// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const ctrl = require('../controllers/lessonNotes.controller');
// const { verifyToken, requireRole } = require('../middleware/auth');

// const { protect, restrictTo } = require('../middleware/authMiddleware');

// // ── multer: keep files in memory for direct Tigris upload ──────────────────────
// const upload = multer({
//     storage: multer.memoryStorage(),
//     limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB
//     fileFilter: (_req, file, cb) => {
//         const allowed = [
//             'application/pdf',
//             'application/msword',
//             'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
//             'application/vnd.ms-powerpoint',
//             'application/vnd.openxmlformats-officedocument.presentationml.presentation',
//         ];
//         cb(null, allowed.includes(file.mimetype));
//     },
// });

// // ════════════════════════════════════════════════════════
// //  TEACHER ROUTES
// // ════════════════════════════════════════════════════════

// // GET  /api/lesson-notes/teacher/classes
// //   → list classes the logged-in teacher is assigned to
// router.get('/teacher/classes',
//     verifyToken, requireRole('teacher'),
//     ctrl.getTeacherClasses
// );

// // GET  /api/lesson-notes/teacher/months?classId=X
// //   → list months for a class (teacher-scoped)
// router.get('/teacher/months',
//     verifyToken, requireRole('teacher'),
//     ctrl.getMonths
// );

// // POST /api/lesson-notes/teacher/months
// //   body: { classId, name, monthNumber, year }
// router.post('/teacher/months',
//     verifyToken, requireRole('teacher'),
//     ctrl.createMonth
// );

// // DELETE /api/lesson-notes/teacher/months/:monthId
// router.delete('/teacher/months/:monthId',
//     verifyToken, requireRole('teacher'),
//     ctrl.deleteMonth
// );

// // GET  /api/lesson-notes/teacher/months/:monthId/weeks
// router.get('/teacher/months/:monthId/weeks',
//     verifyToken, requireRole('teacher'),
//     ctrl.getWeeks
// );

// // POST /api/lesson-notes/teacher/months/:monthId/weeks
// //   body: { weekNumber, label }
// router.post('/teacher/months/:monthId/weeks',
//     verifyToken, requireRole('teacher'),
//     ctrl.createWeek
// );

// // DELETE /api/lesson-notes/teacher/weeks/:weekId
// router.delete('/teacher/weeks/:weekId',
//     verifyToken, requireRole('teacher'),
//     ctrl.deleteWeek
// );

// // GET  /api/lesson-notes/teacher/weeks/:weekId/uploads
// router.get('/teacher/weeks/:weekId/uploads',
//     verifyToken, requireRole('teacher'),
//     ctrl.getUploads
// );

// // POST /api/lesson-notes/teacher/weeks/:weekId/uploads
// //   multipart: file + optional body.notes + body.subjectId
// router.post('/teacher/weeks/:weekId/uploads',
//     verifyToken, requireRole('teacher'),
//     upload.single('file'),
//     ctrl.uploadLessonNote
// );

// // DELETE /api/lesson-notes/teacher/uploads/:uploadId
// router.delete('/teacher/uploads/:uploadId',
//     verifyToken, requireRole('teacher'),
//     ctrl.deleteUpload
// );

// // GET  /api/lesson-notes/teacher/template
// //   → latest admin-uploaded template
// router.get('/teacher/template',
//     verifyToken, requireRole('teacher'),
//     ctrl.getTemplate
// );

// // ════════════════════════════════════════════════════════
// //  ADMIN ROUTES
// // ════════════════════════════════════════════════════════

// // GET  /api/lesson-notes/admin/months?classId=X&teacherId=Y
// router.get('/admin/months',
//     verifyToken, requireRole('admin'),
//     ctrl.adminGetMonths
// );

// // GET  /api/lesson-notes/admin/months/:monthId/weeks
// router.get('/admin/months/:monthId/weeks',
//     verifyToken, requireRole('admin'),
//     ctrl.adminGetWeeks
// );

// // GET  /api/lesson-notes/admin/weeks/:weekId/uploads
// router.get('/admin/weeks/:weekId/uploads',
//     verifyToken, requireRole('admin'),
//     ctrl.adminGetUploads
// );

// // GET  /api/lesson-notes/admin/templates
// router.get('/admin/templates',
//     verifyToken, requireRole('admin'),
//     ctrl.adminGetTemplates
// );

// // POST /api/lesson-notes/admin/templates
// //   multipart: file
// router.post('/admin/templates',
//     verifyToken, requireRole('admin'),
//     upload.single('file'),
//     ctrl.adminUploadTemplate
// );

// // DELETE /api/lesson-notes/admin/templates/:templateId
// router.delete('/admin/templates/:templateId',
//     verifyToken, requireRole('admin'),
//     ctrl.adminDeleteTemplate
// );

// // GET  /api/lesson-notes/admin/overview
// //   → summary: total uploads per class per teacher this month
// router.get('/admin/overview',
//     verifyToken, requireRole('admin'),
//     ctrl.adminOverview
// );

// module.exports = router;



const express = require('express');
const router = express.Router();
const multer = require('multer');

const ctrl = require('../controllers/lessonNotes.controller');

// Use the middleware exported by middleware/auth.js
const { authenticate, authorizeRole } = require('../middleware/auth');

// ── Multer: keep files in memory for direct Tigris upload ──
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 50 * 1024 * 1024, // 50 MB
    },
    fileFilter: (_req, file, cb) => {
        const allowed = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.ms-powerpoint',
            'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        ];

        if (allowed.includes(file.mimetype)) {
            return cb(null, true);
        }

        cb(new Error('Only PDF, DOC, DOCX, PPT, and PPTX files are allowed.'));
    },
});

// ── TEACHER ROUTES ───────────────────────────────────────

// GET /api/lesson-notes/teacher/classes
// List classes assigned to the logged-in teacher
router.get(
    '/teacher/classes',
    authenticate,
    authorizeRole('teacher'),
    ctrl.getTeacherClasses
);

// GET /api/lesson-notes/teacher/months?classId=X
router.get(
    '/teacher/months',
    authenticate,
    authorizeRole('teacher'),
    ctrl.getMonths
);

// POST /api/lesson-notes/teacher/months
// Body: { classId, name, monthNumber, year }
router.post(
    '/teacher/months',
    authenticate,
    authorizeRole('teacher'),
    ctrl.createMonth
);

// DELETE /api/lesson-notes/teacher/months/:monthId
router.delete(
    '/teacher/months/:monthId',
    authenticate,
    authorizeRole('teacher'),
    ctrl.deleteMonth
);

// GET /api/lesson-notes/teacher/months/:monthId/weeks
router.get(
    '/teacher/months/:monthId/weeks',
    authenticate,
    authorizeRole('teacher'),
    ctrl.getWeeks
);

// POST /api/lesson-notes/teacher/months/:monthId/weeks
// Body: { weekNumber, label }
router.post(
    '/teacher/months/:monthId/weeks',
    authenticate,
    authorizeRole('teacher'),
    ctrl.createWeek
);

// DELETE /api/lesson-notes/teacher/weeks/:weekId
router.delete(
    '/teacher/weeks/:weekId',
    authenticate,
    authorizeRole('teacher'),
    ctrl.deleteWeek
);

// GET /api/lesson-notes/teacher/weeks/:weekId/uploads
router.get(
    '/teacher/weeks/:weekId/uploads',
    authenticate,
    authorizeRole('teacher'),
    ctrl.getUploads
);

// POST /api/lesson-notes/teacher/weeks/:weekId/uploads
// Multipart: file + optional body.notes + body.subjectId
router.post(
    '/teacher/weeks/:weekId/uploads',
    authenticate,
    authorizeRole('teacher'),
    upload.single('file'),
    ctrl.uploadLessonNote
);

// DELETE /api/lesson-notes/teacher/uploads/:uploadId
router.delete(
    '/teacher/uploads/:uploadId',
    authenticate,
    authorizeRole('teacher'),
    ctrl.deleteUpload
);

// GET /api/lesson-notes/teacher/template
// Latest admin-uploaded template
router.get(
    '/teacher/template',
    authenticate,
    authorizeRole('teacher'),
    ctrl.getTemplate
);

// ── ADMIN ROUTES ─────────────────────────────────────────

// GET /api/lesson-notes/admin/months?classId=X&teacherId=Y
router.get(
    '/admin/months',
    authenticate,
    authorizeRole('admin'),
    ctrl.adminGetMonths
);

// GET /api/lesson-notes/admin/months/:monthId/weeks
router.get(
    '/admin/months/:monthId/weeks',
    authenticate,
    authorizeRole('admin'),
    ctrl.adminGetWeeks
);

// GET /api/lesson-notes/admin/weeks/:weekId/uploads
router.get(
    '/admin/weeks/:weekId/uploads',
    authenticate,
    authorizeRole('admin'),
    ctrl.adminGetUploads
);

// GET /api/lesson-notes/admin/templates
router.get(
    '/admin/templates',
    authenticate,
    authorizeRole('admin'),
    ctrl.adminGetTemplates
);

// POST /api/lesson-notes/admin/templates
// Multipart: file
router.post(
    '/admin/templates',
    authenticate,
    authorizeRole('admin'),
    upload.single('file'),
    ctrl.adminUploadTemplate
);

// DELETE /api/lesson-notes/admin/templates/:templateId
router.delete(
    '/admin/templates/:templateId',
    authenticate,
    authorizeRole('admin'),
    ctrl.adminDeleteTemplate
);

// GET /api/lesson-notes/admin/overview
// Summary: total uploads per class per teacher this month
router.get(
    '/admin/overview',
    authenticate,
    authorizeRole('admin'),
    ctrl.adminOverview
);

module.exports = router;
