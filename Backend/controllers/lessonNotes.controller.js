// // controllers/lessonNotes.controller.js  — PostgreSQL (Neon) · UUID ids
// //
// // `db` must expose  db.query(text, params) -> { rows }
// // That is true for a `pg` Pool and for Neon's serverless Pool.
// const db = require('../config/db');
// const { uploadFile, deleteFile } = require('../utils/tigris');

// // ─── helpers ────────────────────────────────────────────────────────────────

// const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// const httpError = (status, message) => Object.assign(new Error(message), { status });

// const requireUuid = (value, name) => {
//     if (typeof value !== 'string' || !UUID_RE.test(value)) {
//         throw httpError(400, `Invalid ${name}`);
//     }
// };

// const one = async (text, params = []) => (await db.query(text, params)).rows[0];
// const many = async (text, params = []) => (await db.query(text, params)).rows;

// const wrap = (fn) => async (req, res) => {
//     try {
//         await fn(req, res);
//     } catch (err) {
//         console.error('[LessonNotes]', err);
//         if (err.status) return res.status(err.status).json({ message: err.message });
//         if (err.code === '23505') return res.status(409).json({ message: 'That already exists' });
//         if (err.code === '22P02') return res.status(400).json({ message: 'Invalid ID format' });
//         if (err.code === '23503') return res.status(400).json({ message: 'Related record not found' });
//         res.status(500).json({ message: 'Internal server error' });
//     }
// };

// const assertOwnsMonth = async (monthId, teacherId) => {
//     requireUuid(monthId, 'month id');
//     const row = await one(
//         'SELECT id FROM lesson_note_months WHERE id = $1 AND teacher_id = $2',
//         [monthId, teacherId]
//     );
//     if (!row) throw httpError(404, 'Month not found or access denied');
// };

// const assertOwnsWeek = async (weekId, teacherId) => {
//     requireUuid(weekId, 'week id');
//     const row = await one(
//         `SELECT w.id
//      FROM lesson_note_weeks w
//      JOIN lesson_note_months m ON m.id = w.month_id
//      WHERE w.id = $1 AND m.teacher_id = $2`,
//         [weekId, teacherId]
//     );
//     if (!row) throw httpError(404, 'Week not found or access denied');
// };

// const assertOwnsUpload = async (uploadId, teacherId) => {
//     requireUuid(uploadId, 'upload id');
//     const row = await one(
//         'SELECT id, file_key FROM lesson_note_uploads WHERE id = $1 AND teacher_id = $2',
//         [uploadId, teacherId]
//     );
//     if (!row) throw httpError(404, 'Upload not found or access denied');
//     return row;
// };

// // ════════════════════════════════════════════════════════
// //  TEACHER — CLASSES
// // ════════════════════════════════════════════════════════

// exports.getTeacherClasses = wrap(async (req, res) => {
//     // Adjust the join if your teacher ↔ class link lives in a different table.
//     const rows = await many(
//         `SELECT DISTINCT c.id, c.name AS class_name
//      FROM classes c


//      JOIN class_subject_teachers ts ON ts.class_id = c.id

//      WHERE ts.teacher_id = $1
//      ORDER BY class_name`,
//         [req.user.id]
//     );
//     res.json(rows);
// });

// // ════════════════════════════════════════════════════════
// //  TEACHER — MONTHS
// // ════════════════════════════════════════════════════════

// exports.getMonths = wrap(async (req, res) => {
//     const { classId } = req.query;
//     if (!classId) return res.status(400).json({ message: 'classId is required' });
//     requireUuid(classId, 'classId');

//     const rows = await many(
//         `SELECT m.*,
//             COUNT(DISTINCT w.id)::int AS week_count,
//             COUNT(DISTINCT u.id)::int AS upload_count
//      FROM lesson_note_months m
//      LEFT JOIN lesson_note_weeks   w ON w.month_id = m.id
//      LEFT JOIN lesson_note_uploads u ON u.week_id  = w.id
//      WHERE m.teacher_id = $1 AND m.class_id = $2
//      GROUP BY m.id
//      ORDER BY m.year DESC, m.month_number DESC`,
//         [req.user.id, classId]
//     );
//     res.json(rows);
// });

