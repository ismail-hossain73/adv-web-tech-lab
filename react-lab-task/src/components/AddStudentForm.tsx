import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useStudents } from '../contexts/StudentContext'
import type { Student } from '../types'

type StudentFormValues = {
  name: string
  id: string
  major: string
  gpa: string
  courses: string
}

type FormErrors = Partial<Record<keyof StudentFormValues, string>>

const emptyForm: StudentFormValues = {
  name: '',
  id: '',
  major: '',
  gpa: '',
  courses: '',
}

const courseColors = ['mint', 'lavender', 'peach', 'blue']

export function AddStudentForm() {
  const { students, addStudent, isLoading } = useStudents()
  const [values, setValues] = useState<StudentFormValues>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    if (!successMessage) {
      return
    }

    const timer = window.setTimeout(() => setSuccessMessage(''), 3000)
    return () => window.clearTimeout(timer)
  }, [successMessage])

  function updateField(field: keyof StudentFormValues, value: string) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }))
  }

  function validate(): FormErrors {
    const nextErrors: FormErrors = {}
    const studentId = values.id.trim()
    const gpa = Number(values.gpa)

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter the student’s full name.'
    }
    if (!studentId) {
      nextErrors.id = 'Please enter a student ID.'
    } else if (!/^\d+$/.test(studentId)) {
      nextErrors.id = 'Student ID must contain numbers only.'
    } else if (students.some((student) => student.id === studentId)) {
      nextErrors.id = 'That student ID is already in use.'
    }
    if (!values.major.trim()) {
      nextErrors.major = 'Please enter a major.'
    }
    if (!values.gpa.trim() || !Number.isFinite(gpa) || gpa < 0 || gpa > 4) {
      nextErrors.gpa = 'Enter a GPA between 0.00 and 4.00.'
    }

    return nextErrors
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    const courseNames = values.courses
      .split(',')
      .map((course) => course.trim())
      .filter(Boolean)

    const newStudent: Student = {
      name: values.name.trim(),
      id: values.id.trim(),
      major: values.major.trim(),
      gpa: Number(values.gpa),
      avatar: values.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase(),
      courses: courseNames.map((name, index) => ({
        name,
        color: courseColors[index % courseColors.length],
      })),
      credits: 0,
    }

    if (!addStudent(newStudent)) {
      setErrors({ id: 'That student ID is already in use.' })
      return
    }

    setValues(emptyForm)
    setErrors({})
    setSuccessMessage(`${newStudent.name} has been added to the directory.`)
  }

  return (
    <section className="add-student-section" id="add-student">
      <div className="form-section-heading">
        <h2>Add a student</h2>
        <p>Enter the student details below.</p>
      </div>

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className="form-heading">
          <h3>Student details</h3>
          <span>All fields marked <b>*</b> are required</span>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="student-name">Full name <b>*</b></label>
            <input
              id="student-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => updateField('name', event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'student-name-error' : undefined}
            />
            {errors.name && <span className="field-error" id="student-name-error">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="student-id">Student ID <b>*</b></label>
            <input
              id="student-id"
              name="id"
              type="text"
              inputMode="numeric"
              value={values.id}
              onChange={(event) => updateField('id', event.target.value)}
              aria-invalid={Boolean(errors.id)}
              aria-describedby={errors.id ? 'student-id-error' : undefined}
            />
            {errors.id && <span className="field-error" id="student-id-error">{errors.id}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="student-major">Major <b>*</b></label>
            <input
              id="student-major"
              name="major"
              type="text"
              value={values.major}
              onChange={(event) => updateField('major', event.target.value)}
              aria-invalid={Boolean(errors.major)}
              aria-describedby={errors.major ? 'student-major-error' : undefined}
            />
            {errors.major && <span className="field-error" id="student-major-error">{errors.major}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="student-gpa">GPA <b>*</b></label>
            <input
              id="student-gpa"
              name="gpa"
              type="number"
              min="0"
              max="4"
              step="0.01"
              value={values.gpa}
              onChange={(event) => updateField('gpa', event.target.value)}
              aria-invalid={Boolean(errors.gpa)}
              aria-describedby={errors.gpa ? 'student-gpa-error' : undefined}
            />
            {errors.gpa && <span className="field-error" id="student-gpa-error">{errors.gpa}</span>}
          </div>

          <div className="form-field form-field-wide">
            <label htmlFor="student-courses">Courses</label>
            <input
              id="student-courses"
              name="courses"
              type="text"
              value={values.courses}
              onChange={(event) => updateField('courses', event.target.value)}
              placeholder="e.g. Data Structures, Web Development"
            />
            <span className="field-hint">Separate each course with a comma.</span>
          </div>
        </div>

        {successMessage && (
          <p className="inline-notice success-notice" role="status">
            <span aria-hidden="true">✓</span> {successMessage}
          </p>
        )}

        <button className="submit-button" type="submit" disabled={isLoading}>
          Add student <span aria-hidden="true">↗</span>
        </button>
      </form>
    </section>
  )
}

