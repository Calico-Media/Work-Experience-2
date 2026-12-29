import React, { useEffect, useMemo, useState } from 'react'
import EventRow from './EventRow'
import EmptyState from '../../components/EmptyState'
import { TableSkeleton } from '../../components/Skeleton'

const SEARCH_DELAY_MS = 250

export default function ActivityFeed({ events, compact, total, filterBarExtras, loading }) {
  const [query, setQuery] = useState('')
  const [appliedQuery, setAppliedQuery] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setAppliedQuery(query), SEARCH_DELAY_MS)
    return () => clearTimeout(timer)
  }, [query])

  const filtered = useMemo(() => {
    const needle = appliedQuery.trim().toLowerCase()
    if (!needle) return events
    return events.filter(
      (event) =>
        event.message.toLowerCase().includes(needle) ||
        event.actor.toLowerCase().includes(needle) ||
        event.target.toLowerCase().includes(needle)
    )
  }, [events, appliedQuery])

  return (
    <>
      <div className="filters">
        <input
          type="search"
          className="input input--search"
          placeholder="Search by person, customer or message"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={loading}
          aria-label="Search activity"
        />
        {filterBarExtras}
      </div>

      <div className="card">
        {loading ? (
          <TableSkeleton rows={12} columns={3} />
        ) : filtered.length === 0 ? (
          <EmptyState title="No matching events" body={`Nothing in the last ${total} events matches your filters.`} />
        ) : (
          <div className={`feed ${compact ? 'feed--compact' : ''}`}>
            <div className="feed__summary">
              Showing {filtered.length} of {total}
            </div>
            <ul className="feed__list">
              {filtered.map((event) => (
                <EventRow key={event.id} event={event} compact={compact} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  )
}