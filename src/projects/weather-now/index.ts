import { defineProject } from '../../lib/factories';
import post01 from './post01';
import post02 from './post02';
import post03 from './post03';
import post04 from './post04';
import { weatherNowMeta } from './project';

// The fundamentals, done right: four posts (see docs/CONCEPT_LEDGER.md).
export const weatherNow = defineProject(weatherNowMeta, [post01, post02, post03, post04]);
