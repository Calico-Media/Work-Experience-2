import React, { useEffect, useState, useMemo } from 'react'
import EventRow from './EventRow'
import EmptyState from '../../components/EmptyState'
import { EVENT_TYPES } from './eventTypes'

export default function ActivityFeed({ events, compact, total, type }) {
    const [query, setQuery] = useState("")
    const SEARCH_DELAY_MS = 250
    const [appliedQuery, setAppliedQuery] = useState('')
  if (events.length === 0) {
    return <EmptyState title="No matching events" body={`Nothing in the last ${total} events matches your filters.`} />
  }
  useEffect(() => {
    const timer = setTimeout(() => setAppliedQuery(query), SEARCH_DELAY_MS)
    return () => clearTimeout(timer)
  }, [query])

  const needle = appliedQuery.trim().toLowerCase()
    const filtered = useMemo(() => {
    return events.filter((event) => {
      if (type !== "all" && event.type !== type) return false;
      if (!needle) return true;
  
      return (
        event.message.toLowerCase().includes(needle) ||
        event.actor.toLowerCase().includes(needle) ||
        event.target.toLowerCase().includes(needle)
      );
    });
  }, [events, type, needle]);


  return (
    <div>

    <div className="filters">
        <input
          type="search"
          className="input input--search"
          placeholder="Search by person, customer or message"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search activity"
          />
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
    <div className={`feed ${compact ? 'feed--compact' : ''}`}>
      <div className="feed__summary">
        Showing {events.length} of {total}
      </div>
      <ul className="feed__list">
        {filtered.map((event) => (
          <EventRow key={event.id} event={event} compact={compact} />
        ))}
      </ul>
    </div>
        </div>
  )
}
