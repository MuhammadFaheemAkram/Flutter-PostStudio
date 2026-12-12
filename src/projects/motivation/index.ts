import { defineProject } from '../../lib/factories';
import post01 from './post01';
import post02 from './post02';
import post03 from './post03';
import post04 from './post04';
import { motivationMeta } from './project';

// The trailer before Project 01: the announcement, the why, the map, the bar.
export const motivation = defineProject(motivationMeta, [post01, post02, post03, post04]);
