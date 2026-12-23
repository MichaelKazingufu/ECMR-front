"use client"

import { useEffect, useState } from "react"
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
  ChevronDown,
  EllipsisVertical,
  Eye,
  Pencil,
  Trash2,
  Download,
  Search,
  PenIcon,
  Plus,
} from "lucide-react"
import Link from "next/link"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import { getAvatarFallback } from "@/utils/helpers"
import { useRouter } from "next/navigation"
import { PostDataTable, PostDataType } from "@/utils/types"
import { PostStatus } from "@/utils/enums"
import CustomAlertDialog from "@/components/custom-alert-dialog"

interface DataTableProps {
  posts: PostDataType[]
  onDelete: (id: string) => void
  // onEditUser: (user: User) => void
  // onAddUser: (userData: UserFormValues) => void
}

export function DataTable({posts, onDelete}: DataTableProps) {
  const router = useRouter()
  
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState({})
  const [globalFilter, setGlobalFilter] = useState("")
  const handleDelete = async (postId: string)=>{
    onDelete(postId)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case PostStatus.PUBLISHED:
        return "text-green-600 bg-green-50  text-[10px]"
      case PostStatus.DRAFT:
        return "text-orange-600 bg-orange-50  text-[10px]"
      default:
        return "text-gray-600 bg-gray-50  text-[10px]"
    }
  }

  const exactFilter = (row: Row<PostDataTable>, columnId: string, value: string) => {
    return row.getValue(columnId) === value
  }

  const columns: ColumnDef<PostDataTable>[] = [  
    {
      accessorKey: "title",
      header: "Titre de l'article",
      cell: ({ row }) => {
        const title = row.getValue("title") as string
        return <span className="font-medium">{title}</span>
      },
      filterFn: exactFilter,
    },
    {
      accessorKey: "author",
      header: "Redacteur",
      cell: ({ row }) => {
        const author = row.getValue("author") as string
        return <span className="font-medium">{author}</span>
      },
      filterFn: exactFilter,
    },
    {
      accessorKey: "comments",
      header: "commentaires",
      cell: ({ row }) => {
        const comments = row.getValue("comments") as string
        return <span className="font-medium">{comments}</span>
      },
      filterFn: exactFilter,
    },
    {
      accessorKey: "views",
      header: "Vues",
      cell: ({ row }) => {
        const views = row.getValue("views") as string
        return <span className="font-medium">{views}</span>
      },
      filterFn: exactFilter,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        return (
          <Badge variant="secondary" className={getStatusColor(status)}>
            {status}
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
        return <span className="text-[10px]">{createdAt}</span>
      },
    },
    {
      accessorKey: "publishedAt",
      header: "Date de publication",
      cell: ({ row }) => {
        const publishedAt = row.getValue("publishedAt") as string
        return <span className="text-[10px]">{publishedAt}</span>
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const post = row.original
        return (
          <div className="flex items-center gap-2">
            <Button
              onClick={() => router.push(`posts/${post.id}`)}
              variant="ghost"
              size="icon"
              className="h-8 w-8 cursor-pointer"
            >
              <PenIcon className="size-4" />
              <span className="sr-only">Edit user</span>
            </Button>
            <CustomAlertDialog
                postId={post.id}
                trigger={
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 cursor-pointer"
                    >
                      <Trash2 className="size-4 text-red" />
                      <span className="sr-only">Edit user</span>
                    </Button>
                }
                icon={<Trash2 className='size-5'/>}
                variant='destructive'
                title="Supprimer Cet article"
                description="Cette action est irreversible et entrainera la suppression complete de cet article. êtes - vous sûr de continuer ?"
                cancelText='Annuller'
                actionText='Supprimer'
                onAction={(id) => handleDelete(id)}
            />
            
          </div>
        )
      },
    },
  ]

  const table = useReactTable({
    data: posts,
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
    <div className="w-full space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground " />
            <Input
              placeholder="Search users..."
              value={globalFilter ?? ""}
              onChange={(event) => setGlobalFilter(String(event.target.value))}
              className="pl-9 placeholder:text-[12px]"
            />
          </div>
        </div>
        <Button asChild className="h-10 w-full rounded-lg px-4 sm:w-auto">
          <Link href="/histoires/new">
            <Plus className="h-4 w-4" />
            Nouvelle histoire
          </Link>
        </Button>
      </div>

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
                    <TableCell key={cell.id} className="text-[10px]">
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
