import type { AuditedEntityDto } from '@abp/ng.core';
import type { AuditedAggregateRoot } from '../volo/abp/domain/entities/auditing/models';
import type { IdentityUser } from '../volo/abp/identity/models';
import type { AcademicDepartment } from '../academic-departments/models';
import type { EducationSubject } from '../education-subjects/models';
import type { School } from '../schools/models';
import type { RegularSupervisor } from '../regular-supervisors/models';
import type { ClassTimetable } from '../calss-timetables/models';
import type { Classroom } from '../classrooms/models';

export interface CreateUpdateTeacherDTO {
  userId: string;
  departmentId: string;
  educationSubjectId: string;
  isSupervisorTypeId?: string;
  schoolId: string;
  classTimetableId?: string;
}

export interface TeacherDTO extends AuditedEntityDto<string> {
  userId?: string;
  departmentId?: string;
  educationSubjectId?: string;
  isSupervisorTypeId?: string;
  schoolId?: string;
  classTimetableId?: string;
  extraProperties: Record<string, object>;
}

export interface Teacher extends AuditedAggregateRoot<string> {
  userId?: string;
  departmentId?: string;
  educationSubjectId?: string;
  isSupervisorTypeId?: string;
  schoolId?: string;
  classTimetableId?: string;
  user: IdentityUser;
  department: AcademicDepartment;
  educationSubject: EducationSubject;
  school: School;
  regularSupervisorType: RegularSupervisor;
  classTimetable: ClassTimetable;
  classes: Classroom[];
}
