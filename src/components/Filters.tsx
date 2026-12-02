import type { Tier, TitleType } from '../data/types'

export type TierFilter = 'all' | Tier
export type TypeFilter = 'all' | TitleType
export type SortOrder = 'release' | 'story'

export interface FilterState {
  tier: TierFilter
  type: TypeFilter
  order: SortOrder
}

interface Option<T extends string> {
  value: T
  label: string
}

function Segmented<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string
  name: string
  value: T
  options: Option<T>[]
  onChange: (v: T) => void
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-xs font-semibold tracking-[0.2em] text-iron-400 uppercase">{legend}</legend>
      <div className="inline-flex flex-wrap gap-1 rounded-full border border-iron-700 bg-void/60 p-1">
        {options.map((o) => (
          <label key={o.value} className="relative">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span className="block cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium text-iron-300 transition-colors peer-checked:bg-moss-700 peer-checked:text-iron-100 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ember hover:text-iron-100">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Filters({ state, onChange }: { state: FilterState; onChange: (s: FilterState) => void }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-4">
      <Segmented
        legend="Tier"
        name="tier"
        value={state.tier}
        onChange={(tier) => onChange({ ...state, tier })}
        options={[
          { value: 'all', label: 'All' },
          { value: 'essential', label: 'Essential' },
          { value: 'optional', label: 'Optional' },
        ]}
      />
      <Segmented
        legend="Type"
        name="type"
        value={state.type}
        onChange={(type) => onChange({ ...state, type })}
        options={[
          { value: 'all', label: 'All' },
          { value: 'movie', label: 'Movies' },
          { value: 'series', label: 'Series' },
        ]}
      />
      <Segmented
        legend="Order"
        name="order"
        value={state.order}
        onChange={(order) => onChange({ ...state, order })}
        options={[
          { value: 'release', label: 'Release' },
          { value: 'story', label: 'Story / chronological' },
        ]}
      />
    </div>
  )
}
