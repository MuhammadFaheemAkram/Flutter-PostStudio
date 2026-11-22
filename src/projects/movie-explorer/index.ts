import { defineProject } from '../../lib/factories';
import { movieExplorerMeta } from './project';
import post01 from './post01';
import post02 from './post02';
import post03 from './post03';
import post04 from './post04';
import post05 from './post05';

// A simple project: five posts, each on a concept no later project repeats
// (see docs/CONCEPT_LEDGER.md).
export const movieExplorer = defineProject(movieExplorerMeta, [post01, post02, post03, post04, post05]);