// exports.createMonth = wrap(async (req, res) => {
//     const { classId, name, monthNumber, year } = req.body;

//     if (!classId || !name || !monthNumber || !year) {
//         return res.status(400).json({ message: 'classId, name, monthNumber and year are required' });
//     }
//     requireUuid(classId, 'classId');
//     if (monthNumber < 1 || monthNumber > 12) {
//         return res.status(400).json({ message: 'monthNumber must be between 1 and 12' });
//     }

//     const created = await one(
//         `INSERT INTO lesson_note_months (name, month_number, year, class_id, teacher_id)
//      VALUES ($1, $2, $3, $4, $5)
//      RETURNING *, 0::int AS week_count, 0::int AS upload_count`,
//         [name, monthNumber, year, classId, req.user.id]
//     );
//     res.status(201).json(created);
// });

// exports.deleteMonth = wrap(async (req, res) => {
//     const { monthId } = req.params;
//     await assertOwnsMonth(monthId, req.user.id);

//     const uploads = await many(
//         `SELECT u.file_key
//      FROM lesson_note_uploads u
//      JOIN lesson_note_weeks w ON w.id = u.week_id
//      WHERE w.month_id = $1`,
//         [monthId]
//     );
//     await Promise.allSettled(uploads.map((u) => deleteFile(u.file_key)));

//     await db.query('DELETE FROM lesson_note_months WHERE id = $1', [monthId]);
//     res.json({ message: 'Month deleted' });
// });

// // ════════════════════════════════════════════════════════
// //  TEACHER — WEEKS
// // ════════════════════════════════════════════════════════

// exports.getWeeks = wrap(async (req, res) => {
//     const { monthId } = req.params;
//     await assertOwnsMonth(monthId, req.user.id);

//     const rows = await many(
//         `SELECT w.*, COUNT(u.id)::int AS upload_count
//      FROM lesson_note_weeks w
//      LEFT JOIN lesson_note_uploads u ON u.week_id = w.id
//      WHERE w.month_id = $1
//      GROUP BY w.id
//      ORDER BY w.week_number`,
//         [monthId]
//     );
//     res.json(rows);
// });

// exports.createWeek = wrap(async (req, res) => {
//     const { monthId } = req.params;
//     const { weekNumber, label } = req.body;

//     await assertOwnsMonth(monthId, req.user.id);

//     if (!weekNumber || !label) {
//         return res.status(400).json({ message: 'weekNumber and label are required' });
//     }

//     const created = await one(
//         `INSERT INTO lesson_note_weeks (month_id, week_number, label)
//      VALUES ($1, $2, $3)
//      RETURNING *, 0::int AS upload_count`,
//         [monthId, weekNumber, label]
//     );
//     res.status(201).json(created);
// });

// exports.deleteWeek = wrap(async (req, res) => {
//     const { weekId } = req.params;
//     await assertOwnsWeek(weekId, req.user.id);

//     const uploads = await many(
//         'SELECT file_key FROM lesson_note_uploads WHERE week_id = $1',
//         [weekId]
//     );
//     await Promise.allSettled(uploads.map((u) => deleteFile(u.file_key)));

//     await db.query('DELETE FROM lesson_note_weeks WHERE id = $1', [weekId]);
//     res.json({ message: 'Week deleted' });
// });

// // ════════════════════════════════════════════════════════
// //  TEACHER — UPLOADS
// // ════════════════════════════════════════════════════════

// exports.getUploads = wrap(async (req, res) => {
//     const { weekId } = req.params;
//     await assertOwnsWeek(weekId, req.user.id);

