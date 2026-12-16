import * as migration_20261207_114706_initial from './20261207_114706_initial';
import * as migration_20261207_124400_services_and_testimonials from './20261207_124400_services_and_testimonials';
import * as migration_20261216_200745_achievements from './20261216_200745_achievements';
import * as migration_20261216_203029_blob_storage from './20261216_203029_blob_storage';

export const migrations = [
  {
    up: migration_20261207_114706_initial.up,
    down: migration_20261207_114706_initial.down,
    name: '20261207_114706_initial',
  },
  {
    up: migration_20261207_124400_services_and_testimonials.up,
    down: migration_20261207_124400_services_and_testimonials.down,
    name: '20261207_124400_services_and_testimonials',
  },
  {
    up: migration_20261216_200745_achievements.up,
    down: migration_20261216_200745_achievements.down,
    name: '20261216_200745_achievements',
  },
  {
    up: migration_20261216_203029_blob_storage.up,
    down: migration_20261216_203029_blob_storage.down,
    name: '20261216_203029_blob_storage'
  },
];
