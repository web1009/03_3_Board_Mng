import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { freeBoardApi } from '../../api/freeBoardApi'
import type { FreeBoard } from '../../types/freeboard'

interface Category { id: number; name: string }

export const MAX_FILES = 5
const MAX_SIZE_MB = 2
const ALLOWED_EXT = ['jpg', 'jpeg', 'gif', 'png', 'zip']

const initialForm = {
  categoryId: '',
  writer: '',
  password: '',
  confirmPassword: '',
  title: '',
  content: '',
}

export function useFreeBoardForm(id: string | undefined) {
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [categories, setCategories] = useState<Category[]>([])
  const [existingFiles, setExistingFiles] = useState<FreeBoard['files']>([])
  const [form, setForm] = useState(initialForm)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    freeBoardApi.getCategories().then((res) => {
      const cats = res.data.data
      setCategories(cats)
      if (!isEdit && cats.length > 0) setForm((prev) => ({ ...prev, categoryId: String(cats[0].id) }))
    })
  }, [isEdit])

  useEffect(() => {
    if (!isEdit || !id) return
    freeBoardApi.getDetail(Number(id)).then((res) => {
      const board = res.data.data
      setForm({
        categoryId: String(board.categoryId ?? ''),
        writer: board.writer,
        password: '',
        confirmPassword: '',
        title: board.title,
        content: board.content,
      })
      setExistingFiles(board.files ?? [])
    })
  }, [id, isEdit])

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? [])
    const fileErrors: string[] = []
    const valid = picked.filter((file) => {
      const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
      if (!ALLOWED_EXT.includes(ext)) { fileErrors.push(`${file.name}: 허용되지 않는 확장자`); return false }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) { fileErrors.push(`${file.name}: 2MB 초과`); return false }
      return true
    })
    const total = selectedFiles.length + valid.length
    if (total > MAX_FILES) { alert(`파일은 최대 ${MAX_FILES}개까지 첨부 가능합니다.`); return }
    if (fileErrors.length) alert(fileErrors.join('\n'))
    setSelectedFiles((prev) => [...prev, ...valid])
    e.target.value = ''
  }

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}
    if (!form.categoryId) newErrors.categoryId = '카테고리를 선택하세요.'
    if (!isEdit && !form.writer.trim()) newErrors.writer = '작성자를 입력하세요.'
    if (!form.password) newErrors.password = '비밀번호를 입력하세요.'
    if (!isEdit && form.password !== form.confirmPassword) newErrors.confirmPassword = '비밀번호가 일치하지 않습니다.'
    if (!form.title.trim() || form.title.length < 4) newErrors.title = '제목은 4자 이상 입력하세요.'
    if (!form.content.trim() || form.content.length < 4) newErrors.content = '내용은 4자 이상 입력하세요.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)

    const formData = new FormData()
    formData.append('categoryId', form.categoryId)
    formData.append('title', form.title)
    formData.append('content', form.content)
    formData.append('password', form.password)
    if (!isEdit) {
      formData.append('writer', form.writer)
      formData.append('confirmPassword', form.confirmPassword)
    }
    selectedFiles.forEach((file) => formData.append('files', file))

    try {
      if (isEdit && id) {
        await freeBoardApi.update(Number(id), formData)
        navigate(`/free/${id}`)
      } else {
        await freeBoardApi.create(formData)
        navigate('/free')
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : '저장에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  return {
    isEdit,
    categories,
    existingFiles,
    form,
    setForm,
    selectedFiles,
    errors,
    submitting,
    fileRef,
    handleFiles,
    removeFile,
    handleSubmit,
  }
}
