import React, { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './layout/DashboardLayout'
import { CardSkeleton } from './components/Skeleton'

const OverviewPage = lazy(() => import('./pages/OverviewPage.jsx'))
const CustomersPage = lazy(() => import('./pages/CustomersPage.jsx'))
const ActivityPage = lazy(() => import('./pages/ActivityPage.jsx'))

function PageLoading() {
  return (
    <div className="page">
      <CardSkeleton lines={4} />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route
          path="/"
          element={
            <Suspense fallback={<PageLoading />}>
              <OverviewPage />
            </Suspense>
          }
        />
        <Route
          path="/customers"
          element={
            <Suspense fallback={<PageLoading />}>
              <CustomersPage />
            </Suspense>
          }
        />
        <Route
          path="/activity"
          element={
            <Suspense fallback={<PageLoading />}>
              <ActivityPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