//     const rows = await many(
//         `SELECT u.*, s.name AS subject_name
//      FROM lesson_note_uploads u
//      LEFT JOIN subjects s ON s.id = u.subject_id
//      WHERE u.week_id = $1 AND u.teacher_id = $2
//      ORDER BY u.created_at DESC`,
//         [weekId, req.user.id]
//     );
//     res.json(rows);
// });

// exports.uploadLessonNote = wrap(async (req, res) => {
//     const { weekId } = req.params;
//     const { notes, subjectId } = req.body;

//     await assertOwnsWeek(weekId, req.user.id);

//     if (!req.file) {
//         return res.status(400).json({ message: 'No file uploaded (PDF, DOC, DOCX, PPT or PPTX only)' });
//     }
//     if (subjectId) requireUuid(subjectId, 'subjectId');

//     const { key, url, size } = await uploadFile(
//         req.file.buffer,
//         req.file.originalname,
//         req.file.mimetype,
//         'lesson-notes'
//     );

//     const inserted = await one(
//         `INSERT INTO lesson_note_uploads
//        (week_id, teacher_id, subject_id, file_name, file_url, file_key, file_size, file_type, notes)
//      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
//      RETURNING id`,
//         [
//             weekId, req.user.id, subjectId || null,
//             req.file.originalname, url, key, size,
//             req.file.mimetype, notes || null,
//         ]
//     );

//     const created = await one(
//         `SELECT u.*, s.name AS subject_name
//      FROM lesson_note_uploads u
//      LEFT JOIN subjects s ON s.id = u.subject_id
//      WHERE u.id = $1`,
//         [inserted.id]
//     );
//     res.status(201).json(created);
// });

// exports.deleteUpload = wrap(async (req, res) => {
//     const { uploadId } = req.params;
//     const upload = await assertOwnsUpload(uploadId, req.user.id);

//     await deleteFile(upload.file_key);
//     await db.query('DELETE FROM lesson_note_uploads WHERE id = $1', [uploadId]);
//     res.json({ message: 'Upload deleted' });
// });

// // ════════════════════════════════════════════════════════
// //  TEACHER — TEMPLATE (read-only)
// // ════════════════════════════════════════════════════════

// exports.getTemplate = wrap(async (_req, res) => {
//     const row = await one(
//         'SELECT * FROM lesson_note_templates ORDER BY created_at DESC LIMIT 1'
//     );
//     res.json(row || null);
// });

// // ════════════════════════════════════════════════════════
// //  ADMIN — READ MONTHS / WEEKS / UPLOADS
// // ════════════════════════════════════════════════════════

// exports.adminGetMonths = wrap(async (req, res) => {
//     const { classId, teacherId } = req.query;

//     let sql = `
//     SELECT m.*,
//            u.first_name, u.last_name,
//            c.name AS class_name,
//            COUNT(DISTINCT w.id)::int  AS week_count,
//            COUNT(DISTINCT up.id)::int AS upload_count
//     FROM lesson_note_months m
//     JOIN users   u ON u.id = m.teacher_id
//     JOIN classes c ON c.id = m.class_id
//     LEFT JOIN lesson_note_weeks   w  ON w.month_id = m.id
//     LEFT JOIN lesson_note_uploads up ON up.week_id = w.id
//     WHERE 1 = 1
//   `;
//     const params = [];

//     if (classId) {
//         requireUuid(classId, 'classId');
//         params.push(classId);
//         sql += ` AND m.class_id = $${params.length}`;
//     }
//     if (teacherId) {
//         requireUuid(teacherId, 'teacherId');
//         params.push(teacherId);
//         sql += ` AND m.teacher_id = $${params.length}`;
//     }

//     sql += ' GROUP BY m.id, u.id, c.id ORDER BY m.year DESC, m.month_number DESC';

//     res.json(await many(sql, params));
// });

// exports.adminGetWeeks = wrap(async (req, res) => {
//     const { monthId } = req.params;
//     requireUuid(monthId, 'month id');

