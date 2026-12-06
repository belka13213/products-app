import { useState } from 'react'

const EMPTY = { title: '', price: '', description: '', published: false }

function validate(values) {
  const errors = {}

  if (values.title.trim().length < 3) {
    errors.title = 'Минимум 3 символа'
  }
  if (!values.price || Number(values.price) <= 0) {
    errors.price = 'Цена должна быть больше 0'
  }
  if (values.description.trim().length < 10) {
    errors.description = 'Минимум 10 символов'
  }

  return errors
}

function ProductForm({ initialValues = EMPTY, onSubmit, submitText }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSending, setIsSending] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setValues({ ...values, [name]: type === 'checkbox' ? checked : value })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const newErrors = validate(values)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setIsSending(true)
    setSubmitError('')

    try {
      await onSubmit({
        ...values,
        title: values.title.trim(),
        price: Number(values.price),
        description: values.description.trim(),
      })
    } catch {
      setSubmitError('Не удалось отправить форму, попробуйте ещё раз')
      setIsSending(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label>
        Название
        <input name="title" value={values.title} onChange={handleChange} />
        {errors.title && <span className="error">{errors.title}</span>}
      </label>

      <label>
        Цена
        <input
          name="price"
          type="number"
          step="0.01"
          value={values.price}
          onChange={handleChange}
        />
        {errors.price && <span className="error">{errors.price}</span>}
      </label>

      <label>
        Описание
        <textarea
          name="description"
          rows="4"
          value={values.description}
          onChange={handleChange}
        />
        {errors.description && (
          <span className="error">{errors.description}</span>
        )}
      </label>

      <label className="checkbox">
        <input
          name="published"
          type="checkbox"
          checked={values.published}
          onChange={handleChange}
        />
        Опубликован
      </label>

      {submitError && <span className="error">{submitError}</span>}

      <button type="submit" disabled={isSending}>
        {isSending ? 'Отправка...' : submitText}
      </button>
    </form>
  )
}

export default ProductForm