import { API_BASE_URL as SHARED_API_BASE_URL, authFetch } from '../utils/apiConfig';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BarChart3,
  Bell,
  BookOpen,
  CheckCircle2,
  Clock3,
  FileText,
  Loader2,
  Mail,
  MoreHorizontal,
  Search,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { enrollmentService } from '../services/enrollmentService';
import CertificateViewer from './CertificateViewer';

const API_BASE_URL = SHARED_API_BASE_URL;

const getAuthHeaders = () => {
  const token =
    localStorage.getItem('fairmacs_token') ||
    localStorage.getItem('fairmacs_lms_token') ||
    localStorage.getItem('token') ||
    localStorage.getItem('accessToken') ||
    localStorage.getItem('jwt');

  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const normalizeStatus = (status) => {
  const value = String(status || '').toUpperCase();

  if (value === 'COMPLETED') return 'COMPLETED';
  if (value === 'IN_PROGRESS' || value === 'IN PROGRESS') return 'IN_PROGRESS';
  if (value === 'OVERDUE') return 'OVERDUE';

  return 'NOT_STARTED';
};

const getStatusLabel = (status) => {
  switch (normalizeStatus(status)) {
    case 'COMPLETED':
      return 'Completed';
    case 'IN_PROGRESS':
      return 'In Progress';
    case 'OVERDUE':
      return 'Overdue';
    default:
      return 'Not Started';
  }
};

const getInitials = (name = '') => {
  const value = String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return value || '?';
};

const clamp = (value) =>
  Math.max(0, Math.min(100, Number(value) || 0));

function CompletionRing({ percent }) {
  const size = 74;
  const stroke = 7;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const value = clamp(percent);
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative h-[74px] w-[74px] shrink-0">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="h-full w-full -rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#0bd39f"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>

      <span className="absolute inset-0 flex items-center justify-center text-[21px] font-extrabold text-white">
        {value}%
      </span>
    </div>
  );
}

function StatusBadge({ status }) {
  const normalized = normalizeStatus(status);

  if (normalized === 'COMPLETED') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e3f9f1] px-3 py-1.5 text-xs font-bold text-[#059669]">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Completed
      </span>
    );
  }

  if (normalized === 'OVERDUE') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0f2] px-3 py-1.5 text-xs font-bold text-[#dc3545]">
        <XCircle className="h-3.5 w-3.5" />
        Overdue
      </span>
    );
  }

  if (normalized === 'IN_PROGRESS') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f5ff] px-3 py-1.5 text-xs font-bold text-[#087ac1]">
        <Clock3 className="h-3.5 w-3.5" />
        In Progress
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f4f7] px-3 py-1.5 text-xs font-bold text-[#64748b]">
      <span className="h-3 w-3 rounded-full border-2 border-current" />
      Not Started
    </span>
  );
}