//     const rows = await many(
//         `SELECT w.*, COUNT(u.id)::int AS upload_count
//      FROM lesson_note_weeks w
//      LEFT JOIN lesson_note_uploads u ON u.week_id = w.id
//      WHERE w.month_id = $1
//      GROUP BY w.id
//      ORDER BY w.week_number`,
//         [monthId]
//     );
//     res.json(rows);
// });

// exports.adminGetUploads = wrap(async (req, res) => {
//     const { weekId } = req.params;
//     requireUuid(weekId, 'week id');

//     const rows = await many(
//         `SELECT u.*,
//             usr.first_name, usr.last_name,
//             s.name AS subject_name
//      FROM lesson_note_uploads u
//      JOIN users usr ON usr.id = u.teacher_id
//      LEFT JOIN subjects s ON s.id = u.subject_id
//      WHERE u.week_id = $1
//      ORDER BY u.created_at DESC`,
//         [weekId]
//     );
//     res.json(rows);
// });

// // ════════════════════════════════════════════════════════
// //  ADMIN — TEMPLATES
// // ════════════════════════════════════════════════════════

// exports.adminGetTemplates = wrap(async (_req, res) => {
//     const rows = await many(
//         `SELECT t.*, u.first_name, u.last_name
//      FROM lesson_note_templates t
//      JOIN users u ON u.id = t.uploaded_by
//      ORDER BY t.created_at DESC`
//     );
//     res.json(rows);
// });

// exports.adminUploadTemplate = wrap(async (req, res) => {
//     if (!req.file) {
//         return res.status(400).json({ message: 'No file uploaded (PDF, DOC, DOCX, PPT or PPTX only)' });
//     }

//     const { key, url } = await uploadFile(
//         req.file.buffer,
//         req.file.originalname,
//         req.file.mimetype,
//         'lesson-templates'
//     );

//     const inserted = await one(
//         `INSERT INTO lesson_note_templates (name, file_url, file_key, uploaded_by)
//      VALUES ($1, $2, $3, $4)
//      RETURNING id`,
//         [req.file.originalname, url, key, req.user.id]
//     );

//     // Re-select with the admin's name so the list renders "Uploaded by …" immediately
//     const created = await one(
//         `SELECT t.*, u.first_name, u.last_name
//      FROM lesson_note_templates t
//      JOIN users u ON u.id = t.uploaded_by
//      WHERE t.id = $1`,
//         [inserted.id]
//     );
//     res.status(201).json(created);
// });

// exports.adminDeleteTemplate = wrap(async (req, res) => {
//     const { templateId } = req.params;
//     requireUuid(templateId, 'template id');

//     const row = await one('SELECT * FROM lesson_note_templates WHERE id = $1', [templateId]);
//     if (!row) return res.status(404).json({ message: 'Template not found' });

//     await deleteFile(row.file_key);
//     await db.query('DELETE FROM lesson_note_templates WHERE id = $1', [templateId]);
//     res.json({ message: 'Template deleted' });
// });

// // ════════════════════════════════════════════════════════
// //  ADMIN — OVERVIEW STATS
// // ════════════════════════════════════════════════════════

// exports.adminOverview = wrap(async (_req, res) => {
//     const now = new Date();

//     const rows = await many(
//         `SELECT
//        c.name AS class_name,
//        u.first_name, u.last_name,
//        COUNT(DISTINCT m.id)::int  AS month_count,
//        COUNT(DISTINCT w.id)::int  AS week_count,
//        COUNT(DISTINCT up.id)::int AS upload_count
//      FROM lesson_note_months m
//      JOIN users   u ON u.id = m.teacher_id
//      JOIN classes c ON c.id = m.class_id
//      LEFT JOIN lesson_note_weeks   w  ON w.month_id = m.id
//      LEFT JOIN lesson_note_uploads up ON up.week_id  = w.id
//      WHERE m.month_number = $1 AND m.year = $2
//      GROUP BY m.teacher_id, m.class_id, c.name, u.first_name, u.last_name
//      ORDER BY c.name, u.last_name`,
//         [now.getMonth() + 1, now.getFullYear()]
//     );
//     res.json(rows);
// });






