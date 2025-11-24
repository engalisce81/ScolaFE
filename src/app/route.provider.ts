import { RoutesService, eLayoutType } from '@abp/ng.core';
import { APP_INITIALIZER } from '@angular/core';

export const APP_ROUTE_PROVIDER = [
  { provide: APP_INITIALIZER, useFactory: configureRoutes, deps: [RoutesService], multi: true },
];

function configureRoutes(routesService: RoutesService) {
  return () => {
    routesService.add([
      {
        path: '/',
        name: 'Home',
        iconClass: 'fas fa-home',
        order: 1,
        layout: eLayoutType.application,
      },
      {
        path: 'schools',
        name: 'Schools',
        iconClass: 'fas fa-school',
        order: 2,
        layout: eLayoutType.application,
      },{
        path: 'educationstages',
        name: 'Educationstages',
        iconClass: 'fas fa-pencil-alt',
        order: 3,
        layout: eLayoutType.application,
      },
      {
        path: 'gradelevels',
        name: 'Gradelevels',
        iconClass: 'fas fa-layer-group',
        order: 4,
        layout: eLayoutType.application,
      },
      {
        path: 'educationsubjects',
        name: 'Educationsubjects',
        iconClass: 'fas fa-book',
        order: 5,
        layout: eLayoutType.application,
      },
      {
        path: 'studyrooms',
        name: 'StudyRooms',
        iconClass: 'fas fa-chalkboard-teacher',
        order: 6,
        layout: eLayoutType.application,
      },
      {
        path: 'educationregions',
        name: 'EducationRegions',
        iconClass: 'fas fa-city',
        order: 7,
        layout: eLayoutType.application,
      },
      {
        path: 'conditionterms',
        name: 'Condition & terms',
        iconClass: 'fas fa-file-contract',
        order: 8,
        layout: eLayoutType.application,
      },
      {
        path: 'mobileversions',
        name: 'Mobile & Versions',
        iconClass: 'fas fa-file-contract',
        order: 9,
        layout: eLayoutType.application,
      },
    ]);
  };
}
