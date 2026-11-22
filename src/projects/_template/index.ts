import { defineProject } from '../../lib/factories';
import post01 from './post01';
import { templateMeta } from './project';

export const template = defineProject(templateMeta, [post01]);
