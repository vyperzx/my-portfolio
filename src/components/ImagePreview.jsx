import { useEffect, useRef } from 'react'
import { projectImage } from '../lib/projectImages.js'

export default function ImagePreview({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  const close = () => dialogRef.current.close()

  return (
    <dialog
      ref={dialogRef}
      className="image-preview"
      aria-label={`${project.title} image`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className="image-preview-body">
        <div className="image-preview-bar">
          <p className="d font-bold text-lg">{project.title}</p>
          <button type="button" className="btn o" onClick={close}>
            Close
          </button>
        </div>
        <img src={projectImage(project.image.full ?? project.image.file)} alt={project.image.alt} />
      </div>
    </dialog>
  )
}