// //  JOIN teacher_subjects ts ON ts.class_id = c.id








// controllers/lessonNotes.controller.js  — PostgreSQL (Neon) · UUID ids
//
// `db` must expose  db.query(text, params) -> { rows }
// That is true for a `pg` Pool and for Neon's serverless Pool.
const db = require('../config/db');
const { uploadFile, deleteFile, getSignedDownloadUrl } = require('../utils/tigris');

// ─── helpers ────────────────────────────────────────────────────────────────

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const httpError = (status, message) => Object.assign(new Error(message), { status });

const requireUuid = (value, name) => {
    if (typeof value !== 'string' || !UUID_RE.test(value)) {
        throw httpError(400, `Invalid ${name}`);
    }
};

const one = async (text, params = []) => (await db.query(text, params)).rows[0];
const many = async (text, params = []) => (await db.query(text, params)).rows;

const wrap = (fn) => async (req, res) => {
    try {
        await fn(req, res);
    } catch (err) {
        console.error('[LessonNotes]', err);
        if (err.status) return res.status(err.status).json({ message: err.message });
        if (err.code === '23505') return res.status(409).json({ message: 'That already exists' });
        if (err.code === '22P02') return res.status(400).json({ message: 'Invalid ID format' });
        if (err.code === '23503') return res.status(400).json({ message: 'Related record not found' });
        res.status(500).json({ message: 'Internal server error' });
    }
};

// The bucket is private, so the stored file_url is not directly openable.
// These helpers replace file_url with a short-lived signed URL before sending
// a row to the client. `nameField` is the column holding the original file name.
const withSignedUrl = async (row, nameField = 'file_name') => {
    if (!row || !row.file_key) return row;
    return {
        ...row,
        file_url: await getSignedDownloadUrl(row.file_key, 3600, row[nameField]),
    };
};

const withSignedUrls = (rows, nameField) =>
    Promise.all(rows.map((r) => withSignedUrl(r, nameField)));

const assertOwnsMonth = async (monthId, teacherId) => {
    requireUuid(monthId, 'month id');
    const row = await one(
        'SELECT id FROM lesson_note_months WHERE id = $1 AND teacher_id = $2',
        [monthId, teacherId]
    );
    if (!row) throw httpError(404, 'Month not found or access denied');
};

const assertOwnsWeek = async (weekId, teacherId) => {
    requireUuid(weekId, 'week id');
    const row = await one(
        `SELECT w.id
     FROM lesson_note_weeks w
     JOIN lesson_note_months m ON m.id = w.month_id
     WHERE w.id = $1 AND m.teacher_id = $2`,
        [weekId, teacherId]
    );
    if (!row) throw httpError(404, 'Week not found or access denied');
};

const assertOwnsUpload = async (uploadId, teacherId) => {
    requireUuid(uploadId, 'upload id');
    const row = await one(
        'SELECT id, file_key FROM lesson_note_uploads WHERE id = $1 AND teacher_id = $2',
        [uploadId, teacherId]
    );
    if (!row) throw httpError(404, 'Upload not found or access denied');
    return row;
};

// ════════════════════════════════════════════════════════
//  TEACHER — CLASSES
// ════════════════════════════════════════════════════════

exports.getTeacherClasses = wrap(async (req, res) => {
    // Adjust the join if your teacher ↔ class link lives in a different table.
    const rows = await many(
        `SELECT DISTINCT c.id, c.name AS class_name
     FROM classes c
     JOIN class_subject_teachers ts ON ts.class_id = c.id
     WHERE ts.teacher_id = $1
     ORDER BY class_name`,
        [req.user.id]
    );
    res.json(rows);
});

// ════════════════════════════════════════════════════════
//  TEACHER — MONTHS
// ════════════════════════════════════════════════════════

