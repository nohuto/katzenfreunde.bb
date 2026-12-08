import { initArt } from './art';
import { initCopy } from './clipboard';
import { initCounts, initDates } from './lists';
import { initMenu } from './menu';
import { initProfiles } from './profiles';
import { initTheme } from './theme';
import { initZoom } from './zoom';

initTheme();
initMenu();
initCopy();
initDates();
initCounts();
initProfiles();
initArt();
initZoom();
