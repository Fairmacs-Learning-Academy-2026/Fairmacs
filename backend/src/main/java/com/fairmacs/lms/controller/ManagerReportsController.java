package com.fairmacs.lms.controller;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fairmacs.lms.dto.EmployeeTrainingTranscriptDTO;
import com.fairmacs.lms.entity.Course;
import com.fairmacs.lms.entity.Enrollment;
import com.fairmacs.lms.entity.EnrollmentStatus;
import com.fairmacs.lms.entity.NotificationPriority;
import com.fairmacs.lms.entity.NotificationType;
import com.fairmacs.lms.entity.Role;
import com.fairmacs.lms.entity.User;
import com.fairmacs.lms.exception.ResourceNotFoundException;
import com.fairmacs.lms.repository.CourseRepository;
import com.fairmacs.lms.repository.EnrollmentRepository;
import com.fairmacs.lms.repository.UserRepository;
import com.fairmacs.lms.security.SecurityContextUtil;
import com.fairmacs.lms.service.ManagerReportsService;
import com.fairmacs.lms.service.NotificationService;

@RestController
@RequestMapping("/api/manager/reports")
public class ManagerReportsController {

    private final ManagerReportsService managerReportsService;
    private final SecurityContextUtil securityContextUtil;
    private final UserRepository userRepository;

    @Autowired(required = false)
    private NotificationService notificationService;

    @Autowired(required = false)
    private CourseRepository courseRepository;

    @Autowired(required = false)
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    public ManagerReportsController(
            ManagerReportsService managerReportsService,
            SecurityContextUtil securityContextUtil,
            UserRepository userRepository
    ) {
        this.managerReportsService = managerReportsService;
        this.securityContextUtil = securityContextUtil;
        this.userRepository = userRepository;
    }

    public ManagerReportsController(ManagerReportsService managerReportsService) {
        this(managerReportsService, null, null);
    }

    @GetMapping("/employee/{userId}")
    @PreAuthorize("hasAnyRole('EMPLOYEE','MANAGER','TRAINER','HR_ADMIN')")
    public ResponseEntity<EmployeeTrainingTranscriptDTO> getEmployeeTrainingTranscript(
            @PathVariable Long userId
    ) {
        if (securityContextUtil != null) {
            Long currentUserId = securityContextUtil.getCurrentUserId();
            String currentRole = securityContextUtil.getCurrentUserRole();

            if (currentUserId == null || currentRole == null) {
                throw new SecurityException("Authentication is required.");
            }

            boolean isHrOrTrainer = Role.HR_ADMIN.name().equalsIgnoreCase(currentRole)
                    || Role.TRAINER.name().equalsIgnoreCase(currentRole);
            boolean isSelf = currentUserId.equals(userId);

            if (!isHrOrTrainer && !isSelf) {
                if (Role.MANAGER.name().equalsIgnoreCase(currentRole)) {
                    User manager = securityContextUtil.getCurrentUser();
                    User target = userRepository != null
                            ? userRepository.findById(userId)
                                    .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", userId))
                            : null;
                    if (manager == null
                            || target == null
                            || manager.getDepartment() == null
                            || !departmentMatches(manager.getDepartment(), target.getDepartment())) {
                        throw new SecurityException(
                                "Managers may only view transcripts for employees in their own department."
                        );
                    }
                } else {
                    throw new SecurityException("You are not authorized to view another employee's transcript.");
                }
            }
        }

        return ResponseEntity.ok(
                managerReportsService.getEmployeeTrainingTranscript(userId)
        );
    }

