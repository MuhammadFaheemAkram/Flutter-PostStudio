import { defineProject } from '../../lib/factories';
import post01 from './post01';
import post02 from './post02';
import post03 from './post03';
import post04 from './post04';
import post05 from './post05';
import { noteMindMeta } from './project';

// Streaming with one owner: five posts (see docs/CONCEPT_LEDGER.md).
export const noteMind = defineProject(noteMindMeta, [post01, post02, post03, post04, post05]);
