// Lucide icons (ISC licence), inlined at build time. Add names here to use them.
import arrowRight from 'lucide-static/icons/arrow-right.svg?raw';
import arrowUpRight from 'lucide-static/icons/arrow-up-right.svg?raw';
import chevronDown from 'lucide-static/icons/chevron-down.svg?raw';
import menu from 'lucide-static/icons/menu.svg?raw';
import x from 'lucide-static/icons/x.svg?raw';
import check from 'lucide-static/icons/check.svg?raw';
import plus from 'lucide-static/icons/plus.svg?raw';
import minus from 'lucide-static/icons/minus.svg?raw';
import pause from 'lucide-static/icons/pause.svg?raw';
import play from 'lucide-static/icons/play.svg?raw';
import phone from 'lucide-static/icons/phone.svg?raw';
import mail from 'lucide-static/icons/mail.svg?raw';
import messageCircle from 'lucide-static/icons/message-circle.svg?raw';
import globe from 'lucide-static/icons/globe.svg?raw';
import search from 'lucide-static/icons/search.svg?raw';
import workflow from 'lucide-static/icons/workflow.svg?raw';
import shieldCheck from 'lucide-static/icons/shield-check.svg?raw';
import layers from 'lucide-static/icons/layers.svg?raw';
import compass from 'lucide-static/icons/compass.svg?raw';
import circleCheck from 'lucide-static/icons/circle-check.svg?raw';
import triangleAlert from 'lucide-static/icons/triangle-alert.svg?raw';
import loaderCircle from 'lucide-static/icons/loader-circle.svg?raw';
import wrench from 'lucide-static/icons/wrench.svg?raw';
import store from 'lucide-static/icons/store.svg?raw';
import inbox from 'lucide-static/icons/inbox.svg?raw';
import calendarClock from 'lucide-static/icons/calendar-clock.svg?raw';

export const icons = {
  'arrow-right': arrowRight,
  'arrow-up-right': arrowUpRight,
  'chevron-down': chevronDown,
  menu: menu,
  x: x,
  check: check,
  plus: plus,
  minus: minus,
  pause: pause,
  play: play,
  phone: phone,
  mail: mail,
  'message-circle': messageCircle,
  globe: globe,
  search: search,
  workflow: workflow,
  'shield-check': shieldCheck,
  layers: layers,
  compass: compass,
  'circle-check': circleCheck,
  'triangle-alert': triangleAlert,
  'loader-circle': loaderCircle,
  wrench: wrench,
  store: store,
  inbox: inbox,
  'calendar-clock': calendarClock,
} as const;

export type IconName = keyof typeof icons;
