import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/card';

export default function LoadingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Main content */}
      <main className="p-4 sm:p-6">
        {/* Stat cards grid - 4 columns on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Revenue' },
            { label: 'New Customers' },
            { label: 'Active Accounts' },
            { label: 'Growth Rate' },
          ].map((_, i) => (
            <Card key={i} className="p-4 sm:p-6">
              <div className="space-y-3">
                {/* Label */}
                <Skeleton className="w-24 h-4" />
                {/* Main value */}
                <Skeleton className="w-32 h-8" />
                {/* Trend indicator */}
                <div className="flex items-center gap-2">
                  <Skeleton className="w-6 h-4" />
                  <Skeleton className="flex-1 h-3" />
                </div>
                {/* Description */}
                <Skeleton className="w-40 h-3" />
              </div>
            </Card>
          ))}
        </div>

        {/* Visitors chart section */}
        <Card className="p-4 sm:p-6 mb-6">
          <div className="space-y-4">
            {/* Header with title and time range buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <Skeleton className="w-28 h-6 mb-1" />
                <Skeleton className="w-40 h-3" />
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="w-20 h-8" />
                ))}
              </div>
            </div>

            {/* Chart area */}
            <div className="w-full h-56 sm:h-64 bg-muted/30 rounded-lg flex items-center justify-center">
              <Skeleton className="w-3/4 h-32" />
            </div>
          </div>
        </Card>

        {/* Controls and Table section */}
        <Card className="p-4 sm:p-6">
          <div className="space-y-4">
            {/* Filter buttons */}
            <div className="flex items-center gap-2">
              <Skeleton className="w-32 h-9" />
              <Skeleton className="w-24 h-9" />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                {/* Table header */}
                <thead>
                  <tr className="border-b border-border">
                    {[
                      'Transaction Date',
                      'Transaction Type',
                      'Amount',
                      'Transaction Details',
                      'Category',
                      'Payment Method',
                    ].map((_, i) => (
                      <th key={i} className="text-left py-3 px-2 sm:px-4 first:pl-0">
                        <Skeleton className="w-24 h-4" />
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* Table body */}
                <tbody>
                  {[...Array(6)].map((_, rowIdx) => (
                    <tr key={rowIdx} className="border-b border-border hover:bg-muted/30">
                      {/* Date */}
                      <td className="py-4 px-2 sm:px-4 first:pl-0">
                        <Skeleton className="w-20 h-4" />
                      </td>
                      {/* Type */}
                      <td className="py-4 px-2 sm:px-4">
                        <Skeleton className="w-16 h-4" />
                      </td>
                      {/* Amount */}
                      <td className="py-4 px-2 sm:px-4">
                        <Skeleton className="w-16 h-4" />
                      </td>
                      {/* Details */}
                      <td className="py-4 px-2 sm:px-4 hidden sm:table-cell">
                        <Skeleton className="w-32 h-4" />
                      </td>
                      {/* Category */}
                      <td className="py-4 px-2 sm:px-4 hidden lg:table-cell">
                        <Skeleton className="w-20 h-4" />
                      </td>
                      {/* Payment Method */}
                      <td className="py-4 px-2 sm:px-4 hidden lg:table-cell">
                        <Skeleton className="w-24 h-4" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
