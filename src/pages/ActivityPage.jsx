import React, { useEffect, useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import moment from 'moment'
import PageHeader from '../components/PageHeader'
import { TableSkeleton } from '../components/Skeleton'
import ActivityFeed from './activity/ActivityFeed'
import { EVENT_TYPES } from './activity/eventTypes'
import { formatNumber } from '../utils/format'

const SEARCH_DELAY_MS = 250

function ActivitySearch({ onSearchChange }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => onSearchChange(query), SEARCH_DELAY_MS)
    return () => clearTimeout(timer)
  }, [onSearchChange, query])

  return (
    <input
      type="search"
      className="input input--search"
      placeholder="Search by person, customer or message"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      aria-label="Search activity"
    />
  )
}

export default function ActivityPage() {
  const { api, account } = useOutletContext()
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [appliedQuery, setAppliedQuery] = useState('')
  const [type, setType] = useState('all')
  const [density, setDensity] = useState('comfortable')

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    api.get('/api/activity').then((data) => {
      if (cancelled) return
      setEvents(data)
      setLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [account])

  const filtered = useMemo(() => {
    const needle = appliedQuery.trim().toLowerCase()
    return events.filter((event) => {
      if (type !== 'all' && event.type !== type) return false
      if (!needle) return true
      return (
        event.message.toLowerCase().includes(needle) ||
        event.actor.toLowerCase().includes(needle) ||
        event.target.toLowerCase().includes(needle)
      )
    })
  }, [appliedQuery, events, type])

  const countsByType = useMemo(() => {
    const counts = {}
    for (const event of events) {
      counts[event.type] = (counts[event.type] || 0) + 1
    }
    return counts
  }, [events])

  return (
    <div className="page">
      <PageHeader
        title="Activity"
        subtitle={loading ? 'Loading…' : `${formatNumber(events.length)} events in the last 90 days`}
        actions={
          <div className="segmented">
            <button
              type="button"
              className={`segmented__option ${density === 'comfortable' ? 'is-active' : ''}`}
              onClick={() => setDensity('comfortable')}
            >
              Comfortable
            </button>
            <button
              type="button"
              className={`segmented__option ${density === 'compact' ? 'is-active' : ''}`}
              onClick={() => setDensity('compact')}
            >
              Compact
            </button>
          </div>
        }
      />

      <div className="strip">
        {EVENT_TYPES.map((entry) => (
          <div className="strip__item" key={entry.type}>
            <span className={`strip__dot strip__dot--${entry.type}`} aria-hidden="true" />
            <span className="strip__label">{entry.label}</span>
            <span className="strip__value">{formatNumber(countsByType[entry.type] || 0)}</span>
          </div>
        ))}
      </div>

      <div className="filters">
        <ActivitySearch onSearchChange={setAppliedQuery} />
        <div className="chips">
          <button type="button" className={`chip ${type === 'all' ? 'is-active' : ''}`} onClick={() => setType('all')}>
            All
          </button>
          {EVENT_TYPES.map((entry) => (
            <button
              type="button"
              key={entry.type}
              className={`chip ${type === entry.type ? 'is-active' : ''}`}
              onClick={() => setType(entry.type)}
            >
              {entry.label}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        {loading ? (
          <TableSkeleton rows={12} columns={3} />
        ) : (
          <ActivityFeed events={filtered} compact={density === 'compact'} total={events.length} />
        )}
      </div>
    </div>
  )
}
