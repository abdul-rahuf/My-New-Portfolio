function ProjectPreview({ kind, name, image }) {
  if (image) {
    return (
      <div className="project-preview project-preview-image">
        <img className="project-preview-screenshot" src={image} alt={`${name} website screenshot`} />
        <span className="preview-caption">{name.toUpperCase()} <span>—</span> PROJECT SCREENSHOT</span>
      </div>
    )
  }

  return (
    <div className={`project-preview preview-${kind}`} role="img" aria-label={`Illustrative ${name} project preview; replace with a real project screenshot`}>
      <div className="preview-browser">
        <div className="browser-bar"><span /><span /><span /><i>{name.toLowerCase().replaceAll(' ', '')}.app</i></div>
        <div className="preview-screen">
          {kind === 'watch' && (
            <>
              <div className="mock-nav"><b>TIME<span>ZONE</span></b><span>COLLECTION&nbsp;&nbsp;&nbsp; ABOUT&nbsp;&nbsp;&nbsp; BAG (0)</span></div>
              <div className="watch-content"><span className="mock-kicker">TIME, REFINED.</span><b>Built for<br />every moment.</b><div className="watch-drawing"><div className="watch-strap" /><div className="watch-face"><div /></div></div><span className="mock-cta">EXPLORE COLLECTION ↗</span></div>
            </>
          )}
          {kind === 'shoes' && (
            <>
              <div className="mock-nav"><b>SOLE<span>STREET</span></b><span>MEN&nbsp;&nbsp;&nbsp; WOMEN&nbsp;&nbsp;&nbsp; NEW ARRIVALS&nbsp;&nbsp;&nbsp; BAG</span></div>
              <div className="shoe-content"><div><span className="mock-kicker">STEP INTO YOUR NEXT</span><b>Move<br />your way.</b><span className="mock-cta">SHOP THE EDIT ↗</span></div><div className="shoe-drawing"><div className="shoe-shape" /><div className="shoe-sole" /></div></div>
            </>
          )}
          {kind === 'portfolio' && (
            <>
              <div className="mock-nav"><b>AR<span>.</span></b><span>ABOUT&nbsp;&nbsp;&nbsp; WORK&nbsp;&nbsp;&nbsp; CONTACT</span></div>
              <div className="portfolio-content"><span className="mock-kicker">DESIGN · DEVELOP · DELIVER</span><b>Building the<br />web, thoughtfully.</b><span className="portfolio-circle">AR</span><span className="mock-cta">EXPLORE MY WORK ↗</span></div>
            </>
          )}
        </div>
      </div>
      <span className="preview-caption">PROJECT PREVIEW <span>—</span> REPLACE WITH SCREENSHOT</span>
    </div>
  )
}

export default ProjectPreview