exports.getMonths = wrap(async (req, res) => {
    const { classId } = req.query;
    if (!classId) return res.status(400).json({ message: 'classId is required' });
    requireUuid(classId, 'classId');

    const rows = await many(
        `SELECT m.*,
            COUNT(DISTINCT w.id)::int AS week_count,
            COUNT(DISTINCT u.id)::int AS upload_count
     FROM lesson_note_months m
     LEFT JOIN lesson_note_weeks   w ON w.month_id = m.id
     LEFT JOIN lesson_note_uploads u ON u.week_id  = w.id
     WHERE m.teacher_id = $1 AND m.class_id = $2
     GROUP BY m.id
     ORDER BY m.year DESC, m.month_number DESC`,
        [req.user.id, classId]
    );
    res.json(rows);
});

exports.createMonth = wrap(async (req, res) => {
    const { classId, name, monthNumber, year } = req.body;

    if (!classId || !name || !monthNumber || !year) {
        return res.status(400).json({ message: 'classId, name, monthNumber and year are required' });
    }
    requireUuid(classId, 'classId');
    if (monthNumber < 1 || monthNumber > 12) {
        return res.status(400).json({ message: 'monthNumber must be between 1 and 12' });
    }

    const created = await one(
        `INSERT INTO lesson_note_months (name, month_number, year, class_id, teacher_id)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *, 0::int AS week_count, 0::int AS upload_count`,
        [name, monthNumber, year, classId, req.user.id]
    );
    res.status(201).json(created);
});

exports.deleteMonth = wrap(async (req, res) => {
    const { monthId } = req.params;
    await assertOwnsMonth(monthId, req.user.id);

    const uploads = await many(
        `SELECT u.file_key
     FROM lesson_note_uploads u
     JOIN lesson_note_weeks w ON w.id = u.week_id
     WHERE w.month_id = $1`,
        [monthId]
    );
    await Promise.allSettled(uploads.map((u) => deleteFile(u.file_key)));

    await db.query('DELETE FROM lesson_note_months WHERE id = $1', [monthId]);
    res.json({ message: 'Month deleted' });
});

// ════════════════════════════════════════════════════════
//  TEACHER — WEEKS
// ════════════════════════════════════════════════════════

exports.getWeeks = wrap(async (req, res) => {
    const { monthId } = req.params;
    await assertOwnsMonth(monthId, req.user.id);

    const rows = await many(
        `SELECT w.*, COUNT(u.id)::int AS upload_count
     FROM lesson_note_weeks w
     LEFT JOIN lesson_note_uploads u ON u.week_id = w.id
     WHERE w.month_id = $1
     GROUP BY w.id
     ORDER BY w.week_number`,
        [monthId]
    );
    res.json(rows);
});

exports.createWeek = wrap(async (req, res) => {
    const { monthId } = req.params;
    const { weekNumber, label } = req.body;

    await assertOwnsMonth(monthId, req.user.id);

    if (!weekNumber || !label) {
        return res.status(400).json({ message: 'weekNumber and label are required' });
    }

    const created = await one(
        `INSERT INTO lesson_note_weeks (month_id, week_number, label)
     VALUES ($1, $2, $3)
     RETURNING *, 0::int AS upload_count`,
        [monthId, weekNumber, label]
    );
    res.status(201).json(created);
});

exports.deleteWeek = wrap(async (req, res) => {
    const { weekId } = req.params;
    await assertOwnsWeek(weekId, req.user.id);

    const uploads = await many(
        'SELECT file_key FROM lesson_note_uploads WHERE week_id = $1',
        [weekId]
    );
    await Promise.allSettled(uploads.map((u) => deleteFile(u.file_key)));

    await db.query('DELETE FROM lesson_note_weeks WHERE id = $1', [weekId]);
    res.json({ message: 'Week deleted' });
});

// ════════════════════════════════════════════════════════
//  TEACHER — UPLOADS
// ════════════════════════════════════════════════════════

