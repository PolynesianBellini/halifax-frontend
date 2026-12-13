import gilruthAvenueFire from './assets/Gilruth_Avenue_Fire.jfif'
import fireEnginesKilkenny from './assets/fire_engines_on_Kilkenny.png'
import safetyInspector from './assets/safety_inspector.png'

export const news = [
  { key: 'fireReport', slug: 'camilla', image: gilruthAvenueFire },
  { key: 'scammers', slug: 'protect-yourself-from-scammers', image: safetyInspector },
  { key: 'safetyWeek', slug: 'halifax-safety-week', image: fireEnginesKilkenny },
] as const

export type NewsKey = (typeof news)[number]['key']
