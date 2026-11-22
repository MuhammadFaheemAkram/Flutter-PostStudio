import type { Project } from '../types/post';
import { connectHub } from './connect-hub';
import { devJourney } from './dev-journey';
import { evently } from './evently';
import { momentum } from './momentum';
import { movieExplorer } from './movie-explorer';
import { spendWise } from './spend-wise';

/** Every project the studio shows, in series order. */
export const projects: Project[] = [movieExplorer, connectHub, spendWise, devJourney, momentum, evently];