exports.getUploads = wrap(async (req, res) => {
    const { weekId } = req.params;
    await assertOwnsWeek(weekId, req.user.id);

    const rows = await many(
        `SELECT u.*, s.name AS subject_name
     FROM lesson_note_uploads u
     LEFT JOIN subjects s ON s.id = u.subject_id
     WHERE u.week_id = $1 AND u.teacher_id = $2
     ORDER BY u.created_at DESC`,
        [weekId, req.user.id]
    );
    res.json(await withSignedUrls(rows));
});

exports.uploadLessonNote = wrap(async (req, res) => {
    const { weekId } = req.params;
    const { notes, subjectId } = req.body;

    await assertOwnsWeek(weekId, req.user.id);

    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded (PDF, DOC, DOCX, PPT or PPTX only)' });
    }
    if (subjectId) requireUuid(subjectId, 'subjectId');

    const { key, url, size } = await uploadFile(
        req.file.buffer,
        req.file.originalname,
        req.file.mimetype,
        'lesson-notes'
    );

    const inserted = await one(
        `INSERT INTO lesson_note_uploads
       (week_id, teacher_id, subject_id, file_name, file_url, file_key, file_size, file_type, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING id`,
        [
            weekId, req.user.id, subjectId || null,
            req.file.originalname, url, key, size,
            req.file.mimetype, notes || null,
        ]
    );

    const created = await one(
        `SELECT u.*, s.name AS subject_name
     FROM lesson_note_uploads u
     LEFT JOIN subjects s ON s.id = u.subject_id
     WHERE u.id = $1`,
        [inserted.id]
    );
    res.status(201).json(await withSignedUrl(created));
});

exports.deleteUpload = wrap(async (req, res) => {
    const { uploadId } = req.params;
    const upload = await assertOwnsUpload(uploadId, req.user.id);

    await deleteFile(upload.file_key);
    await db.query('DELETE FROM lesson_note_uploads WHERE id = $1', [uploadId]);
    res.json({ message: 'Upload deleted' });
});

// ════════════════════════════════════════════════════════
//  TEACHER — TEMPLATE (read-only)
// ════════════════════════════════════════════════════════

// exports.getTemplate = wrap(async (_req, res) => {
//     const row = await one(
//         'SELECT * FROM lesson_note_templates ORDER BY created_at DESC LIMIT 1'
//     );
//     res.json(row ? await withSignedUrl(row, 'name') : null);
// });

exports.getTemplate = wrap(async (_req, res) => {
    const rows = await many(
        `SELECT t.*, u.first_name, u.last_name
     FROM lesson_note_templates t
     JOIN users u ON u.id = t.uploaded_by
     ORDER BY t.created_at DESC`
    );
    res.json(await withSignedUrls(rows, 'name'));
});

// ════════════════════════════════════════════════════════
//  ADMIN — READ MONTHS / WEEKS / UPLOADS
// ════════════════════════════════════════════════════════

exports.adminGetMonths = wrap(async (req, res) => {
    const { classId, teacherId } = req.query;

    let sql = `
    SELECT m.*,
           u.first_name, u.last_name,
           c.name AS class_name,
           COUNT(DISTINCT w.id)::int  AS week_count,
           COUNT(DISTINCT up.id)::int AS upload_count
    FROM lesson_note_months m
    JOIN users   u ON u.id = m.teacher_id
    JOIN classes c ON c.id = m.class_id
    LEFT JOIN lesson_note_weeks   w  ON w.month_id = m.id
    LEFT JOIN lesson_note_uploads up ON up.week_id = w.id
    WHERE 1 = 1
  `;
    const params = [];

    if (classId) {
        requireUuid(classId, 'classId');
        params.push(classId);
        sql += ` AND m.class_id = $${params.length}`;
    }
    if (teacherId) {
        requireUuid(teacherId, 'teacherId');
        params.push(teacherId);
        sql += ` AND m.teacher_id = $${params.length}`;
    }

    sql += ' GROUP BY m.id, u.id, c.id ORDER BY m.year DESC, m.month_number DESC';

    res.json(await many(sql, params));
});

