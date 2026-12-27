import { Guide } from './guide.model';
import { ancientGreeceStrategyGameGuide } from './content/ancient-greece-strategy-game';
import { armyUnitsGuide } from './content/army-units';
import { beginnersGuide } from './content/beginners-guide';
import { greekGodsTemplesGuide } from './content/greek-gods-temples';

/** Guides, in the order of the list page */
export const GUIDES: Guide[] = [
  beginnersGuide,
  greekGodsTemplesGuide,
  armyUnitsGuide,
  ancientGreeceStrategyGameGuide,
];
