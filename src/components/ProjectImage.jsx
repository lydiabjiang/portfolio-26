import ProjectVisual from './ProjectVisual'

/**
 * A project's artwork on its tinted panel: the card image, or the wider `cover`
 * (one or more images side by side). Falls back to placeholder art if there are none.
 * Decorative: the project's title is always right next to it.
 */
export default function ProjectImage({ project, cover = false, className = '' }) {
  const images = cover ? project.cover : project.card && [project.card]
  return (
    <div className={`project__media accent-${project.accent} ${images ? 'project__media--art' : ''} ${className}`}>
      {images ? (
        <div className="project__art">
          {images.map((img) => (
            <img key={img.src} {...img} alt="" />
          ))}
        </div>
      ) : (
        <ProjectVisual kind={project.visual} />
      )}
    </div>
  )
}