    @PostMapping("/employee/{userId}/remind")
    @PreAuthorize("hasAnyRole('MANAGER','TRAINER','HR_ADMIN')")
    @Transactional
    public ResponseEntity<Map<String, Object>> sendTrainingReminder(
            @PathVariable Long userId
    ) {
        User target = userRepository != null
                ? userRepository.findById(userId)
                        .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", userId))
                : null;

        if (securityContextUtil != null) {
            Long currentUserId = securityContextUtil.getCurrentUserId();
            String currentRole = securityContextUtil.getCurrentUserRole();
            if (currentUserId == null || currentRole == null) {
                throw new SecurityException("Authentication is required.");
            }
            boolean isHrOrTrainer = Role.HR_ADMIN.name().equalsIgnoreCase(currentRole)
                    || Role.TRAINER.name().equalsIgnoreCase(currentRole);
            if (!isHrOrTrainer && Role.MANAGER.name().equalsIgnoreCase(currentRole)) {
                User manager = securityContextUtil.getCurrentUser();
                if (manager == null
                        || target == null
                        || manager.getDepartment() == null
                        || !departmentMatches(manager.getDepartment(), target.getDepartment())) {
                    throw new SecurityException(
                            "Managers may only send reminders to employees in their own department."
                    );
                }
            }
        }

        if (notificationService != null && target != null) {
            notificationService.createNotificationSafely(
                    target.getId(),
                    "Training Reminder",
                    "Please review and complete your assigned Fairmacs Learning Academy training courses.",
                    NotificationType.TEAM_COMPLIANCE,
                    NotificationPriority.NORMAL,
                    "USER",
                    String.valueOf(target.getId()),
                    "/dashboard",
                    null,
                    Map.of("recipientId", target.getId())
            );
        }

        String name = target != null && target.getName() != null ? target.getName() : "employee";
        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Training reminder sent to " + name + "."
        ));
    }

    @PostMapping("/course/{courseId}/remind-incomplete")
    @PreAuthorize("hasAnyRole('MANAGER','TRAINER','HR_ADMIN','SUPER_ADMIN')")
    @Transactional
    public ResponseEntity<Map<String, Object>> sendCourseIncompleteReminders(
            @PathVariable String courseId
    ) {
        if (courseRepository == null || enrollmentRepository == null) {
            return ResponseEntity.ok(Map.of("success", false, "count", 0, "message", "Course reminder service unavailable."));
        }

        Course course = null;
        try {
            Long numericId = Long.parseLong(courseId);
            course = courseRepository.findById(numericId).orElse(null);
        } catch (NumberFormatException ignored) {
            // Fall back to courseId code lookup below
        }
        if (course == null) {
            course = courseRepository.findByCourseId(courseId)
                    .orElseThrow(() -> new ResourceNotFoundException("Course", "id", courseId));
        }

        String managerDepartment = null;
        if (securityContextUtil != null) {
            String currentRole = securityContextUtil.getCurrentUserRole();
            if (Role.MANAGER.name().equalsIgnoreCase(currentRole)) {
                User manager = securityContextUtil.getCurrentUser();
                managerDepartment = manager != null ? manager.getDepartment() : null;
            }
        }

        List<Enrollment> enrollments = enrollmentRepository.findByCourseId(course.getId());
        String courseTitle = course.getTitle() != null ? course.getTitle() : "Assigned Course";
        String actionUrl = course.getCourseId() != null ? "/courses/" + course.getCourseId() : "/dashboard";
        int sentCount = 0;

        for (Enrollment enrollment : enrollments) {
            if (enrollment.getStatus() == EnrollmentStatus.COMPLETED || enrollment.getUser() == null) {
                continue;
            }
            User learner = enrollment.getUser();
            if (managerDepartment != null && !departmentMatches(managerDepartment, learner.getDepartment())) {
                continue;
            }
            boolean isOverdue = enrollment.getDueDate() != null && enrollment.getDueDate().isBefore(LocalDate.now());
            if (notificationService != null) {
                notificationService.createNotificationSafely(
                        learner.getId(),
                        "Course Reminder: " + courseTitle,
                        isOverdue
                                ? "Your assigned course \"" + courseTitle + "\" is overdue. Please complete it as soon as possible."
                                : "Friendly reminder to continue and complete your assigned course \"" + courseTitle + "\".",
                        isOverdue ? NotificationType.COURSE_OVERDUE : NotificationType.COURSE_DUE_SOON,
                        isOverdue ? NotificationPriority.HIGH : NotificationPriority.NORMAL,
                        "COURSE",
                        String.valueOf(course.getId()),
                        actionUrl,
                        null,
                        Map.of("courseId", course.getId())
                );
            }
            sentCount++;
        }

        String msg = sentCount == 0
                ? "All enrolled learners have already completed \"" + courseTitle + "\"."
                : "Sent reminder to " + sentCount + " incomplete learner" + (sentCount == 1 ? "" : "s") + " for \"" + courseTitle + "\".";
        return ResponseEntity.ok(Map.of(
                "success", true,
                "count", sentCount,
                "message", msg
        ));
    }

    private boolean departmentMatches(String deptA, String deptB) {
        if (deptA == null || deptA.isBlank() || deptB == null || deptB.isBlank()) {
            return false;
        }
        return canonicalizeDepartment(deptA).equalsIgnoreCase(canonicalizeDepartment(deptB));
    }

    private String canonicalizeDepartment(String dept) {
        String trimmed = dept == null ? "" : dept.trim();
        if (trimmed.equalsIgnoreCase("Human Resource")
                || trimmed.equalsIgnoreCase("Human Resources")
                || trimmed.equalsIgnoreCase("People Operations")
                || trimmed.equalsIgnoreCase("HR")) {
            return "People Operations";
        }
        if (trimmed.equalsIgnoreCase("General")
                || trimmed.equalsIgnoreCase("General / Common")
                || trimmed.equalsIgnoreCase("All Departments")) {
            return "General";
        }
        return trimmed;
    }
}
