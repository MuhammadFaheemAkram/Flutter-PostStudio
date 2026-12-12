import type { Project } from '../types/post';
import { cleanStarter } from './clean-starter';
import { connectHub } from './connect-hub';
import { connectHubRiverpod } from './connect-hub-riverpod';
import { devJourney } from './dev-journey';
import { evently } from './evently';
import { flagKit } from './flag-kit';
import { modularHub } from './modular-hub';
import { momentum } from './momentum';
import { motivation } from './motivation';
import { movieExplorer } from './movie-explorer';
import { noteMind } from './note-mind';
import { roamReady } from './roam-ready';
import { spendWise } from './spend-wise';
import { trackLite } from './track-lite';
import { weatherNow } from './weather-now';

/** Every project the studio shows, in series order. */
export const projects: Project[] = [motivation, movieExplorer, connectHub, spendWise, devJourney, momentum, evently, cleanStarter, modularHub, roamReady, trackLite, flagKit, connectHubRiverpod, noteMind, weatherNow];