exports.adminGetWeeks = wrap(async (req, res) => {
    const { monthId } = req.params;
    requireUuid(monthId, 'month id');

    const rows = await many(
        `SELECT w.*, COUNT(u.id)::int AS upload_count
     FROM lesson_note_weeks w
     LEFT JOIN lesson_note_uploads u ON u.week_id = w.id
     WHERE w.month_id = $1
     GROUP BY w.id
     ORDER BY w.week_number`,
        [monthId]
    );
    res.json(rows);
});

exports.adminGetUploads = wrap(async (req, res) => {
    const { weekId } = req.params;
    requireUuid(weekId, 'week id');

    const rows = await many(
        `SELECT u.*,
            usr.first_name, usr.last_name,
            s.name AS subject_name
     FROM lesson_note_uploads u
     JOIN users usr ON usr.id = u.teacher_id
     LEFT JOIN subjects s ON s.id = u.subject_id
     WHERE u.week_id = $1
     ORDER BY u.created_at DESC`,
        [weekId]
    );
    res.json(await withSignedUrls(rows));
});

// ════════════════════════════════════════════════════════
//  ADMIN — TEMPLATES
// ════════════════════════════════════════════════════════

exports.adminGetTemplates = wrap(async (_req, res) => {
    const rows = await many(
        `SELECT t.*, u.first_name, u.last_name
     FROM lesson_note_templates t
     JOIN users u ON u.id = t.uploaded_by
     ORDER BY t.created_at DESC`
    );
    res.json(await withSignedUrls(rows, 'name'));
});

exports.adminUploadTemplate = wrap(async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded (PDF, DOC, DOCX, PPT or PPTX only)' });
    }

    const { key, url } = await uploadFile(
        req.file.buffer,
        req.file.originalname,
        req.file.mimetype,
        'lesson-templates'
    );

    const inserted = await one(
        `INSERT INTO lesson_note_templates (name, file_url, file_key, uploaded_by)
     VALUES ($1, $2, $3, $4)
     RETURNING id`,
        [req.file.originalname, url, key, req.user.id]
    );

    // Re-select with the admin's name so the list renders "Uploaded by …" immediately
    const created = await one(
        `SELECT t.*, u.first_name, u.last_name
     FROM lesson_note_templates t
     JOIN users u ON u.id = t.uploaded_by
     WHERE t.id = $1`,
        [inserted.id]
    );
    res.status(201).json(await withSignedUrl(created, 'name'));
});

exports.adminDeleteTemplate = wrap(async (req, res) => {
    const { templateId } = req.params;
    requireUuid(templateId, 'template id');

    const row = await one('SELECT * FROM lesson_note_templates WHERE id = $1', [templateId]);
    if (!row) return res.status(404).json({ message: 'Template not found' });

    await deleteFile(row.file_key);
    await db.query('DELETE FROM lesson_note_templates WHERE id = $1', [templateId]);
    res.json({ message: 'Template deleted' });
});

// ════════════════════════════════════════════════════════
//  ADMIN — OVERVIEW STATS
// ════════════════════════════════════════════════════════

exports.adminOverview = wrap(async (_req, res) => {
    const now = new Date();

    const rows = await many(
        `SELECT
       c.name AS class_name,
       u.first_name, u.last_name,
       COUNT(DISTINCT m.id)::int  AS month_count,
       COUNT(DISTINCT w.id)::int  AS week_count,
       COUNT(DISTINCT up.id)::int AS upload_count
     FROM lesson_note_months m
     JOIN users   u ON u.id = m.teacher_id
     JOIN classes c ON c.id = m.class_id
     LEFT JOIN lesson_note_weeks   w  ON w.month_id = m.id
     LEFT JOIN lesson_note_uploads up ON up.week_id  = w.id
     WHERE m.month_number = $1 AND m.year = $2
     GROUP BY m.teacher_id, m.class_id, c.name, u.first_name, u.last_name
     ORDER BY c.name, u.last_name`,
        [now.getMonth() + 1, now.getFullYear()]
    );
    res.json(rows);
});