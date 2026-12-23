"use client"

import { useState } from "react"
import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
  type Row,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {
  Eye,
  Pencil,
  Trash2,
  Download,
  Search,
  Trash,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { AddWasherDto, AdminUserType, WasherDataTable } from "@/types/apiTypes"
import { dateFormater, getAvatarFallback } from "@/utils/helpers"
import { useRouter } from "next/navigation"
import { Role } from "@/utils/enums"
import DisableAdmin from "./disable-admin"

interface DataTableProps {
  admins: AdminUserType[]
  load: () => void
}

export function AdminDataTable({ admins, load}: DataTableProps) {

  const router = useRouter() 

  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState({})
  const [globalFilter, setGlobalFilter] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "disponible":
        return "text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20  text-[10px]"
      case "occupé":
        return "text-orange-600 bg-orange-50 dark:text-orange-400 dark:bg-orange-900/20 text-[10px]"
      case "indisponible":
        return "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20 text-[10px]"
      default:
        return "text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-900/20 text-[10px]"
    }
  }
  const getActiveColor = (active: boolean) => {
    return active ?
      "text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20 text-[10px]" :
      "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20 text-[10px]"
  }

  const exactFilter = (row: Row<AdminUserType>, columnId: string, value: string) => {
    return row.getValue(columnId) === value
  }

  const columns: ColumnDef<AdminUserType>[] = [
    {
      accessorKey: "name",
      header: "Nom et email",
      cell: ({ row }) => {
        const user = row.original
        return (
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              {user.photoPath && (<AvatarImage  src={user.photoPath}/>)}
              <AvatarFallback className="text-xs font-medium">
                {getAvatarFallback(user.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium">{user.name}</span>
              <span className="text-[10px] text-muted-foreground">{user.email}</span>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "isActive",
      header: "Actif?",
      cell: ({ row }) => {
        const isActive = row.getValue("isActive") as boolean
        return (
          <Badge variant="secondary" className={getActiveColor(isActive)}>
            {isActive? 'Actif':'Inactif'}
          </Badge>
        )
      },
      filterFn: exactFilter,
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ row }) => {
        const role = row.getValue("role") as string
        return (
          <Badge variant="secondary" className="text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-900/20 text-[10px]">
            {role === Role.SUPER_ADMIN? "Super-admin" : "Admin"}
          </Badge>
        )
      },
      filterFn: exactFilter,
    },
    {
      accessorKey: "createdAt",
      header: "Date de creation",
      cell: ({ row }) => {
        const createdAt = row.getValue("createdAt") as string
        return (
          <Badge variant="secondary" className="text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-900/20 text-[10px]">
            {dateFormater(createdAt)}
          </Badge>
        )
      },
      filterFn: exactFilter,
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const admin = row.original
        return (
          <div className="flex items-center gap-2">
            <DisableAdmin load={load} adminUserId={admin.id} />
          </div>
        )
      },
    },
  ]

  const table = useReactTable({
    data: admins,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
    },
  })

  return (
    <div className="w-full space-y-4 mt-6">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} className="text-[10px] ">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="text-[10px] ">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between space-x-2 py-4">

        <div className="flex items-center space-x-2">
          <Label htmlFor="page-size" className="text-[10px] font-medium">
            Show
          </Label>
          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value))
            }}
          >
            <SelectTrigger className="w-20 text-[10px] cursor-pointer" id="page-size">
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="top" >
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`} className="text-[10px]">
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1 text-[10px] text-muted-foreground hidden sm:block">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="flex items-center space-x-6 lg:space-x-8">
          <div className="flex items-center space-x-2 hidden sm:block">
            <p className="text-[10px] font-medium">Page</p>
            <strong className="text-[10px]">
              {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount()}
            </strong>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="cursor-pointer text-[10px]"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="cursor-pointer text-[10px]"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
