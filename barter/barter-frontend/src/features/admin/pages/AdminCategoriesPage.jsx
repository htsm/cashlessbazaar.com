import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { FolderTree, Pencil, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateViews'
import { buildCategoryTree } from '@/lib/format'
import { useAdminCategories, useDeleteCategory, useSaveCategory } from '../hooks'

const EMPTY_FORM = {
  title: '',
  subtitle: '',
  category_type: 'product',
  parent_id: '',
  order_no: 0,
  is_active: true,
}

export function AdminCategoriesPage() {
  const { data: categories = [], isLoading, isError, error, refetch } = useAdminCategories()
  const saveCategory = useSaveCategory()
  const deleteCategory = useDeleteCategory()

  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const form = useForm({ defaultValues: EMPTY_FORM })

  const tree = buildCategoryTree(categories)

  const openNew = (parent = null) => {
    setEditingId(null)
    form.reset({
      ...EMPTY_FORM,
      category_type: parent?.category_type || 'product',
      parent_id: parent?.id ? String(parent.id) : '',
    })
    setShowForm(true)
  }

  const openEdit = (cat) => {
    setEditingId(cat.id)
    form.reset({
      title: cat.title || '',
      subtitle: cat.subtitle || '',
      category_type: cat.category_type || 'product',
      parent_id: cat.parent_id ? String(cat.parent_id) : '',
      order_no: cat.order_no || 0,
      is_active: Boolean(cat.is_active),
    })
    setShowForm(true)
  }

  const onSubmit = (values) => {
    const payload = {
      title: values.title.trim(),
      subtitle: values.subtitle?.trim() || null,
      category_type: values.category_type,
      parent_id: values.parent_id ? Number(values.parent_id) : null,
      order_no: Number(values.order_no) || 0,
      is_active: Boolean(values.is_active),
    }
    saveCategory.mutate(
      { id: editingId, payload },
      {
        onSuccess: () => {
          setShowForm(false)
          setEditingId(null)
          form.reset(EMPTY_FORM)
        },
      },
    )
  }

  if (isLoading) return <LoadingState label="Loading categories..." />
  if (isError) return <ErrorState message={error.message} onRetry={refetch} />

  const renderNode = (node, depth = 0) => (
    <div key={node.id} className={depth > 0 ? 'ml-6 border-l pl-4' : ''}>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-background px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{node.title}</span>
          <Badge variant="outline" className="capitalize">{node.category_type}</Badge>
          {!node.is_active ? <Badge variant="secondary">Inactive</Badge> : null}
        </div>
        <div className="flex gap-1.5">
          <Button variant="ghost" size="sm" onClick={() => openNew(node)} className="gap-1">
            <Plus className="h-3.5 w-3.5" /> Sub
          </Button>
          <Button variant="ghost" size="sm" onClick={() => openEdit(node)} className="gap-1">
            <Pencil className="h-3.5 w-3.5" /> Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-destructive hover:text-destructive"
            onClick={() => deleteCategory.mutate(node.id)}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
      {node.children?.length ? (
        <div className="mt-2 space-y-2">
          {node.children.map((child) => renderNode(child, depth + 1))}
        </div>
      ) : null}
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Categories</h1>
          <p className="text-sm text-muted-foreground">Manage nested product and service categories.</p>
        </div>
        <Button size="sm" onClick={() => openNew()} className="gap-1.5">
          <Plus className="h-4 w-4" /> Add category
        </Button>
      </div>

      {showForm ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {editingId ? 'Edit category' : 'New category'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Title</label>
                <Input {...form.register('title', { required: true })} placeholder="Electronics" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Type</label>
                <select
                  {...form.register('category_type')}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
                >
                  <option value="product">Product</option>
                  <option value="service">Service</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Parent category</label>
                <select
                  {...form.register('parent_id')}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
                >
                  <option value="">None (top-level)</option>
                  {categories
                    .filter((c) => c.id !== editingId)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title} ({c.category_type})
                      </option>
                    ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Sort order</label>
                <Input type="number" {...form.register('order_no')} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-sm font-medium">Subtitle</label>
                <Input {...form.register('subtitle')} placeholder="Short description" />
              </div>
              <label className="flex items-center gap-2 text-sm sm:col-span-2">
                <input type="checkbox" {...form.register('is_active')} />
                Active
              </label>
              <div className="flex gap-2 sm:col-span-2">
                <Button type="submit" disabled={saveCategory.isPending}>
                  {saveCategory.isPending ? 'Saving...' : 'Save category'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : null}

      {tree.length === 0 ? (
        <EmptyState
          icon={FolderTree}
          title="No categories yet"
          description="Create your first product or service category."
        />
      ) : (
        <div className="space-y-3">{tree.map((node) => renderNode(node))}</div>
      )}
    </div>
  )
}

export default AdminCategoriesPage
