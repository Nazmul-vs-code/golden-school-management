import { Admission } from "./admission.js";
import { AcademicSession } from "./academic-session.js";
import { SchoolClass } from "./class.js";
import { Employee } from "./employee.js";
import { Guardian } from "./guardian.js";
import { PlatformAdmin } from "./platform-admin.js";
import { School } from "./school.js";
import { SchoolMembership } from "./school-membership.js";
import { Section } from "./section.js";
import { Student } from "./student.js";
import { StudentGuardian } from "./student-guardian.js";
import { User } from "./user.js";

User.hasMany(SchoolMembership, {
  foreignKey: "userId",
  as: "schoolMemberships",
});
SchoolMembership.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

School.hasMany(SchoolMembership, {
  foreignKey: "schoolId",
  as: "memberships",
});
SchoolMembership.belongsTo(School, {
  foreignKey: "schoolId",
  as: "school",
});

SchoolMembership.hasOne(Student, {
  foreignKey: "membershipId",
  as: "studentProfile",
});
Student.belongsTo(SchoolMembership, {
  foreignKey: "membershipId",
  as: "membership",
});

SchoolMembership.hasOne(Guardian, {
  foreignKey: "membershipId",
  as: "guardianProfile",
});
Guardian.belongsTo(SchoolMembership, {
  foreignKey: "membershipId",
  as: "membership",
});

SchoolMembership.hasOne(Employee, {
  foreignKey: "membershipId",
  as: "employeeProfile",
});
Employee.belongsTo(SchoolMembership, {
  foreignKey: "membershipId",
  as: "membership",
});

User.hasOne(PlatformAdmin, {
  foreignKey: "userId",
  as: "platformAdmin",
});
PlatformAdmin.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

School.hasMany(Student, { foreignKey: "schoolId", as: "students" });
Student.belongsTo(School, { foreignKey: "schoolId", as: "school" });

School.hasMany(Guardian, { foreignKey: "schoolId", as: "guardians" });
Guardian.belongsTo(School, { foreignKey: "schoolId", as: "school" });

School.hasMany(Employee, { foreignKey: "schoolId", as: "employees" });
Employee.belongsTo(School, { foreignKey: "schoolId", as: "school" });

School.hasMany(SchoolClass, { foreignKey: "schoolId", as: "classes" });
SchoolClass.belongsTo(School, { foreignKey: "schoolId", as: "school" });

SchoolClass.hasMany(Section, { foreignKey: "classId", as: "sections" });
Section.belongsTo(SchoolClass, {
  foreignKey: "classId",
  as: "class",
});

School.hasMany(AcademicSession, {
  foreignKey: "schoolId",
  as: "academicSessions",
});
AcademicSession.belongsTo(School, {
  foreignKey: "schoolId",
  as: "school",
});

Student.belongsToMany(Guardian, {
  through: StudentGuardian,
  foreignKey: "studentId",
  otherKey: "guardianId",
  as: "guardians",
});
Guardian.belongsToMany(Student, {
  through: StudentGuardian,
  foreignKey: "guardianId",
  otherKey: "studentId",
  as: "students",
});

Student.hasMany(Admission, {
  foreignKey: "studentId",
  as: "admissions",
});
Admission.belongsTo(Student, {
  foreignKey: "studentId",
  as: "student",
});

AcademicSession.hasMany(Admission, {
  foreignKey: "academicSessionId",
  as: "admissions",
});
Admission.belongsTo(AcademicSession, {
  foreignKey: "academicSessionId",
  as: "academicSession",
});

SchoolClass.hasMany(Admission, {
  foreignKey: "classId",
  as: "admissions",
});
Admission.belongsTo(SchoolClass, {
  foreignKey: "classId",
  as: "class",
});

Section.hasMany(Admission, {
  foreignKey: "sectionId",
  as: "admissions",
});
Admission.belongsTo(Section, {
  foreignKey: "sectionId",
  as: "section",
});

export {
  Admission,
  AcademicSession,
  Employee,
  Guardian,
  PlatformAdmin,
  School,
  SchoolClass,
  SchoolMembership,
  Section,
  Student,
  StudentGuardian,
  User,
};
