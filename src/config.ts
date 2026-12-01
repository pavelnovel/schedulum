/**
 * Everything a host is likely to want to change lives in this file: who is
 * being booked, when they are bookable, and the topics a visitor may pick
 * from.
 *
 * The host and the topics here are examples. Replace them with your own.
 * A topic's id is what the calendar events and URLs carry, so keep an id
 * stable once people have links to it.
 */

export const host = {
  name: 'Sam Example',
  firstName: 'Sam',
  site: 'https://example.com',
  email: 'sam@example.com',
  linkedin: 'https://www.linkedin.com/in/your-profile',
};

export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

/** Wall-clock windows in the host's timezone, as `HH:MM`. */
export type Window = [start: string, end: string];

export type Availability = {
  /** IANA zone the weekly hours are written in. */
  timezone: string;
  weekly: Partial<Record<Weekday, Window[]>>;
  /** Slots start on this grid, in minutes, counted from each window's start. */
  stepMinutes: number;
  /** Clear time kept before and after every meeting, against any busy block. */
  bufferMinutes: number;
  /** Nothing bookable sooner than this from now. */
  minNoticeHours: number;
  /** Nothing bookable further out than this. */
  horizonDays: number;
  /** At most this many Schedulum bookings on one host-local day. */
  maxPerDay: number;
  /** Host-local dates (`YYYY-MM-DD`) that are never bookable. */
  blackoutDates: string[];
};

export const availability: Availability = {
  timezone: 'America/New_York',
  weekly: {
    mon: [['10:00', '17:00']],
    tue: [['10:00', '17:00']],
    wed: [['10:00', '17:00']],
    thu: [['10:00', '17:00']],
    fri: [['10:00', '15:00']],
  },
  stepMinutes: 30,
  bufferMinutes: 10,
  minNoticeHours: 12,
  horizonDays: 28,
  maxPerDay: 4,
  blackoutDates: [],
};

/**
 * The part of the visitor's own day offered by default, in whole hours on
 * their clock. A meeting must start and end inside it. The visitor can
 * always show every time.
 */
export const visitorHours = { from: 9, to: 19 };

/** Every conversation, unless a topic says otherwise. */
export const meeting = {
  minutes: 30,
  /** Asked at booking when the visitor picked no topic. */
  prompt: 'What’s on your mind?',
  placeholder: 'Anything that helps me show up prepared.',
};

/**
 * Things the host likes talking about. A visitor may pick one and never has
 * to: it sharpens the question asked at booking and tells the host what to
 * expect.
 */
export type Route = {
  /** Stable, opaque, URL-safe. Lands in the URL and on the calendar event. */
  id: string;
  label: string;
  /** Two or three lines, first person, shown when the topic is picked. */
  response: string;
  /** Only when it differs from `meeting.minutes`. */
  minutes?: number;
  /** The one question asked at booking. Optional for the visitor. */
  prompt: string;
  placeholder: string;
};

export const opening = {
  title: 'Let’s find a time to talk',
  lede: `${meeting.minutes} minutes on Google Meet. You don’t need a reason to book, but if you have one, I’d like to hear it.`,
  topics: 'Potential topics',
};

export const routes: Route[] = [
  {
    id: 'project',
    label: 'A project you’re working on',
    response:
      'Bring what you’re building and the part that isn’t working yet. We’ll go through it together and work out a next step.',
    prompt: 'What are you building, and where is it stuck?',
    placeholder: 'A sentence or two is plenty.',
  },
  {
    id: 'decision',
    label: 'A decision you’re weighing',
    response:
      'For a choice you keep going back and forth on, at work or on something you run. Tell me where things stand and what the options are.',
    prompt: 'What are you deciding?',
    placeholder: 'Where things stand, and the options you see.',
  },
  {
    id: 'team',
    label: 'How your team works',
    response:
      'Bring a team or a workflow that isn’t running the way you want. We’ll look at what to change first.',
    prompt: 'What does your team look like today?',
    placeholder: 'Size, tools, and what you’d like to change.',
  },
  {
    id: 'speaking',
    label: 'A talk, podcast, panel, or workshop',
    response:
      'Conference talks, podcasts, panels, and internal workshops. Tell me the audience and the format.',
    prompt: 'The event or show, the date, and who’s in the audience.',
    placeholder: 'Name, rough date, audience.',
  },
];

export function findRoute(id: string | null | undefined): Route | undefined {
  return routes.find((route) => route.id === id);
}

export const minutesFor = (route?: Route) => route?.minutes ?? meeting.minutes;
