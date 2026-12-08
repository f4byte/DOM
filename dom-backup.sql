PRAGMA defer_foreign_keys=TRUE;
CREATE TABLE IF NOT EXISTS "d1_migrations"(
		id         INTEGER PRIMARY KEY AUTOINCREMENT,
		name       TEXT UNIQUE,
		applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);
INSERT INTO "d1_migrations" ("id","name","applied_at") VALUES(1,'0001_core.sql','2026-11-23 12:07:57');
INSERT INTO "d1_migrations" ("id","name","applied_at") VALUES(2,'0002_tasks.sql','2026-11-23 12:07:58');
INSERT INTO "d1_migrations" ("id","name","applied_at") VALUES(3,'0003_attendance.sql','2026-11-23 12:07:58');
INSERT INTO "d1_migrations" ("id","name","applied_at") VALUES(4,'0004_reports.sql','2026-11-23 12:07:58');
CREATE TABLE users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'intern' CHECK (role IN ('intern', 'tl', 'admin')),
  is_active     INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
INSERT INTO "users" ("id","email","password_hash","role","is_active","created_at","updated_at") VALUES(1,'hasibur.fahim42@gmail.com','pbkdf2$100000$0btgmTWy16JKKgkilkkFrg==$ZptL+GkGj2M/q/NsfdepvGvCL1DPYq/mBrsLiWzs6Ig=','intern',1,'2026-11-23T13:28:01.011Z','2026-11-23T13:28:01.011Z');
CREATE TABLE profiles (
  user_id         INTEGER PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
  full_name       TEXT NOT NULL,
  employment_type TEXT NOT NULL DEFAULT 'IT Intern',
  mentor_name     TEXT,
  mentor_user_id  INTEGER REFERENCES users (id) ON DELETE SET NULL,
  created_at      TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at      TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
INSERT INTO "profiles" ("user_id","full_name","employment_type","mentor_name","mentor_user_id","created_at","updated_at") VALUES(1,'Hasibur Rahman','IT Intern','xyz',NULL,'2026-11-23T13:28:01.072Z','2026-11-23T13:28:01.072Z');
CREATE TABLE sessions (
  id           TEXT PRIMARY KEY,
  user_id      INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  expires_at   TEXT NOT NULL,
  last_seen_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  user_agent   TEXT,
  ip           TEXT
);
INSERT INTO "sessions" ("id","user_id","created_at","expires_at","last_seen_at","user_agent","ip") VALUES('238b81d2bb9c79d8b9db5f6a150ebe70a5b76392d34e6f020e10f27980879305',1,'2026-11-23T13:28:01.317Z','2026-12-23T13:28:01.317Z','2026-11-23T13:28:01.317Z','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36','182.160.101.142');
INSERT INTO "sessions" ("id","user_id","created_at","expires_at","last_seen_at","user_agent","ip") VALUES('e7080e7588da885821988c2874d383958216a5d06ab1bea8721bed2118ba4837',1,'2026-11-23T13:31:34.838Z','2026-12-23T13:31:34.838Z','2026-11-23T13:31:34.838Z','Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Mobile Safari/537.36','150.228.135.61');
CREATE TABLE login_attempts (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  identifier TEXT NOT NULL,
  ip         TEXT,
  success    INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
INSERT INTO "login_attempts" ("id","identifier","ip","success","created_at") VALUES(1,'hasibur.fahim42@gmail.com','150.228.135.61',1,'2026-11-23T13:31:34.746Z');
CREATE TABLE settings (
  user_id    INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  key        TEXT NOT NULL,
  value      TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (user_id, key)
);
INSERT INTO "settings" ("user_id","key","value","updated_at") VALUES(1,'officeStart','"10:00"','2026-11-23T13:34:35.322Z');
INSERT INTO "settings" ("user_id","key","value","updated_at") VALUES(1,'officeEnd','"19:00"','2026-11-23T13:34:35.322Z');
INSERT INTO "settings" ("user_id","key","value","updated_at") VALUES(1,'unpaidBreakMinutes','0','2026-11-23T13:34:35.322Z');
INSERT INTO "settings" ("user_id","key","value","updated_at") VALUES(1,'graceMinutes','0','2026-11-23T13:34:35.322Z');
INSERT INTO "settings" ("user_id","key","value","updated_at") VALUES(1,'countEarlyArrivalAsOvertime','false','2026-11-23T13:34:35.322Z');
INSERT INTO "settings" ("user_id","key","value","updated_at") VALUES(1,'workingDays','[0,1,2,3,4]','2026-11-23T13:34:35.322Z');
CREATE TABLE tasks (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id               INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  seq                   INTEGER NOT NULL,                -- per-user sequence
  task_code             TEXT NOT NULL,                   -- human ID, e.g. TSK-0001
  title                 TEXT NOT NULL,
  description           TEXT NOT NULL DEFAULT '',
  category              TEXT NOT NULL DEFAULT 'Other',
  assigned_date         TEXT NOT NULL,                   -- local YYYY-MM-DD
  start_time            TEXT,                            -- UTC ISO
  deadline              TEXT,                            -- UTC ISO
  priority              TEXT NOT NULL DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High', 'Urgent')),
  status                TEXT NOT NULL DEFAULT 'Not Started'
                        CHECK (status IN ('Not Started', 'In Progress', 'Under Review', 'Completed', 'On Hold', 'Blocked')),
  estimated_minutes     INTEGER CHECK (estimated_minutes IS NULL OR estimated_minutes >= 0),
  actual_minutes        INTEGER CHECK (actual_minutes IS NULL OR actual_minutes >= 0),
  progress_percent      INTEGER NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
  implementation_notes  TEXT NOT NULL DEFAULT '',
  blockers              TEXT NOT NULL DEFAULT '',
  completed_at          TEXT,                            -- UTC ISO
  reference_url         TEXT,                            -- GitHub / project reference
  created_at            TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at            TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  deleted_at            TEXT,                            -- soft delete keeps history & report references intact
  UNIQUE (user_id, seq)
);
INSERT INTO "tasks" ("id","user_id","seq","task_code","title","description","category","assigned_date","start_time","deadline","priority","status","estimated_minutes","actual_minutes","progress_percent","implementation_notes","blockers","completed_at","reference_url","created_at","updated_at","deleted_at") VALUES(1,1,1,'TSK-0001','Task Management SaaS','Develop a task management SaaS application with frontend, backend, and database integration.','Full-stack Development','2026-11-23','2026-11-23T13:28:01.080Z',NULL,'High','In Progress',NULL,NULL,0,'','',NULL,NULL,'2026-11-23T13:28:01.080Z','2026-11-23T13:28:01.080Z',NULL);
INSERT INTO "tasks" ("id","user_id","seq","task_code","title","description","category","assigned_date","start_time","deadline","priority","status","estimated_minutes","actual_minutes","progress_percent","implementation_notes","blockers","completed_at","reference_url","created_at","updated_at","deleted_at") VALUES(2,1,2,'TSK-0002','Cloudflare Deployment with D1','Deploy the application to Cloudflare infrastructure and integrate Cloudflare D1 as the SQLite database.','Deployment','2026-11-23',NULL,NULL,'High','Not Started',NULL,NULL,0,'','',NULL,NULL,'2026-11-23T13:28:01.198Z','2026-11-23T13:28:01.198Z',NULL);
CREATE TABLE task_activity_logs (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  task_id    INTEGER NOT NULL REFERENCES tasks (id) ON DELETE CASCADE,
  user_id    INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  action     TEXT NOT NULL CHECK (action IN ('created', 'updated', 'status_changed', 'duplicated', 'deleted', 'restored')),
  field      TEXT,
  old_value  TEXT,
  new_value  TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
INSERT INTO "task_activity_logs" ("id","task_id","user_id","action","field","old_value","new_value","created_at") VALUES(1,1,1,'created',NULL,NULL,'Task Management SaaS','2026-11-23T13:28:01.080Z');
INSERT INTO "task_activity_logs" ("id","task_id","user_id","action","field","old_value","new_value","created_at") VALUES(2,2,1,'created',NULL,NULL,'Cloudflare Deployment with D1','2026-11-23T13:28:01.198Z');
CREATE TABLE dev_logs (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  log_date     TEXT NOT NULL,                            -- local YYYY-MM-DD
  area         TEXT NOT NULL,
  task_id      INTEGER REFERENCES tasks (id) ON DELETE SET NULL,
  implemented  TEXT NOT NULL DEFAULT '',
  technologies TEXT NOT NULL DEFAULT '',
  problems     TEXT NOT NULL DEFAULT '',
  solutions    TEXT NOT NULL DEFAULT '',
  status       TEXT NOT NULL DEFAULT 'In Progress'
               CHECK (status IN ('Not Started', 'In Progress', 'Under Review', 'Completed', 'On Hold', 'Blocked')),
  next_plan    TEXT NOT NULL DEFAULT '',
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE TABLE attendance (
  id                      INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id                 INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  work_date               TEXT NOT NULL,                 -- local YYYY-MM-DD (date of first login)
  first_login_at          TEXT,                          -- UTC ISO
  last_logout_at          TEXT,                          -- UTC ISO
  late_minutes            INTEGER NOT NULL DEFAULT 0,
  early_arrival_minutes   INTEGER NOT NULL DEFAULT 0,
  early_departure_minutes INTEGER NOT NULL DEFAULT 0,
  overtime_minutes        INTEGER NOT NULL DEFAULT 0,
  worked_minutes          INTEGER NOT NULL DEFAULT 0,
  status                  TEXT NOT NULL DEFAULT 'present'
                          CHECK (status IN ('present', 'late', 'early_leave', 'late_early_leave', 'overtime',
                                            'in_progress', 'missing_logout', 'leave', 'holiday', 'absent')),
  status_manual           INTEGER NOT NULL DEFAULT 0 CHECK (status_manual IN (0, 1)),
  login_source            TEXT CHECK (login_source IN ('automatic', 'manual')),
  logout_source           TEXT CHECK (logout_source IN ('automatic', 'manual')),
  notes                   TEXT NOT NULL DEFAULT '',
  created_at              TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at              TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (user_id, work_date)                            -- guarantees no duplicate attendance records
);
CREATE TABLE attendance_events (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id          INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  event_type       TEXT NOT NULL CHECK (event_type IN ('unlock', 'lock', 'login', 'logout')),
  occurred_at      TEXT NOT NULL,                        -- UTC ISO
  work_date        TEXT NOT NULL,                        -- local YYYY-MM-DD
  source           TEXT NOT NULL CHECK (source IN ('automatic', 'manual')),
  device_label     TEXT,
  suggested_action TEXT CHECK (suggested_action IN ('login', 'logout')),
  status           TEXT NOT NULL DEFAULT 'pending'
                   CHECK (status IN ('pending', 'confirmed', 'rejected', 'ignored', 'superseded')),
  ignore_reason    TEXT,
  attendance_id    INTEGER REFERENCES attendance (id) ON DELETE SET NULL,
  raw_payload      TEXT,
  resolved_at      TEXT,
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE TABLE attendance_audit_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  attendance_id INTEGER NOT NULL REFERENCES attendance (id) ON DELETE CASCADE,
  user_id       INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  action        TEXT NOT NULL,                           -- e.g. clock_in, clock_out, manual_correction, event_confirmed
  field         TEXT,
  old_value     TEXT,
  new_value     TEXT,
  reason        TEXT,
  source        TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('automatic', 'manual')),
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE TABLE device_tokens (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  label        TEXT NOT NULL,
  token_hash   TEXT NOT NULL UNIQUE,
  token_prefix TEXT NOT NULL,
  last_used_at TEXT,
  revoked_at   TEXT,
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE TABLE daily_reports (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  report_date  TEXT NOT NULL,                            -- local YYYY-MM-DD
  revision     INTEGER NOT NULL DEFAULT 1,
  status       TEXT NOT NULL DEFAULT 'draft'
               CHECK (status IN ('draft', 'submitted', 'viewed', 'reviewed', 'revision_requested', 'approved')),
  header_json  TEXT NOT NULL,                            -- employee, mentor, attendance snapshot
  content_json TEXT NOT NULL,                            -- editable report sections
  share_token  TEXT NOT NULL UNIQUE,                     -- unguessable link token (only served once submitted)
  submitted_at TEXT,
  viewed_at    TEXT,
  reviewed_at  TEXT,
  pdf_key      TEXT,                                     -- optional R2 object key
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (user_id, report_date, revision)
);
CREATE TABLE report_tasks (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  report_id        INTEGER NOT NULL REFERENCES daily_reports (id) ON DELETE CASCADE,
  task_id          INTEGER REFERENCES tasks (id) ON DELETE SET NULL,
  section          TEXT NOT NULL CHECK (section IN ('completed', 'in_progress', 'pending')),
  task_code        TEXT,
  title            TEXT NOT NULL,
  category         TEXT,
  status_at_report TEXT
);
CREATE TABLE report_reviews (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  report_id        INTEGER NOT NULL REFERENCES daily_reports (id) ON DELETE CASCADE,
  reviewer_user_id INTEGER REFERENCES users (id) ON DELETE SET NULL,
  reviewer_name    TEXT NOT NULL,
  action           TEXT NOT NULL CHECK (action IN ('viewed', 'comment', 'reviewed', 'revision_requested', 'approved')),
  comment          TEXT NOT NULL DEFAULT '',
  created_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
DELETE FROM sqlite_sequence;
INSERT INTO "sqlite_sequence" ("name","seq") VALUES('d1_migrations',4);
INSERT INTO "sqlite_sequence" ("name","seq") VALUES('users',1);
INSERT INTO "sqlite_sequence" ("name","seq") VALUES('tasks',2);
INSERT INTO "sqlite_sequence" ("name","seq") VALUES('task_activity_logs',2);
INSERT INTO "sqlite_sequence" ("name","seq") VALUES('login_attempts',1);
CREATE INDEX idx_profiles_mentor ON profiles (mentor_user_id);
CREATE INDEX idx_sessions_user ON sessions (user_id);
CREATE INDEX idx_sessions_expires ON sessions (expires_at);
CREATE INDEX idx_login_attempts_lookup ON login_attempts (identifier, created_at);
CREATE INDEX idx_tasks_user_date ON tasks (user_id, assigned_date) WHERE deleted_at IS NULL;
CREATE INDEX idx_tasks_user_status ON tasks (user_id, status) WHERE deleted_at IS NULL;
CREATE INDEX idx_tasks_user_category ON tasks (user_id, category) WHERE deleted_at IS NULL;
CREATE INDEX idx_tasks_user_deadline ON tasks (user_id, deadline) WHERE deleted_at IS NULL;
CREATE INDEX idx_tasks_user_completed ON tasks (user_id, completed_at) WHERE deleted_at IS NULL;
CREATE INDEX idx_task_activity_task ON task_activity_logs (task_id, created_at);
CREATE INDEX idx_dev_logs_user_date ON dev_logs (user_id, log_date);
CREATE INDEX idx_dev_logs_task ON dev_logs (task_id);
CREATE INDEX idx_attendance_user_date ON attendance (user_id, work_date);
CREATE INDEX idx_events_user_date ON attendance_events (user_id, work_date);
CREATE INDEX idx_events_user_status ON attendance_events (user_id, status);
CREATE UNIQUE INDEX uq_events_dedupe ON attendance_events (user_id, event_type, occurred_at, source);
CREATE INDEX idx_audit_attendance ON attendance_audit_logs (attendance_id, created_at);
CREATE INDEX idx_device_tokens_user ON device_tokens (user_id);
CREATE INDEX idx_reports_user_date ON daily_reports (user_id, report_date);
CREATE INDEX idx_reports_status ON daily_reports (status);
CREATE INDEX idx_report_tasks_report ON report_tasks (report_id);
CREATE INDEX idx_report_tasks_task ON report_tasks (task_id);
CREATE INDEX idx_report_reviews_report ON report_reviews (report_id, created_at);