export default function DepartmentCourseEmployees() {
  const { departmentId, courseId } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [openMenu, setOpenMenu] = useState(null);
  const [actionNotice, setActionNotice] = useState({ type: '', text: '' });
  const [busyAction, setBusyAction] = useState('');
  const [transcriptState, setTranscriptState] = useState({
    open: false,
    loading: false,
    error: '',
    employee: null,
    transcript: null,
  });
  const [activeCertificateId, setActiveCertificateId] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!openMenu) return undefined;

    const closeOnOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };
    const closeOnScroll = () => setOpenMenu(null);

    document.addEventListener('mousedown', closeOnOutside);
    document.addEventListener('touchstart', closeOnOutside, { passive: true });
    document.addEventListener('keydown', closeOnEscape);
    window.addEventListener('scroll', closeOnScroll, true);

    return () => {
      document.removeEventListener('mousedown', closeOnOutside);
      document.removeEventListener('touchstart', closeOnOutside);
      document.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('scroll', closeOnScroll, true);
    };
  }, [openMenu]);

  const handleToggleMenu = (event, employee) => {
    event.stopPropagation();
    if (openMenu?.employee?.userId === employee.userId) {
      setOpenMenu(null);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const estimatedMenuHeight = 160;
    const openUp = window.innerHeight - rect.bottom < estimatedMenuHeight && rect.top > estimatedMenuHeight;
    setOpenMenu({
      employee,
      top: openUp ? rect.top - 6 : rect.bottom + 6,
      right: Math.max(12, window.innerWidth - rect.right),
      openUp,
    });
  };

  const handleViewTranscript = async (employee) => {
    setOpenMenu(null);
    setActionNotice({ type: '', text: '' });
    setTranscriptState({
      open: true,
      loading: true,
      error: '',
      employee,
      transcript: null,
    });

    try {
      const response = await authFetch(
        `${API_BASE_URL}/manager/reports/employee/${encodeURIComponent(employee.userId)}`,
        { method: 'GET', headers: getAuthHeaders() }
      );
      if (!response.ok) {
        let message = `Unable to load training transcript (${response.status}).`;
        try {
          const body = await response.json();
          message = body?.message || body?.error || message;
        } catch {
          // ignore parse errors
        }
        throw new Error(message);
      }
      const transcript = await response.json();
      setTranscriptState({
        open: true,
        loading: false,
        error: '',
        employee,
        transcript,
      });
    } catch (err) {
      setTranscriptState({
        open: true,
        loading: false,
        error: err.message || 'Unable to load training transcript.',
        employee,
        transcript: null,
      });
    }
  };

  const handleViewCertificate = async (employee) => {
    setOpenMenu(null);
    setActionNotice({ type: '', text: '' });
    setBusyAction(`cert-${employee.userId}`);

    try {
      const certs = await enrollmentService.getUserCertificates(employee.userId);
      const list = Array.isArray(certs) ? certs : [];
      const targetCourseCode = String(data?.courseCode || '').toLowerCase();
      const targetCourseTitle = String(data?.title || '').toLowerCase();

      const match =
        list.find(
          (c) =>
            (c.courseId && String(c.courseId) === String(courseId)) ||
            (targetCourseCode && String(c.courseCode || c.courseId || '').toLowerCase() === targetCourseCode) ||
            (targetCourseTitle && String(c.courseTitle || '').toLowerCase() === targetCourseTitle)
        ) || null;

      if (!match) {
        setActionNotice({
          type: 'info',
          text: `No certificate has been issued yet for ${employee.name || 'this employee'} in this course.`,
        });
        return;
      }

      setActiveCertificateId(match.certificateId || match.id);
    } catch (err) {
      setActionNotice({
        type: 'error',
        text: err.message || 'Unable to load employee certificate.',
      });
    } finally {
      setBusyAction('');
    }
  };

  const handleSendReminder = async (employee) => {
    setOpenMenu(null);
    setActionNotice({ type: '', text: '' });
    setBusyAction(`remind-${employee.userId}`);

    try {
      const response = await authFetch(
        `${API_BASE_URL}/departments/${encodeURIComponent(departmentId)}/courses/${encodeURIComponent(courseId)}/employees/${encodeURIComponent(employee.userId)}/remind`,
        {
          method: 'POST',
          headers: getAuthHeaders(),
        }
      );
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(body?.message || body?.error || `Unable to send reminder (${response.status}).`);
      }
      setActionNotice({
        type: 'success',
        text: body?.message || `Reminder sent to ${employee.name || 'employee'}.`,
      });
    } catch (err) {
      setActionNotice({
        type: 'error',
        text: err.message || 'Unable to send course reminder.',
      });
    } finally {
      setBusyAction('');
    }
  };

  const loadCourseEmployees = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await authFetch(
        `${API_BASE_URL}/departments/${departmentId}/courses/${courseId}/employees`,
        {
          method: 'GET',
          headers: getAuthHeaders(),
        }
      );

      if (!response.ok) {
        let message = `Unable to load course employees (${response.status}).`;

        try {
          const body = await response.json();
          message = body?.message || body?.error || message;
        } catch {
          // Keep HTTP status message.
        }

        throw new Error(message);
      }

      setData(await response.json());
    } catch (err) {
      console.error('Course employees loading failed:', err);
      setError(
        err.message || 'Unable to load employees enrolled in this course.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourseEmployees();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [departmentId, courseId]);

  const employees = Array.isArray(data?.employees)
    ? data.employees
    : [];

  const stats = useMemo(() => {
    const result = {
      total: employees.length,
      completed: 0,
      inProgress: 0,
      overdue: 0,
      notStarted: 0,
    };

    employees.forEach((employee) => {
      const status = normalizeStatus(employee.status);

      if (status === 'COMPLETED') result.completed += 1;
      else if (status === 'IN_PROGRESS') result.inProgress += 1;
      else if (status === 'OVERDUE') result.overdue += 1;
      else result.notStarted += 1;
    });

    return result;
  }, [employees]);

  const averageProgress = useMemo(() => {
    if (!employees.length) return 0;

    return Math.round(
      employees.reduce(
        (total, employee) =>
          total + clamp(employee.progressPercent),
        0
      ) / employees.length
    );
  }, [employees]);

  const completionRate = employees.length
    ? Math.round((stats.completed / employees.length) * 100)
    : 0;

  const filteredEmployees = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return employees.filter((employee) => {
      const statusMatches =
        activeFilter === 'ALL' ||
        normalizeStatus(employee.status) === activeFilter;

      if (!statusMatches) return false;
      if (!query) return true;

      return [
        employee.name,
        employee.employeeId,
        employee.email,
        employee.designation,
        getStatusLabel(employee.status),
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query)
        );
    });
  }, [employees, searchTerm, activeFilter]);

  const handleBack = () => {
    navigate(`/hr/departments/${departmentId}`);
  };

  if (loading) {
    return (
      <div className="flex min-h-[650px] items-center justify-center bg-[#f7f9fc]">
        <div className="text-sm font-semibold text-slate-500">
          Loading course employees...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[650px] bg-[#f7f9fc] p-8">
        <button
          type="button"
          onClick={handleBack}
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#64758c] hover:text-[#163a62]"
        >
          <ArrowLeft className="h-4 w-4" />
          Departments
        </button>

        <div className="rounded-2xl border border-rose-200 bg-white p-7 shadow-sm">
          <h2 className="text-lg font-extrabold text-slate-900">
            Unable to load course
          </h2>
          <p className="mt-1 text-sm text-slate-500">{error}</p>
          <button
            type="button"
            onClick={loadCourseEmployees}
            className="mt-4 rounded-xl bg-[#173b67] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#102e51]"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-[#f7f9fc] px-5 pb-8 pt-6 lg:px-7">
      <div className="mx-auto w-full max-w-[1450px]">

        {/* Breadcrumb */}
        <div className="mb-3 flex items-center gap-2 text-[14px]">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-[#64758c] transition hover:text-[#163a62]"
          >
            <ArrowLeft className="h-4 w-4" />
            Departments
          </button>

          <span className="text-[#aab6c4]">/</span>

          <button
            type="button"
            onClick={handleBack}
            className="text-[#64758c] transition hover:text-[#163a62]"
          >
            {data?.departmentName || 'Operations'}
          </button>

          <span className="text-[#aab6c4]">/</span>

          <span className="font-bold text-[#17283d]">
            {data?.title || 'Course'}
          </span>
        </div>

        {/* HERO */}
        <section className="relative overflow-hidden rounded-[18px] bg-gradient-to-r from-[#28195e] via-[#27205f] to-[#123f80] px-6 py-5 text-white shadow-[0_5px_20px_rgba(30,45,80,0.12)]">
          <div className="absolute -right-16 -top-32 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative flex min-h-[106px] items-center justify-between gap-6">
            <div className="flex min-w-0 items-center gap-5">
              <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[15px] border border-white/15 bg-white/10">
                <BookOpen className="h-7 w-7 text-[#54dfff]" />
              </div>

              <div className="min-w-0">
                <p className="text-[12px] font-extrabold tracking-[0.15em] text-[#52dfff]">
                  COURSE MANAGEMENT
                </p>

                <h1 className="mt-1 truncate text-[30px] font-extrabold leading-none tracking-tight">
                  {data?.title || 'Course'}
                </h1>

                <p className="mt-1.5 text-[15px] text-[#d4d8e9]">
                  Who&apos;s enrolled and how far along they are.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-6">
              <div className="hidden h-[58px] w-px bg-white/15 lg:block" />

              <div className="hidden min-w-[105px] lg:block">
                <p className="text-[13px] text-[#b7bdd3]">Course Code</p>
                <p className="mt-1 text-[15px] font-bold">
                  {data?.courseCode || '—'}
                </p>
              </div>

              <div className="hidden min-w-[105px] lg:block">
                <p className="text-[13px] text-[#b7bdd3]">Department</p>
                <p className="mt-1 text-[15px] font-bold">
                  {data?.departmentName || '—'}
                </p>
              </div>

              <div className="hidden min-w-[75px] lg:block">
                <p className="text-[13px] text-[#b7bdd3]">Status</p>
                <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#079d75] px-2.5 py-1 text-[11px] font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7effd3]" />
                  Active
                </span>
              </div>

              <CompletionRing percent={completionRate} />

              <div className="hidden xl:block">
                <p className="text-[14px] font-semibold">Course Completion</p>
                <p className="mt-1 text-[13px] text-[#c3c9da]">
                  {stats.completed} of {stats.total} completed
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* KPI CARDS */}
        <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-[14px] border border-[#e0e6ee] bg-white px-5 py-4 shadow-[0_2px_8px_rgba(25,50,80,0.04)]">
            <div className="flex items-center gap-4">
              <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] bg-[#e8f5ff] text-[#078de3]">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[#60748d]">
                  Enrolled Employees
                </p>
                <p className="mt-1 text-[30px] font-extrabold leading-none text-[#14263e]">
                  {stats.total}
                </p>
                <p className="mt-1 text-[12px] text-[#73859b]">
                  Total learners in this course
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[14px] border border-[#e0e6ee] bg-white px-5 py-4 shadow-[0_2px_8px_rgba(25,50,80,0.04)]">
            <div className="flex items-center gap-4">
              <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] bg-[#e5faf1] text-[#00bd78]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[#60748d]">
                  Completed
                </p>
                <p className="mt-1 text-[30px] font-extrabold leading-none text-[#14263e]">
                  {stats.completed}
                </p>
                <p className="mt-1 text-[12px] text-[#73859b]">
                  {completionRate}% of cohort
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[14px] border border-[#e0e6ee] bg-white px-5 py-4 shadow-[0_2px_8px_rgba(25,50,80,0.04)]">
            <div className="flex items-center gap-4">
              <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] bg-[#f0e9ff] text-[#7228e8]">
                <Clock3 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[#60748d]">
                  In Progress
                </p>
                <p className="mt-1 text-[30px] font-extrabold leading-none text-[#14263e]">
                  {stats.inProgress}
                </p>
                <p className="mt-1 text-[12px] text-[#73859b]">
                  Currently learning
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[14px] border border-[#e0e6ee] bg-white px-5 py-4 shadow-[0_2px_8px_rgba(25,50,80,0.04)]">
            <div className="flex items-center gap-4">
              <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] bg-[#fff6df] text-[#f29b00]">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[#60748d]">
                  Average Progress
                </p>
                <p className="mt-1 text-[30px] font-extrabold leading-none text-[#14263e]">
                  {averageProgress}%
                </p>
                <p className="mt-1 text-[12px] text-[#73859b]">
                  {stats.overdue
                    ? `${stats.overdue} overdue learner${stats.overdue > 1 ? 's' : ''}`
                    : 'No overdue learners'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EMPLOYEE SECTION */}
        <section className="mt-5 overflow-hidden rounded-[16px] border border-[#e0e6ee] bg-white shadow-[0_2px_9px_rgba(25,50,80,0.045)]">
          <div className="px-6 pb-3 pt-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <Users className="h-[25px] w-[25px] text-[#078de3]" />
                  <h2 className="text-[23px] font-extrabold tracking-tight text-[#14263e]">
                    Enrolled Employees
                  </h2>
                </div>

                <p className="mt-1 text-[14px] text-[#697d96]">
                  Employee enrollment and progress from the Fairmacs Learning Academy database.
                </p>
              </div>

              <div className="relative w-full lg:w-[355px]">
                <Search className="absolute left-3.5 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-[#7389a2]" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search employee, ID or email..."
                  className="h-[42px] w-full rounded-[11px] border border-[#dce5ef] bg-white pl-10 pr-4 text-[13px] text-[#22364e] outline-none placeholder:text-[#8b9cb1] focus:border-[#73b9e7] focus:ring-4 focus:ring-[#eaf6fd]"
                 enterKeyHint="search" />
              </div>
            </div>

            {/* ACTION NOTICE */}
            {actionNotice.text && (
              <div
                role="status"
                className={`mt-4 flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-[13px] font-medium ${
                  actionNotice.type === 'success'
                    ? 'border-[#bbf7d0] bg-[#f0fdf4] text-[#166534]'
                    : actionNotice.type === 'error'
                    ? 'border-[#fecaca] bg-[#fef2f2] text-[#991b1b]'
                    : 'border-[#bfdbfe] bg-[#eff6ff] text-[#1e40af]'
                }`}
              >
                <span>{actionNotice.text}</span>
                <button
                  type="button"
                  onClick={() => setActionNotice({ type: '', text: '' })}
                  aria-label="Dismiss notice"
                  className="rounded-md p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* FILTERS */}
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                {
                  id: 'ALL',
                  label: `All ${stats.total}`,
                  active: 'border-[#9dd4fa] bg-[#eef8ff] text-[#0879c9]',
                  dot: 'bg-[#168fe0]',
                },
                {
                  id: 'COMPLETED',
                  label: `Completed ${stats.completed}`,
                  active: 'border-[#c5eedc] bg-[#edfbf5] text-[#008b5c]',
                  dot: 'bg-[#0db979]',
                },
                {
                  id: 'IN_PROGRESS',
                  label: `In Progress ${stats.inProgress}`,
                  active: 'border-[#c9e6fa] bg-[#eef8ff] text-[#0879c9]',
                  dot: 'bg-[#168fe0]',
                },
                {
                  id: 'OVERDUE',
                  label: `Overdue ${stats.overdue}`,
                  active: 'border-[#ffd0d7] bg-[#fff0f2] text-[#cf4051]',
                  dot: 'bg-[#ef596b]',
                },
                {
                  id: 'NOT_STARTED',
                  label: `Not Started ${stats.notStarted}`,
                  active: 'border-[#dfe5eb] bg-[#f5f7f9] text-[#617286]',
                  dot: 'border border-[#69798c] bg-transparent',
                },
              ].map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-[6px] text-[12px] font-bold transition ${
                    activeFilter === filter.id
                      ? filter.active
                      : 'border-[#e0e6ed] bg-white text-[#6a7c91] hover:bg-[#f8fafc]'
                  }`}
                >
                  <span className={`h-[8px] w-[8px] rounded-full ${filter.dot}`} />
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse">
              <thead>
                <tr className="border-y border-[#edf1f5] bg-[#fafbfd]">
                  <th className="px-6 py-3 text-left text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#60748d]">
                    Employee
                  </th>
                  <th className="px-5 py-3 text-left text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#60748d]">
                    Designation
                  </th>
                  <th className="px-5 py-3 text-left text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#60748d]">
                    Progress
                  </th>
                  <th className="px-5 py-3 text-left text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#60748d]">
                    Status
                  </th>
                  <th className="px-5 py-3 text-left text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#60748d]">
                    Score
                  </th>
                  <th className="px-6 py-3 text-right text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#60748d]">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#edf1f5]">
                {filteredEmployees.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center">
                      <Users className="mx-auto h-8 w-8 text-slate-300" />
                      <p className="mt-3 text-sm font-bold text-slate-700">
                        {employees.length
                          ? 'No matching employees'
                          : 'No employees enrolled'}
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredEmployees.map((employee) => {
                    const progress = clamp(employee.progressPercent);

                    return (
                      <tr
                        key={
                          employee.enrollmentId ||
                          employee.userId ||
                          employee.employeeId
                        }
                        className="h-[72px] transition-colors hover:bg-[#fbfdff]"
                      >
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d8e8ff] to-[#e9ddff] text-[13px] font-extrabold text-[#515bc7]">
                              {getInitials(employee.name)}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-[15px] font-extrabold text-[#17283e]">
                                {employee.name || 'Unknown Employee'}
                              </p>

                              <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#74869c]">
                                <span className="font-semibold">
                                  {employee.employeeId || '—'}
                                </span>

                                {employee.email && (
                                  <>
                                    <span className="text-[#c4ccd6]">•</span>
                                    <span className="inline-flex max-w-[260px] items-center gap-1 truncate">
                                      <Mail className="h-[12px] w-[12px]" />
                                      {employee.email}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-3 text-[15px] font-medium text-[#4b5f78]">
                          {employee.designation || '—'}
                        </td>

                        <td className="px-5 py-3">
                          <div className="w-[230px]">
                            <div className="mb-1.5 text-[15px] font-extrabold text-[#17283e]">
                              {progress}%
                            </div>

                            <div className="h-[9px] overflow-hidden rounded-full bg-[#e9eef4]">
                              <div
                                className={`h-full rounded-full ${
                                  progress === 100
                                    ? 'bg-[#08c78a]'
                                    : 'bg-[#10b981]'
                                }`}
                                style={{
                                  width: `${progress}%`,
                                }}
                              />
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-3">
                          <StatusBadge status={employee.status} />
                        </td>

                        <td className="px-5 py-3">
                          {employee.score !== null &&
                          employee.score !== undefined ? (
                            <div className="inline-flex items-center gap-2 text-[15px] font-extrabold text-[#17283e]">
                              <Award className="h-[19px] w-[19px] text-[#f5a000]" />
                              {employee.score}%
                            </div>
                          ) : (
                            <span className="text-[14px] font-medium text-[#8291a5]">
                              Not scored
                            </span>
                          )}
                        </td>

                        <td className="px-6 py-3 text-right">
                          <button
                            type="button"
                            onClick={(e) => handleToggleMenu(e, employee)}
                            disabled={
                              busyAction === `cert-${employee.userId}` ||
                              busyAction === `remind-${employee.userId}`
                            }
                            aria-haspopup="menu"
                            aria-expanded={openMenu?.employee?.userId === employee.userId}
                            className="inline-flex items-center justify-center rounded-lg p-2 text-[#657a92] transition hover:bg-[#f1f5f9] hover:text-[#17283e] disabled:opacity-60"
                            title="Employee actions"
                            aria-label={`Actions for ${employee.name || 'employee'}`}
                          >
                            {busyAction === `cert-${employee.userId}` ||
                            busyAction === `remind-${employee.userId}` ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <MoreHorizontal className="h-5 w-5" />
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#edf1f5] bg-[#fafbfd] px-6 py-3.5 text-[12px] text-[#71839a]">
            Showing{' '}
            <span className="font-bold text-[#344a63]">
              {filteredEmployees.length}
            </span>{' '}
            of{' '}
            <span className="font-bold text-[#344a63]">
              {employees.length}
            </span>{' '}
            employees
          </div>
        </section>
      </div>

      {/* PORTAL ACTIONS DROPDOWN MENU */}
      {openMenu &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{
              position: 'fixed',
              top: openMenu.top,
              right: openMenu.right,
              transform: openMenu.openUp ? 'translateY(-100%)' : 'none',
              zIndex: 1100,
              minWidth: '220px',
            }}
            className="rounded-xl border border-[#e0e6ee] bg-white p-1.5 shadow-[0_12px_32px_rgba(15,23,42,0.14)]"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => handleViewTranscript(openMenu.employee)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-semibold text-[#17283e] transition hover:bg-[#f1f5f9]"
            >
              <FileText className="h-4 w-4 text-[#0B5CAB]" />
              View Transcript &amp; Progress
            </button>

            {normalizeStatus(openMenu.employee.status) === 'COMPLETED' ? (
              <button
                type="button"
                role="menuitem"
                onClick={() => handleViewCertificate(openMenu.employee)}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-semibold text-[#17283e] transition hover:bg-[#f1f5f9]"
              >
                <Award className="h-4 w-4 text-[#059669]" />
                View Certificate
              </button>
            ) : (
              <button
                type="button"
                role="menuitem"
                onClick={() => handleSendReminder(openMenu.employee)}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-semibold text-[#17283e] transition hover:bg-[#f1f5f9]"
              >
                <Bell className="h-4 w-4 text-[#d97706]" />
                Send Reminder
              </button>
            )}
          </div>,
          document.body
        )}

      {/* TRAINING TRANSCRIPT MODAL */}
      {transcriptState.open &&
        createPortal(
          <div
            className="fixed inset-0 z-[1040] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs"
            onClick={() => setTranscriptState((prev) => ({ ...prev, open: false }))}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Employee Training Transcript"
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88dvh] w-full max-w-[760px] flex-col overflow-hidden rounded-2xl border border-[#e0e6ee] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#edf1f5] px-6 py-4">
                <div className="min-w-0">
                  <h3 className="truncate text-[17px] font-extrabold text-[#17283e]">
                    {transcriptState.employee?.name || 'Employee'} — Training Transcript
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#60748d]">
                    {transcriptState.employee?.employeeId || ''}
                    {transcriptState.employee?.designation ? ` · ${transcriptState.employee.designation}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTranscriptState((prev) => ({ ...prev, open: false }))}
                  aria-label="Close transcript"
                  className="rounded-full p-2 text-[#60748d] transition hover:bg-[#f1f5f9] hover:text-[#17283e]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {transcriptState.loading && (
                  <div className="flex items-center justify-center gap-2 py-12 text-sm font-semibold text-[#60748d]">
                    <Loader2 className="h-5 w-5 animate-spin text-[#0B5CAB]" />
                    Loading transcript...
                  </div>
                )}

                {!transcriptState.loading && transcriptState.error && (
                  <div className="rounded-xl border border-[#fecaca] bg-[#fef2f2] p-4 text-sm font-medium text-[#991b1b]">
                    {transcriptState.error}
                  </div>
                )}

                {!transcriptState.loading && !transcriptState.error && transcriptState.transcript && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div className="rounded-xl border border-[#e0e6ee] bg-[#f8fafc] p-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#60748d]">Completed</p>
                        <p className="mt-1 text-lg font-extrabold text-[#17283e]">
                          {transcriptState.transcript.completedCourses ?? 0} / {transcriptState.transcript.totalCourses ?? 0}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#e0e6ee] bg-[#f8fafc] p-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#60748d]">Overall Progress</p>
                        <p className="mt-1 text-lg font-extrabold text-[#0B5CAB]">
                          {Math.round(transcriptState.transcript.overallProgress ?? 0)}%
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#e0e6ee] bg-[#f8fafc] p-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#60748d]">Average Score</p>
                        <p className="mt-1 text-lg font-extrabold text-[#17283e]">
                          {Math.round(transcriptState.transcript.averageScore ?? 0)}%
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#e0e6ee] bg-[#f8fafc] p-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#60748d]">Certificates</p>
                        <p className="mt-1 text-lg font-extrabold text-[#059669]">
                          {transcriptState.transcript.certificatesIssued ?? 0}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-2.5 text-[13px] font-extrabold uppercase tracking-wider text-[#60748d]">
                        Course Records
                      </h4>
                      <div className="space-y-2.5">
                        {(transcriptState.transcript.courses || []).length === 0 ? (
                          <p className="text-sm text-[#60748d]">No course records found.</p>
                        ) : (
                          transcriptState.transcript.courses.map((record, idx) => (
                            <div
                              key={record.courseId || idx}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e0e6ee] bg-white px-4 py-3"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-[14px] font-bold text-[#17283e]">
                                  {record.courseTitle || record.title || 'Course'}
                                </p>
                                <p className="mt-0.5 text-[12px] text-[#60748d]">
                                  Progress: {Math.round(record.progressPercent ?? 0)}%
                                  {record.score !== null && record.score !== undefined
                                    ? ` · Score: ${record.score}%`
                                    : ''}
                                  {record.completedDate ? ` · Completed: ${record.completedDate}` : ''}
                                </p>
                              </div>
                              <StatusBadge status={record.status} />
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* CERTIFICATE VIEWER MODAL */}
      {activeCertificateId && (
        <CertificateViewer
          certificateId={activeCertificateId}
          onClose={() => setActiveCertificateId(null)}
        />
      )}
    </div>
  );
}
